import React from "react";
import { motion } from "motion/react";
import { RiRobot3Line } from "react-icons/ri";
import { HiOutlineSparkles } from "react-icons/hi2";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/firebase";
import axios from "axios";
import { ServerUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

const Auth = (isModel = false) => {
  const dispatch = useDispatch();
  const handleGoogleAuth = async () => {
    try {
      const response = await signInWithPopup(auth, provider);

      const { displayName, email } = response.user;
      const result = await axios.post(
        ServerUrl + "/api/auth/google",
        { name: displayName, email },
        { withCredentials: true },
      );

      dispatch(setUserData(result.data));
    } catch (error) {
      console.log(error);
      dispatch(setUserData(null));
    }
  };
  return (
    <div
      className={`w-full ${isModel ? "py-4" : "min-h-screen bg-[#f3f3f3] flex items-center justify-center px-6 py-20"}`}
    >
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.05 }}
        className={`w-full ${isModel ? "max-w-md p-8 rounded-3xl" : " max-w-lg p-12 rounded-[32px]"}  bg-white shadow-2xl border border-gray-200 `}
      >
        <div className="flex justify-center items-center mb-6 gap-3">
          <div className="bg-black text-white p-2 rounded-lg">
            <RiRobot3Line size={18} />
          </div>
          <h2 className="font-semibold text-lg">InterviewMentor.AI</h2>
        </div>
        <h1 className="font-semibold text-center text-2xl md:text-3xl mb-4 leading-snug">
          Continue With{" "}
          <span className="inline-flex rounded-full items-center gap-2 text-green-600 bg-green-100 py-1 px-3">
            <HiOutlineSparkles size={16} /> AI Smart Interview
          </span>
        </h1>
        <p className="text-gray-500 text-sm text-center md:text-base leading-relaxed">
          Sign in to start AI-powered mock interviews, track your progress, and
          unlock details performance insight.
        </p>
        <motion.button
          onClick={handleGoogleAuth}
          whileHover={{ scale: 0.9, opacity: 1.03 }}
          whileTap={{ scale: 1, opacity: 0.9 }}
          className="rounded-full w-full bg-black text-white flex justify-center items-center gap-3 py-3 shadow-md"
        >
          <FcGoogle size={16} />
          Continue with Google
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Auth;
