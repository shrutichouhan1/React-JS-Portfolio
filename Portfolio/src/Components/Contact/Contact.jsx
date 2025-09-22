import React, { useState } from 'react'
import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import  call_icon from '../../assets/call_icon.svg'
import location_icon from '../../assets/location_icon.svg'

const Contact = () => {

  
  const [result, setResult] = React.useState("");
  
    const onSubmit = async (event) => {
      event.preventDefault();
      setResult("Sending....");
      const formData = new FormData(event.target);
  
      //paste access key provided from web3forms 
      formData.append("access_key", "7f59b144-f9ad-4916-bb39-e30bf4be0af2");
  
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
  
      const data = await response.json();
  
      if (data.success) {
        alert("Form Submitted Successfully");
        event.target.reset();
        setTimeout(() => setResult(""), 30000);
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    };

  return (
    <div id = 'contact' className="contact">
        <div className="contact-title">
            <h1>Contact Me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="contact-section">
          <div className="contact-left">
            <h1>Get in Touch!</h1>
            <div className="contact-details">
              <div className="contact-detail">
                <img src={mail_icon} alt="" /> <p>cshruti382@gmail.com</p>
              </div>
              <div className="contact-detail">
                <img src={call_icon} alt="" /> <p>7584569888</p>
              </div>
              <div className="contact-detail">
                <img src={location_icon} alt="" /> <p>Indore</p>
              </div>
            </div>
          </div>
          <form onSubmit={onSubmit} className="contact-right">
            <label htmlFor="Your Name">Name</label>
            <input type="text" placeholder='Enter your name' name='name'/>
            <label htmlFor="Your Email">Email</label>
            <input type="email" placeholder='Enter your email' name='email'/>
            <label htmlFor="Write your message here">Write your message!</label>
            <textarea name="message"  rows="8" placeholder='Enter your message'></textarea>
            <button type='submit' className="contact-submit">Submit</button>
          </form>
        </div>
    </div>
  )
}

export default Contact