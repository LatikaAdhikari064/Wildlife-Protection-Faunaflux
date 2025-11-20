import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import photo1 from "../assets/images/Home1.png";
import photo2 from "../assets/images/Home2.png";
import photo3 from "../assets/images/Home3.png";
import { Link } from "react-router-dom";

export default function Hero() {
  const images = [photo1, photo2, photo3];
  const [currentImage, setCurrentImage] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <AnimatePresence>
        <motion.img
          key={currentImage}
          src={images[currentImage]}
          alt="FaunaFlux Hero"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
        />
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2E2B28]/70 via-[#2E2B28]/40 to-[#2E2B28]/70"></div>

      {/* Text + Button */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.h1
          className="text-5xl md:text-6xl font-bold text-[#F5F3EF] drop-shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Protect. Preserve. Prosper.
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-100 mt-4 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          Join FaunaFlux in safeguarding biodiversity and understanding the
          impact of climate change on wildlife.
        </motion.p>

        {/* 🌟 CONDITIONAL BUTTON */}
        <Link to={isLoggedIn ? "/report" : "/login"}>
          <motion.button
            className="mt-8 px-6 py-3 rounded-full font-semibold hover:shadow-xl transition-all duration-300
            bg-[#A47148] hover:bg-[#8C5B3E] text-white
            shadow-[0_4px_15px_rgba(164,113,72,0.4)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isLoggedIn ? "Report Sighting" : "Get Started"}
          </motion.button>
        </Link>
      </div>
    </section>
  );
}
