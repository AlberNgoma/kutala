import { motion } from "framer-motion"
import { GoAlert } from "react-icons/go"
import { LiaCloudSunRainSolid } from "react-icons/lia"
import { FaUserTie } from "react-icons/fa6"

const OBJECTIVOS = [
    {   
        number : 1,
        icon: GoAlert,
        title: "Emitir alertas",
        text: "Notificações imediatas sobre possíveis cheias e inundações, para que ninguém seja apanhado de surpresa.",
    },
    {   
        number : 2,
        icon: LiaCloudSunRainSolid,
        title: "Monitorar o clima",
        text: "Acompanhamento contínuo de dados climáticos para identificar riscos antes que se tornem emergências.",
    },
    {   
        number : 3,
        icon: FaUserTie,
        title: "Auxiliar autoridades",
        text: "Informação actualizada e confiável para apoiar decisões e acções de prevenção no terreno.",
    },
]

const ease = [0.22, 1, 0.36, 1]
const viewport = { once: true, amount: 0.4 }

export default function Objectivos() {
    return (
        <section id="objectivos" className="bg-stone-50 px-6 py-24 md:px-16 md:py-36">
            <div className="mx-auto max-w-6xl">
                {/* Cabeçalho */}
                <div className="grid gap-8 md:grid-cols-12">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={viewport}
                        transition={{ duration: 0.8 }}
                        className="font-outfit text-[11px] uppercase tracking-[0.3em] text-stone-500 md:col-span-3"
                    >
                        01 — Objectivos
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={viewport}
                        transition={{ duration: 0.9, ease }}
                        className="font-archivo text-3xl font-light leading-tight tracking-tight text-stone-900 md:col-span-9 md:text-5xl"
                    >
                        Antecipar o risco para{" "}
                        <span className="text-kutala-blue">proteger quem vive nele.</span>
                    </motion.h2>
                </div>

                {/* Lista editorial */}
                <ul className="mt-16 border-t border-stone-300 md:mt-24">
                    {OBJECTIVOS.map(({ icon: Icon, title, text, number },) => (
                        <motion.li
                            key={number}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={viewport}
                            transition={{ duration: 0.8, ease }}
                            className="group grid items-start gap-4 border-b border-stone-300 py-10 transition-colors duration-500 hover:bg-white md:grid-cols-12 md:gap-8 md:px-4"
                        >
                            <span className="font-outfit text-sm tabular-nums text-stone-400 md:col-span-1">
                               {number}
                            </span>

                            <h3 className="flex items-center gap-4 font-archivo text-2xl font-medium text-stone-900 transition-transform duration-500 group-hover:translate-x-2 md:col-span-5">
                                <Icon
                                    aria-hidden="true"
                                    className="text-2xl text-stone-400 transition-colors duration-500 group-hover:text-kutala-blue"
                                />
                                {title}
                            </h3>

                            <p className="max-w-md font-outfit leading-relaxed text-stone-600 md:col-span-6">
                                {text}
                            </p>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
