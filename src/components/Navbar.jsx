import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaHome, FaBookOpen, FaEnvelope, FaSignOutAlt, FaSearch } from 'react-icons/fa'
import { useAuth } from './AuthContext' // Make sure you have this context

const navLinks = [
    {
        to: '/',
        label: 'Home',
        icon: <FaHome className="inline mr-1" />,
        color: 'from-pink-500 via-blue-500 to-green-400',
        hover: 'group-hover:text-pink-400'
    },
    {
        to: '/all-courses',
        label: 'Course',
        icon: <FaBookOpen className="inline mr-1" />,
        color: 'from-blue-500 via-purple-500 to-pink-500',
        hover: 'group-hover:text-blue-400'
    },
    {
        to: '/contact',
        label: 'Contact Us',
        icon: <FaEnvelope className="inline mr-1" />,
        color: 'from-green-500 via-yellow-500 to-pink-500',
        hover: 'group-hover:text-green-400'
    },
    {
        to: '/register',
        label: 'Register',
        icon: <FaSignOutAlt className="inline mr-1" />,
        color: 'from-yellow-500 via-pink-500 to-blue-500',
        hover: 'group-hover:text-yellow-400'
    }
]

const Navbar = () => {
    const [open, setOpen] = useState(false)
    const { isLoggedIn, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <nav className="bg-[#35325a] shadow-md w-full z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <div className="text-2xl font-extrabold text-white select-none">Himanshu Yadav</div>
                    {/* Desktop */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                to={link.to}
                                className={`group relative inline-block text-white font-semibold transition-colors duration-500 ease-in-out`}
                            >
                                <span className={`flex items-center transition-colors duration-500 ${link.hover}`}>
                                    {link.icon}
                                    {link.label}
                                </span>
                                <span
                                    className={`absolute left-0 -bottom-1 w-0 h-1 bg-gradient-to-r ${link.color} transition-all duration-500 group-hover:w-full rounded-full`}
                                ></span>
                            </Link>
                        ))}
                        <button className="ml-4 bg-white text-[#35325a] rounded-full p-2 hover:bg-gradient-to-r hover:from-pink-500 hover:to-blue-500 hover:text-white transition-all duration-500">
                            <FaSearch />
                        </button>
                        {isLoggedIn ? (
                            <button
                                onClick={handleLogout}
                                className="ml-4 bg-white text-[#35325a] px-4 py-1 rounded hover:bg-gray-100 font-semibold"
                            >
                                Logout
                            </button>
                        ) : (
                            <Link
                                to="/login"
                                className="ml-4 bg-white text-[#35325a] px-4 py-1 rounded hover:bg-gray-100 font-semibold"
                            >
                                Login
                            </Link>
                        )}
                    </div>
                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setOpen(!open)}
                            className="text-white hover:text-pink-400 focus:outline-none"
                        >
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {open ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile menu */}
            {open && (
                <div className="md:hidden bg-[#35325a] shadow-lg px-4 pb-4 pt-2 space-y-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            to={link.to}
                            onClick={() => setOpen(false)}
                            className={`group block py-2 text-lg font-semibold text-white transition-colors duration-500 ${link.hover} relative`}
                        >
                            <span className={`flex items-center transition-colors duration-500 ${link.hover}`}>
                                {link.icon}
                                {link.label}
                            </span>
                            <span
                                className={`absolute left-0 -bottom-1 w-0 h-1 bg-gradient-to-r ${link.color} transition-all duration-500 group-hover:w-full rounded-full`}
                            ></span>
                        </Link>
                    ))}
                    <button className="mt-2 bg-white text-[#35325a] rounded-full p-2 hover:bg-gradient-to-r hover:from-pink-500 hover:to-blue-500 hover:text-white transition-all duration-500">
                        <FaSearch />
                    </button>
                    {isLoggedIn ? (
                        <button
                            onClick={() => { setOpen(false); handleLogout(); }}
                            className="mt-2 w-full bg-white text-[#35325a] px-4 py-1 rounded hover:bg-gray-100 font-semibold"
                        >
                            Logout
                        </button>
                    ) : (
                        <Link
                            to="/login"
                            onClick={() => setOpen(false)}
                            className="mt-2 w-full bg-white text-[#35325a] px-4 py-1 rounded hover:bg-gray-100 font-semibold block text-center"
                        >
                            Login
                        </Link>
                    )}
                </div>
            )}
        </nav>
    )
}

export default Navbar;