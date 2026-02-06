import React, { useState } from 'react'
import bg from '../assets/Robertgirl.jpg'
import { IoIosEye } from "react-icons/io";
import { FaEyeSlash } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { userDataContext } from '../context/UserContext';
import axios from 'axios';

function SignUp() {
  const [showpassword, setShowpassword] = useState(false);
  const { serverUrl,userData,setUserData } = useContext(userDataContext);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [password, setPassword] = useState("");
    const [loading,setLoading]=useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { name, email, password },
        { withCredentials: true }
      );
      setUserData(result.data);
      setLoading(false);
      navigate('/customize');
    } catch (error) {
      setUserData(null);
      setLoading(false);
      setErr(error?.response?.data?.message || "");
    }
  };

  return (
    <div
      className="w-full h-screen bg-cover bg-center flex justify-center items-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        className="w-[90%] max-w-[500px] h-[600px] bg-black/50 backdrop-blur rounded-xl shadow-lg shadow-black flex flex-col items-center justify-center gap-[20px] px-[20px]"
        onSubmit={handleSignUp}
      >
        <h1 className="text-white text-[30px] font-semibold mb-[30px]">
          Register to <span className="text-blue-400">virtual Assistant</span>
        </h1>

        <input
          type="text"
          placeholder="Enter your Name"
          className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter your Email"
          className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="w-full h-[60px] border-2 border-white bg-transparent text-white rounded-full text-[18px] relative">
          <input
            type={showpassword ? "text" : "password"}
            placeholder="password"
            className="w-full h-full rounded-full outline-none bg-transparent placeholder-gray-300 px-[20px] py-[10px]"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {!showpassword && (
            <IoIosEye
              className="absolute top-[18px] right-[20px] w-[20px] h-[25px] text-white cursor-pointer"
              onClick={() => setShowpassword(true)}
            />
          )}

          {showpassword && (
            <FaEyeSlash
              className="absolute top-[18px] right-[20px] w-[20px] h-[25px] text-white cursor-pointer"
              onClick={() => setShowpassword(false)}
            />
          )}
        </div>

        {err.length > 0 && <p className="text-red-500">*{err}</p>}

        <button className="min-w-[150px] h-[60px] mt-[30px] bg-white text-black text-[18px] font-semibold rounded-full disabled={loading}">
          {loading? "Loading...":"sign Up"}
        </button>

        <p
          className="text-white text-[18px] cursor-pointer"
          onClick={() => navigate('/signin')}
        >
          Already have an account ? <span className="text-blue-400">Sign In</span>
        </p>
      </form>
    </div>
  );
}

export default SignUp;
