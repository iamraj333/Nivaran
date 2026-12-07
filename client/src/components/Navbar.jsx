
import React, { useState, useContext } from "react";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { MdMenu, MdClose } from "react-icons/md";
import { HashLink } from "react-router-hash-link";
import { ContextAPIData } from "../context/ContextData";
import { FaUser, FaTachometerAlt, FaTicketAlt, FaSignOutAlt, FaChevronDown } from "react-icons/fa";

function Navbar() {
    const { currentUser, logout, loading } = useContext(ContextAPIData)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(false)
    const [mobileAccountOpen, setMobileAccountOpen] = useState(false)
    const navigate = useNavigate()

    async function logoutHandler() {
        await logout()
        setIsOpen(false)
        setMobileMenuOpen(false)
        setMobileAccountOpen(false)
        navigate("/login");
    }

    return (
        <nav className="relative bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto h-20 px-2 flex justify-between items-center">

                {/* Nivaran Logo */}
                <Link to="/" className="flex items-center gap-3 outline-none">
                    <img src={logo} alt="NivaranLogo" className="w-12 h-12" />
                    <div>
                        <h1 className="text-lg sm:text-2xl font-bold text-[#244c76] tracking-tight">Nivaran</h1>
                        <p className="text-[10px] sm:text-[11px] text-gray-500 tracking-wide">Support Management</p>
                    </div>
                </Link>

                {/* Navigation Visible only for big screen */}
                <div className="hidden md:flex items-center gap-10">
                    <HashLink smooth to="/" className="text-sm py-2 transition text-gray-600 hover:text-[#244C76]">Home</HashLink>
                    <HashLink smooth to="/#about" className="text-sm py-2 transition text-gray-600 hover:text-[#244C76]">About</HashLink>
                    <HashLink smooth to="/#howItWorks" className="text-sm py-2 transition text-gray-600 hover:text-[#244C76]">How It Works</HashLink>
                </div>

                {/* Desktop User Dropdown */}
                {!loading && (
                    currentUser?.user ? (
                        <div className="relative hidden md:block">
                            <div onClick={() => setIsOpen(!isOpen)} className="flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 p-2 hover:bg-gray-50">
                                <FaUser className="text-gray-600" size={18} />
                                <FaChevronDown className={`text-gray-500 text-xs transition-transform ${isOpen ? "rotate-180" : ""}`} />
                            </div>
                            {isOpen && (
                                <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-lg border border-gray-100 bg-white py-2 shadow-lg">
                                    <div className="border-b border-gray-100 px-4 py-3">
                                        <p className="text-sm font-semibold text-gray-800">{currentUser.user.name}</p>
                                        <p className="text-xs text-gray-500">{currentUser.user.email}</p>
                                    </div>
                                    <Link to={currentUser.role === "admin" ? "/admin/dashboard" : "/user/dashboard"} onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100">
                                        <FaTachometerAlt /> Dashboard
                                    </Link>
                                    <HashLink smooth to={currentUser.role === "admin" ? "/admin/tickets" : "/user/dashboard/#tickets"} onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100">
                                        <FaTicketAlt /> View Ticket
                                    </HashLink>
                                    <div className="my-1 border-t border-gray-100"></div>
                                    <button onClick={logoutHandler} className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                                        <FaSignOutAlt /> Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="hidden md:flex items-center gap-6">
                            <Link to="/login" className="text-sm font-semibold text-[#344054] hover:text-[#244C76]">Login</Link>
                            <Link to="/register" className="bg-[#244C76] hover:bg-[#193B60] text-white text-sm font-semibold px-6 py-3 rounded-md transition">Get Started</Link>
                        </div>
                    )
                )}

                {/* Menu Button for small screens */}
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-[#243447]">
                    {mobileMenuOpen ? (<MdClose className="text-2xl sm:text-3xl" />) : (<MdMenu className="text-2xl sm:text-3xl" />)}
                </button>
            </div>

            {/* Small screen Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white border-t border-gray-100 shadow-md px-6 py-6 z-50">
                    <div className="flex flex-col gap-5">
                        <HashLink smooth to="/" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-700">
                            Home
                        </HashLink>
                        <HashLink smooth to="/#about" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-700">
                            About
                        </HashLink>
                        <HashLink smooth to="/#howItWorks" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-gray-700">
                            How It Works
                        </HashLink>
                        <hr className="border-gray-100" />
                        {!loading && (
                            currentUser?.user ? (
                                <div>
                                    <div onClick={() => setMobileAccountOpen(!mobileAccountOpen)} className="flex cursor-pointer items-center justify-between text-sm font-medium text-gray-700">
                                        <div className="flex items-center gap-2">
                                            <FaUser /> My Account
                                        </div>
                                        <FaChevronDown className={`transition-transform ${mobileAccountOpen ? "rotate-180" : ""}`} />
                                    </div>
                                    {mobileAccountOpen && (
                                        <div className="flex flex-col gap-4 mt-4 pl-4">
                                            <Link to={currentUser.role === "admin" ? "/admin/dashboard" : "/user/dashboard"} onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-sm text-gray-700">
                                                <FaTachometerAlt /> Dashboard
                                            </Link>
                                            <HashLink smooth to={currentUser.role === "admin" ? "/admin/tickets" : "/user/dashboard/#tickets"} onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-sm text-gray-700">
                                                <FaTicketAlt /> View Ticket
                                            </HashLink>
                                            <button onClick={logoutHandler} className="flex items-center gap-2 text-sm text-red-600">
                                                <FaSignOutAlt /> Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex gap-2 justify-between items-center">
                                    <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-sm px-3 py-3 font-semibold text-gray-700">
                                        Login
                                    </Link>
                                    <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="text-center px-3 bg-[#244C76] text-white py-3 rounded-md text-sm font-semibold">
                                        Get Started
                                    </Link>
                                </div>
                            )
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
