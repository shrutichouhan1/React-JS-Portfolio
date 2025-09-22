import React from 'react'
import './Projects.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mywork_data from '../../assets/mywork_data'
import arrow_icon from '../../assets/arrow_icon.svg'

const Projects = () => {
  return (
    <div id='projects' className="projects">
        <div className="projects-title">
            <h1>Projects</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="project-container">
          {mywork_data.map((work, index)=>{
            // return <img key={index} src={work.w_img} alt=""/>
             return (
            <div key={index} className="project-card">
              <img src={work.w_img} alt={work.w_name} />
              <div className="project-name">{work.w_name}</div>
            </div>
          )
          })}
        </div>
        <div className="project-showmore">
          <p>Show More</p>
          <img src={arrow_icon} alt="" />
        </div>
    </div>
  )
}

export default Projects