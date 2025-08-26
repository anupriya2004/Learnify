import React from "react";
import Heading from "../../common/heading/Heading";
import "./Hero.css"; // Assuming you have custom styles in this CSS file
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="row">
            <Heading subtitle="WELCOME TO LEARNIFY" title="Best Online Education Expertise" />
            <p>
              Your gateway to a world of knowledge and skills. Empower your learning journey with our
              diverse courses and expert instructors, all at your fingertips.
            </p>
            <div>
              <Link to="/courses">
                <button style={{background:'transparent', border:'solid white 2px',color:' #FFFFFF',cursor:'pointer'}}>EXPLORE NOW <i className="fa fa-long-arrow-alt-right"></i></button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="margin"></div>
    </>
  );
  
};

export default Hero;
