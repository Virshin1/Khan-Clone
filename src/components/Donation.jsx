import React from 'react';
import './Donation.css';

function Donation() {
  return (
    <section className="donation">
      <div className="donation-inner">
        <div className="donation-content">
          <div className="donation-image">
            <img 
              src="https://cdn.kastatic.org/images/lohp/math-unicorn-donate-collage.png" 
              alt="Child learning with tablet"
            />
          </div>
          
          <div className="donation-text">
            <p className="donation-label">TOGETHER WE CAN MAKE A DIFFERENCE</p>
            
            <h2 className="donation-heading">
              Every child deserves the chance to learn.
            </h2>
            
            <p className="donation-description">
              Across the globe, 617 million children are missing basic math and reading skills. We're a nonprofit delivering the education they need, and we need your help. You can change the course of a child's life.
            </p>
            
            <button className="donation-btn">Give them the chance</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Donation;
