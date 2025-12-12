import React from 'react';
import './JoinToday.css';

function JoinToday() {
  return (
    <section className="join-today">
      <div className="join-today-inner">
        <h2 className="join-today-heading">Join Khan Academy today</h2>
        
        <div className="join-today-content">
          <div className="join-today-buttons">
            <button className="join-btn">Learners</button>
            <button className="join-btn">Teachers</button>
            <button className="join-btn">Parents</button>
            <button className="join-btn">Give today</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default JoinToday;
