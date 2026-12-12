
import background from "../../assets/banner2.webp";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import login from "../../services/Login/LoginService"
import alert from "../../Alerts";
import { ClipLoader } from "react-spinners";
import { MdRemoveRedEye } from "react-icons/md";
import { IoMdEyeOff } from "react-icons/io";
import { Link } from "react-router-dom";
import { motion } from "framer-motion"
import { CiCloudSun } from "react-icons/ci";
import { GoAlert } from "react-icons/go";
import { TfiMapAlt } from "react-icons/tfi";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [saving, setSaving] = useState(false)
    const [verSenha, setVerSenha] = useState(false);



    async function fazerLogin() {

        if (!email || !password) {
            return alert.error("Preencha todos os campos!");
        }

        try {

            setSaving(true)
            const dados = {
                email: email.trim(),
                password

            };

            const resposta = await login(dados);



            const token = resposta.data.token;
            const usuario = {
                nome: resposta.data.usuario.nome,
                tipo: resposta.data.usuario.tipo,
                email: resposta.data.usuario.email,
            }


            localStorage.setItem("token", token);
            localStorage.setItem("usuario", JSON.stringify(usuario))

            if (usuario?.tipo === 'ADMIN') {
                navigate("/admin/dashboard")
            } else {
                navigate("/cidadao/mainpage")
            }

            alert.success("Login feito com sucesso")
            console.log(resposta)

        } catch (error) {
            console.log("Erro ao fazer login ", error)
            if (error.response) {
                const status = error.response.status;

                if (status === 404) {
                    alert.error("Utilizador não encontrado!");
                } else if (status === 401) {
                    alert.error("Palavra-passe incorreta!");
                } else {
                    alert.error("Erro ao realizar login. Tente novamente.");
                }
            } else {
                console.error("Erro de conexão:", error);
                alert.error("Erro de conexão com o servidor.");
            }
        } finally {
            setSaving(false)
        }


    }





    return (
        <>
            <div style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.3),rgb(0,0,0)), url(${background})`

            }} className="min-h-screen flex items-center justify-center bg-cover ">

                <div className="absolute inset-0 backdrop-blur-sm"></div>

                <motion.div initial={{ opacity: 0, x: 190 }} animate={{ opacity: 1, x: 0, transition: { duration: 1 } }}
                    className="w-full max-w-3xl relative z-10 h-118 rounded-lg flex flex-col md:flex-row justify-center items-center mx-4">



                    <div className="hidden md:flex gap-5 flex-col  px-8 h-118 w-full  bg-kutala-blue border border-white/20 text-white md:w-1/2 rounded-tl-xl rounded-bl-xl">

                        <div className="pt-8 space-y-2">
                            <h1 className="font-semibold">KUTALA</h1>
                            <p className="font-outfit text-[10px] uppercase tracking-[0.3em] text-white/60">
                                sistema de controle de cheias e inundações.
                            </p>
                        </div>


                        <div className="font-semibold font-outfit text-3xl pt-8 space-y-1">
                            <h1>Antecipar riscos.</h1>
                            <h1>Proteger comunidades.</h1>
                        </div>

                        <div className="space-y-5 pt-5">

                            <section className="flex items-center  gap-2">
                                <p className="p-2 bg-blue-200 flex text-blue-800 items-center justify-center rounded-full"><TfiMapAlt /></p>
                                <p className="font-outfit text-[15px] tracking-wide text-gray-200">Mapa de zonas de risco em tempo real.</p>
                            </section>

                            <section className="flex items-center  gap-2">
                                <p className="p-2 bg-orange-200 flex text-orange-800  items-center justify-center rounded-full"><CiCloudSun /></p>
                                <p className="font-outfit text-[15px] tracking-wide text-gray-200">Dados meteorológicos em tempo real.</p>
                            </section>

                            <section className="flex items-center  gap-2">
                                <p className="p-2 bg-red-300 flex text-red-800 items-center justify-center rounded-full"><GoAlert /></p>
                                <p className="font-outfit text-[15px] tracking-wide text-gray-200">Alertas diretos ao cidadão.</p>
                            </section>


                        </div>



                    </div>

                    <div className="bg-gray-50 w-full md:w-1/2 h-118 shadow-lg rounded-xl md:rounded-none md:rounded-tr-xl md:rounded-br-xl px-8 pt-3">

                        <div className="pt-5 space-y-2">
                            <h1 className="font-bold text-kutala-blue font-outfit text-xl md:hidden">KUTALA</h1>

                            <h1 className="font-semibold text-gray-800">ENTRAR</h1>
                            <p className="text-gray-500 text-[13px] font-outfit tracking-[0.2em]">Introduza as suas credencias.</p>
                        </div>

                        <div className="">
                            <p className="font-outfit text-gray-50">E-mail :</p>
                            <input
                                type="text"
                                placeholder="nome@gmail.com"
                                className="w-full px-3 py-2 border border-gray-400 rounded-md
                                text-gray-900 placeholder:font-outfit placeholder-gray-400
                                 placeholder:tracking-[2px] placeholder:text-[14px]
                                 focus:outline-none"
                                value={email.trim()}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="">
                            <p className="font-outfit text-gray-50">Palavra Passe :</p>

                            <div className="relative">
                                <input
                                    type={verSenha ? "text" : "password"}
                                    placeholder="***********"
                                    className="w-full px-3 py-2 border border-gray-400 rounded-md
                                text-gray-900 placeholder:font-outfit placeholder-gray-400
                                 placeholder:tracking-[3px] placeholder:text-[14px]
                                 focus:outline-none"
                                    onChange={(e) => setPassword(e.target.value)}
                                />

                                <button onClick={() => setVerSenha(!verSenha)} className="text-kutala-blue absolute right-2 top-3 text-lg cursor-pointer">
                                    {verSenha ? (
                                        <MdRemoveRedEye />
                                    ) : (
                                        <IoMdEyeOff />
                                    )}
                                </button>
                            </div>

                        </div>

                        <div className="w-full py-3 flex justify-end items-center font-outfit">
                            <p className="text-sm text-blue-900 underline decoration-blue-900/40 decoration-1 underline-offset-4">
                                <Link to="/recuperar-senha">Esqueci a palavra passe</Link>
                            </p>
                        </div>

                        <div className="pt-4">
                            <button
                                className="flex justify-center items-center w-full bg-kutala-blue/90
                                 border border-kutala-blue py-2 text-gray-50
                                  font-medium rounded-md
                                   font-outfit cursor-pointer
                                   hover:bg-kutala-blue duration-300 ease-in-out
                                   "
                                onClick={fazerLogin}
                                disabled={saving}
                                type="button"
                            >
                                {saving ? <ClipLoader size={24} color="white" /> : "Entrar"}

                            </button>
                        </div>



                        <div className="flex items-center py-2">
                            <div className="flex-1 border-t border-gray-300"></div>
                            <span className="px-3 text-gray-500">ou</span>
                            <div className="flex-1 border-t border-gray-300"></div>
                        </div>



                        <div className="">
                            <button
                                className="w-full bg-transparent border border-kutala-blue py-2 text-kutala-blue font-medium rounded-md font-outfit cursor-pointer"
                                onClick={() => navigate("/criar-conta")}
                            >
                                Criar Conta
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div >




        </>
    )
}

export default Login;