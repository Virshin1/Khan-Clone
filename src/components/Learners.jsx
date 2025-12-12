import React from 'react';
import './Learners.css';

function Learners() {
  return (
    <section className="learners">
      <div className="learners-inner">
        <div className="learners-content">
          <div className="learners-text">
            <p className="learners-label">LEARNERS AND STUDENTS</p>
            
            <h1 className="learners-heading">
              <span className="highlight">You can learn</span><br />
              anything.
            </h1>
            
            <p className="learners-description">
              Build a deep, solid understanding in math, science, grammar, history, SAT®, and more.
            </p>
            
            <button className="learners-btn">Learners, start here</button>
          </div>
          
          <div className="learners-image">
            <img 
              className="_1k6dqj1" 
              alt="" 
              src="https://cdn.kastatic.org/images/lohp/laptop_collage@2x.png" 
              useMap="#easterEggMap"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Learners;
