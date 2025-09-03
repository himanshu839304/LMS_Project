import React from 'react'
import { FaBookOpen, FaUserGraduate, FaLanguage, FaSignal, FaCalendarAlt, FaCertificate, FaClock, FaRupeeSign } from 'react-icons/fa'
import ccc from '../assets/ccc.png'

const CourseDetail = () => {
    return (
        <div className="min-h-screen bg-[#232e54] flex flex-col items-center pb-0">
            {/* Main Content */}
            <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-10 pt-12 px-4">
                {/* Left: Image/Video */}
                <div className="flex-1 flex flex-col items-center">
                    <div className="relative w-full max-w-md">
                        <img
                            src={ccc}
                            alt="HTML Course"
                            className="rounded-lg shadow-lg w-full object-cover"
                            style={{ minHeight: 240, background: '#1a2250' }}
                        />
                        <button className="absolute inset-0 flex items-center justify-center text-white text-4xl opacity-80 hover:opacity-100">
                            <svg width="60" height="60" fill="none" viewBox="0 0 60 60">
                                <circle cx="30" cy="30" r="30" fill="#fff" fillOpacity="0.3" />
                                <polygon points="25,20 45,30 25,40" fill="#fff" />
                            </svg>
                        </button>
                        <div className="absolute bottom-4 left-4 text-3xl text-white font-bold">HTML</div>
                    </div>
                    <div className="mt-8 w-full">
                        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
                            <div className="flex items-center gap-2 text-2xl font-bold text-[#232e54] mb-2">
                                <FaRupeeSign /> 9099 <span className="text-lg font-normal text-gray-400 line-through ml-2">9999</span>
                                <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">9.01% Off</span>
                            </div>
                            <div className="text-gray-500 text-sm mb-2">
                                <span role="img" aria-label="timer">⏰</span> 10 days left at this price!
                            </div>
                            <button className="w-full bg-[#2986f5] text-white py-2 rounded font-semibold hover:bg-blue-700 transition">
                                Enroll Now
                            </button>
                        </div>
                    </div>
                </div>
                {/* Right: Details */}
                <div className="flex-1 text-white">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">
                        Web Designing with HTML, CSS, Bootstrap and JavaScript
                    </h1>
                    <p className="mb-6 text-white/80">
                        The internet has transformed how we interact, learn, shop, and communicate. Websites and web applications are now an essential part of businesses, education, and entertainment. If you’ve ever wanted to build your own website from scratch, then this course is the perfect starting point!
                    </p>
                    <div className="grid grid-cols-2 gap-4 text-base mb-6">
                        <div className="flex items-center gap-2">
                            <FaClock /> <span>Duration</span>: <span className="font-semibold">6 Month</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaBookOpen /> <span>Courses</span>: <span className="font-semibold">4</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaUserGraduate /> <span>Enrolled</span>: <span className="font-semibold">0</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaLanguage /> <span>Language</span>: <span className="font-semibold">Hindi</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaSignal /> <span>Skill level</span>: <span className="font-semibold">Intermediate</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaCalendarAlt /> <span>Deadline</span>: <span className="font-semibold">3 Months</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaCertificate /> <span>Certificate</span>: <span className="font-semibold">No</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 mt-4">
                        <span className="text-white/80">Share this course</span>
                        {/* Add share icons if needed */}
                    </div>
                </div>
            </div>
            {/* Tabs */}
            <div className="w-full bg-white mt-10 shadow">
                <div className="max-w-6xl mx-auto px-4 py-6">
                    <div className="flex gap-4 mb-6">
                        <button className="bg-cyan-100 text-cyan-800 px-4 py-2 rounded font-semibold">Overview</button>
                        <button className="text-gray-500 px-4 py-2 rounded hover:bg-gray-100">Curriculum</button>
                        <button className="text-gray-500 px-4 py-2 rounded hover:bg-gray-100">Reviews</button>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-2 text-[#232e54]">Course Description</h3>
                        <p className="mb-4 text-gray-700">
                            The internet has transformed how we interact, learn, shop, and communicate. Websites and web applications are now an essential part of businesses, education, and entertainment. If you’ve ever wanted to build your own website from scratch, then this course is the perfect starting point! our Web Development with HTML, CSS, and JavaScript course is designed for absolute beginners.
                        </p>
                        <button className="text-blue-600 font-semibold mb-4">Read More</button>
                        <h3 className="text-xl font-bold mb-2 text-[#232e54]">What you'll learn</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6 text-gray-700">
                            <ul className="list-disc ml-6">
                                <li>Introduction to Web Development</li>
                                <li>Understanding how websites work</li>
                                <li>Setting up a development environment</li> 
                                <li>Writing your first HTML page</li>
                                <li>Structuring content with HTML (headings, paragraphs, images, links, tables, forms)</li>
                                <li>Styling websites with CSS (colors, fonts, backgrounds, spacing, borders)</li>
                                <li>CSS Flexbox and Grid for layout design</li>
                            </ul>
                            <ul className="list-disc ml-6">
                                <li>Making websites responsive (mobile-friendly)</li>
                                <li>Introduction to JavaScript (variables, data types, loops, functions)</li>
                                <li>Handling user input and events with JavaScript</li>
                                <li>Creating an interactive login form and dynamic web pages</li>
                                <li>Introduction to Bootstrap for faster web development</li>
                                <li>Building real-world projects (portfolio site, landing page, to-do list)</li>
                            </ul>
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-[#232e54]">Requirements</h3>
                        <ul className="list-disc ml-6 text-gray-700 mb-6">
                            <li>No prior programming knowledge is required.</li>
                            <li>A laptop or desktop (Windows, macOS, or Linux).</li>
                            <li>A text editor (VS Code, Sublime Text, or Notepad++).</li>
                            <li>An internet connection for accessing online learning materials.</li>
                            <li>A creative mindset and willingness to practice coding.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CourseDetail;