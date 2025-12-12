import React from 'react';
import './Testimonial.css';

function Testimonial() {
  return (
    <section className="testimonial">
      <div className="testimonial-inner">
        <div className="testimonial-content">
          <blockquote className="testimonial-quote">
            "When I was a child, I used to fear mathematics. But now, I am in love with mathematics because of Khan Academy."
          </blockquote>
          
          <div className="testimonial-author">
            <div className="author-info">
              <p className="author-name">ANJALI</p>
              <p className="author-location">GURUGRAM, HARYANA</p>
            </div>
            <div className="author-image">
              <img 
                className="_1k6dqj1" 
                alt="" 
                src="https://cdn.kastatic.org/images/lohp/anjali-3.png"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
