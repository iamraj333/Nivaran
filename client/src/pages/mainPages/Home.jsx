import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMessageSquare, FiClock, FiShield, FiUsers, FiPlusCircle, FiActivity, } from "react-icons/fi";
import { MdOutlineConfirmationNumber, MdOutlineTrackChanges, MdOutlineSupportAgent, MdArrowForward, MdCheckCircleOutline } from "react-icons/md";
import Navbar from "../../components/Navbar";
import { HashLink } from "react-router-hash-link";

const Home = () => {
    return (
        <>
            <Navbar />
            <div className="bg-[#FAFAF8] min-h-screen text-[#263445]">

                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="text-sm font-semibold tracking-widest uppercase text-[#55799C] mb-5">A Better Way to Manage Support</p>
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight text-[#243447]">
                            Every issue deserves a <span className="text-[#547DA5]">solution.</span>
                        </h1>
                        <p className="mt-6 text-gray-600 leading-8 text-base max-w-lg">
                            Nivaran makes support management simple. Raise support tickets, keep track of your requests and manage issues through one organized platform.
                        </p>
                        <div className="flex flex-wrap gap-4 mt-8">
                            <Link to="/register" className="bg-[#244C76] text-white px-7 py-3.5 rounded-md text-sm font-semibold hover:bg-[#193B60] transition group">
                                Get Started <MdArrowForward className="inline ml-2 group-hover:translate-x-1 transition-all duration-300" size={18} />
                            </Link>
                            <HashLink smooth to="/#howItWorks" className="border border-gray-300 text-[#344054] px-7 py-3.5 rounded-md text-sm font-semibold hover:bg-white transition">
                                How It Works
                            </HashLink>
                        </div>
                        <div className="flex items-center gap-5 mt-9 text-sm text-gray-500">
                            <span className="flex items-center gap-2"><MdCheckCircleOutline className="text-[#547DA5]" size={19} /> Easy to use</span>
                            <span className="flex items-center gap-2"><MdCheckCircleOutline className="text-[#547DA5]" size={19} /> Organized support</span>
                        </div>
                    </div>

                    <div className="bg-white border border-[#E8E8E3] rounded-xl p-6 md:p-8 shadow-sm">
                        <div className="flex justify-between items-center border-b border-gray-100 pb-5">
                            <div>
                                <h2 className="font-bold text-lg text-[#243447]">Support Center</h2>
                                <p className="text-sm text-gray-500 mt-1">Your support, organized.</p>
                            </div>
                            <MdOutlineSupportAgent size={32} className="text-[#547DA5]" />
                        </div>
                        <div className="mt-7">
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Getting started</p>
                            <h3 className="text-xl font-bold mt-2">How can we help you?</h3>
                            <p className="text-sm text-gray-500 mt-2 leading-6">Choose an action to get started with your support request.</p>
                        </div>
                        <div className="mt-7 space-y-4">
                            <Link to={"/ticket/create"} className="flex items-center gap-4 p-4 border border-gray-100 rounded-lg hover:border-[#B7C9D9] transition">
                                <div className="bg-[#EEF3F8] p-3 rounded-lg text-[#41688F]"><MdOutlineConfirmationNumber size={24} /></div>
                                <div>
                                    <h4 className="font-semibold text-sm">Create a Ticket</h4>
                                    <p className="text-xs text-gray-500 mt-1">Submit a new support request.</p>
                                </div>
                                <MdArrowForward className="ml-auto text-gray-400" size={20} />
                            </Link>
                            <HashLink smooth to={"/user/dashboard/#tickets"} className="flex items-center gap-4 p-4 border border-gray-100 rounded-lg hover:border-[#B7C9D9] transition">
                                <div className="bg-[#EEF3F8] p-3 rounded-lg text-[#41688F]"><MdOutlineTrackChanges size={24} /></div>
                                <div>
                                    <h4 className="font-semibold text-sm">Track Your Ticket</h4>
                                    <p className="text-xs text-gray-500 mt-1">Check the progress of your requests.</p>
                                </div>
                                <MdArrowForward className="ml-auto text-gray-400" size={20} />
                            </HashLink>
                        </div>
                        <div className="mt-7 pt-5 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-500">
                            <MdCheckCircleOutline className="text-green-600" size={19} />
                            Simple and structured support management
                        </div>
                    </div>
                </section>

                {/* Nivaran about */}
                <section id="about" className="bg-white py-20">
                    <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-14 items-center">

                        <div className="bg-white border border-gray-200 rounded-xl p-8 md:p-10 relative overflow-hidden">
                            <h3 className="text-xl font-bold text-[#243447]">
                                What Nivaran Stands For
                            </h3>
                            <div className="mt-8 space-y-7">
                                <div>
                                    <h4 className="font-semibold text-[#244C76]">NI – Network Integration</h4>
                                    <p className="text-sm text-gray-500 leading-7 mt-2">
                                        Connecting users and administrators through one unified support platform.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="font-semibold text-[#244C76]">VA – Virtual Assistance</h4>
                                    <p className="text-sm text-gray-500 leading-7 mt-2">
                                        Providing a simple digital space to raise requests and manage support needs.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="font-semibold text-[#244C76]">RAN – Resolution & Assistance Network</h4>
                                    <p className="text-sm text-gray-500 leading-7 mt-2">
                                        Bringing every support request closer to an organized and effective resolution.
                                    </p>
                                </div>
                            </div>
                            <div className="w-50 h-50 rounded-full bg-[#244C76] absolute right-[-90px] bottom-[-90px]"></div>
                        </div>
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-widest text-[#55799C]">
                                About Nivaran
                            </p>
                            <h2 className="text-3xl md:text-4xl font-bold text-[#243447] mt-4 leading-tight">
                                Nivaran — Every problem deserves a resolution.
                            </h2>
                            <p className="text-gray-600 leading-8 mt-6">
                                Nivaran, meaning "Resolution", is a support ticket management
                                platform designed to make handling issues simpler, faster
                                and more organized. It provides a structured way for users
                                to raise support requests and track their progress.
                            </p>
                            <p className="text-gray-600 leading-8 mt-4">
                                Our goal is to bring users and administrators together
                                through a transparent support process, where every request
                                is recorded, managed and guided towards resolution.
                            </p>
                            <p className="text-[#244C76] font-semibold mt-6">
                                Nivaran — From problems to solutions.
                            </p>
                        </div>

                    </div>
                </section>


                {/* How It Works */}
                <section id="howItWorks" className="max-w-7xl mx-auto px-6 md:px-12 py-20">
                    <div className="text-center max-w-2xl mx-auto">
                        <p className="text-sm font-semibold tracking-widest uppercase text-[#55799C]">Simple Process</p>
                        <h2 className="text-3xl md:text-4xl font-bold mt-4">How Nivaran Works</h2>
                        <p className="text-gray-500 mt-4 leading-7">Get support through three simple steps.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-10 mt-14">
                        <div>
                            <p className="text-4xl font-bold text-[#A9BDCE]">01</p>
                            <h3 className="font-bold text-lg mt-4">Create an Account</h3>
                            <p className="text-sm text-gray-500 leading-7 mt-3">Register to access the support ticket system.</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-[#A9BDCE]">02</p>
                            <h3 className="font-bold text-lg mt-4">Raise a Ticket</h3>
                            <p className="text-sm text-gray-500 leading-7 mt-3">Explain your issue and select its priority.</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-[#A9BDCE]">03</p>
                            <h3 className="font-bold text-lg mt-4">Track Resolution</h3>
                            <p className="text-sm text-gray-500 leading-7 mt-3">Follow the progress of your support request.</p>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-white border-t border-gray-200 py-7">
                    <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="font-bold text-[#244C76] text-lg">Nivaran</p>
                        <p className="text-sm text-gray-500">© {new Date().getFullYear()} Nivaran. All rights reserved.</p>
                        <div className="flex gap-5 text-sm text-gray-500">
                            <HashLink smooth to="/#about" className="hover:text-[#244C76]">About</HashLink>
                            <Link to="/login" className="hover:text-[#244C76]">Login</Link>
                            <Link to="/register" className="hover:text-[#244C76]">Register</Link>
                        </div>
                    </div>
                </footer>

            </div>
        </>
    );
};

export default Home;
