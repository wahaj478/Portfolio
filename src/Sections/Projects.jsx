import img1 from '../assets/img1.PNG'
import img2 from '../assets/img2.PNG'
import img3 from '../assets/img3.PNG'
import img4 from '../assets/img4.PNG'
import photo1 from '../assets/photo1.PNG'
import photo2 from '../assets/photo2.PNG'
import photo3 from '../assets/photo3.PNG'
import photo4 from '../assets/photo4.PNG'
import save from '../assets/save.PNG'
import save1 from '../assets/save1.PNG'
import React, { useEffect, useRef, useState, useMemo } from "react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"

const useIsMobile = (query = "(max-width:639px)") => {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.matchMedia(query).matches
  )

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const handler = (e) => setIsMobile(e.matches);

    mql.addEventListener("change", handler);
    setIsMobile(mql.matches);

    return () => mql.removeEventListener("change", handler);
  }, [query])

  return isMobile;
}

function Projects() {
  const isMobile = useIsMobile();
  const sceneRef = useRef(null);

  const projects = useMemo(() => [
    {
      title: "E-Commerce",
      link: "https://td-store.netlify.app/",
      bgColor: "#001",
      image:save,
      pic:save1,
    },
    {
      title: "MJV",
      link: "https://mjvventuers.netlify.app/",
      bgColor: "#001",
      image:img1,
      pic:photo1,
    },
    {
      title: "Portfolio",
      link: "https://muhammad-wahaj.netlify.app/",
      bgColor: "#0111",
      image:img2,
      pic:photo2,
    },
    {
      title: "Quiz Site",
      link: "https://simple-quix.netlify.app/",
      bgColor: "#0021",
      image:img3,
      pic:photo3
    },
    {
      title: "Game",
      link: "https://w-agame.netlify.app/",
      bgColor: "#2106",
      image:img4,
      pic:photo4
    },
  ], [isMobile]);

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"]
  });

  const thresholds = useMemo(
    () => projects.map((_, i) => (i + 1) / projects.length),
    [projects]
  );

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = thresholds.findIndex((t) => v <= t);
    setActiveIndex(idx === -1 ? thresholds.length - 1 : idx);
  });

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <section
      id='projects'
      ref={sceneRef}
      className='relative text-white'
      style={{
        height: `${100 * projects.length}vh`,
        backgroundColor: activeProject.bgColor,
        transition: "background-color 400ms ease"
      }}
    >
      <div className='sticky top-0 h-screen flex flex-col items-center justify-center'>
        <h2 className={`text-3xl font-semibold z-10 text-center ${isMobile ? "mt-4" : "mt-8"
          }`}>
          My Work
        </h2>
        <div className={`relative w-full flex flex-1 items-center justify-center ${isMobile ? "mt-4" : ""
          }`}>
          {projects.map((project, idx) => (
            <div key={project.title}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${activeIndex === idx ? "opacity-100 z-20" : "opacity-0 z-0 sm:z-10"
                }`}
              style={{ width: "85%", maxWidth: "1200px" }}
            >
              <AnimatePresence mode='wait'>
                {activeIndex === idx && (
                  <motion.h3 key={project.title}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 30 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={` block text-center text-[clamp(2rem,6vw,5rem)] text-white/95 sm:absolute sm:-top-20 sm:left-[35%] lg:left-[-5%] sm:mb-0 italic font-semibold ${isMobile ? "-mt-24" : ""
                      }`}
                    style={{
                      zIndex: 5,
                      textAlign: isMobile ? "center" : "left",
                    }}
                  >
                    {project.title}
                  </motion.h3>
                )}
              </AnimatePresence>

              <div className={`relative w-full overflow-hidden lg:block sm:hidden md:hidden bg-black/20 shadow-2xl md:shadow-[0_35px_60px_-15px_rgba(0,0,0,0.7) ]${isMobile ? "mb-6 rounded-lg" : "mb-10 sm:mb-12 rounded-xl"
                }
              h-[62vh] sm:h-[66vh]`}
                style={{
                  zIndex: 10,
                  transition: "box-shadow 250ms ease"
                }}>
                <img className='w-full h-full object-center drop-shadow-xl sm:drop-shadow-2xl'
                  style={{
                    position: "relative",
                    zIndex: 10,
                    filter: "drop-shadow(0 16px 40px rgba(0,0,0,0.65))",
                    transition: "filter 200ms ease",
                  }}
                  loading='lazy'
                  src={project.image} alt={project.title} />
              </div>
              <div className={`relative w-full overflow-hidden hidden sm:block lg:hidden bg-black/20 shadow-2xl md:shadow-[0_35px_60px_-15px_rgba(0,0,0,0.7) ]${isMobile ? "mb-6 rounded-lg" : "mb-10 sm:mb-12 rounded-xl"
                }
              h-[62vh] sm:h-[66vh]`}
                style={{
                  zIndex: 10,
                  transition: "box-shadow 250ms ease"
                }}>
                <img className='w-full h-full object-center drop-shadow-xl sm:drop-shadow-2xl'
                  style={{
                    position: "relative",
                    zIndex: 10,
                    filter: "drop-shadow(0 16px 40px rgba(0,0,0,0.65))",
                    transition: "filter 200ms ease",
                  }}
                  loading='lazy'
                  src={project.pic} alt={project.title} />
              </div>

              <div className={`mt-3 flex justify-center ${isMobile ? "bottom-20" : "bottom-10"
                }`}>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block lg:px-6 lg:py-3 sm:py-4 sm:px-8 text-2xl font-semibold rounded-lg bg-white text-black hover:bg-gray-200 transition-all"
                  href={project.link}
                >
                  View Project
                </a>

              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
