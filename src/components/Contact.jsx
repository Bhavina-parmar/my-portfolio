import React, { useState } from "react";
import "../styles/Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message..!! I will get back to you soon!!');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="contact-content">
          <div className="contact-info">
            <h2>Let's Work Together</h2>
            <p className="contact-intro">
              Have a project in mind? I'd love to hear about it. 
              Let's discuss how we can bring your ideas to life.
            </p>
            
            <div className="contact-methods">
              <div className="contact-method">
                <span className="contact-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>bhavinaparmar18@gmail.com</p>
                </div>
              </div>
              
              <div className="contact-method">
                <span className="contact-icon">💼</span>
                <div>
                  <h4>LinkedIn</h4>
                  <p><a href="https://linkedin.com/in/bhavina-parmar" target="_blank" rel="noopener noreferrer" style={{color: '#7c5cff', textDecoration: 'none'}}>linkedin.com/in/bhavina-parmar</a></p>
                </div>
              </div>
              
              <div className="contact-method">
                <span className="contact-icon">📂</span>
                <div>
                  <h4>GitHub</h4>
                  <p><a href="https://github.com/Bhavina-parmar" target="_blank" rel="noopener noreferrer" style={{color: '#7c5cff', textDecoration: 'none'}}>github.com/Bhavina-parmar</a></p>
                </div>
              </div>
              
              <div className="contact-method">
                <span className="contact-icon">🐦</span>
                <div>
                  <h4>Twitter</h4>
                  <p><a href="https://x.com/Bhavii_parmar" target="_blank" rel="noopener noreferrer" style={{color: '#7c5cff', textDecoration: 'none'}}>@Bhavii_parmar</a></p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows="5"
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    <span>🚀</span>
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}