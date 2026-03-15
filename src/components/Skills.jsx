import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const Skills = () => {
    const skillsRef = useRef(null)

    const skills = [
        {
            category: "Frontend",
            color: "blue",
            items: [
                { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
                { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
                { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
                { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                { name: "Streamlit", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg" },
            ]
        },
        {
            category: "Backend",
            color: "green",
            items: [
                { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
                { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
                { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
                { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
                { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
                { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
                {name:"Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg"},
                {name:"PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg"},
            ]
        },
        {
            category: "Herramientas",
            color: "purple",
            items: [
                { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
                { name: "GitHub", icon: "https://cdn.simpleicons.org/github/white" },
                { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
                { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
                { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
                { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
                {name:"Dbeaver", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dbeaver/dbeaver-original.svg"}
            ]
        }
    ]

    useEffect(() => {
        if (skillsRef.current) {
            const cards = skillsRef.current.querySelectorAll('.skill-card')

            cards.forEach((card, index) => {
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        delay: index * 0.1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 85%",
                            toggleActions: "play reverse play reverse"
                        }
                    }
                )
            })
        }

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill())
        }
    }, [])

    const getColorClasses = (color) => {
        const colors = {
            blue: "bg-blue-500/10 border-blue-500/30 hover:border-blue-500",
            green: "bg-green-500/10 border-green-500/30 hover:border-green-500",
            purple: "bg-purple-500/10 border-purple-500/30 hover:border-purple-500"
        }
        return colors[color]
    }

    return (
        <div className="container mx-auto px-6">
            {/* Encabezado */}
            <div className="text-center mb-8">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Mis <span className="text-blue-400">Habilidades</span>
                </h2>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                    Tecnologías y herramientas con las que he trabajado y me siento cómodo utilizando.
                </p>
            </div>

            {/* Grid de habilidades */}
            <div ref={skillsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {skills.map((category, idx) => (
                    <div
                        key={idx}
                        className={`skill-card p-6 rounded-2xl border-2 ${getColorClasses(category.color)} backdrop-blur-sm transition-all duration-300 hover:scale-105`}
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">{category.category}</h3>
                        <div className="grid grid-cols-3 gap-4">
                            {category.items.map((skill, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col items-center justify-center p-3 bg-slate-700 rounded-xl hover:bg-slate-800/70 transition-all duration-300 hover:scale-110 group cursor-pointer"
                                >
                                    <img
                                        src={skill.icon}
                                        alt={skill.name}
                                        className="w-12 h-12 mb-2 group-hover:scale-110 transition-transform"
                                    />
                                    <span className="text-gray-100 text-xs text-center font-medium">
                                        {skill.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}