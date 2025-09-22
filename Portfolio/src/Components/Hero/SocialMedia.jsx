import React from 'react'
import './SocialMedia.css'

const SocialMedia = () => {
  return (
    <div className="social-media">
      <a 
        href="https://www.linkedin.com/in/shrutichouhan" 
        target="_blank" 
        rel="noopener noreferrer"
        className="linkedin"
      >
        <i className='bx bxl-linkedin-square'></i>
      </a>

      <a 
        href="https://github.com/shrutichouhan1" 
        target="_blank" 
        rel="noopener noreferrer"
        className="github"
      >
        <i className='bx bxl-github'></i>
      </a>

      <a 
        href="https://t.me/Shrutichouhan" 
        target="_blank" 
        rel="noopener noreferrer"
        className="telegram"
      >
        <i className='bx bxl-telegram'></i>
      </a>
    </div>
  )
}

export default SocialMedia
