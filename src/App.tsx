import { Hero, Projects, Navbar, Contact, About } from './components'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
    </>
  )
}

export default App
