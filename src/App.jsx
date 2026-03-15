import { NavBar } from "./components/NavBar"
import { Hero } from "./components/Hero"
import { AboutMe } from "./components/AboutMe"
import { Skills } from "./components/Skills"
function App() {

  return (
    <>
      <NavBar />
      <main className="pt-4">
        <section id="home" className="min-h-screen flex items-center justify-center">
          <Hero />
        </section>
        <section id="about" className="min-h-screen flex items-center justify-center py-16">
          <AboutMe />
        </section>
        <section id="skills" className="min-h-screen flex items-center justify-center py-16">
          <Skills />
        </section>
      </main>
    </>
  )
}

export default App
