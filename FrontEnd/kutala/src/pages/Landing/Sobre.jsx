import { motion } from "framer-motion"
import { IoLogoReact } from "react-icons/io5"
import { IoLogoNodejs } from "react-icons/io"

import imgKutala from "../../assets/kutala.png"
import mysql from "../../assets/mysql.png"
import openWeather from "../../assets/openweather.png"

const STACK = [
    { label: "React", icon: <IoLogoReact aria-hidden="true" className="text-lg" /> },
    { label: "Node.js", icon: <IoLogoNodejs aria-hidden="true" className="text-lg" /> },
    {
        label: "MySQL",
        icon: <img src={mysql} alt="" className="h-4 w-auto brightness-0 invert" />,
    },
    {
        label: "OpenWeather",
        icon: <img src={openWeather} alt="" className="h-4 w-auto brightness-0 invert" />,
    },
]

const ease = [0.22, 1, 0.36, 1]
const viewport = { once: true, amount: 0.3 }

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
}

const rise = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
}

export default function Sobre() {
    return (
        <section
            id="sobre"
            className="overflow-hidden bg-kutala-blue px-6 py-24 text-white md:px-16 md:py-36"
        >
            <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-12">
                {/* Texto */}
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="md:col-span-6"
                >
                    <motion.p
                        variants={rise}
                        className="font-outfit text-[11px] uppercase tracking-[0.3em] text-white/60"
                    >
                        02 — Sobre
                    </motion.p>

                    <motion.h2
                        variants={rise}
                        className="mt-6 font-archivo text-4xl font-light leading-tight tracking-tight md:text-5xl"
                    >
                        Tecnologia ao serviço da <span className="font-semibold">prevenção.</span>
                    </motion.h2>

                    <motion.p
                        variants={rise}
                        className="mt-8 max-w-lg font-outfit leading-relaxed text-white/75"
                    >
                        Kutala é um sistema de controlo de cheias e inundações, criado para alertar
                        os cidadãos que vivem em zonas de perigo.
                    </motion.p>

                    <motion.p
                        variants={rise}
                        className="mt-4 max-w-lg font-outfit leading-relaxed text-white/75"
                    >
                        Desenvolvido em 2026 por jovens angolanos, estudantes de tecnologias de
                        informação e ciências geográficas.
                    </motion.p>

                    <motion.ul variants={rise} className="mt-10 flex flex-wrap gap-3">
                        {STACK.map(({ label, icon }) => (
                            <li
                                key={label}
                                className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 font-outfit text-sm text-white/85 transition-colors duration-300 hover:border-white/60 hover:text-white"
                            >
                                {icon}
                                {label}
                            </li>
                        ))}
                    </motion.ul>
                </motion.div>

                {/* Imagem com moldura deslocada */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewport}
                    transition={{ duration: 1.1, ease }}
                    className="flex justify-center md:col-span-6 md:justify-end"
                >
                    <div className="relative w-full max-w-md">
                        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-md border border-white/30" />
                        <img
                            src={imgKutala}
                            alt="Captura de ecrã do sistema Kutala"
                            loading="lazy"
                            className="relative w-full rounded-md"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
