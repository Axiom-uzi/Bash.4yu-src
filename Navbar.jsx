
function Navbar() {
  return (
  <nav className="navbar navbar-expand-lg">
      <div className="container">

       <a className="navbar-brand" href="#">
          <img
               text="BASH.4YU"
               alt="BASH.4YU"
              className="header-logo"
           />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#bashNavbar"
          aria-controls="bashNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="bashNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            
            <li className="nav-item">
              <a className="nav-link" href="#features">How It Works</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#event-discovery">Discover</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about-us">About Us</a>
            </li>
            <li className="nav-item">
                <a className="nav-link" href="#get-in-touch">Get In Touch</a>
            </li>
            <li className="nav-item">
              <a className="btn btn-outline-success rounded-pill px-4" href="#login">
                Log in
              </a>
            </li>
            <li className="nav-item">
              <a className="btn btn-success rounded-pill px-4" href="#signup">
                Sign up
              </a>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
