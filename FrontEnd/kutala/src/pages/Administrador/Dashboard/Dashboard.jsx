import SideBarAdmin from "../../../components/SideBarAdmin";
import buscarBairros from "../../../services/Bairro/Total";
import filtro from "../../../services/Cidadao/Filtrar";
import FiltroAlert from "../../../services/Alerta/Filtro";
import filtroNivelAlerta from "../../../services/Alerta/FiltroNivel";
import FiltroMunicipio from "../../../services/Alerta/FiltroAlertaMunicipio"
import DadosGraficoLine from "../../../services/Graficos/GraficoLineService";
import { ClipLoader } from "react-spinners";
import { motion } from "framer-motion"
import Relatorio from "../../../PDFs/Relatorio";
import { pdf } from "@react-pdf/renderer"






import { useEffect, useState } from "react";


import { FaUsers } from "react-icons/fa6";
import { RiAlertLine } from "react-icons/ri";
import { IoAlertCircleOutline } from "react-icons/io5";
import { LuMapPinHouse } from "react-icons/lu";
import { IoMdDownload } from "react-icons/io";
import { FaFilter } from "react-icons/fa";

import GraficoBarras from "../../Gráficos/GraficoBarra";
import GraficoLinhas from "../../Gráficos/GraficoLine";
import GraficoPizza from "../../Gráficos/GraficoPizza";
import { data } from "react-router-dom";



