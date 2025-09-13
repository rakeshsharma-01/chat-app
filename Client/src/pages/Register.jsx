import React from 'react'
import { Link } from 'react-router-dom'
import Lottie from "lottie-react";
import chatbg from "../assets/chatbg.jpg"
import RgisterAnimation from "../assets/register.json";
import { useNavigate } from 'react-router-dom';
import LoginPage from './LoginPage';


const Register = () => {

const navigate = useNavigate()

  return (
     <div className="relative">
             <img src={chatbg} className="w-full h-screen object-cover" alt="Chat Background" />
             <div className=' absolute top-[70px] left-[320px] flex justify-center'>
          <div className="md:w-[900px]  w-[360px] h-auto mt-10  p-8 space-y-3 rounded-xl border backdrop-blur-sm bg-white/10 border-white/20 shadow-2xl  ">
            
            <div className='flex justify-around gap-6'>
            <div className='flex justify-center items-center'>
         <Lottie
              animationData={RgisterAnimation}
              loop={true}
              className="w-96 h-80 mx-auto"
            />
            </div>
            {/* <p className=' absolute w-px h-[350px] bg-[#0ea5e9]'></p> */}
            <div className='ml-8'>
              <h1 className="text-2xl mb-2 font-bold text-center text-white">Register</h1>
            <form noValidate  className="space-y-6 
            
    ">

       <div className="space-y-1 text-sm">
                <label htmlFor="Fullname" className="block text-neutral-200">Fullname</label>
                <input
                  type="text"
                   name="Fullname"
                  // value={formData.email}
                  // onChange={handlechange}
                  id="Fullname"
                  placeholder="Type your email"
                  className="w-full px-4 py-3 bg-transparent text-neutral-100 border border-neutral-100 rounded-xl placeholder:text-neutral-300 focus:ring-1 focus:ring-sky-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1 text-sm">
                <label htmlFor="email" className="block text-neutral-200">Email</label>
                <input
                  type="email"
                   name="email"
                  // value={formData.email}
                  // onChange={handlechange}
                  id="email"
                  placeholder="Type your email"
                  className="w-full px-4 py-3 bg-transparent text-neutral-100 border border-neutral-100 rounded-xl placeholder:text-neutral-300 focus:ring-1 focus:ring-sky-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1 text-sm">
                <label htmlFor="password" className="block text-neutral-200">Password</label>
                <input
                  type="password"
                  // name="password"
                  // id="password"
                   placeholder="Password"
                  // value={formData.password}
                  // onChange={handlechange}
                  className="w-full px-4 py-3 placeholder:text-neutral-200 text-neutral-200 rounded-xl border border-neutral-100 focus:ring-1 focus:ring-sky-500 focus:outline-none bg-transparent"
                />
                <div className="flex justify-end text-xs font-bold text-neutral-300">
                  <a href="#" className='mt-3'>Forgot Password?</a>
                </div>
              </div>
              <button className="w-full py-3 font-semibold text-white rounded-xl bg-gradient-to-r from-pink-500 to-sky-500 hover:from-sky-500 hover:to-pink-500 transition duration-500 shadow-lg">Sign Up</button>
            </form>
    
            <p className="  text-center sm:px-6 text-neutral-200 mt-6">Already have an account?
              <Link
                 to="/LoginPage"
                className=" text-white px-4 py-1 rounded-xl ml-2 border hover:text-neutral-400 transition duration-200 border-neutral-600"
              >
                Sign In
              </Link>
                
            </p>
            {/* <small className="capitalize flex justify-items-center items-center ml-36 mt-7 text-neutral-200 ">or login with</small>
            <div className=' justify-items-center items-center'>
            <button 
         className="w-[250px] flex mt-6 relative justify-center items-center gap-2 py-2 text-neutral-500 hover:text-neutral-200 transition duration-150 rounded-md border border-neutral-400">Login with Google 
         <div className='absolute inset-x-0 -bottom-0 w-full h-px bg-gradient-to-r from-transparent to via-red-500 to-transparent'></div>
          </button> */}
    
            {/* </div> */}
    </div>
            </div>
          </div>
        </div>
        </div>
  )
}

export default Register
