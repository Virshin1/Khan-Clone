import React from 'react';
import './Courses.css';

function Courses() {
  const courses = [
    { name: 'Math (NCERT)', icon: 'https://cdn.kastatic.org/genfiles/topic-icons/icons/math.png-444b34-128c.png', color: '#ffc832' },
    { name: 'Math (Maharashtra)', icon: 'https://cdn.kastatic.org/genfiles/topic-icons/icons/math.png-444b34-128c.png', color: '#ffc832' },
    { name: 'Math (Bridge - NCERT)', icon: 'https://cdn.kastatic.org/genfiles/topic-icons/icons/math.png-444b34-128c.png', color: '#ffc832' },
    { name: 'Science (Maharashtra)', icon: 'https://cdn.kastatic.org/genfiles/topic-icons/icons/science_green.png-4ca7bf-128c.png', color: '#63d9a6' },
    { name: 'Science (Bridge)', icon: 'https://cdn.kastatic.org/genfiles/topic-icons/icons/science_green.png-4ca7bf-128c.png', color: '#63d9a6' },
    { name: 'All boards', icon: 'https://cdn.kastatic.org/genfiles/topic-icons/icons/math.png-444b34-128c.png', color: '#ffc832' },
    { name: 'Science (NCERT)', icon: 'https://cdn.kastatic.org/genfiles/topic-icons/icons/science_green.png-4ca7bf-128c.png', color: '#63d9a6' },
    { name: 'Explore more', icon: 'https://cdn.kastatic.org/genfiles/topic-icons/icons/life_skills.png-1a4785-128c.png', color: '#9059c8' },
    { name: 'Math (Bridge - Maharashtra)', icon: 'https://cdn.kastatic.org/genfiles/topic-icons/icons/math.png-444b34-128c.png', color: '#ffc832' },
    { name: 'Khan for Educators', icon: 'https://cdn.kastatic.org/genfiles/topic-icons/icons/life_skills.png-1a4785-128c.png', color: '#9059c8' }
  ];

  return (
    <section className="courses">
      <div className="courses-inner">
        <div className="courses-grid">
          {courses.map((course, index) => (
            <div key={index} className="course-item">
              <div className="course-icon" style={{ backgroundColor: course.color }}>
                <img src={course.icon} alt={course.name} />
              </div>
              <span className="course-name">{course.name}</span>
              <svg className="course-arrow" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 10l5 5 5-5z"/>
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Courses;
