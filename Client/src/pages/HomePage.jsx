import React from 'react'
import chatbg from "../assets/chatbg.jpg"
import { motion } from "framer-motion";
import {useNavigate} from "react-router-dom"
import LoginPage from "../pages/LoginPage"

const HomePage = () => {
const navigate = useNavigate()

  return (
    <div className="relative">
      <img src={chatbg} className="w-full h-screen object-cover" alt="Chat Background" />

      {/* Buttons Wrapper */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-10">

        {/* Continue with Login */}
        <motion.button
        onClick={() =>(navigate("/LoginPage"))}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="px-[100px] py-3 text-xl font-semibold rounded-md 
          
                    
                     text-[#4f46e5] cursor-pointer hover:scale-90 shadow-lg shadow-cyan-900/40 border border-white/20
                      
                     active:scale-95 transition-all duration-300"
        >
          Continue with Login
        </motion.button>

        {/* Google Login */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="px-[95px] flex items-center gap-2 py-3 text-xl font-semibold rounded-md 
                    
                     text-[#2563eb] hover:scale-90 cursor-pointer shadow-lg shadow-cyan-900/40 border border-white/20
                      
                     active:scale-95 transition-all duration-300"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Login with Google
        </motion.button>

      </div>
    </div>
  )
}

export default HomePage
