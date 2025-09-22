import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/Shruti Photograph.png'

const About = () => {
  return (
    <div id = 'about' className='about'>
        <div className="about-title">
          <h1>About me</h1>
          <img src={theme_pattern} alt="" />
        </div>
        <div className="about-section">
          <div className="about-left">
            <img src={profile_img} alt="" />
          </div>

          <div className="about-right">
            <div className="about-para">
              <p>I am a B.Tech Computer Science Engineering graduate(2021–25) from Medicaps University, Indore with a CGPA of 8.38, passionate about software development, web technologies, and building innovative, data-driven solutions.
                  I enjoy building innovative applications, solving challenging problems, and continuously learning new technologies. A quick learner with strong logical thinking and creativity, I thrive in collaborative environments and aim to contribute effectively to impactful projects. I am motivated to grow in the tech industry and transform ideas into real-world solutions.
              </p>  
            </div> 
          </div>  
        </div>
    </div>
  )
}

export default About