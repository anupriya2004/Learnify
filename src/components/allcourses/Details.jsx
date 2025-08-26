import React from 'react';
import './Details.css';
import { useParams } from 'react-router-dom';
import { details } from '../../dummydata';

const Details = () => {
  const { id } = useParams();
  
  // Convert id to number because params are strings
  const lectureId = parseInt(id, 10);
  
  // Use find to get the specific lecture by id
  const lecture = details.find((lecture) => lecture.id === lectureId);

  // Handle the case where the lecture might not be found
  if (!lecture) {
    return <div>Lecture not found</div>;
  }

  return (
    <div className='bg'>
        <h1 className='lecture'>Lectures</h1>
        <div className='content'>
            <p className='box-1'><i className="fas fa-play"></i>Lecture 1 : {lecture.l1}</p>
            <p className='box-1'><i className="fas fa-play"></i>Lecture 2 : {lecture.l2}</p>
            <p className='box-1'><i className="fas fa-play"></i>Lecture 3 : {lecture.l3}</p>
            <p className='box-1'><i className="fas fa-play"></i>Lecture 4 : {lecture.l4}</p>
            <p className='box-1'><i className="fas fa-play"></i>Lecture 5 : {lecture.l5}</p>
            <button style={{textAlign:'center',marginLeft:'45%',fontSize:'20px',marginBottom:'5%'}}>Enroll Now</button>
        </div>
        
    </div>
 );
}
export default Details;
