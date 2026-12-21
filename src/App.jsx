import Home from './sections/Home.jsx'
import About from './sections/About.jsx'
import Services from './sections/Services.jsx'
import Team from './sections/Team.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

function App() {
  return <>
    <header className="topbar" id='topbar'>
      <a className="brand" href="#home">
        <img src="/assets/img/logo.png"></img>
      </a>
      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#team">Team</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
    <main>
      <Home />
      <About />
      <Services />
      <Team />
      <Contact />
    </main>
    <Footer />
    <a className="up" href="#topbar">↑</a>
  </>
}

export default App
