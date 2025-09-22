import React from 'react'
import './Certifications.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import cert1 from '../../assets/Internshala.jpg'
import cert2 from '../../assets/Alteryx.jpg'


const Certifications = () => {
  return (
    <div id ='certifications' className="Certifications">
        <div className="Certifications-title">
            <h1>Certifications</h1>
            <img src={theme_pattern} alt="" />
        </div>

        <div className="certificates-cards">
            <div className="certificate-card">
          <h2>InternShala Web Development</h2>
          <p>
            I had successfully completed a 8 week online certified training on Web Development from Internshala. The training consists of different
            skills like HTML, DBMS, CSS, JAVASCRIPT, PHP,JS, BOOTSTRAP, REACT and completed a Final Project.
            I had scored 85% in final Assessment.
          </p>
          <img src={cert1} alt="Certificate 1" className="certificate" />
        </div>

        <div className="certificate-card">
          <h2>Alteryx Data Analytics</h2>
          <p>
            Gained hands-on experience in data preparation, blending, and advanced analytics using Alteryx. Learned to automate workflows, perform predictive modeling, and generate actionable insights from complex datasets.
          </p>
          <img src={cert2} alt="Certificate 2" className="certificate" />
        </div>
        </div>
    </div>
  )
}

export default Certifications