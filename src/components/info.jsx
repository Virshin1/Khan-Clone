import React from 'react'
import './info.css'
import Courses from './Courses'
import Teachers from './Teachers'
import Learners from './Learners'
import Testimonial from './Testimonial'
import Donation from './Donation'
import JoinToday from './JoinToday'
import Supporters from './Supporters'
import Footer from './Footer'

function Info() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-image">
            <img src="https://cdn.kastatic.org/images/lohp/hero_student_collage_IN_2x.png" alt="Students collage" />
          </div>
          <div className="hero-content">
            <h1>For every student, every classroom.<br/>Real results.</h1>
            <p>We're a nonprofit with the mission to provide a free, world-class education for anyone, anywhere.</p>
            <div className="hero-buttons">
              <button className="btn btn-primary">Learners</button>
              <button className="btn btn-primary">Teachers</button>
              <button className="btn btn-primary">Parents</button>
            </div>
          </div>
        </div>
      </section>

      <Courses />

      <section className="features">
        <div className="features-inner">
          <h2 className="section-title">Why Khan Academy works</h2>
          
          <div className="features-grid">
            <div className="feature">
              <img src="https://cdn.kastatic.org/images/lohp/personalized_learning_icon.png" alt="Personalized learning" />
              <h3>Personalized learning</h3>
              <p>Students practice at their own pace, first filling in gaps in their understanding and then accelerating their learning.</p>
            </div>

            <div className="feature">
              <img src="https://cdn.kastatic.org/images/lohp/trusted_content_icon.png" alt="Trusted content" />
              <h3>Trusted content</h3>
              <p>Created by experts, our library of standards-aligned practice and lessons covers K–12 math, grammar, science and more.</p>
            </div>

            <div className="feature">
              <img src="https://cdn.kastatic.org/images/lohp/empower_teachers_icon.png" alt="Tools to empower teachers" />
              <h3>Tools to empower teachers</h3>
              <p>Teachers can identify gaps in students' understanding, tailor instruction, and meet the needs of every learner.</p>
            </div>
          </div>
        </div>
      </section>
      
      <Teachers />
      <Learners />
      <Testimonial />
      <Donation />
      <JoinToday />
      <Supporters />
      <Footer />
    </>
  )
}

export default Info
