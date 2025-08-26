import React from 'react';
import './Details.css';
import { useParams } from 'react-router-dom';
import { courses } from '../../dummydata';

const CourseName = () => {
    const { id } = useParams();
    
    // Convert id to number because params are strings
    const courseId = parseInt(id, 10);
    console.log(courseId);
    
    
    // Use find to get the specific course by id
    const course = courses.find((course) => course.id === courseId);
  
    // Handle the case where the course might not be found
    if (!course) {
        return <div>Course not found</div>;
    }

    return (
        <div className='bg'>
            {console.log(id)}
            <h1 className='lecture'>Courses</h1>
            <div className='content'>
                <p className='box-1'><i className="fa-solid fa-book-open" style={{padding:'10px'}}></i>Course 1 : {course.course1}</p>
                <p className='box-1'><i className="fa-solid fa-book-open" style={{padding:'10px'}}></i>Course 2 : {course.course2}</p>
                <p className='box-1'><i className="fa-solid fa-book-open" style={{padding:'10px'}}></i>Course 3 : {course.course3}</p>
                <p className='box-1'><i className="fa-solid fa-book-open" style={{padding:'10px'}}></i>Course 4 : {course.course4}</p>
                <p className='box-1'><i className="fa-solid fa-book-open" style={{padding:'10px'}}></i>Course 5 : {course.course5}</p>
                <button style={{textAlign:'center', marginLeft:'45%', fontSize:'20px', marginBottom:'5%'}}>See More<i className='fa fa-chevron-down'></i></button>
            </div>
        </div>
    );
}

export default CourseName;
