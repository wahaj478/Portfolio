import React from 'react';
import ParticalBackground from '../Components/ParticalBackground';
import { hover, motion, scale } from 'framer-motion';
import { useMemo } from 'react';
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { a, filter, label } from 'framer-motion/client';
import { href } from 'react-router-dom';

const socials = [
  { Icon: FaXTwitter, label: "X", href: "https://x.com/WahajAmir74?t=woU51NHa-79s-fn0aTfGkQ&s=09" },
  { Icon: FaLinkedin, label: "Linkedin", href: "https://www.linkedin.com/in/wahaj-amir-4293a4384?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/wahaj478" }
]

const glowVarints = {
  initial: { scale: 1, y: 0, filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" },
  hover: {
    scale: 1.2, y: -3,
    filter: "drop-shadow(0 0 8px rgba(13,88,204,0.9)) drop-shadow(0 0 18px rgba(16,185,129,0.8))",
    transition: { type: "spring", stiffness: 300, damping: 15 }
  },
  tap: { scale: 0.95, y: 0, transition: { duration: 0.08 } }
}



function Home() {

  const roles = useMemo(() => ['Web Developer', 'Full Stack Developer', 'React Developer', 'Front-End Developer'], [])

  const [index, setIndex] = React.useState(0);
  const [subIndex, setSubIndex] = React.useState(0);
  const [deleteing, setDeleteing] = React.useState(false);

  React.useEffect(() => {
    const current = roles[index];
    const timeout = setTimeout(() => {
      if (!deleteing && subIndex < current.length) {
        setSubIndex(v => v + 1);
      }
      else if (!deleteing && subIndex === current.length) {
        setTimeout(() => setDeleteing(true), 1200);
      }
      else if (deleteing && subIndex > 0) {
        setSubIndex(v => v - 1);
      }

      else if (deleteing && subIndex === 0) {
        setDeleteing(false);
        setIndex(p => (p + 1) % roles.length);
      }

    }, deleteing ? 40 : 60)

    return () => clearTimeout(timeout);

  }, [subIndex, index, deleteing, roles])



  return (
    <section id='home' className='w-full h-screen relative bg-black overflow-hidden' >
      <ParticalBackground />

      <div className='absolute inset-0'>
        <div className='absolute -top-32 -left-32 w-[70vw] sm:w-[50vw] md:w-[40vw] h-[70vw] sm:h-[50vw] md:h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd82d] opacity-30 sm:opacity-20 md:opacity-10 blur-[100px] sm:blur-[130px] sm:blur-[150px] animate-pulse'></div>

        <div className='absolute bottom-0 right-0 w-[70vw] sm:w-[50vw] md:w-[40vw] h-[70vw] sm:h-[50vw] md:h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd82d] opacity-30 sm:opacity-20 md:opacity-10 blur-[100px] sm:blur-[130px] sm:blur-[150px] animate-pulse delay-500'></div>

      </div>

      <div className='relative z-10 h-full w-full max-w-7xl mx-auto px-4 '>

        <div className='flex flex-col h-full text-center sm:text-left justify-center relative'>
          <div className='w-full lg:pr-24 mx-auto max-w-[48rem]'>
            <motion.div className='text-4xl md:text-4xl sm:text-7xl font-semibold text-white tracking-wide min-h-[1.6em]'
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span>
                {roles[index].substring(0, subIndex)}
              </span>
              <span className='inline-block w-[3px] ml-1 bg-white animate-pulse align-middle' style={{ height: "2rem" }}>
              </span>
            </motion.div>
            <motion.h1 className='lg:text-[52px] lg:leading-none sm:leading-snug md:leading-none sm:text-[90px] font-bold text-transparent bg-clip-text
            bg-gradient-to-r from-[#1cd82d] via-[#00bf8f] to-[#303b63] drop-shadow-lg'
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Hello I'm<br />
              <span className='text-white font-bold lg:text-[4rem] sm:text-[7rem] '>
                Muhammad Wahaj
              </span>
            </motion.h1>
            <motion.p className='mt-6 sm:text-[35px] md:text-[25px] lg:text-lg sm:leading-snug  text-gray-300 max-w-2xl  lg:mx-0'
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              I create modern web experiences that are fast, responsive, and easy to use. I work with React and JavaScript to build scalable applications that look great on both desktop and mobile.
            </motion.p>


            <motion.div className='mt-10 flex flex-wrap items-center sm:justify-start justify-center lg:justify-start gap-6'
              opacity={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <a href="#projects" className='lg:px-3 lg:py-2 sm:text-2xl sm:px-8 sm:py-4 rounded-full font-medium text-lg text-white bg-gradient-to-r from-[#1cd82d] via-[#00bf8f] to-[#303b63] shadow-lg hover:scale-105 transition-all'>
                View My Work
              </a>
              <a href="/Muhammad-wahaj.pdf"
                download
                className='lg:px-6 lg:py-3 rounded-full font-medium lg:text-lg text-black sm:text-2xl sm:px-8 sm:py-4 bg-white hover:bg-gray-300 shadow-lg hover:scale-105 transition-all '
              >My Resume
              </a>
            </motion.div>

            <div className='mt-10 flex gap-5 lg:text-3xl md:text-5xl justify-start'>
              {socials.map(({ Icon, label, href }) => (
                < motion.a href={href} key={label} target='_blank' rel='noopener norferrer' variants={glowVarints} initial="initial" whileHover="hover" whileTap="tap" className='text-gray-300'
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section >
  )
}

export default Home