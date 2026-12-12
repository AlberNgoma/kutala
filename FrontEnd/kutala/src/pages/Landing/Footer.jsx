export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="bg-kutala-blue px-6 pb-8 pt-16 text-white md:px-16">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                    <p className="font-archivo text-5xl font-semibold tracking-tight md:text-7xl">
                        Kutala<span className="text-sky-300">.</span>
                    </p>
                    <p className="max-w-xs font-outfit text-sm leading-relaxed text-white/60">
                        Sistema de controlo de cheias e inundações. Feito em Angola, em {year}.
                    </p>
                </div>

                <div className="mt-12 flex flex-col gap-4 border-t border-white/20 pt-6 font-outfit text-xs tracking-wider text-white/50 sm:flex-row sm:items-center sm:justify-between">
                    <small>© {year} Kutala. Todos os direitos reservados.</small>
                    <a
                        href="#inicio"
                        className="w-fit transition-colors duration-300 hover:text-white"
                    >
                        Voltar ao topo ↑
                    </a>
                </div>
            </div>
        </footer>
    )
}
