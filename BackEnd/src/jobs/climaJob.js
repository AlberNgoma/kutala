const cronJob = require("node-cron");
const db = require("../models/index");
const climaService = require("../services/climaService");


const LIMITES = {
    ALTO: { chuva: 3, humidade: 30 },
    MEDIO: { chuva: 2, humidade: 20 },
    BAIXO: { chuva: 0, humidade: 10 }
}



const classificarNivel = (chuva, humidade) => {
    if (chuva >= LIMITES.ALTO.chuva && humidade >= LIMITES.ALTO.humidade) return 'ALTO';
    if (chuva >= LIMITES.MEDIO.chuva && humidade >= LIMITES.MEDIO.humidade) return 'MEDIO';
    if (chuva >= LIMITES.BAIXO.chuva && humidade >= LIMITES.BAIXO.humidade) return 'BAIXO';


    return null;
}


const mostrarVulnerabilidade = (vulnerabilidade) => {
    return vulnerabilidade === "ALTA" ? "ALTA" : "BAIXA"
}


cronJob.schedule("*/10 * * * * *", async function () {

    console.log("Cron job is running...")


    try {

        const municipios = await db.municipio.findAll();

        for (const municipio of municipios) {

            const dados = await climaService.obterClima(municipio.latitude, municipio.longitude);



            const clima = {
                chuva: dados.rain ? dados.rain["1h"] : 0,
                temperatura: dados.main.temp,
                humidade: dados.main.humidity,
                descricao: dados.weather[0].description

            }



            const bairros = await db.bairro.findAll({
                where: {
                    municipio_id: municipio.id
                }
            })


            for (const bairro of bairros) {

                let climaDoBairro = await db.dados_clima.findOne({
                    where: { bairro_id: bairro.id }
                });

                if (climaDoBairro) {
                    const valorActualizado =
                        climaDoBairro.chuva !== clima.chuva ||
                        climaDoBairro.temperatura !== clima.temperatura ||
                        climaDoBairro.humidade !== clima.humidade ||
                        climaDoBairro.descricao_clima !== clima.descricao;

                    if (valorActualizado) {
                        // Atualizamos a própria variável para ter os dados novos
                        climaDoBairro = await climaDoBairro.update({
                            chuva: clima.chuva,
                            temperatura: clima.temperatura,
                            humidade: clima.humidade,
                            descricao_clima: clima.descricao
                        });
                        console.log(`Dados do bairro ${bairro.nome} actualizados com sucesso!`);
                    } else {
                        console.log(`Nenhuma actualização para o bairro ${bairro.nome}`);
                    }
                } else {
                    // Se não existia, guardamos o registo acabado de criar na variável
                    climaDoBairro = await db.dados_clima.create({
                        chuva: clima.chuva,
                        temperatura: clima.temperatura,
                        humidade: clima.humidade,
                        descricao_clima: clima.descricao,
                        bairro_id: bairro.id
                    });
                    console.log(`Primeiros dados do bairro ${bairro.nome} armazenados`);
                }

                const nivelSugerido = classificarNivel(clima.chuva, clima.humidade);
                const vulnerabilidadeBairro = mostrarVulnerabilidade(bairro.vulnerabilidade);

                // Transformado em função simples ou podes calcular diretamente numa variável
                const calcularAlertaFinal = () => {
                    if (nivelSugerido === "ALTO" && vulnerabilidadeBairro === "ALTA") return "ALTO";
                    if (nivelSugerido === "ALTO" && vulnerabilidadeBairro === "BAIXA") return "MEDIO";
                    if (nivelSugerido === "MEDIO" && vulnerabilidadeBairro === "ALTA") return "ALTO";
                    if (nivelSugerido === "MEDIO" && vulnerabilidadeBairro === "BAIXA") return "BAIXO";
                    if (nivelSugerido === "BAIXO" && vulnerabilidadeBairro === "ALTA") return "MEDIO";
                    if (nivelSugerido === "BAIXO" && vulnerabilidadeBairro === "BAIXA") return "BAIXO";
                    return "ALTO";
                };

                const nivelFinal = calcularAlertaFinal();

                // Agora usamos com segurança "climaDoBairro", que NUNCA será nulo aqui
                if (nivelFinal) {
                    await db.alerta.create({
                        nivel_alerta: nivelFinal,
                        descricao: climaDoBairro.descricao_clima,
                        bairro_id: bairro.id,
                        municipio_id: municipio.id,
                        dados_clima_id: climaDoBairro.id // <-- Agora o ID correto vai sempre aqui!
                    });

                    console.log(`Alerta criado para o bairro ${bairro.nome}`);
                }
            }

        }

    } catch (error) {
        console.log("Erro ao obter dados climáticos ", error)
    }
})