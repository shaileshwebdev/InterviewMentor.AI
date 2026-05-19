import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "motion/react";
import { BsRobot, BsCoin } from "react-icons/bs";
import { HiOutlineLogout } from "react-icons/hi";
import { FaUserAstronaut } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ServerUrl } from "../App";
import { setUserData } from "../redux/userSlice";
import AuthModel from "./AuthModel";

const Navbar = () => {
  const { userData } = useSelector((state) => state.user);
  const [showCreditPopUp, setShowCreditPopUp] = useState(false);
  const [showUserPopUp, setShowUserPopUp] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogout = async () => {
    try {
      await axios.get(ServerUrl + "/api/auth/logout", {
        withCredentials: true,
      });
      dispatch(setUserData(null));
      setShowCreditPopUp(false);
      setShowUserPopUp(false);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="bg-[#f3f3f3] flex justify-center px-4 pt-6">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-6xl rounded-[24px] bg-white shadow-sm border flex justify-between items-center relative border-gray-200 px-8 py-4"
      >
        <div className="flex gap-3 items-center cursor-pointer">
          <div className="bg-black text-white p-2 rounded-lg">
            <BsRobot size={18} />
          </div>
          <h1 className="font-semibold hidden md:block text-lg">
            InterviewMentor.AI
          </h1>
        </div>
        <div className="flex gap-6 relative items-center">
          <div className="relative">
            <button
              onClick={() => {
                {
                  if (!userData) {
                    setShowAuth(true);
                    return;
                  }
                  setShowCreditPopUp(!showCreditPopUp);
                  setShowUserPopUp(false);
                }
              }}
              className=" flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-md hover:bg-gray-200 transition"
            >
              <BsCoin size={20} />
              {userData?.credits}
            </button>
            {showCreditPopUp && (
              <div className="absolute right-[-50px] mt-3 w-64 shadow-xl border border-gray-200 rounded p-5 z-50">
                <p className="text-sm text-gray-600 mb-4">
                  Need more credits to continue interviews?
                </p>
                <button
                  onClick={() => navigate("/pricing")}
                  className="bg-black w-full text-white py-2 rounded-lg text-sm"
                >
                  Buy More Credits
                </button>
              </div>
            )}
          </div>
          <div className="relative">
            <button
              onClick={() => {
                if (!userData) {
                  setShowAuth(true);
                  return;
                }
                setShowUserPopUp(!showUserPopUp);
                setShowCreditPopUp(false);
              }}
              className=" flex items-center justify-center font-semibold h-9 w-9 bg-black text-white rounded-full"
            >
              {userData ? (
                userData?.name.slice(0, 1).toUpperCase()
              ) : (
                <FaUserAstronaut />
              )}
            </button>
            {showUserPopUp && (
              <div className="absolute bg-white shadow-xl border-gray-200 rounded-xl right-0 mt-3 w-48 border p-4 z-50">
                <p className="text-md text-blue-500 font-medium mb-1">
                  {" "}
                  {userData?.name.toUpperCase()}
                </p>
                <button
                  onClick={() => navigate("/history")}
                  className="w-full text-left text-sm py-2 hover:text-black text-gray-600"
                >
                  Interview History
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left text-sm flex items-center gap-2 text-red-500"
                >
                  <HiOutlineLogout size={16} />
                  logout
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
      {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}
    </div>
  );
};

export default Navbar;
