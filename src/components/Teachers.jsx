import React from 'react';
import './Teachers.css';

function Teachers() {
  return (
    <section className="teachers">
      <div className="teachers-inner">
        <h2 className="section-title">TEACHERS</h2>
        
        <div className="teachers-content">
          <div className="teachers-image">
            <img 
              src="https://cdn.kastatic.org/images/lohp/faces_collage_2@2x.png" 
              alt="Teachers and students" 
            />
          </div>
          
          <div className="teachers-quote">
            <blockquote>
              "I'm finally able to truly differentiate my classroom. This has been priceless for my students' engagement."
              <footer>
                <div className="quote-author">UDAYA LAKSHMI PALAPALA</div>
                <div className="quote-title">Middle school Coordinator / Hyderabad, Telangana</div>
              </footer>
            </blockquote>
            
            <div className="teachers-description">
              <p>We empower teachers to support their entire classroom. 90% of US teachers who have used Khan Academy have found us effective.</p>
              <button className="btn btn-primary">Teachers, start here</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Teachers;
