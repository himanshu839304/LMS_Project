import React, { useState } from 'react'
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaGlobe, FaUser } from 'react-icons/fa'

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [status, setStatus] = useState('')

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('Sending...')
        // Simulate sending (replace with real API call)
        setTimeout(() => {
            setStatus('Message sent successfully!')
            setForm({ name: '', email: '', message: '' })
        }, 1500)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex flex-col items-center py-10 px-4">
            <div className="max-w-3xl w-full bg-white rounded-xl shadow-lg p-8 mb-10">
                <h2 className="text-3xl font-bold text-indigo-700 mb-4 flex items-center gap-2">
                    <FaEnvelope className="text-indigo-500" /> Contact Us
                </h2>
                <p className="mb-6 text-gray-700">
                    Welcome to skill development! We are dedicated to providing quality education and skill development.
                    Reach out to us for any queries, feedback, or support. Our team is always ready to assist you.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <div className="flex items-center mb-4">
                            <FaMapMarkerAlt className="text-indigo-500 mr-3" />
                            <span className="text-gray-800 font-semibold">
                                Near Subhash Park, Station Road,<br />
                                Shikohabad (283115), Uttar Pradesh, India
                            </span>
                        </div>
                        <div className="flex items-center mb-4">
                            <FaEnvelope className="text-indigo-500 mr-3" />
                            <span className="text-gray-800 font-semibold">
                                himanshu7500@gmail.com
                            </span>
                        </div>
                        <div className="flex items-center mb-4">
                            <FaPhoneAlt className="text-indigo-500 mr-3" />
                            <span className="text-gray-800 font-semibold">
                                +91 7500430829
                            </span>
                        </div>
                        <div className="flex items-center mb-4">
                            <FaGlobe className="text-indigo-500 mr-3" />
                            <span className="text-gray-800 font-semibold">
                                <a href="https://himanshu839304.github.io/">himanshu839304.github.io</a>
                            </span>
                        </div>
                    </div>
                    <div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="flex items-center border rounded px-3 py-2">
                                <FaUser className="text-indigo-500 mr-2" />
                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Your Name"
                                    required
                                    className="w-full outline-none"
                                />
                            </div>
                            <div className="flex items-center border rounded px-3 py-2">
                                <FaEnvelope className="text-indigo-500 mr-2" />
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Your Email"
                                    required
                                    className="w-full outline-none"
                                />
                            </div>
                            <div className="flex items-start border rounded px-3 py-2">
                                <FaEnvelope className="text-indigo-500 mr-2 mt-1" />
                                <textarea
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Your Message"
                                    required
                                    className="w-full outline-none resize-none"
                                    rows={4}
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
                            >
                                Send Message
                            </button>
                            {status && (
                                <div className="mt-2 text-center text-green-600 font-semibold">{status}</div>
                            )}
                        </form>
                    </div>
                </div>
                <div className="mt-8">
                    <iframe
                        title="MSK Institute Location"
                        src="https://www.google.com/maps?q=Near+Subhash+Park,+Station+Road,+Shikohabad,+Uttar+Pradesh+283141,+India&output=embed"
                        width="100%"
                        height="220"
                        style={{ border: 0, borderRadius: '12px' }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
            <div className="text-center text-gray-600">
                <span className="font-semibold">MSK Institute</span> &copy; {new Date().getFullYear()} | All Rights Reserved.
            </div>
        </div>
    )
}

export default Contact;