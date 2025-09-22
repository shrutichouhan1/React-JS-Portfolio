import React from 'react'
import './Skills.css'
import theme_pattern from '../../assets/theme_pattern.svg'

const Skills = () => {
  return (
    <div id='skills' className="skills">
      <div className="skills-title">
        <h1>Skills</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-skills">
        <div className="about-skill"><p>Java</p><hr style={{width:"80%"}} /></div>
        <div className="about-skill"> <p>HTML</p><hr style={{width:"85%"}} /></div>
        <div className="about-skill"> <p>CSS</p><hr style={{width:"70%"}} /></div>
        <div className="about-skill"><p>Javascript</p><hr style={{width:"72%"}} /></div>
        <div className="about-skill"><p>ReactJS</p><hr style={{width:"75%"}} /></div>
        <div className="about-skill"><p>MySQL</p><hr style={{width:"75%"}} /></div>
        <div className="about-skill"><p>BootStrap</p><hr style={{width:"65%"}} /></div>            
        <div className="about-skill"><p>Power BI</p><hr style={{width:"70%"}} /></div>
      </div>
    </div>
  )
}

export default Skills