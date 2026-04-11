import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Leadership from './components/Leadership'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './index.css'

export default function App() {
  return (
    <div style={{ background: '#090E1A', minHeight: '100vh' }}>
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Leadership />
      <Contact />
      <Footer />
    </div>
  )
}
