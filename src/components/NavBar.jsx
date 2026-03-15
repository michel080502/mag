import { useState, useEffect } from "react"
import { Menu } from "lucide-react"
import { Transition } from '@headlessui/react'
import { Fragment } from "react"
export const NavBar = () => {
    const [open, setOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('home')

    const titles = [
        { title: 'Inicio', href: '#home', id: 'home' },
        { title: 'Sobre Mi', href: '#about', id: 'about' },
        { title: 'Habilidades', href: '#skills', id: 'skills' },
        { title: 'Proyectos', href: '#projects', id: 'projects' },
        { title: 'Contacto', href: '#contact', id: 'contact' }
    ]

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'about', 'skills', 'projects', 'contact']
            const current = sections.find(section => {
                const element = document.getElementById(section)
                if (element) {
                    const rect = element.getBoundingClientRect()
                    return rect.top <= 100 && rect.bottom >= 100
                }
                return false
            })
            if (current) setActiveSection(current)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Cerrar menú móvil al hacer click en un link
    const handleLinkClick = () => {
        setOpen(false)
    }
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 transition-all">

            <a href="#home" className="text-4xl font-black bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                MAG
            </a>

            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center gap-8 text-white">
                {
                    titles.map((item) => (
                        <a
                            key={item.title}
                            href={item.href}
                            className="transition-all duration-300 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.9)] hover:scale-110"
                        >
                            {item.title}
                        </a>)
                    )
                }
            </div>

            <button onClick={() => setOpen(!open)} aria-label="Menu" className="sm:hidden">
                {/* Menu Icon*/}
                <Menu color="white" />
            </button>

            {/* Mobile Menu */}
            <Transition
                as={Fragment}
                show={open}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 -translate-y-2"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 -translate-y-2"
            >
                <div className="absolute top-full left-0 w-full bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg py-4 flex flex-col items-start gap-4 px-6 md:hidden">
                    {titles.map(item => (
                        <a
                            key={item.title}
                            href={item.href}
                            onClick={handleLinkClick}
                            className={`block text-lg transition-all ${activeSection === item.id
                                    ? 'text-purple-400 font-semibold'
                                    : 'text-white hover:text-purple-400'
                                }`}
                        >
                            {item.title}
                        </a>
                    ))}
                </div>
            </Transition>
        </nav>
    )
}
