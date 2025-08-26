import React from "react"
import "./courses.css"
import { online } from "../../dummydata"
import Heading from "../common/heading/Heading"
import { useNavigate } from 'react-router-dom';

const OnlineCourses = () => {
  const navigate = useNavigate(); // Initialize navigate

  // Handle Enroll button click
  const handleCourseName = (id) => {
    // Navigate to the Details page with the specific course id
    navigate(`/coursename/${id}`);
  };
  return (
    <>
      <section className='online'>
        <div className='container'>
          <Heading subtitle='COURSES' title='Browse Our Online Courses' />
          <div className='content grid3'>
            {online.map((val) => (
              <div className='box'>
                <div className='img'>
                  <img src={val.cover} />
                  <img src={val.hoverCover} alt='' className='show' />
                </div>
                <h1>{val.courseName}</h1>
                <button style={{backgroundColor:'whitesmoke'}} onClick={() => handleCourseName(val.id)}>{val.course}</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default OnlineCourses