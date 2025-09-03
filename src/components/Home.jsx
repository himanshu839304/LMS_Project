import React from 'react';
import image from '../assets/image.png';
import Course_list from '../pages/Course_list';
import Course from '../pages/Course';
import { useNavigate } from 'react-router-dom';
import UpcomingEvents from '../pages/Upcoming_Events';
import Reviews from '../pages/Reviews';
import Letest from '../pages/Letest';

const Home = () => {
    const navigate = useNavigate();

    const handleJoinNow = () => {
        navigate('/all-courses');
    };

    return (
        <>
            <div
                className="min-h-screen flex items-center justify-center bg-cover bg-center relative overflow-hidden px-6"
                style={{
                    backgroundImage: `url(${image})`,
                }}
            >
                <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 items-center gap-8 z-10">
                    {/* Text Content */}
                    <div className="text-white drop-shadow-md">
                        <h1 className="text-4xl md:text-5xl font-bold text-indigo-900 mb-4">
                            Coding Excellence!
                        </h1>
                        <h2 className="text-lg md:text-xl font-semibold text-indigo-800 mb-2">
                            Best Coding Training Institute in Shikohabad
                        </h2>
                        <p className="text-gray-800 text-base md:text-lg mb-4 leading-relaxed">
                            Unlock your potential with expert-led courses in programming, web development, and more. <br />
                            and take the first step toward a successful tech career!
                        </p>
                        <button
                            onClick={handleJoinNow}
                            className="relative inline-block px-8 py-3 font-bold rounded-full bg-gradient-to-r from-blue-500 via-pink-500 to-green-400 text-white shadow-lg overflow-hidden transition-all duration-300 group"
                        >
                            <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-blue-500 to-green-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                            <span className="relative z-10 group-hover:text-white transition-colors duration-300 flex items-center gap-2">
                                Join Now
                                <svg className="w-5 h-5 ml-1 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7" />
                                </svg>
                            </span>
                        </button>
                    </div>
                    {/* Right Side is kept empty because the model image is in the background */}
                </div>
            </div>
            <Course />
            <Course_list />
            <UpcomingEvents />
            <Reviews />
            <Letest />
            
        </>
    );
};

export default Home;