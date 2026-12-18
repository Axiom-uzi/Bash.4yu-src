function Footer() {
  return (
    <footer className="site-footer" id="socials">
      <div className="container">

        <div className="row gy-4">

          <div className="col-lg-4">
            <a className="footer-brand brand-display" href="#">
              BASH.4YU
              </a>

            <p className="footer-description">
              From the group chat to the real world.
              Make plans, bring people together, and make
              the moments count.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h6>Explore</h6>
            <ul>
              <li><a href="#event-discovery">Discover</a></li>
              <li><a href="#features">How it works</a></li>
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h6>Company</h6>
            <ul>
              <li><a href="#about-us">About us</a></li>
              <li><a href="#get-in-touch">Customer Support</a></li>
              <li><a href="#get-in-touch">Curious about partnerships?</a></li>
            </ul>
          </div>

          <div className="col-lg-4">
            <h6>Find us online</h6>
            <ul>
              <li><a href="#" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href="#" target="_blank" rel="noreferrer">TikTok</a></li>
              <li><a href="#" target="_blank" rel="noreferrer">X </a></li>
            </ul>
          </div>

        </div>

        <hr />

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} BASH.4YU. All rights reserved.</p>
          <p>Wacha Form Itoke Kwa Chats.</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer 