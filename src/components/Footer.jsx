import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-[#00004d] text-gray-300 py-12 px-6 mt-10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 text-sm">
                {/* Contact Info */}
                <div>
                    <h2 className="text-lg font-semibold text-white mb-2">Himanshu Yadav</h2>
                    <p className="mb-1">Near Subhash Park, Station Road,<br /> Shikohabad (283115)</p>
                    <p className="mb-1">+91 7500430829</p>
                    <p className="mb-1"><a href="https://himanshu839304.github.io/">himanshu839304.github.io</a></p>
                </div>

                {/* Column: Our Company */}
                <div>
                    <h3 className="text-gray-100 font-medium mb-3">Our Company</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="footer-link hover:text-pink-400 transition-colors duration-300">Our Company</a></li>
                        <li><a href="#" className="footer-link hover:text-blue-400 transition-colors duration-300">About Us</a></li>
                        <li><a href="#" className="footer-link hover:text-green-400 transition-colors duration-300">Contact Us</a></li>
                        <li><a href="#" className="footer-link hover:text-yellow-400 transition-colors duration-300">Community</a></li>
                        <li><a href="#" className="footer-link hover:text-purple-400 transition-colors duration-300">Student Perks</a></li>
                        <li><a href="#" className="footer-link hover:text-orange-400 transition-colors duration-300">Blog</a></li>
                        <li><a href="#" className="footer-link hover:text-cyan-400 transition-colors duration-300">Affiliate Program</a></li>
                        <li><a href="#" className="footer-link hover:text-red-400 transition-colors duration-300">Careers</a></li>
                    </ul>
                </div>

                {/* Column: Topics */}
                <div>
                    <h3 className="text-gray-100 font-medium mb-3">Topics</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="footer-link hover:text-pink-400 transition-colors duration-300">HTML</a></li>
                        <li><a href="#" className="footer-link hover:text-blue-400 transition-colors duration-300">CSS</a></li>
                        <li><a href="#" className="footer-link hover:text-green-400 transition-colors duration-300">Design</a></li>
                        <li><a href="#" className="footer-link hover:text-yellow-400 transition-colors duration-300">JavaScript</a></li>
                        <li><a href="#" className="footer-link hover:text-purple-400 transition-colors duration-300">Ruby</a></li>
                        <li><a href="#" className="footer-link hover:text-orange-400 transition-colors duration-300">PHP</a></li>
                        <li><a href="#" className="footer-link hover:text-cyan-400 transition-colors duration-300">Android</a></li>
                        <li><a href="#" className="footer-link hover:text-red-400 transition-colors duration-300">Development Tools</a></li>
                        <li><a href="#" className="footer-link hover:text-pink-400 transition-colors duration-300">Business</a></li>
                    </ul>
                </div>

                {/* Column: Tracks */}
                <div>
                    <h3 className="text-gray-100 font-medium mb-3">Tracks</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="footer-link hover:text-blue-400 transition-colors duration-300">Web Design</a></li>
                        <li><a href="#" className="footer-link hover:text-green-400 transition-colors duration-300">Web Development</a></li>
                        <li><a href="#" className="footer-link hover:text-yellow-400 transition-colors duration-300">Rails Development</a></li>
                        <li><a href="#" className="footer-link hover:text-purple-400 transition-colors duration-300">PHP Development</a></li>
                        <li><a href="#" className="footer-link hover:text-orange-400 transition-colors duration-300">Android Development</a></li>
                        <li><a href="#" className="footer-link hover:text-pink-400 transition-colors duration-300">Starting a Business</a></li>
                    </ul>
                </div>

                {/* Column: Support */}
                <div>
                    <h3 className="text-gray-100 font-medium mb-3">Support</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="footer-link hover:text-blue-400 transition-colors duration-300">Documentation</a></li>
                        <li><a href="#" className="footer-link hover:text-green-400 transition-colors duration-300">Forums</a></li>
                        <li><a href="#" className="footer-link hover:text-yellow-400 transition-colors duration-300">Language Packs</a></li>
                        <li><a href="#" className="footer-link hover:text-pink-400 transition-colors duration-300">Release Status</a></li>
                    </ul>
                </div>
            </div>

            {/* Bottom Note */}
            <div className="mt-10 text-center text-xs text-gray-400">
                Copyright © 2021 MSK Solutions. All Rights Reserved.
            </div>
        </footer>
    )
}

export default Footer;