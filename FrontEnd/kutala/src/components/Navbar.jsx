import logo from "../assets/imgKutala.png"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

const LINKS = [
    { id: "inicio", label: "Início" },
    { id: "objectivos", label: "Objectivos" },
    { id: "sobre", label: "Sobre" },
    { id: "equipa", label: "Equipa" },
]

// Fora do componente: é calculado uma só vez, não a cada render
const IDS = LINKS.map((link) => link.id)
const ease = [0.22, 1, 0.36, 1]

const panel = {
    hidden: { opacity: 0, y: -12, transition: { duration: 0.2 } },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, ease, staggerChildren: 0.06, delayChildren: 0.05 },
    },
}

const row = {
    hidden: { opacity: 0, y: -8 },
    visible: { opacity: 1, y: 0 },
}

/**
 * "Scroll-spy": devolve o id da secção que está a cruzar o meio do ecrã.
 * O rootMargin cria uma faixa fina (5%) a meio da janela; quando uma secção
 * entra nessa faixa, é a secção activa.
 */
function useActiveSection(ids) {
    const [active, setActive] = useState(ids[0])

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id)
                })
            },
            { rootMargin: "-45% 0px -50% 0px" }
        )

        ids.forEach((id) => {
            const el = document.getElementById(id)
            if (el) observer.observe(el)
        })

        return () => observer.disconnect() // limpeza ao desmontar
    }, [ids])

    return active
}

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const active = useActiveSection(IDS)

    // Fecha o menu com a tecla Escape (só enquanto está aberto)
    useEffect(() => {
        if (!open) return
        const onKey = (e) => e.key === "Escape" && setOpen(false)
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [open])

    return (
        <nav aria-label="Principal" className="relative w-full max-w-3xl">
            {/* Barra */}
            <div className="flex items-center justify-between rounded-full border border-white/10 bg-stone-950/70 py-2 pl-3 pr-3 shadow-lg backdrop-blur-md md:pr-2">
                <a
                    href="#inicio"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white p-1.5"
                >
                    <img src={logo} alt="" className="h-full w-full object-contain" />
                </a>

                {/* Links desktop */}
                <ul className="hidden items-center gap-1 md:flex">
                    {LINKS.map(({ id, label }) => (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                className={`relative block rounded-full px-4 py-2 font-outfit text-sm transition-colors duration-300 ${active === id ? "text-white" : "text-white/60 hover:text-white"
                                    }`}
                            >
                                {/* layoutId: o mesmo "pill" desliza de um link para o outro */}
                                {active === id && (
                                    <motion.span
                                        layoutId="nav-pill"
                                        className="absolute inset-0 rounded-full bg-white/15"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                                <span className="relative">{label}</span>
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Botão mobile: duas linhas que se transformam num X */}
                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-label={open ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={open}
                    aria-controls="menu-mobile"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center md:hidden"
                >
                    <span className="relative block h-3 w-5">
                        <motion.span
                            className="absolute left-0 top-0 h-0.5 w-full rounded bg-white"
                            animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }}
                            transition={{ duration: 0.3, ease }}
                        />
                        <motion.span
                            className="absolute bottom-0 left-0 h-0.5 w-full rounded bg-white"
                            animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
                            transition={{ duration: 0.3, ease }}
                        />
                    </span>
                </button>
            </div>

            {/* Painel mobile */}
            <AnimatePresence>
                {open && (
                    <motion.ul
                        id="menu-mobile"
                        variants={panel}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-3xl border border-white/10 bg-stone-950/80 p-3 shadow-lg backdrop-blur-md md:hidden"
                    >
                        {LINKS.map(({ id, label }, i) => (
                            <motion.li key={id} variants={row}>
                                <a
                                    href={`#${id}`}
                                    onClick={() => setOpen(false)}
                                    className={`flex items-center justify-between rounded-2xl px-4 py-3 font-outfit text-sm transition-colors duration-300 ${active === id
                                        ? "bg-white/10 text-white"
                                        : "text-white/60 hover:text-white"
                                        }`}
                                >
                                    {label}
                                    <span className="text-[11px] tabular-nums text-white/30">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                </a>
                            </motion.li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </nav>
    )
}
