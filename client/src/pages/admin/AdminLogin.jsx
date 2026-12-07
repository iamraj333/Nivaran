
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import registerImg from "../../assets/registerImg.jpg";
import logo from "../../assets/logo.png";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";
import { ContextAPIData } from "../../context/ContextData";

const AdminLogin = () => {
    const { fetchUser, loading, currentUser } = useContext(ContextAPIData)
    const [loginData, setLoginData] = useState({ email: "", password: "" });
    const [loginLoading, setLoginLoading] = useState(false);
    const navigate = useNavigate()

    const InputChangeHandler = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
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
                role: 'admin'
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
                    <div className="relative hidden min-h-full bg-cover bg-center sm:flex flex-col justify-between p-8 md:p-10 text-white" style={{ backgroundImage: `url(${registerImg})` }}>
                        <div className="absolute inset-0 bg-[#172B40]/90"></div>
                        <div className="relative z-10">
                            <p className="text-sm font-semibold tracking-[3px] uppercase text-blue-200">Nivaran Administration</p>
                            <h1 className="text-3xl md:text-4xl font-bold mt-5 leading-tight">Welcome, Administrator!</h1>
                            <p className="text-sm text-gray-200 leading-7 mt-5 max-w-md">
                                Access your Nivaran administration dashboard to manage users, oversee support requests, monitor complaints, and ensure smooth resolution of reported issues.
                            </p>
                        </div>
                        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-full mix-blend-multiply opacity-40">
                            <img src={logo} alt="Nivaran Logo" className="w-[80rem]" />
                        </div>
                        <div className="relative z-10 mt-16">
                            <div className="w-12 h-[2px] bg-blue-300 mb-5"></div>
                            <h2 className="text-xl font-semibold">Manage. Monitor. Resolve.</h2>
                            <p className="text-sm text-gray-300 mt-2">Nivaran — Your Network for Resolution & Assistance.</p>
                        </div>
                    </div>

                    <div className="bg-white p-6 md:p-8 flex flex-col justify-center">
                        <div className="mb-8">
                            <p className="text-sm font-semibold uppercase tracking-widest text-[#55799C]">Admin Portal</p>
                            <h2 className="text-3xl font-bold text-[#243447]">Administrator Login</h2>
                            <p className="text-sm text-gray-500 mt-1 leading-6">Enter your administrator credentials to access the Nivaran dashboard.</p>
                        </div>

                        <form onSubmit={loginSubmitHandler} className="space-y-5">
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-[#344054] mb-2">Admin Email Address</label>
                                <input value={loginData.email} onChange={InputChangeHandler} id="email" name="email" type="email" required placeholder="Enter your admin email" className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-[#547DA5] focus:ring-2 focus:ring-blue-50" />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-[#344054] mb-2">Password</label>
                                <input value={loginData.password} onChange={InputChangeHandler} id="password" name="password" type="password" required placeholder="Enter your admin password" className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-[#547DA5] focus:ring-2 focus:ring-blue-50" />
                            </div>

                            <button type="submit" disabled={loginLoading} className="w-full bg-[#244C76] hover:bg-[#193B60] disabled:opacity-60 text-white py-3.5 rounded-md font-semibold text-sm transition">
                                {loginLoading ? "Logging in..." : "Admin Login"}
                            </button>
                        </form>

                        <p className="text-sm text-center text-gray-500 mt-7">
                            Not an administrator?
                            <Link to="/login" className="text-[#244C76] font-semibold ml-1 hover:underline">User Login</Link>
                        </p>
                        <p className="text-xs text-gray-400 text-center mt-6 leading-5">Authorized administrators only. Your access is protected by Nivaran security systems.</p>
                    </div>
                </div>
            </main>
        </>
    );
};

export default AdminLogin;
