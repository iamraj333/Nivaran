import React, { useState } from 'react'
import Navbar from '../../components/Navbar'
import registerImg from '../../assets/registerImg.jpg'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { toast } from 'react-toastify'
import { useContext } from 'react'
import { ContextAPIData } from '../../context/ContextData'
import { useEffect } from 'react'

function Register() {
    const { fetchUser, loading, currentUser } = useContext(ContextAPIData)
    const navigate = useNavigate()
    const [registerLoading, setRegisterLoading] = useState(false)
    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    function InputChangeHandler(e) {
        const name = e.target.name
        const value = e.target.value
        setRegisterData({
            ...registerData,
            [name]: value
        })
    }

    async function registerSubmitHandler(e) {
        e.preventDefault()
        setRegisterLoading(true)
        const { name, email, password, confirmPassword } = registerData
        try {
            if (name.trim().length < 3) {
                toast.error("name should be at least 3 characters")
                setRegisterLoading(false)
                return;
            }
            if (!email) {
                toast.error("email is required")
                setRegisterLoading(false)
                return;
            }
            if (!password) {
                toast.error("password is required")
                setRegisterLoading(false)
                return;
            }
            if (password.trim() !== confirmPassword.trim()) {
                toast.error("Confirm password is not matched")
                setRegisterLoading(false)
                return;
            }

            const mydata = {
                name: name,
                email: email,
                password: password
            }

            const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(mydata)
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
            setRegisterLoading(false)
        }
    }

    useEffect(() => {
        if (!loading && currentUser?.user) {
            if(currentUser?.role=="admin"){
                navigate("/admin/dashboard")
            }
            else if(currentUser?.role=="user"){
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
            <main className='mt-10 md:mx-10'>
                <div className='grid sm:grid-cols-2 lg:max-w-[80%] mx-auto'>
                    {/* Info section */}
                    <div className="relative hidden min-h-full bg-cover bg-center sm:flex flex-col justify-between p-8 md:p-10 text-white" style={{ backgroundImage: `url(${registerImg})` }}>
                        <div className="absolute inset-0 bg-[#172B40]/90"></div>

                        <div className="relative z-10">
                            <p className="text-sm font-semibold tracking-[3px] uppercase text-blue-200">Welcome to Nivaran</p>
                            <h1 className="text-3xl md:text-4xl font-bold mt-5 leading-tight">Create Your Account</h1>

                            <p className="text-sm text-gray-200 leading-7 mt-5 max-w-md">
                                Join Nivaran and experience a simpler way to manage support requests.
                                Raise issues, track progress and stay connected throughout the
                                resolution process.
                            </p>
                        </div>

                        <div className='absolute top-[50%] left-[50%] -translate-x-[50%] and -translate-y-[50%] w-full mix-blend-multiply opacity-40'>
                            <img src={logo} alt="" className='w-[80rem]' />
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
                            <p className="text-sm font-semibold uppercase tracking-widest text-[#55799C]">Get Started</p>
                            <h2 className="text-3xl font-bold text-[#243447]">Create an Account</h2>
                            <p className="text-sm text-gray-500 mt-1 leading-6">Enter your details below to create your Nivaran account.</p>
                        </div>

                        <form onSubmit={registerSubmitHandler} className="space-y-5">

                            <div>
                                <label htmlFor="name" className="block text-sm font-semibold text-[#344054] mb-2">Full Name</label>
                                <input value={registerData.name} onChange={(e) => InputChangeHandler(e)} id='name' name='name' type="text" placeholder="Enter your full name" className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-[#547DA5] focus:ring-2 focus:ring-blue-50" />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-[#344054] mb-2">Email Address</label>
                                <input value={registerData.email} onChange={(e) => InputChangeHandler(e)} id='email' name='email' type="email" placeholder="Enter your email address" className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-[#547DA5] focus:ring-2 focus:ring-blue-50" />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-[#344054] mb-2">Password</label>
                                <input value={registerData.password} onChange={(e) => InputChangeHandler(e)} id='password' name='password' type="password" placeholder="Create a password" className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-[#547DA5] focus:ring-2 focus:ring-blue-50" />
                            </div>

                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-[#344054] mb-2">Confirm Password</label>
                                <input value={registerData.confirmPassword} onChange={(e) => InputChangeHandler(e)} id='confirmPassword' name='confirmPassword' type="password" placeholder="Confirm your password" className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-[#547DA5] focus:ring-2 focus:ring-blue-50" />
                            </div>

                            <button type="submit" disabled={registerLoading} className="cursor-pointer w-full bg-[#244C76] hover:bg-[#193B60] text-white py-3.5 rounded-md font-semibold text-sm transition disabled:opacity-40">
                                {registerLoading ? "Creating..." : "Create Account"}
                            </button>

                        </form>

                        <p className="text-sm text-center text-gray-500 mt-7">
                            Already have an account?
                            <Link to="/login" className="text-[#244C76] font-semibold ml-1 hover:underline">Login</Link>
                        </p>

                    </div>

                </div>
            </main>
        </>
    )
}

export default Register