import background from "../../assets/banner2.webp";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import alert from "../../Alerts";
import cadastrar from "../../services/Login/CadastrarService";
import getBairro from "../../services/Bairro/BairrosService";
import { MdRemoveRedEye } from "react-icons/md";
import { IoMdEyeOff } from "react-icons/io";
import { ClipLoader } from "react-spinners";
import { motion } from "framer-motion";
import { CiCloudSun } from "react-icons/ci";
import { GoAlert } from "react-icons/go";
import { TfiMapAlt } from "react-icons/tfi";

function Cadastro() {
    const navigate = useNavigate();
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [bairro_id, setBairro_id] = useState(null);
    const [bairros, setBairros] = useState([]);
    const [password, setPassword] = useState("");
    const [n_bi, setN_bi] = useState("");
    const [dropdow, setDropdow] = useState(false);
    const [bairroSelecionado, setBairroSelecionado] = useState(null);
    const [pesquisar, setPesquisar] = useState("");
    const [verSenha, setVerSenha] = useState(false);
    const [saving, setSaving] = useState(false);

    async function fazerCadastro() {
        if (!nome || !email || !password || !n_bi || !bairro_id) {
            return alert.error("Preencha todos os campos!");
        }

        if (n_bi.length !== 14) {
            return alert.error("O BI deve ter exatamente 14 caracteres");
        }

        if (password.length < 6) {
            return alert.error("A palavra-passe deve ter no mínimo 6 caracteres");
        }

        const padraoEmail = /@/;
        const padraoSenha = /^(?=.*[A-Za-z])(?=.*\d).+$/;

        if (!padraoEmail.test(email)) {
            return alert.error("O e-mail deve conter @");
        }

        if (!padraoSenha.test(password)) {
            return alert.error("A palavra-passe deve conter letras e números");
        }

        try {
            setSaving(true);
            const dados = { nome, email: email.trim(), password, n_bi, bairro_id };
            await cadastrar(dados);

            alert.success(`${nome} cadastrado com sucesso!`);
            navigate("/login");
        } catch (error) {
            console.log("Erro ao criar cidadão ", error);
            alert.error("Erro ao criar conta. Tente novamente.");
        } finally {
            setSaving(false);
        }
    }

    useEffect(() => {
        async function buscarBairro() {
            try {
                const resposta = await getBairro();
                const bairrosOrdenados = resposta.data.sort((a, b) =>
                    a.nome.localeCompare(b.nome)
                );
                setBairros(bairrosOrdenados);
            } catch (error) {
                console.log("Erro ao ir buscar bairros ", error);
            }
        }

        buscarBairro();
    }, []);

    const bairrosFiltrados = bairros.filter((bairro) => {
        if (pesquisar === "") return true;
        return bairro.nome.toLowerCase().includes(pesquisar.toLowerCase());
    });

    const inputClass = `w-full px-3 py-2 border border-gray-400 rounded-md
        text-gray-900 placeholder:font-outfit placeholder-gray-400
        placeholder:tracking-[2px] placeholder:text-[14px]
        focus:outline-none`;

    return (
        <>
            <div
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.3),rgb(0,0,0)), url(${background})`,
                }}
                className="min-h-screen flex items-center justify-center bg-cover py-6"
            >
                <div className="absolute inset-0 backdrop-blur-sm"></div>

                <motion.div
                    initial={{ opacity: 0, x: -190 }}
                    animate={{ opacity: 1, x: 0, transition: { duration: 1 } }}
                    className="w-full max-w-3xl relative z-10 rounded-lg flex flex-col md:flex-row justify-center items-stretch mx-4"
                >
                    <div className="hidden md:flex gap-5 flex-col px-8 w-full bg-kutala-blue border border-white/20 text-white md:w-1/2 rounded-tl-xl rounded-bl-xl">
                        <div className="pt-8 space-y-2">
                            <h1 className="font-semibold">KUTALA</h1>
                            <p className="font-outfit text-[10px] uppercase tracking-[0.3em] text-white/60">
                                sistema de controle de cheias e inundações.
                            </p>
                        </div>

                        <div className="font-semibold font-outfit text-4xl pt-8 space-y-1">
                            <h1>O seu bairro é o primeiro a saber.</h1>

                        </div>

                        <div className="space-y-7 pt-8">

                            <div className="flex items-center gap-3">

                                <div className="flex items-center gap-2 font-outfit">
                                    <p className="w-10 h-10 bg-gray-50 text-kutala-blue font-semibold flex items-center justify-center rounded-full ">1</p>
                                </div>

                                <div className="font-outfit">
                                    <p className="leading-none mb-1 text-gray-50">Insira os seus dados pessoais.</p>
                                    <p className="text-gray-400 text-xs tracking-wide">Nome, Email e o Nº BI .</p>
                                </div>

                            </div>


                            <div className="flex items-center gap-3">

                                <div className="flex items-center gap-2 font-outfit">
                                    <p className="w-10 h-10 bg-gray-50 text-kutala-blue font-semibold flex items-center justify-center rounded-full ">2</p>
                                </div>

                                <div className="font-outfit">
                                    <p className="leading-none mb-1 text-gray-50">Escolha o seu bairro.</p>
                                    <p className="text-gray-400 text-xs tracking-wide">Pesquise e selecione o seu bairro.</p>
                                </div>

                            </div>
                            <div className="flex items-center gap-3">

                                <div className="flex items-center gap-2 font-outfit">
                                    <p className="w-10 h-10 bg-gray-50 text-kutala-blue font-semibold flex items-center justify-center rounded-full ">3</p>
                                </div>

                                <div className="font-outfit">
                                    <p className="leading-none mb-1 text-gray-50">Crie uma senha.</p>
                                    <p className="text-gray-400 text-xs tracking-wide">Insira uma senha segura e clique em criar conta.</p>
                                </div>

                            </div>


                        </div>
                    </div>


                    <div className="bg-gray-50 w-full md:w-1/2 shadow-lg rounded-xl md:rounded-none md:rounded-tr-xl md:rounded-br-xl px-8 py-6">
                        <div className="space-y-2">
                            <h1 className="font-bold font-outfit text-xl md:hidden text-kutala-blue">KUTALA</h1>
                            <h1 className="font-semibold text-gray-800">CRIAR CONTA</h1>
                            <p className="text-gray-500 text-[13px] font-outfit tracking-[0.2em]">Preencha os seus dados.</p>
                        </div>

                        <div className="mt-3">
                            <p className="font-outfit text-gray-700">Nome :</p>
                            <input
                                type="text"
                                placeholder="Insira o seu nome"
                                className={inputClass}
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                            />
                        </div>

                        <div className="mt-3">
                            <p className="font-outfit text-gray-700">E-mail :</p>
                            <input
                                type="text"
                                placeholder="nome@gmail.com"
                                className={inputClass}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>


                        <div className="mt-3">
                            <p className="font-outfit text-gray-700">Nº BI :</p>
                            <input
                                type="text"
                                placeholder="000000000AA000"
                                className={inputClass}
                                value={n_bi}
                                onChange={(e) => {
                                    if (e.target.value.length <= 14) {
                                        setN_bi(e.target.value);
                                    }
                                }}
                            />
                        </div>

                        <div className="mt-3">
                            <p className="font-outfit text-gray-700">Bairro :</p>

                            <section className="relative">
                                <button
                                    type="button"
                                    onClick={() => setDropdow(!dropdow)}
                                    className="w-full px-3 py-2 border border-gray-400 rounded-md text-start text-[14px] text-gray-900 font-outfit focus:outline-none"
                                >
                                    {bairroSelecionado ? bairroSelecionado : <span className="text-gray-400">Selecione...</span>}
                                </button>

                                {dropdow && (
                                    <div className="bg-white border border-gray-300 rounded-md shadow-lg top-full mt-1 w-full h-40 absolute z-20 overflow-hidden">
                                        <div className="w-full h-8 p-3 bg-gray-200 flex items-center justify-center">
                                            <input
                                                value={pesquisar}
                                                onChange={(e) => setPesquisar(e.target.value)}
                                                type="search"
                                                className="w-full outline-none bg-transparent text-sm placeholder:font-outfit"
                                                placeholder="Pesquisar..."
                                            />
                                        </div>

                                        <div className="w-full h-32 overflow-y-auto pb-1 pt-2">
                                            {bairrosFiltrados.length > 0 ? (
                                                bairrosFiltrados.map((bairro) => (
                                                    <p
                                                        key={bairro.id}
                                                        className="cursor-pointer w-full flex items-center justify-start hover:bg-gray-200 h-8 px-2 text-sm"
                                                        onClick={() => {
                                                            setDropdow(false);
                                                            setBairroSelecionado(bairro.nome);
                                                            setBairro_id(bairro.id);
                                                            setPesquisar("");
                                                        }}
                                                    >
                                                        {bairro.nome}
                                                    </p>
                                                ))
                                            ) : (
                                                <p className="text-center text-red-700 text-sm">Nenhum bairro encontrado</p>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </section>
                        </div>



                        <div className="mt-3">
                            <p className="font-outfit text-gray-700">Palavra Passe :</p>

                            <div className="relative">
                                <input
                                    type={verSenha ? "text" : "password"}
                                    placeholder="***********"
                                    className={inputClass}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />

                                <button
                                    type="button"
                                    onClick={() => setVerSenha(!verSenha)}
                                    className="text-kutala-blue absolute right-2 top-3 text-lg cursor-pointer"
                                >
                                    {verSenha ? <MdRemoveRedEye /> : <IoMdEyeOff />}
                                </button>
                            </div>
                        </div>

                        <div className="pt-6">
                            <button
                                className="flex justify-center items-center w-full bg-kutala-blue/90
                                 border border-kutala-blue py-2
                                  text-gray-50 font-medium 
                                  rounded-md font-outfit
                                   cursor-pointer
                                   hover:bg-kutala-blue duration-300 ease-in-out"
                                onClick={fazerCadastro}
                                disabled={saving}
                                type="button"
                            >
                                {saving ? <ClipLoader size={24} color="white" /> : "Criar Conta"}
                            </button>
                        </div>

                        <div className="flex items-center py-2">
                            <div className="flex-1 border-t border-gray-300"></div>
                            <span className="px-3 text-gray-500">ou</span>
                            <div className="flex-1 border-t border-gray-300"></div>
                        </div>

                        <div>
                            <button
                                className="w-full bg-transparent border border-kutala-blue py-2 text-kutala-blue font-medium rounded-md font-outfit cursor-pointer"
                                onClick={() => navigate("/login")}
                                type="button"
                            >
                                Entrar
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </>
    );
}

export default Cadastro;