import React from 'react';
import { motion } from 'framer-motion';
import boy from '../assets/boy.jpeg';



function About() {

  const stats = [
    { label: 'Experience', value: 'Fresher' },
    { label: 'Specialty', value: 'Full Stack ' }
  ];

  const glows = [
    "-top-10 -left-10 w-[360px] h-[360px] opacity-20 blur-[120px]",
    "bottom-0 right-10 w-[420px] h-[420px] opacity-15 blur-[140px] delay-300",
    "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-10 blur-[100px]",
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-center justify-center bg-black text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        {glows.map((c, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-gradient-to-r
              from-[#302b63] via-[#00bf8f] to-[#1cd8a2]
              animate-pulse ${c}`}
          />
        ))}
      </div>

      <div className='relative z-10 max-w-6xl mx-auto px-6 md:px-10 lg:px-12 py-20 flex flex-col gap-12'>


        <motion.div
          className='flex flex-col md:flex-row items-center md:items-stretch gap-8'
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.4 }}
        >


          <motion.div className='relative w-[180px] h-[160px] md:w-[200px] md:h-[200px]
          rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#1cd8d2]/20 to-[#302b63]/20 border border-[#1cd8d2]/25'
            whileHover={{ scale: 1.02 }}
            transition={{ type:"spring", stiffness:200, damping:18 }}
          >
            <img src={boy} alt="" className='absolute inset-0' />
          </motion.div>

          <div className='flex-1 flex-col justify-center text-center md:text-left'>
            <h2 className='text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r
              from-[#1cd8a2] via-[#00bf8f] to-[#1cd8a2]'>
              Muhammad Wahaj
            </h2>
            <p className='mt-2 text-lg sm:text-xl text-white/90 font-semibold'>
              Full Stack Developer
            </p>
            <p className='mt-4 text-gray-300 leading-relaxed lg:text-base sm:text-2xl max-w-2xl md:max-w-3xl'>
              I'm an aspiring full-stack developer with hands-on experience in React, JavaScript, Bootstrap, and Tailwind CSS. I also build backend functionality using PHP and MySQL, focusing on creating responsive and user-friendly web applications
            </p>

            <div className='mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-xl'>
              {stats.map((item, i) => (
                <motion.div key={i} className='rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center'
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <div className="lg:text-sm sm:text-lg text-gray-400">{item.label}</div>
                  <div className="lg:text-lg sm:text-xl font-semibold ">{item.value}</div >

                </motion.div>
              ))}
            </div>

            <div className='mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-start sm:justify-items-start'>
              <a href="#projects" className='inline-flex items-center justify-center rounded-lg bg-white text-black font-semibold px-5 py-3 hover:bg-gray-200'>View Projects</a>
              <a href="#contact" className='inline-flex items-center justify-center rounded-lg border bg-white/10 border-white/20 text-white font-semibold px-5 py-3 hover:bg-white/30 transition'>Get in touch </a>
            </div>

          </div>

        </motion.div>

        <motion.div className='text-center md:text-left'
        initial={{opacity:0 ,x: -30}}
        whileInView={{opacity:1 , x:0}}
        transition={{duration:0.6}}
        viewport={{once:true , amount:0.4}}
        >
          <h3 className='text-2xl sm:text-3xl font-bold text-white mb-3'>About Me</h3>

          <p  className='text-gray-300 leading-relaxed lg:text-base sm:text-2xl'>
            I am a Web Developer - Currently learning & building modern web applications 
            Turning ideas into real projects.
          </p>
          <p className='mt-4 text-gray-400 lg:text-base sm:text-2xl'>
            I love turning ideas into scalable, user‑friendly products that make an impact.
          </p>
        </motion.div>


      </div>



    </section>
  )
}

export default About
