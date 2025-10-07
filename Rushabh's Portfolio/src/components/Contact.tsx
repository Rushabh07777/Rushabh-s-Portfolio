import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: <Mail size={28} />,
      title: 'Email',
      value: 'rushabhsavaliya5@gmail.com',
      link: 'mailto:rushabhsavaliya5@gmail.com',
    },
    {
      icon: <Phone size={28} />,
      title: 'Phone',
      value: '+91 8200576392',
      link: 'tel:+91 8200576392',
    },
    {
      icon: <MapPin size={28} />,
      title: 'Location',
      value: 'Amreli, Gujarat',
      link: 'https://www.google.com/maps/place/Amreli,+Gujarat+365601/@21.5993963,71.2210508,14z/data=!3m1!4b1!4m6!3m5!1s0x395880c72d516845:0x4e950cffb505bb12!8m2!3d21.6015242!4d71.2203555!16zL20vMDhzXzM0?entry=ttu&g_ep=EgoyMDI1MDkyOS4wIKXMDSoASAFQAw%3D%3D',
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3 className="contact-info-title">Let's Work Together</h3>
            <p className="contact-info-text">
              I'm always interested in hearing about new projects and opportunities.
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>

            <div className="contact-details">
              {contactInfo.map((info, index) => (
                <a key={index} href={info.link} className="contact-detail-card">
                  <div className="contact-detail-icon">{info.icon}</div>
                  <div className="contact-detail-content">
                    <h4 className="contact-detail-title">{info.title}</h4>
                    <p className="contact-detail-value">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="form-textarea"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-submit">
              <Send size={20} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
