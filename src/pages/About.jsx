import React from 'react'
import { FaChalkboardTeacher, FaUserTie, FaChartLine, FaUserGraduate } from 'react-icons/fa'

const cardData = [
    {
        icon: <FaChalkboardTeacher />,
        title: "Consultative Training",
        desc: "Our consultative training provides tailored, hands-on guidance, empowering you with practical skills and real-world insights to achieve success.",
        hover: "group-hover:border-pink-400 group-hover:shadow-pink-200 group-hover:bg-pink-50"
    },
    {
        icon: <FaChartLine />,
        title: "Real Deal Coaching",
        desc: 'Our "Real Deal Coaching" offers genuine, result-oriented guidance, focusing on practical skills and real-world applications to boost your success.',
        hover: "group-hover:border-green-400 group-hover:shadow-green-200 group-hover:bg-green-50"
    },
    {
        icon: <FaUserTie />,
        title: "Advisor Training Program",
        desc: "Our advisor training program delivers expert mentorship, fostering leadership skills and strategic thinking to help you guide others towards success effectively.",
        hover: "group-hover:border-yellow-400 group-hover:shadow-yellow-200 group-hover:bg-yellow-50"
    },
    {
        icon: <FaUserGraduate />,
        title: "Training Coach",
        desc: "Our training coach program offers personalized guidance, practical coaching techniques, and expert support to help you achieve professional growth and success.",
        hover: "group-hover:border-purple-400 group-hover:shadow-purple-200 group-hover:bg-purple-50"
    }
];

const About = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-white via-blue-50 to-purple-50 px-4 py-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#35325a] mb-3 text-center">How Can I Help You</h2>
            <p className="max-w-3xl text-center text-gray-600 mb-10 text-sm md:text-base">
                We offer both online and in-person classes, ensuring flexibility for your learning needs. From beginner-friendly coding tutorials to advanced data analysis, we provide the tools, support, and certifications to boost your career. Let us know your goals, and we'll help you achieve them with personalized guidance and hands-on learning experiences.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl">
                {cardData.map((card, idx) => (
                    <div
                        key={idx}
                        className={`group bg-white border-2 border-blue-100 rounded-2xl shadow-lg p-7 flex items-start gap-5 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${card.hover} cursor-pointer`}
                    >
                        <div className="text-5xl text-blue-600 group-hover:scale-125 transition-all duration-300 drop-shadow-md">
                            {card.icon}
                        </div>
                        <div>
                            <h4 className="font-semibold text-[#35325a] mb-1 text-lg">{card.title}</h4>
                            <p className="text-sm text-gray-500">{card.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default About;