
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import registerImg from "../../assets/registerImg.jpg";
import logo from "../../assets/logo.png";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";
import { useContext } from "react";
import { ContextAPIData } from "../../context/ContextData";
import { useEffect } from "react";

const Login = () => {
  const { fetchUser, loading, currentUser } = useContext(ContextAPIData)
  const [loginLoading, setLoginLoading] = useState(false);
  const navigate = useNavigate()
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });


  const InputChangeHandler = (e) => {
    const name = e.target.name
    const value = e.target.value

    setLoginData(() => ({
      ...loginData,
      [name]: value
    }));
  };

  async function loginSubmitHandler(e) {
    e.preventDefault();
    setLoginLoading(true)
    const { email, password } = loginData
    try {
      if (!email || !password) {
        toast.error("All field is required")
        return;
      }

      const mydata = {
        email: email,
        password: password,
        role: 'user'
      }

      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/login`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(mydata),
        credentials: 'include'
      })

      const data = await response.json()
      if (data.success) {
        await fetchUser()
        toast.success(data.success);
        navigate("/user/dashboard")
      } else {
        toast.error(data.error)
      }
    }
    catch (e) {
      toast.error("Server failed to register")
      console.error("Server failed to register: ", e.message)
    }
    finally {
      setLoginLoading(false)
    }
  };

  useEffect(() => {
    if (!loading && currentUser?.user) {
      if (currentUser?.role == "admin") {
        navigate("/admin/dashboard")
      }
      else if (currentUser?.role == "user") {
        navigate("/user/dashboard")
      }
    }
  }, [loading, currentUser?.user]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex justify-center items-center min-h-screen">
          Loading...
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="mt-10 md:mx-10">
        <div className="grid sm:grid-cols-2 lg:max-w-[80%] mx-auto">

          {/* Info section */}
          <div className="relative hidden min-h-full bg-cover bg-center sm:flex flex-col justify-between p-8 md:p-10 text-white" style={{ backgroundImage: `url(${registerImg})` }}>
            <div className="absolute inset-0 bg-[#172B40]/90"></div>

            <div className="relative z-10">
              <p className="text-sm font-semibold tracking-[3px] uppercase text-blue-200">Welcome Back to Nivaran</p>
              <h1 className="text-3xl md:text-4xl font-bold mt-5 leading-tight">Welcome Back!</h1>
              <p className="text-sm text-gray-200 leading-7 mt-5 max-w-md">
                Sign in to your Nivaran account and continue managing
                your support requests. Track issues, monitor progress
                and stay connected throughout the resolution process.
              </p>
            </div>
            <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-full mix-blend-multiply opacity-40">
              <img src={logo} alt="Nivaran Logo" className="w-[80rem]" />
            </div>

            <div className="relative z-10 mt-16">
              <div className="w-12 h-[2px] bg-blue-300 mb-5"></div>
              <h2 className="text-xl font-semibold">From Problems to Solutions.</h2>
              <p className="text-sm text-gray-300 mt-2">Nivaran — Your Network for Resolution & Assistance.</p>
            </div>
          </div>

          {/* Form section */}
          <div className="bg-white p-6 md:p-8 flex flex-col justify-center">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#55799C]">Welcome Back</p>
              <h2 className="text-3xl font-bold text-[#243447]">Login to Your Account</h2>
              <p className="text-sm text-gray-500 mt-1 leading-6">Enter your credentials below to access your Nivaran account.</p>
            </div>

            <form onSubmit={loginSubmitHandler} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#344054] mb-2">Email Address</label>
                <input value={loginData.email} onChange={InputChangeHandler} id="email" name="email" type="email" placeholder="Enter your email address" className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-[#547DA5] focus:ring-2 focus:ring-blue-50" />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-[#344054] mb-2">Password</label>
                <input value={loginData.password} onChange={InputChangeHandler} id="password" name="password" type="password" placeholder="Enter your password" className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-[#547DA5] focus:ring-2 focus:ring-blue-50" />
              </div>

              <div className="flex justify-end">
                <Link to="/forgot-password" className="text-sm text-[#244C76] font-semibold hover:underline">Forgot Password?</Link>
              </div>

              {/* Login Button */}
              <button type="submit" disabled={loginLoading} className="w-full bg-[#244C76] hover:bg-[#193B60] disabled:opacity-60 text-white py-3.5 rounded-md font-semibold text-sm transition">
                {loginLoading ? "Logging in..." : "Login"}
              </button>
            </form>

            {/* Register Link */}
            <p className="text-sm text-center text-gray-500 mt-7">
              Don't have an account?
              <Link to="/register" className="text-[#244C76] font-semibold ml-1 hover:underline">Create Account</Link>
            </p>

          </div>
        </div>
      </main>
    </>
  );
};

export default Login;
