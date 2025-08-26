import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom'; // Import the useNavigate hook
import { AuthContext } from '../../contexts/AuthContext';
import { coursesCard } from '../../dummydata';

const CoursesCard = () => {
  const { isLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate(); // Initialize navigate

  // Handle Enroll button click
  const handleEnrollClick = (id) => {
    // Navigate to the Details page with the specific course id
    navigate(`/details/${id}`);
  };

  return (
    <section className="coursesCard">
      <div className="container grid2">
        {coursesCard.map((val) => (
          <div className="items" key={val.id}>
            <div className="content flex">
              <div className="left">
                <div className="img">
                  <img src={val.cover} alt={`Cover of ${val.coursesName}`} />
                </div>
              </div>
              <div className="text">
                <h1>{val.coursesName}</h1>
                <div className="rate">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fa fa-star"></i>
                  ))}
                  <label htmlFor="">{`(5.0)`}</label>
                </div>
                <div className="details">
                  {val.courTeacher.map((details) => (
                    <React.Fragment key={details.name}>
                      <div className="box">
                        <div className="dimg">
                          <img src={details.dcover} alt={`Instructor ${details.name}`} />
                        </div>
                        <div className="para">
                          <h4>{details.name}</h4>
                        </div>
                      </div>
                      <span>{details.totalTime}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
            <div className="price">
              <h3>{val.price}</h3>
            </div>
            {/* Enroll button with onClick handler */}
            <button className="outline-btn" onClick={() => handleEnrollClick(val.id)}>
              ENROLL NOW!
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoursesCard;
