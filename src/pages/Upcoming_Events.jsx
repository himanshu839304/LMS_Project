import React from 'react'
import { FaClock, FaMapMarkerAlt } from 'react-icons/fa'
import Image from '../assets/python_1.png'


const UpcomingEvents = () => {
    return (
        <div className="bg-white py-12 px-4 md:px-8 max-w-5xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Upcoming Events</h2>
            <p className="mt-2 text-gray-500 text-sm md:text-base">
                Discover Your Perfect Program In Our Courses.
            </p>

            <div className="mt-10 bg-white shadow-md rounded-lg p-6 flex flex-col md:flex-row items-center justify-between">
                {/* Left Side: Image + Title */}
                <div className="flex items-center space-x-4">
                    <img
                        src={Image}
                        alt="Event"
                        className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="text-left">
                        <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                            Elegant Light Box Paper Cut Dioramas New Design Conference
                        </h3>
                        <div className="flex items-center text-sm text-gray-500 mt-1 space-x-4">
                            <span className="flex items-center">
                                <FaClock className="mr-1" /> 8:00 am - 5:00 pm
                            </span>
                            <span className="flex items-center">
                                <FaMapMarkerAlt className="mr-1" /> Shikohabad
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Date + CTA */}
                <div className="mt-6 md:mt-0 flex flex-col items-center md:items-end">
                    <div className="text-center md:text-right">
                        <div className="text-2xl font-bold text-gray-900">06</div>
                        <div className="text-sm text-gray-600">April</div>
                    </div>
                    <button className="mt-2 text-blue-600 hover:underline font-semibold text-sm">
                        GET TICKET
                    </button>
                </div>
            </div>

            <div className="mt-6">
                <button className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm flex items-center mx-auto">
                    Browse All <span className="ml-1">➜</span>
                </button>
            </div>
        </div>
    )
}

export default UpcomingEvents
