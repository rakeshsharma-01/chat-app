import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { ScaleLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import logo from "../assets/hub.svg"
import HomePage from "./HomePage"

// Text animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const WelcomePage = () => {
  const navigate = useNavigate();

  // Auto redirect after 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/HomePage"); // change route according to your app
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-center">
      {/* Logo (optional) */}
      <motion.img
        src={logo} // replace with your logo
        alt="App Logo"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-[300px] h-[150px]  object-cover  mx-1.5"
      />

      {/* Staggered Text */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex gap-4 text-5xl font-bold text-slate-300"
      >
        <motion.p variants={item}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay:0.5 }}
        >Welcome</motion.p>
        <motion.p variants={item}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="text-indigo-400">
          HelloHub
        </motion.p>
      </motion.div>

      {/* Loader Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="flex flex-col items-center justify-center mt-10"
      >
        <p className="text-lg mb-4 text-slate-200 animate-pulse">
          loading...
        </p>
        <ScaleLoader color="#cbd5e1" height={45} width={8} speedMultiplier={0.8} />
      </motion.div>
    </div>
  );
};

export default WelcomePage;
