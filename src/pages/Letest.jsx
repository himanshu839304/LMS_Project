// src/components/LatestNews.jsx
import React from 'react'
import { FaUser, FaCalendarAlt } from 'react-icons/fa'
import pythonImg from '../assets/python_1.png' // ✅ Make sure path is correct

const articles = [
  {
    title: 'Get Started with Python Basics',
    author: 'Himanshu yadav',
    date: '06 April, 2020',
    image: pythonImg,
  },
  {
    title: 'Deep Dive into Python Scripting',
    author: 'Himanshu yadav',
    date: '06 April, 2020',
    image: pythonImg,
  },
  {
    title: 'Clean Code Tips in Python',
    author: 'Sumit Yadav',
    date: '06 April, 2020',
    image: pythonImg,
  },
]

const Latest = () => (
  <section className="bg-[#f6f9fc] py-16 px-4 text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-[#111]">Latest News</h2>
    <p className="text-gray-500 mt-2">
      Discover Your Perfect Program In Our Courses.
    </p>

    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
      {articles.map((a, i) => (
        <article
          key={i}
          className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition duration-300 overflow-hidden text-left"
        >
          <div className="overflow-hidden">
            <img
              src={a.image}
              alt={a.title}
              className="w-full h-56 object-cover transform hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="p-4">
            <div className="flex items-center text-sm text-gray-500 gap-4 mb-2">
              <span className="flex items-center gap-1">
                <FaUser /> {a.author}
              </span>
              <span className="flex items-center gap-1">
                <FaCalendarAlt /> {a.date}
              </span>
            </div>
            <h3 className="font-semibold text-lg text-[#111] hover:text-blue-600 cursor-pointer transition">
              {a.title}
            </h3>
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default Latest;