function Dashboard() {
    const [totalBairro, setTotalBairro] = useState([]);
    const [loader, setLoader] = useState(false);
    const [loaderPdf, setLoaderPDF] = useState(false)
    const [filter, setFilter] = useState(false)
    const [day, setDay] = useState(0);
    const [quantidadeCid, setQuantidadeCid] = useState(0)
    const [quantidadeAlert, setQuantidadeAlert] = useState(0)
    const [quantidadeNivel, setQuantidadeNivel] = useState(0);
    const [municipio, setMunicipio] = useState([]);
    const [graficoLine, setGraficoLine] = useState([]);






    useEffect(() => {

        async function todosBairros() {
            try {

                const response = await buscarBairros();
                setTotalBairro(response.data)

            } catch (error) {
                console.log("Erro ao ir buscar os bairros")
            }
        }

        async function filtrarUser(dia) {

            try {
                const resposta = await filtro(dia);
                setQuantidadeCid(resposta.data)

            } catch {
                console.log("Erro ao flitrar cidadao")
            }
        }

        async function filtrarNivelAlerta(dia) {
            try {
                const resposta = await filtroNivelAlerta(dia);
                setQuantidadeNivel(resposta.data)
            } catch (error) {
                console.log("Erro ao filtrar alertas : ", error)
            }
        }

        async function filtrarAlerta(dia) {
            try {
                const resposta = await FiltroAlert(dia);
                setQuantidadeAlert(resposta.data)
            } catch (error) {
                console.log("Erro ao filtrar alertas : ", error)
            }
        }

        async function filtrarAlertaMunicipio(dia) {

            try {

                const resposta = await FiltroMunicipio(dia);

                const dadosTratados = resposta.data.map((item) => ({
                    nome: item.municipio.nome,
                    Alertas: item.Total_de_Alertas
                }))

                setMunicipio(dadosTratados)

            } catch (error) {
                console.log("Erro ao filtrar munuicipios")
            }
        }

        async function graficoDeLinha() {

            try {

                const resposta = await DadosGraficoLine();

                function formatarData(dataCorreta) {
                    if (!dataCorreta) return "";
                    const [ano, mes, dia] = dataCorreta.split("-");
                    return `${dia}/${mes}/${ano}`
                }

                const dadosFormatados = resposta.data.map((value) => ({
                    data: formatarData(value.data),
                    alertas: value.total_de_alertas
                }))


                setGraficoLine(dadosFormatados)
                console.log(dadosFormatados)



            } catch (error) {
                console.log("Erro ao filtrar dados do grafico de linhas : ", error)
            }
        }

        graficoDeLinha()
        filtrarAlertaMunicipio(day)
        todosBairros()
        filtrarUser(day)
        filtrarAlerta(day)
        filtrarNivelAlerta(day)
    }, [day])


    async function gerarRelatorio() {

        try {
            setLoaderPDF(true)
            const blob = await pdf(
                <Relatorio
                    totalAlert={quantidadeAlert}
                    totalUser={quantidadeCid}
                    totalBairro={totalBairro}
                    totalRisco={quantidadeNivel}
                    alertas={municipio}
                    dataAlertas={graficoLine}

                />
            ).toBlob()

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "RELATÓRIO-GERAL";
            link.click();





        } catch (error) {
            console.log("Erro ao gerar relatório geral : ", error)
        } finally {
            setLoaderPDF(false)
        }
    }







    const container = {
        hidden: {},
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.5
            }
        }
    }

    const item = {
        hidden: {
            opacity: 0,
            y: 50
        },

        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7 }
        }
    }


    return (

        <>
            <div className="flex">
                <SideBarAdmin />

                <motion.div variants={container} initial="hidden" animate="visible"
                    className="flex-1 w-full min-h-screen bg-gray-100 flex flex-col p-5 bg- gap-3">

                    <motion.div variants={item}
                        className="md:mt-0 mt-10 py-1 md:p-0 font-outfit">
                        <p className="font-medium tracking-wide">Painel de controle</p>
                        <p className="text-gray-600 tracking-wide">Bem vindo de volta admin!</p>
                    </motion.div>

                    <motion.div variants={item}
                        className="flex items-center justify-between font-outfit">
                        <button onClick={() => setFilter(!filter)}
                            className={`${filter ? "rounded-t-md" : "rounded-md"} p-2 bg-kutala-blue w-30 flex items-center justify-center text-white gap-2 cursor-pointer text-sm `} >
                            Filtrar
                            <FaFilter />
                        </button>


                        <button
                            onClick={gerarRelatorio}
                            className="p-2 w-40 cursor-pointer text-sm rounded-md flex items-center justify-center gap-2 bg-kutala-blue text-white">
                            {loaderPdf ? (
                                <ClipLoader size={20} color="white" />

                            ) : (
                                <>
                                    Emitir Relatório
                                    <IoMdDownload />
                                </>
                            )}


                        </button>
                    </motion.div>




                    <motion.div variants={item}
                        className="grid grid-cols-1 lg:grid-cols-4 sm:grid-cols-2 gap-4 font-outfit">

                        <div className="bg-white rounded-xl p-6  cursor-pointer  shadow-md transition-all">
                            <div className="flex justify-between items-center mb-4">
                                <p className="font-outfit text-xl text-kutala-blue font-medium">Cidadãos</p>
                                <FaUsers className="text-4xl text-blue-500 bg-blue-50 p-2 rounded" />
                            </div>
                            {loader ? (
                                <ClipLoader size={25} />
                            ) : (
                                <h3 className="text-3xl font-bold font-google text-kutala-blue">{quantidadeCid}</h3>
                            )}
                        </div>

                        <div className="bg-white rounded-xl p-6  cursor-pointer  shadow-md transition-all">
                            <div className="flex justify-between items-center mb-4">
                                <p className="font-outfit text-xl text-kutala-blue font-medium">Bairros</p>
                                <LuMapPinHouse className="text-4xl text-green-500 p-2 bg-green-50 rounded" />
                            </div>

                            {loader ? (
                                <div className="w-full p-1 flex justify-center items-center">
                                    <ClipLoader size={25} />
                                </div>
                            ) : (
                                <h3 className="text-3xl font-bold font-google text-kutala-blue">{totalBairro}</h3>
                            )}
                        </div>

                        <div className="bg-white rounded-xl p-6  cursor-pointer  shadow-md transition-all">
                            <div className="flex justify-between items-center mb-4">
                                <p className="font-outfit text-xl text-kutala-blue font-medium">Alertas</p>
                                <RiAlertLine className="text-4xl text-yellow-500 bg-yellow-50 p-2 rounded" />
                            </div>
                            {loader ? (
                                <ClipLoader size={25} />
                            ) : (
                                <h3 className="text-3xl font-bold font-google text-kutala-blue">{quantidadeAlert}</h3>
                            )}
                        </div>

                        <div className="bg-white rounded-xl p-6  cursor-pointer  shadow-md transition-all">
                            <div className="flex justify-between items-center mb-4">
                                <p className="font-outfit text-xl  text-kutala-blue font-medium">Riscos Alto</p>
                                <IoAlertCircleOutline className="text-4xl text-red-500 bg-red-50 p-2 rounded" />
                            </div>
                            {loader ? (
                                <ClipLoader size={25} />
                            ) : (
                                <h3 className="text-3xl font-bold font-google text-kutala-blue">{quantidadeNivel}</h3>
                            )}
                        </div>
                    </motion.div>

                    <motion.div variants={item}
                        className="flex flex-col md:flex-row gap-4 w-full flex-1">


                        <div className="flex flex-col gap-4 w-full md:w-2/3">
                            <div className="bg-white p-5 shadow-xl rounded-md flex-1 fl6x flex-col justify-center items-center cursor-pointer">
                                <h2 className="font-google text-lg text-center mb-2">Alertas por Município</h2>
                                <div className="w-full h-full min-h-50">
                                    <GraficoBarras day={day} />
                                </div>
                            </div>

                            <div className="bg-white p-5 shadow-xl rounded-lg flex-1 flex items-center justify-center">
                                <div className="w-full h-full min-h-50">
                                    <h2 className="font-google text-lg text-center mb-2"> Evolução dos Alertas</h2>
                                    <GraficoLinhas />
                                </div>
                            </div>
                        </div>


                        <div className="bg-white shadow-xl rounded-lg w-full md:w-1/3 p-5 flex flex-col justify-center items-center">
                            <h2 className="font-google text-xl mb-4">Quantidade de alertas</h2>
                            <div className="w-full h-full flex items-center justify-center">
                                <GraficoPizza day={day} />
                            </div>
                        </div>

                    </motion.div>

                    {filter && (
                        <div className="absolute  bg-white border w-30 h-40 md:top-29 top-40 rounded-b-md font-outfit flex flex-col gap-2">
                            <p onClick={() => { setDay(0); setFilter(false) }}
                                className="w-full px-2 hover:bg-kutala-blue hover:text-white cursor-pointer mt-1">Hoje</p>


                            <p onClick={() => { setDay(1); setFilter(false) }}
                                className="w-full px-2 hover:bg-kutala-blue hover:text-white cursor-pointer">1 Dia</p>

                            <p onClick={() => { setDay(3); setFilter(false) }}
                                className="w-full px-2 hover:bg-kutala-blue hover:text-white cursor-pointer">3 Dias</p>


                            <p onClick={() => { setDay(7); setFilter(false) }}
                                className="w-full px-2 hover:bg-kutala-blue hover:text-white cursor-pointer">Uma Semana</p>


                            <p onClick={() => { setDay(30); setFilter(false) }}
                                className="w-full px-2 hover:bg-kutala-blue hover:text-white cursor-pointer">Um Mês</p>
                        </div>
                    )}




                </motion.div>



            </div>


        </>
    )
}

export default Dashboard;