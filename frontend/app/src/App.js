import React from 'react';
import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import './index.css'
import Navbar from './components/Navbar'
import LoginPage from './components/LoginPage'
import { AuthContext, AuthProvider } from './AuthContext';
import EmailForm from './components/RegisterationComponents/EmailForm'
import CodeForm from './components/RegisterationComponents/CodeForm';
import RegisterPage from './components/RegisterPage';
import HomePage from './components/HomePage'
import StudyPage from './components/StudyComponents/StudyPage';
import StudyCoursePage from './components/StudyComponents/StudyCourse/StudyCoursePage';
import Footer from './components/Footer';


const ResetScroll = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
}


function App() {

  return(
    <AuthProvider>
      <Router>
        <Navbar />

        <ResetScroll />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/study" element={<StudyCoursePage />} />
          <Route path="study/studyCourse/:id" element={<StudyCoursePage/>} />
          <Route path="/prediction" element={<h1 className="p-4 text-xl">Predictions</h1>} />
          <Route path="/news" element={<h1 className="p-4 text-xl">News</h1>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/EmailForm" element={<EmailForm />} />
          <Route path="/CodeForm" element={<CodeForm />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </Router>

      <Footer />
    </AuthProvider>

  )
}

export default App