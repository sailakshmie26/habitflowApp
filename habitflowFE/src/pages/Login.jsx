import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import {loginUser} from '../features/auth/authSlice'
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast"

const Login = () => {
  const [formdata, setFormdata] = useState({
    email:'',
    password:''
  })
  
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleInput = (e) => {
  const {name,value} = e.target
  setFormdata((prev) => ({...prev,[name]:value}))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await dispatch(loginUser(formdata)).unwrap();

        navigate("/dashboard");

      }catch(error){
       toast.error(error || "Incorrect email or password")
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:px-6 sm:py-10 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center max-w-6xl w-full">
      <div className="text-center md:text-left space-y-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
          Welcome back to
        <span className="text-purple-900"> Habit Flow.</span>
        </h1>
        <p className="text-gray-600 text-base sm:text-lg font-semibold">
          Continue your journey. Stay consistent. Stay unstoppable.
        </p>

        <div className="bg-white rounded-2xl shadow-lg p-5 max-w-xs mx-auto md:mx-0">
        <p className="italic text-gray-700 font-semibold">
          "We are what we repeatedly do. Excellence, then, is not an act but a habit."
        </p>
        <p className="mt-2 text-sm text-gray-500 font-semibold">— Arisotle</p>
        </div>

      </div>
      
       <form
       onSubmit={handleSubmit}
       action="" 
       className="w-full max-w-sm justify-self-center bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/50 p-5 sm:p-8 space-y-5 font-semibold"
       >
      
       <h2 className="text-2xl font-bold text-center text-purple-900">
        Login
       </h2>

        <input 
        onChange={handleInput}
        value={formdata.email}
        name="email"
        className="w-full max-w-sm justify-self-center bg-white/80 backdrop-blur-md rounded-3xl border border-white/50 p-5 sm:p-8 space-y-5 font-semibold focus:outline-none focus:ring-2 focus:ring-purple-400" 
        type="email" placeholder="Email"/>

        <input 
        onChange={handleInput}
        value={formdata.password}
        name="password"
        className="w-full p-3 border rounded-lg font-normal focus:outline-none focus:ring-2 focus:ring-purple-400" 
        type="password" placeholder="Password"/>
        
        <button
        type="submit"
        className="w-full bg-purple-400 hover:bg-purple-900 text-white font-semibold py-3 rounded-lg transition transform hover:scale-105">
        Login</button>

        <p className="text-center font-semibold">New User? <Link
        className="text-blue-600 hover:underline" to={'/register'}>
        Register Here</Link></p>
       </form>
        <div>
       </div> 
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Login;

