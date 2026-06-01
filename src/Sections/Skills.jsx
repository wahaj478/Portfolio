import { motion, useMotionValue } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { TbBrandJavascript } from "react-icons/tb";
import { FaReact, FaCss3Alt, FaBootstrap } from "react-icons/fa";
import { TiHtml5 } from "react-icons/ti";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiPhp, SiMysql } from "react-icons/si";

function Skills() {
  const skills = [
    { icon: <TbBrandJavascript />, name: "JavaScript" },
    { icon: <FaReact />, name: "React.js" },
    { icon: <TiHtml5 />, name: "HTML" },
    { icon: <FaCss3Alt />, name: "CSS" },
    { icon: <FaBootstrap />, name: "Bootstrap" },
    { icon: <RiTailwindCssFill />, name: "Tailwind CSS" },
    { icon: <SiPhp />, name: "PHP" },
    { icon: <SiMysql />, name: "MySQL" },
  ];

  const repeated = [...skills, ...skills];

  const [dir, setDir] = useState(-1);
  const [active, setActive] = useState(false);

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const touchY = useRef(null);

  const x = useMotionValue(0);

  // 👁 Viewport Observer
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;

    const onWheel = (e) => {
      setDir(e.deltaY > 0 ? -1 : 1);
    };

    const onTouchStart = (e) => {
      touchY.current = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (touchY.current == null) return;
      const delta = e.touches[0].clientY - touchY.current;
      setDir(delta > 0 ? 1 : -1);
      touchY.current = e.touches[0].clientY;
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;

    let animationFrame;
    let last = performance.now();
    const SPEED = 80; 

    const animate = (now) => {
      const delta = (now - last) / 1000;
      last = now;

      const trackWidth = trackRef.current?.scrollWidth || 0;
      const loopWidth = trackWidth / 2;

      let next = x.get() + dir * SPEED * delta;

      if (loopWidth > 0) {
        if (next <= -loopWidth) next += loopWidth;
        if (next >= 0) next -= loopWidth;
      }

      x.set(next);
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [dir, active, x]);

  return (
    <section
      ref={sectionRef}
      className="w-full py-16 bg-black text-white overflow-hidden"
    >
      <motion.h2
        className="text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        My Skills
      </motion.h2>

      <div className="overflow-hidden">
        <motion.div
          ref={trackRef}
          style={{ x, whiteSpace: "nowrap" }}
          className="flex gap-12 text-6xl text-green-400"
        >
          {repeated.map((skill, i) => (
            <div
              key={i}
              className="flex flex-col items-center min-w-[120px] gap-2"
            >
              <span className="hover:scale-125 transition-transform duration-300">
                {skill.icon}
              </span>
              <p className="text-lg">{skill.name}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
