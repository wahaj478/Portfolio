import React, { useEffect, useRef, useState } from 'react'
import logo from '../assets/Logo.png';
import { FiMenu } from "react-icons/fi";
import OverlayMenu from './OverlayMenu';

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [forceVisible, setForceVisible] = useState(false);

  const lastScrollY = useRef(0);
  const timmerId = useRef(null);

  useEffect(() => {

    const homeSection = document.querySelector("#home");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setForceVisible(true);
          setVisible(true);
        } else {
          setForceVisible(false);
        }
      },
      { threshold: 0.1 }
    )

    if (homeSection) observer.observe(homeSection);

    return () => {
      if (homeSection) observer.unobserve(homeSection);
    }

  }, [])


  useEffect(() => {

    const handleScroll = () => {

      if (forceVisible) {
        setVisible(true);
        return
      }

      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current) {
        setVisible(false);
      } else {
        setVisible(true)

        if (timmerId.current) clearTimeout(timmerId.current);

        timmerId.current = setTimeout(() => {
          setVisible(false);
        }, 3000)
      }

      lastScrollY.current = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (timmerId.current) clearTimeout(timmerId.current);
    }
  }, [forceVisible])
  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${visible ? 'translate-y-0' : "-translate-y-full"}`}
      >

        <div className='flex items-center '>
          <img src={logo} alt="Logo" className='lg:w-10 lg:h-10 sm:w-20 sm:h-20' />
          <div className='text-2xl font-bold text-white lg:block sm:hidden'>
            AHAJ
          </div>
        </div>

        <div className='block lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2'>
          <button
            onClick={() => setMenuOpen(true)}
            className='text-white sm:text-5xl lg:text-3xl cursor-pointer focus:outline-none'
          >
            <FiMenu />
          </button>
        </div>

        <div className='hidden lg:block'>
          <a
            href="#contact"
            class="relative z-10 h-12 w-36 rounded-full text-white font-medium bg-[linear-gradient(90deg,#03a9f4,#f441a5,#ffeb3b,#03a9f4)] bg-[length:300%_300%] transition hover:animate-gradient p-2 before:content-[''] before:absolute before:inset-[-5px] before:-z-10 before:rounded-[35px] before:bg-[linear-gradient(90deg,#03a9f4,#f441a5,#ffeb3b,#03a9f4)] before:bg-[length:400%_400%] before:transition-all before:duration-1000 hover:before:blur-2xl active:bg-[linear-gradient(32deg,#03a9f4,#f441a5,#ffeb3b,#03a9f4)]"
          >
            Reach Out
          </a>
        </div>

      </nav>

      <OverlayMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  )

}

export default Navbar;