import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const glowVarints = {
  initial: { scale: 1, filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" },
  hover: {
    scale: 1.2,
    filter: "drop-shadow(0 0 8px rgba(13,88,204,0.9)) drop-shadow(0 0 18px rgba(16,185,129,0.8))",
    transition: { type: "spring", stiffness: 300, damping: 15 }
  },
  tap: { scale: 0.95, transition: { duration: 0.08 } }
};

const socials = [
  { Icon: FaXTwitter, label: "X", href: "https://x.com/WahajAmir74" },
  { Icon: FaLinkedin, label: "Linkedin", href: "https://www.linkedin.com/in/wahaj-amir-4293a4384" },
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/wahaj478" },
  { Icon: MdEmail, label: "Email", href: "mailto:wahajamir74@gmail.com" }
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white py-20">
      <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-900/40 via-black to-blue-900/40 blur-2xl"></div>

      <div className="relative max-w-5xl mx-auto text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-semibold"
        >
          Muhammad Wahaj
        </motion.h1>

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "120px" }}
          transition={{ duration: 0.6 }}
          className="h-[3px] bg-gradient-to-r from-blue-400 to-green-400 mx-auto my-5 rounded-full"
        ></motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center gap-6 text-xl mb-6"
        >
          <div className='flex gap-5 lg:text-2xl sm:text-3xl md:text-3xl justify-center'>
            {socials.map(({ Icon, label, href }) => (
              <motion.a
                href={href}
                key={label}
                target='_blank'
                rel='noopener noreferrer'
                variants={glowVarints}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                className='text-gray-300'
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-300 sm:text-xl lg:text-sm italic mb-4"
        >
          "Success is when preparation meets opportunity."
        </motion.p>

        <p className="text-gray-400 sm:text-2xl lg:text-lg">
          © {new Date().getFullYear()} Muhammad Wahaj. All rights reserved.
        </p>
      </div>

      <div className="absolute animate-pulse duration-300 right-0 bottom-0 w-72 h-72 bg-gradient-to-tr from-blue-500/40 to-cyan-400/30 blur-2xl rounded-full"></div>
    </footer>
  );
}