import './styles/tokens.css'
import Layout from './layout/Layout'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Contacts from './sections/Contacts'
import Differential from './sections/Differential'
import './App.css'

import useFadeIn from './Hooks/useFadeIn'

function App() {
  useFadeIn()
  return (
    <>
      <Layout>
        <Hero />
        <div className='highlight'>
          <p>Marca</p> <p>•</p> <p>Design</p> <p>•</p> <p>Marketing</p> <p>•</p> <p>estratégia Digital</p>
        </div>
        <About />
        <Services />
        <Differential />
        <Projects />
        <Contacts />
      </Layout>
    </>
  )
}

export default App
