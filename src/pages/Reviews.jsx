import React from 'react'
import pythonImage from '../assets/python_1.png' // make sure this file exists

const Reviews = () => {
  const students = [
    { name: 'Python Student 1' },
    { name: 'Python Student 2' },
    { name: 'Python Student 3' },
  ]

  return (
    <div className="bg-[#f6f9fc] py-16 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-[#111]">
        What Our Students Have To Say
      </h2>
      <p className="text-gray-500 mt-2">
        Discover Your Perfect Program In Our Courses.
      </p>

      <div className="mt-12 flex flex-wrap justify-center gap-6">
        {students.map((student, index) => (
          <div
            key={index}
            className="flex items-center bg-white px-6 py-3 rounded-full border border-gray-200 shadow-sm w-72 hover:shadow-md transition"
          >
            <img
              src={pythonImage}
              alt={student.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <span className="ml-4 text-gray-800 font-semibold text-[16px]">
              {student.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Reviews
