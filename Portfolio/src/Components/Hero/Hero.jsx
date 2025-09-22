import React from 'react'
import './Hero.css'
import profile_photo from '../../assets/Shruti Photograph.png'
import SocialMedia from './SocialMedia'

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={profile_photo} alt="" />
        <h1>Shruti Chouhan</h1>
        <h2>B.Tech Computer Science Engineering</h2>
        <h3>2021-25</h3>
        <SocialMedia/>

        <div className="hero-action">
          {/* <div className="hero-connect">Connect with me</div> */}
          <div className="hero-resume">My Resume</div>
        </div>
        
          

    </div>
  )
}

export default Hero