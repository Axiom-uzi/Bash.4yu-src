import { useState } from 'react'

function GetInTouch() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  function handleChange(e) {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    setStatus('Sending your message...')

    try {
      const response = await fetch('https://localhost:7030/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error('Something went wrong.')
      }

      setStatus('Your message has been sent successfully!')

      setFormData({
        fullName: '',
        email: '',
        message: ''
      })

    } catch (error) {
      setStatus('Unable to send your message. Please try again.')
      console.error(error)
    }
  }

  return (
    <section className="contact-section" id="get-in-touch">
      <div className="container">
        <div className="row align-items-center g-5">

          <div className="col-lg-6">
            <p className="section-label">GET IN TOUCH</p>

            <h2>
              Got something <span>in mind?</span>
            </h2>

            <p>
              Have a question, an idea, or want to work with us?
              We'd love to hear from you.
            </p>
          </div>

          <div className="col-lg-6">
            <div className="contact-card">

              <div className="mb-4">
                <h5>Let's talk.</h5>
                <p>Send us a message and we'll get back to you.</p>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Full name</label>
                  <input
                    type="text"
                    name="fullName"
                    className="form-control"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

               

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    className="form-control"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-bash-primary w-100">
                  Send Message →
                </button>

                {status && (
                  <p className="mt-3" role="status">
                    {status}
                  </p>
                )}

              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default GetInTouch