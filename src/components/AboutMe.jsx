import { Brain, Handshake, Cpu, Users, Camera } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
gsap.registerPlugin(ScrollTrigger)
export const AboutMe = () => {
    const imageRef = useRef(null)
    const textRef = useRef(null)
    useEffect(() => {
        if (imageRef.current) {
            gsap.fromTo(
                imageRef.current,
                {
                    opacity: 0,
                    x: -100,
                    scale: 0.8
                },
                {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    duration: 1.3,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: imageRef.current,
                        start: "top 90%",
                        toggleActions: "play reverse play reverse"
                    }
                }
            )
        }

        // Animación del contenido (derecha a izquierda)
        if (textRef.current) {
            gsap.fromTo(
                textRef.current,
                {
                    opacity: 0,
                    x: 100  // Cambia de -100 a 100 (viene desde la derecha)
                },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1.3,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: textRef.current,
                        start: "top 90%",
                        end: "bottom 10%",
                        toggleActions: "play reverse play reverse"
                    }
                }
            )
        }

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill())
        }

    }, [])



    return (
        <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center mx-auto">
                Sobre <span className="text-blue-400">Mí</span>
            </h2>
            <p className="text-lg text-slate-50 text-center mt-2 max-w-4xl mx-auto">
                Soy Ingeniero en Tecnologías de la Información con interés en el desarrollo de software y aplicaciones web.
            </p>
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 px-4 md:px-0 py-10">
                <img
                    ref={imageRef}
                    className="max-w-sm w-full rounded-xl h-auto"
                    src="https://images.unsplash.com/photo-1555212697-194d092e3b8f?q=80&w=830&h=844&auto=format&fit=crop"
                    alt="" />
                <div>

                    <div className="flex flex-col gap-10 mt-2" ref={textRef}>
                        <div className="flex items-center gap-4">
                            <Brain className="text-blue-400 shrink-0" size={35} />
                            <div>
                                <p className="text-base text-slate-50">Soy una persona curiosa, me gustan los retos y el aprendizaje continuo.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Handshake className="text-blue-400 shrink-0" size={35} />
                            <div>
                                <p className="text-base text-slate-50">Disfruto entender cómo funcionan las reglas de negocio, mejorar los procesos y resolver problemas complejos.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Cpu className="text-blue-400 shrink-0" size={35} />
                            <div>
                                <p className="text-base text-slate-50">Me gusta actualizar mis conocimientos y me entusiama aprender tecnologías nuevas.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Users className="text-blue-400 shrink-0" size={35} />
                            <div>
                                <p className="text-base text-slate-50">Me adapto bien al trabajo en equipo, me gusta la comunicación clara con otros desarrolladores y áreas involucradas.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Camera className="text-blue-400 shrink-0" size={35} />

                            <div>
                                <p className="text-base text-slate-50">Cuando no estoy programando, me gusta la fotografía y los videojuegos.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
