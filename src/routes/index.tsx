import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: Portfolio,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

const videoProjects = [
  {
    id: 1,
    title: 'Video Project 1',
    description: 'A cinematic short film showcasing storytelling through dynamic cuts and color grading.',
    tags: ['Cinematic', 'Color Grading', 'Short Film'],
  },
  {
    id: 2,
    title: 'Video Project 2',
    description: 'A fast-paced promotional video with motion graphics and seamless transitions.',
    tags: ['Motion Graphics', 'Promotional', 'Transitions'],
  },
  {
    id: 3,
    title: 'Video Project 3',
    description: 'A documentary-style edit with sound design and narrative pacing.',
    tags: ['Documentary', 'Sound Design', 'Narrative'],
  },
]

const pricingPlans = [
  {
    name: 'Small Video',
    price: 'Rs. 500',
    features: ['Up to 5 minutes', 'Basic color correction', 'Music sync', '1 revision'],
  },
  {
    name: 'Long Video',
    price: 'Rs. 2,000',
    features: ['Up to 30 minutes', 'Advanced color grading', 'Sound design', '3 revisions'],
  },
  {
    name: 'Custom',
    price: 'Contact for Price',
    features: ['Any duration', 'Full post-production', 'Motion graphics', 'Unlimited revisions'],
    isCustom: true,
  },
]

function Portfolio() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFields({ ...fields, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = { name: '', email: '', message: '' }
    let valid = true
    if (!fields.name.trim()) {
      newErrors.name = 'Name is required.'
      valid = false
    }
    if (!fields.email.trim()) {
      newErrors.email = 'Email is required.'
      valid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      newErrors.email = 'Please enter a valid email.'
      valid = false
    }
    if (!fields.message.trim()) {
      newErrors.message = 'Message is required.'
      valid = false
    }
    setErrors(newErrors)
    return valid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    await fetch('/contact-form.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'contact', ...fields }),
    })
    alert(`Thank you, ${fields.name}! Your message has been sent.`)
    setSubmitted(true)
  }

  return (
    <div style={{ backgroundColor: '#eef2f7', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      {/* Header */}
      <header
        style={{
          backgroundColor: '#1e272e',
          color: 'white',
          padding: '2rem 1rem',
          textAlign: 'center',
        }}
      >
        <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 700, letterSpacing: '0.02em' }}>
          Fakhar's Video Editing Portfolio
        </h1>
        <p style={{ margin: '0.5rem 0 0', color: '#a0aec0', fontSize: '1rem' }}>
          Professional video editing services — bringing your vision to life
        </p>
      </header>

      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1rem' }}>

        {/* Portfolio Section */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1e272e', marginBottom: '1.5rem' }}>
            Portfolio
          </h2>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            {videoProjects.map((project) => (
              <div
                key={project.id}
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                  padding: '1.5rem',
                  flex: '1 1 280px',
                  minWidth: '260px',
                }}
              >
                {/* Video placeholder */}
                <div
                  style={{
                    backgroundColor: '#1e272e',
                    borderRadius: '8px',
                    height: '160px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem',
                  }}
                >
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="11" stroke="#4a5568" strokeWidth="1.5" />
                    <polygon points="10,8 17,12 10,16" fill="#a0aec0" />
                  </svg>
                </div>
                <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem', fontWeight: 600, color: '#1e272e' }}>
                  {project.title}
                </h3>
                <p style={{ margin: '0 0 1rem', color: '#718096', fontSize: '0.9rem', lineHeight: 1.5 }}>
                  {project.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        backgroundColor: '#eef2f7',
                        color: '#4a5568',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '999px',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1e272e', marginBottom: '1.5rem' }}>
            Pricing
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                  padding: '1.75rem',
                  flex: '1 1 260px',
                  minWidth: '240px',
                  borderTop: plan.isCustom ? '4px solid #1e272e' : '4px solid #48bb78',
                }}
              >
                <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem', fontWeight: 700, color: '#1e272e' }}>
                  {plan.name}
                </h3>
                <p
                  style={{
                    margin: '0 0 1.25rem',
                    fontSize: plan.isCustom ? '1rem' : '1.5rem',
                    fontWeight: 700,
                    color: plan.isCustom ? '#718096' : '#48bb78',
                  }}
                >
                  {plan.price}
                </p>
                <ul style={{ margin: 0, padding: '0 0 0 1.2rem', color: '#4a5568', fontSize: '0.9rem', lineHeight: 2 }}>
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1e272e', marginBottom: '1.5rem' }}>
            Contact
          </h2>
          <div
            style={{
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              padding: '2rem',
              maxWidth: '600px',
            }}
          >
            {submitted ? (
              <p style={{ color: '#48bb78', fontWeight: 600, fontSize: '1.1rem' }}>
                Message sent! We'll get back to you soon.
              </p>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <input type="hidden" name="form-name" value="contact" />

                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontWeight: 600, color: '#1e272e', marginBottom: '0.4rem' }}>
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={fields.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.8rem',
                      border: errors.name ? '1.5px solid #e53e3e' : '1.5px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '0.95rem',
                      boxSizing: 'border-box',
                      outline: 'none',
                    }}
                  />
                  {errors.name && <p style={{ color: '#e53e3e', fontSize: '0.8rem', margin: '0.3rem 0 0' }}>{errors.name}</p>}
                </div>

                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontWeight: 600, color: '#1e272e', marginBottom: '0.4rem' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={fields.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.8rem',
                      border: errors.email ? '1.5px solid #e53e3e' : '1.5px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '0.95rem',
                      boxSizing: 'border-box',
                      outline: 'none',
                    }}
                  />
                  {errors.email && <p style={{ color: '#e53e3e', fontSize: '0.8rem', margin: '0.3rem 0 0' }}>{errors.email}</p>}
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontWeight: 600, color: '#1e272e', marginBottom: '0.4rem' }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={fields.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell me about your project..."
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.8rem',
                      border: errors.message ? '1.5px solid #e53e3e' : '1.5px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '0.95rem',
                      boxSizing: 'border-box',
                      resize: 'vertical',
                      outline: 'none',
                    }}
                  />
                  {errors.message && <p style={{ color: '#e53e3e', fontSize: '0.8rem', margin: '0.3rem 0 0' }}>{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  style={{
                    backgroundColor: '#48bb78',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 2rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'background-color 0.2s',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#38a169')}
                  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#48bb78')}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer
        style={{
          backgroundColor: '#1e272e',
          color: '#a0aec0',
          textAlign: 'center',
          padding: '1.5rem 1rem',
          marginTop: '3rem',
          fontSize: '0.9rem',
        }}
      >
        © {new Date().getFullYear()} Fakhar's Video Editing Portfolio. All rights reserved.
      </footer>
    </div>
  )
}
