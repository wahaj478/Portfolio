import Navbar from "./Components/Navbar"
import Home from "./Sections/Home"
import About from "./Sections/About"
import Skills from "./Sections/Skills"
import Projects from "./Sections/Projects"
import Contact from "./Sections/Contact"
import Footer from "./Sections/Footer"
import CustomCursor from "./Components/CustomCursor"
import React from "react"
import IntroAnimation from "./Components/IntroAnimation"

function App() {
  const [introDone, setIntroDone] = React.useState(false);

  return (
     <>
    {!introDone && <IntroAnimation onFinish={() => setIntroDone(true)} />}
   
    
    {introDone && (
      <div className=" relative gradient text-amber-50">
      <CustomCursor/>
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />

    </div>

    )}
    </>

    
  )
}

export default App
