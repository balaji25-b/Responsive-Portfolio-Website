import {useState} from 'react'
import './index.css'

function Contact() {
  const [formData, setFormData] = useState({name: '', email: '', message: ''})
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = e =>
    setFormData({...formData, [e.target.name]: e.target.value})

  const handleSubmit = e => {
    e.preventDefault()
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
    }
  }

  return (
    <section className="contact">
      <h2>Contact Me</h2>
      {!submitted ? (
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
          />
          {errors.name && <small className="error-msg">{errors.name}</small>}

          <label htmlFor="email">Email:</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <small className="error-msg">{errors.email}</small>}

          <label htmlFor="message">Message:</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            required
          />
          {errors.message && (
            <small className="error-msg">{errors.message}</small>
          )}

          <button type="submit">Send</button>
        </form>
      ) : (
        <p>Thank you for your message! I will get back to you soon.</p>
      )}
    </section>
  )
}

export default Contact
