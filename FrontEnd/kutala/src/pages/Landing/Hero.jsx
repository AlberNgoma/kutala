import Navbar from "../../components/Navbar"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { useEffect, useState } from "react"
import { HiQuestionMarkCircle } from "react-icons/hi2"
import { FaCircleArrowRight } from "react-icons/fa6"
import { Link } from "react-router-dom"

import inundacao from "../../assets/inundacao.jpg"
import inundacao2 from "../../assets/inundacao1.jpg"
import inundacao3 from "../../assets/inundacao2.jpg"
import inundacao4 from "../../assets/inundacao3.jpg"
import inundacao5 from "../../assets/inundacao4.webp"
import inundacao6 from "../../assets/images.jpg"

const IMAGES = [inundacao4, inundacao3, inundacao, inundacao2, inundacao5, inundacao6]
const SLIDE_INTERVAL = 6000

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.35, delayChildren: 0.2 } },
}

const item = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
}

const buttonBase =
    "inline-flex w-44 items-center justify-center gap-2 rounded-full p-3 font-outfit font-medium " +
    "transition-all duration-300 ease-in-out cursor-pointer focus-visible:outline-2 " 
    

export default function Hero() {
    const [index, setIndex] = useState(0)
    const reduceMotion = useReducedMotion()

    // Troca automática de imagem; reinicia o timer quando o utilizador clica num indicador
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % IMAGES.length)
        }, SLIDE_INTERVAL)
        return () => clearInterval(timer)
    }, [index])

   

    return (
        <header
            id="inicio"
            className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black"
        >
            {/* Fundo: carrossel com crossfade + zoom suave */}
            <AnimatePresence>
                <motion.img
                    key={index}
                    src={IMAGES[index]}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1 }}
                    animate={{ opacity: 1, scale: reduceMotion ? 1 : 1.08 }}
                    exit={{ opacity: 0 }}
                    transition={{
                        opacity: { duration: 1.5, ease: "easeInOut" },
                        scale: { duration: SLIDE_INTERVAL / 1000 + 1.5, ease: "linear" },
                    }}
                />
            </AnimatePresence>

            {/* Overlay para legibilidade do texto */}
            <div className="absolute inset-0 z-10 bg-linear-to-b from-black/30 via-black/50 to-black" />

            {/* Navbar fora do container animado */}
            <div className="fixed top-6 z-50 flex w-full items-center justify-center px-6">
                <Navbar />
            </div>

            {/* Conteúdo */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="visible"
                className="relative z-20 flex flex-col items-center justify-center gap-6 px-5 text-center"
            >
                <motion.div variants={item} className="space-y-4 text-gray-100">
                    <h1 className="font-archivo text-5xl font-semibold tracking-wider md:text-7xl">
                        Bem-vindo ao{" "}
                        <span className="text-blue-500">
                            Kutala
                        </span>
                        .
                    </h1>
                    <p className="mx-auto max-w-2xl font-outfit tracking-wider text-gray-200">
                        Sistema de controlo de cheias e inundações que une tecnologia e dados
                        climáticos para salvar vidas e proteger infraestruturas.
                    </p>
                </motion.div>

                <motion.div
                    variants={item}
                    className="flex flex-col-reverse items-center justify-center gap-4 md:flex-row"
                >
                    {/* Sem <button> dentro de <a>/<Link>: HTML inválido e mau para acessibilidade */}
                    <a
                        href="#objectivos"
                        className={`${buttonBase} border border-white/70 text-white hover:bg-white/15`}
                    >
                        Saber Mais <HiQuestionMarkCircle />
                    </a>
                    <Link
                        to="/login"
                        className={`${buttonBase} bg-white text-black hover:bg-gray-200`}
                    >
                        Entrar <FaCircleArrowRight aria-hidden="true" />
                    </Link>
                </motion.div>
            </motion.div>

            {/* Indicadores do carrossel */}
            <div className="absolute bottom-8 z-20 flex gap-2">
                {IMAGES.map((_, i) => (
                    <button
                        key={i}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-current={i === index}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            i === index ? "w-8 bg-blue-500" : "w-2 bg-white/40 hover:bg-white/70"
                        }`}
                    />
                ))}
            </div>
        </header>
    )
}
