import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';
import AllCourses from './pages/AllCourses';
import Login from './components/Login';
import Contact from './components/Contact';
import CourseDetail from './pages/CourseDetail';
import Register from './components/Register';
import { AuthProvider } from './components/AuthContext'; // ✅ FIXED path

const App = () => {
  return (
    <AuthProvider>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/all-courses" element={<AllCourses />} />
          <Route path="/courses" element={<AllCourses />} />
          <Route path="/login" element={<Login />} /> {/* ✅ path lowercase */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/course-detail" element={<CourseDetail />} />
        </Routes>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default App;
