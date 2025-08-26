import React, { useState } from 'react';
import "./App.css";
import Header from "./components/common/header/Header";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import About from "./components/about/About";
import CourseHome from "./components/allcourses/CourseHome";
import Team from "./components/team/Team";
import Pricing from "./components/pricing/Pricing";
import Blog from "./components/blog/Blog";
import Contact from "./components/contact/Contact";
import Footer from "./components/common/footer/Footer";
import Home from "./components/home/Home";
import Login from './components/Login';
import Signup from './components/Signup';
import Cart from './Cart';
import Details from './components/allcourses/Details';
import CourseName from './components/allcourses/CourseName';


export default function App() {
  const [view, setView] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  return (
    <div>
      <Router>
      <div style={{ marginLeft: '82%' }}>
          <Link to="/signup">
            <button style={{background:'transparent', border:'solid white 1px',color:' #FFFFFF'}}>Signup</button>
          </Link>
          <Link to="/login">
            <button style={{background:'transparent', border:'solid white 1px',color:' #FFFFFF'}}>Login</button>
          </Link>
      </div>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<CourseHome />} />
          <Route path="/team" element={<Team />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/journal" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart isLoggedIn={isLoggedIn} />}/>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/details/:id" element={<Details/>} /> 
          <Route path="/coursename/:id" element={<CourseName/>} /> 
        </Routes>
        <Footer />
      </Router>
      
    </div>
  );
}



