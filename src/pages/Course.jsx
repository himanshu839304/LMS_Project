import React from 'react'
import { FaStar, FaRegStar, FaBookOpen, FaClock } from 'react-icons/fa'
import ccc from '../assets/ccc.png'
import html from '../assets/html.png'
import python_1 from '../assets/python_1.png'
import { useNavigate } from 'react-router-dom'

const courses = [
  {
    image: ccc,
    title: 'Web Designing with HTML, CSS, Bootstrap and JavaScript',
    rating: 5.45,
    reviews: '5.8k+ reviews',
    chapters: 'Chapters',
    duration: '6 Months',
  },
  {
    image: html,
    title: 'CCC Course',
    rating: 5.45,
    reviews: '5.8k+ reviews',
    chapters: 'Chapters',
    duration: '3 Months',
  },
  {
    image: python_1,
    title: 'Web Full Stack Development',
    rating: 5.45,
    reviews: '5.8k+ reviews',
    chapters: 'Chapters',
    duration: '15 Months',
  },
  // Add more courses as needed
]

const Course = () => {
  const [current, setCurrent] = React.useState(0)
  const visible = 3
  const navigate = useNavigate();

  // Loop carousel
  const next = () => setCurrent((prev) => (prev + 1) % courses.length)
  const prev = () => setCurrent((prev) => (prev - 1 + courses.length) % courses.length)

  const handleAllCourses = () => {
    navigate('/all-courses');
  }

  // Carousel logic for infinite loop
  const getVisibleCourses = () => {
    let arr = []
    for (let i = 0; i < visible; i++) {
      arr.push(courses[(current + i) % courses.length])
    }
    return arr
  }

  return (
    <div className="bg-[#232e54] min-h-screen flex flex-col items-center py-12 relative overflow-x-hidden">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Advanced Courses</h2>
      <p className="text-white/80 mb-8 text-center">Discover Your Perfect Program In Our Courses.</p>
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={prev}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
        >
          &#8592;
        </button>
        <div className="flex gap-8">
          {getVisibleCourses().map((course, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-xl w-80 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-transparent hover:border-indigo-400"
            >
              <img
                src={course.image}
                alt={course.title}
                className="rounded-t-xl h-48 w-full object-cover"
              />
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-semibold text-lg text-[#232e54] mb-2">{course.title}</h3>
                <div className="flex items-center gap-1 text-yellow-500 mb-1">
                  {[...Array(5)].map((_, i) =>
                      i < 4 ? <FaStar key={i} /> : <FaRegStar key={i} />
                    )}
                    <span className="text-gray-600 ml-2 text-sm">{course.rating} <span className="text-xs text-gray-400">({course.reviews})</span></span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-500 text-sm mt-2 mb-4">
                    <span className="flex items-center gap-1"><FaBookOpen /> {course.chapters}</span>
                  <span className="flex items-center gap-1"><FaClock /> {course.duration}</span>
                </div>
                <button className="mt-auto bg-[#232e54] text-white px-5 py-2 rounded-lg font-semibold hover:bg-indigo-600 transition">
                  Book Demo
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={next}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
        >
          &#8594;
        </button>
      </div>
      {/* Dots */}
      <div className="flex gap-2 mt-2">
        {courses.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full ${current === i ? 'bg-white' : 'bg-white/30'} transition`}
          />
        ))}
      </div>
      <div className="flex justify-center mt-8">
        <button
          onClick={handleAllCourses}
          className="flex items-center text-white font-semibold text-lg hover:underline hover:text-indigo-300 transition"
        >
          All Courses <span className="ml-1">&gt;</span>
        </button>
      </div>
    </div>
  )
}

export default Course;