import React from 'react'
import { FaStar, FaRegStar, FaBookOpen, FaClock } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import ccc from '../assets/ccc.png'
import course1 from '../assets/default.jpg'
import word from '../assets/html.png'

const courses = [
    {
        image: ccc,
        title: 'ADCA Full Course',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 12,
        duration: '12 Month',
    },
    {
        image: course1,
        title: 'DSA With Python',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 12,
        duration: '6 Month',
    },
    {
        image: word,
        title: 'Basic Computer Course',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 12,
        duration: '3 Month',
    },
    {
        image: course1,
        title: 'Basic Computer Course',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 12,
        duration: '3 Month',
    },
    {
        image: course1,
        title: 'Basic Computer Course',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 12,
        duration: '3 Month',
    },
    {
        image: course1,
        title: 'Basic Computer Course',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 12,
        duration: '3 Month',
    },
    {
        image: course1,
        title: 'Basic Computer Course',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 12,
        duration: '3 Month',
    },
    {
        image: course1,
        title: 'Basic Computer Course',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 12,
        duration: '3 Month',
    },
    {
        image: word,
        title: 'Basic Computer Course',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 6,
        duration: '3 Month',
    },
]
const Course_list = () => {
    const navigate = useNavigate();

    const handleBrowseAll = () => {
        navigate('/courses');
    };

    // When "View More" is clicked, navigate to course detail page
    const handleViewMore = (course) => {
        // You can pass course data via state or params if needed
        navigate('/course-detail');
    };

    return (
        <div className="bg-[#f7f8fa] min-h-screen py-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#232e54] mb-2 text-center">Latest Courses</h2>
            <p className="text-[#232e54]/70 mb-8 text-center">Discover Your Perfect Program In Our Courses.</p>
            <div className="flex flex-wrap justify-center gap-8">
                {courses.map((course, idx) => (
                    <div
                        key={idx}
                        className="bg-white rounded-2xl shadow-lg w-[340px] flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-transparent hover:border-indigo-400"
                    >
                        <img
                            src={course.image}
                            alt={course.title}
                            className="rounded-t-2xl h-48 w-full object-cover"
                        />
                        <div className="p-6 flex flex-col flex-1">
                            <h3 className="font-semibold text-lg text-[#232e54] mb-2">{course.title}</h3>
                            <div className="flex items-center gap-1 text-yellow-500 mb-1">
                                {[...Array(3)].map((_, i) => <FaStar key={i} />)}
                                {[...Array(2)].map((_, i) => <FaRegStar key={i} />)}
                                <span className="text-gray-600 ml-2 text-sm">{course.rating} <span className="text-xs text-gray-400">({course.reviews})</span></span>
                            </div>
                            <div className="flex items-center gap-6 text-gray-500 text-sm mt-2 mb-4">
                                <span className="flex items-center gap-1"><FaBookOpen /> {course.chapters} Chapters</span>
                                <span className="flex items-center gap-1"><FaClock /> {course.duration}</span>
                            </div>
                            <div className="flex gap-2 mt-auto">
                                <button
                                    className="bg-[#232e54] text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-600 transition"
                                    onClick={() => handleViewMore(course)}
                                >
                                    View More
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex justify-center mt-8">
                <button
                    className="flex items-center text-[#232e54] font-semibold text-lg cursor-pointer hover:underline hover:text-indigo-600 transition"
                    onClick={handleBrowseAll}
                >
                    Show More <span className="ml-1"></span>
                </button>
            </div>
        </div>
    )
}
export default Course_list;