import { useState } from 'react'

function BashJourney() {

  const [mode, setMode] = useState('signup')

  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    setMessage(`Welcome${userName ? ', ' + userName : ''}! Your account screen is working.`)
  }

  return (
    <section className="bash-journey-section py-5">
      <div className="container">

        <div className="row justify-content-center">

          <div className="col-12 col-md-8 col-lg-5">

            <div className="card shadow border-0 rounded-4 p-4 p-md-5">

              <p className="text-success fw-bold small">
                YOUR PEOPLE. YOUR PLANS.
              </p>

              <h2 className="fw-bold mb-2">
                Let's get you started.
              </h2>

              <p className="text-secondary mb-4">
                Create an account to start bringing your plans to life.
              </p>

              {/* Account mode buttons */}

              <div className="d-flex gap-2 mb-4">

                <button
                  type="button"
                  className={`btn rounded-pill flex-fill ${
                    mode === 'signup'
                      ? 'btn-success'
                      : 'btn-outline-success'
                  }`}
                  onClick={() => {
                    setMode('signup')
                    setMessage('')
                  }}
                >
                  Create account
                </button>

                <button
                  type="button"
                  className={`btn rounded-pill flex-fill ${
                    mode === 'login'
                      ? 'btn-success'
                      : 'btn-outline-success'
                  }`}
                  onClick={() => {
                    setMode('login')
                    setMessage('')
                  }}
                >
                  Log in
                </button>

              </div>

              {/* Account form */}

              <form onSubmit={handleSubmit}>

                {mode === 'signup' && (
                  <div className="mb-3">

                    <label className="form-label">
                      Your name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Alex"
                      value={userName}
                      onChange={(event) => setUserName(event.target.value)}
                      required
                    />

                  </div>
                )}

                <div className="mb-3">

                  <label className="form-label">
                    Email address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />

                </div>

                <div className="mb-4">

                  <label className="form-label">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />

                </div>

                <button
                  type="submit"
                  className="btn btn-success rounded-pill w-100 py-2 fw-semibold"
                >
                  {mode === 'signup' ? 'Create account →' : 'Log in →'}
                </button>

              </form>

              {message && (
                <div className="alert alert-success mt-4 mb-0">
                  {message}
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default BashJourney