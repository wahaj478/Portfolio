import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import React, { useEffect, useState } from "react";

function OverlayMenu({ isOpen, onClose }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const origin = isMobile ? "95% 8%" : "50% 8%";

  const menuItems = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-[9999] px-6"
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ background: "rgba(0,0,0,0.96)" }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 sm:top-6 sm:right-6 
            text-white text-2xl sm:text-3xl md:text-4xl cursor-pointer"
          >
            <FiX />
          </button>

          {/* Menu Links */}
          <ul className="space-y-5 sm:space-y-6 md:space-y-8 text-center">
            {menuItems.map((item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.1 }}
              >
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={onClose}
                  className="
                  text-2xl sm:text-7xl lg:text-5xl
                  font-semibold text-white
                  hover:text-pink-400
                  transition-colors duration-300
                  "
                >
                  {item}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default OverlayMenu;