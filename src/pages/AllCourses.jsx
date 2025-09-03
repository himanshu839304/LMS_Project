import React, { useState } from 'react'
import html from '../assets/html.png'
import python_1 from '../assets/python_1.png'
import ccc from '../assets/ccc.png'

const allCourses = [
    {
        image: html,
        title: 'Web Designing with HTML, CSS, Bootstrap and JavaScript',
        desc: 'Learn web designing from scratch using HTML, CSS, Bootstrap, and JavaScript.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 12,
        duration: '6 Months',   
    },
    {
        image: python_1,
        title: 'Python for Beginners',
        desc: 'Start your Python journey with this beginner-friendly course.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 10,
        duration: '3 Months',
    },
    {
        image: ccc,
        title: 'CCC Course',
        desc: 'Basic computer concepts and applications.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 8,
        duration: '2 Months',
    },
    {
        image: python_1,
        title: 'JavaScript for Beginners',
        desc: 'Learn JavaScript from scratch and build interactive web pages.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 14,
        duration: '4 Months',
    },
    {
        image: python_1,
        title: 'SQL for Beginners',
        desc: 'Master SQL and database fundamentals.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 9,
        duration: '3 Months',
    },
    {
        image: html,
        title: 'Django for Beginners',
        desc: 'Build web apps using Django framework.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 13,
        duration: '5 Months',
    },
    {
        image: html,
        title: 'Flask for Beginners',
        desc: 'Learn to build web apps with Flask.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 8,
        duration: '3 Months',
    },
    {
        image: python_1,
        title: 'Web Full Stack Development',
        desc: 'Become a full stack web developer.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 18,
        duration: '12 Months',
    },
    {
        image: python_1,
        title: 'Data Analysis Full Course',
        desc: 'Learn data analysis from scratch.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 15,
        duration: '6 Months',
    },
    {
        image: html,
        title: 'MS-Word: Beginner',
        desc: 'Learn MS-Word from basics.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 7,
        duration: '2 Months',
    },
    {
        image: html,
        title: 'MS-Excel: Beginner',
        desc: 'Learn MS-Excel from basics.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 7,
        duration: '2 Months',
    },
    {
        image: python_1,
        title: 'MS-PowerPoint: Beginner',
        desc: 'Learn MS-PowerPoint from basics.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 7,
        duration: '2 Months',
    },
    {
        image: ccc,
        title: 'CSS for Beginners',
        desc: 'Learn CSS and style your web pages.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 8,
        duration: '2 Months',
    },
    {
        image: ccc,
        title: 'Numpy',
        desc: 'Learn Numpy for scientific computing.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 10,
        duration: '3 Months',
    },
    {
        image: ccc,
        title: 'Bootstrap 5 Full Course',
        desc: 'Master responsive design with Bootstrap 5.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 9,
        duration: '2 Months',
    },
    {
        image: ccc,
        title: 'Illustrator for Beginners',
        desc: 'Learn Adobe Illustrator from scratch.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 8,
        duration: '2 Months',
    },
    {
        image: html,
        title: 'CorelDraw for Beginners',
        desc: 'Learn CorelDraw for graphic design.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 8,
        duration: '2 Months',
    },
    {
        image: python_1,
        title: 'Tally ERP9 with GST',
        desc: 'Learn Tally ERP9 with GST.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 8,
        duration: '2 Months',
    },
    {
        image: html,
        title: 'Power BI for Beginners',
        desc: 'Learn Power BI for data visualization.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 8,
        duration: '2 Months',
    },
    {
        image: python_1,
        title: 'Photoshop for Beginners',
        desc: 'Learn Adobe Photoshop from scratch.',
        rating: 5.45,
        reviews: '5.8k+ reviews',
        chapters: 8,
        duration: '2 Months',
    },
]

const AllCourses = () => {
    const [search, setSearch] = useState('')

    const filteredCourses = allCourses
        .filter(course => course.title.toLowerCase().includes(search.toLowerCase()))
        .slice(0, 18) // Show only 18 courses

    return (
        <div className="bg-[#f7f8fa] min-h-screen py-10">
            <h1 className="text-3xl font-bold text-center my-8">All Courses</h1>
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex justify-end mb-6 relative">
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 pr-10"
                    />
                    {search && (
                        <button
                            onClick={() => setSearch('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                            tabIndex={-1}
                            aria-label="Clear search"
                        >
                            {/* Cross Icon SVG */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {filteredCourses.length === 0 ? (
                        <div className="col-span-full text-center text-gray-500 py-10">
                            No courses found.
                        </div>
                    ) : (
                        filteredCourses.map((course, idx) => (
                            <div
                                key={idx}
                                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 flex flex-col group"
                            >
                                <div className="relative h-42 w-full mb-4">
                                    <img
                                        src={course.image}
                                        alt={course.title}
                                        className="h-42 w-full object-cover rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute top-0 left-0"
                                    />
                                    <div className="h-42 w-full bg-gray-200 rounded flex items-center justify-center text-gray-400 group-hover:opacity-0 transition-opacity duration-300">
                                        <span className="text-lg">Hover to view image</span>
                                    </div>
                                </div>
                                <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
                                <p className="text-gray-600 mb-4">{course.desc}</p>
                                <div className="flex items-center gap-2 text-yellow-500 mb-2">
                                    <span>★</span>
                                    <span className="text-gray-700">{course.rating}</span>
                                    <span className="text-xs text-gray-400">({course.reviews})</span>
                                </div>
                                <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                                    <span>{course.chapters} Chapters</span>
                                    <span>{course.duration}</span>
                                </div>
                                <button className="mt-auto bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-200">
                                    View More
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export default AllCourses;