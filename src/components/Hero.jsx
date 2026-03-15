import SplitText from "../ui/SplitText"
import BlurText from "../ui/BlurText"
import profileImg2 from "../assets/profile2.jpg"

export const Hero = () => {
    return (
        <div className="container mx-auto px-6">
            <div className="flex flex-col items-center text-center">
                {/* Imagen de perfil */}
                <div className="mb-6 relative">
                    <div className="w-32 h-32 md:w-42 md:h-42 rounded-full overflow-hidden border-4 border-blue-600 shadow-2xl shadow-blue-500/50">
                        <img
                            src={profileImg2}
                            alt="Tu Nombre"
                            className="w-full h-full object-cover object-top-left"
                        />
                    </div>
                </div>

                {/* Título */}
                <div className="overflow-visible">
                    <SplitText
                        text="Hola, soy Michel Alvarez  Gomez"
                        className="text-5xl md:text-7xl font-bold text-white leading-normal pb-2"
                        delay={50}
                        duration={1.2}
                        ease="elastic.out(1, 0.3)"
                        splitType="chars"
                        from={{ opacity: 0, y: 40 }}
                        to={{ opacity: 1, y: 0 }}
                        threshold={0.1}
                        rootMargin="-100px"
                        textAlign="center"
                        showCallback
                    />
                </div>



                <div className="text-xl md:text-3xl text-gray-300 mb-6">
                    <BlurText
                        text="Desarrollador Web Full Stack"
                        delay={200}
                        animateBy="words"
                        direction="bottom"
                        className="text-blue-400 font-semibold"
                    />
                </div>

                {/* Descripción */}
                <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-12 leading-relaxed">
                    Desarrollo aplicaciones web modernas y escalables de principio a fin.
                    Disponible para nuevas oportunidades y proyectos.
                </p>

                {/* Botones CTA */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <button className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg shadow-blue-500/50 transition-all duration-300 hover:scale-105">
                        Ver Proyectos
                    </button>
                    <button className="px-8 py-2 bg-transparent border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white font-semibold rounded-full transition-all duration-300">
                        Descargar CV
                    </button>
                </div>

            </div>
        </div>
    )
}
