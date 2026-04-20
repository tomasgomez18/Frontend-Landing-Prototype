import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import "./WelcomeScreen.css";

export const WelcomeScreen = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Bloqueamos el scroll mientras se muestra la pantalla de carga
    document.body.style.overflow = "hidden";

    // Duración de la pantalla de carga (2.5 segundos)
    const timer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "unset"; // Devolvemos el scroll
    }, 2500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="welcome-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100vh" }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <motion.div
            className="welcome-logo-container"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <img src="/img/molca1.png" alt="Molca Desarrolladora" className="welcome-logo" />
            <motion.div 
              className="welcome-loader"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.8, ease: "easeInOut", delay: 0.2 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeScreen;