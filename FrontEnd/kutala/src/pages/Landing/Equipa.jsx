import { motion } from "framer-motion"
import { IoCodeSlash, IoEarth } from "react-icons/io5"

import AlbertoPhoto from "../../assets/Alberto´s photo.png"
import AndersonPhoto from "../../assets/Anderson.png"

// Preenche os links em falta e eles aparecem automaticamente.
const MEMBROS = [
    {
        name: "Coge Paiva",
        role: "Engenheiro Geográfico",
        roleIcon: IoEarth,
        photo: AndersonPhoto,
        links: {
            LinkedIn: "https://www.linkedin.com/in/alberto-ngoma-1b0293380/",
            Email: "mailto:albertongoma77@gmail.com",
            
        },
    },
    {
        name: "Alberto Ngoma",
        role: "Software Developer",
        roleIcon: IoCodeSlash,
        photo: AlbertoPhoto,
        links: {
            LinkedIn: "https://www.linkedin.com/in/alberto-ngoma-1b0293380/",
            Email: "mailto:albertongoma77@gmail.com",
            GitHub: "https://github.com/AlberNgoma",
        },
    },
]

const ease = [0.22, 1, 0.36, 1]
const viewport = { once: true, amount: 0.3 }

function Membro({ name, role, roleIcon: RoleIcon, photo, links }, index) {
    const available = Object.entries(links).filter(([, href]) => href)

    return (
        <motion.article
            key={name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.9, ease, delay: index * 0.15 }}
            className="group"
        >
            <div className="overflow-hidden bg-stone-200">
                <img
                    src={photo}
                    alt={`Foto de ${name}`}
                    loading="lazy"
                    className="aspect-4/4.5 rounded-md w-full object-cover object-top grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
            </div>

            <div className="mt-6 flex items-start justify-between gap-4 border-b border-stone-300 pb-5">
                <div>
                    <h3 className="font-archivo text-2xl font-medium text-stone-900">{name}</h3>
                    <p className="mt-1 flex items-center gap-2 font-outfit text-sm text-stone-500">
                        <RoleIcon aria-hidden="true" />
                        {role}
                    </p>
                </div>
                <span className="font-outfit text-sm tabular-nums text-stone-300">
                    {String(index + 1).padStart(2, "0")}
                </span>
            </div>

            {available.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {available.map(([label, href]) => (
                        <li key={label}>
                            <a
                                href={href}
                                target={label === "Email" ? undefined : "_blank"}
                                rel="noopener noreferrer"
                                aria-label={`${label} de ${name}`}
                                className="font-outfit text-sm text-stone-600 underline decoration-stone-300 underline-offset-4 transition-colors duration-300 hover:text-kutala-blue hover:decoration-kutala-blue"
                            >
                                {label} ↗
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </motion.article>
    )
}

export default function Equipa() {
    return (
        <section id="equipa" className="bg-white px-6 py-24 md:px-16 md:py-36">
            <div className="mx-auto max-w-5xl">
                <div className="mb-16 grid gap-8 md:grid-cols-12">
                    <p className="font-outfit text-[11px] uppercase tracking-[0.3em] text-stone-500 md:col-span-3">
                        03 — Equipa
                    </p>
                    <h2 className="font-archivo text-3xl font-light leading-tight tracking-tight text-stone-900 md:col-span-9 md:text-5xl">
                        Duas áreas, <span className="text-kutala-blue">um só objectivo.</span>
                    </h2>
                </div>

                <div className="grid gap-12 md:grid-cols-2 md:gap-16">{MEMBROS.map(Membro)}</div>
            </div>
        </section>
    )
}
