
function Hero({onstartBash}) {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center min-vh-75">

          <div className="col-lg-7">
            <span className="hero-tag">
              WACHA PLANS ZITOKE GROUP CHAT.
            </span>

            <h1 className="hero-title">
              The group chat has
              <span> talked enough.</span>
            </h1>

            <p className="hero-description">
              Discover experiences, bring your people together,
              coordinate plans and make things happen.
              Less <span>talking</span>. More <span>doing</span>.
            </p>

            <div className="d-flex flex-wrap gap-3 mt-4">
             <button 
             type="button"
             className="btn btn-bash-primary"
             onClick={onstartBash}
             > Start a Bash 
             </button>

              <a href="#features" className="btn btn-bash-outline">
                See how it works
              </a>
            </div>

            <p className="hero-footnote">
              From the group chat to the real world.
            </p>
          </div>

          <div className="col-lg-5">
            <div className="hero-visual">
              <div className="visual-card">
                <span>✦ THE PLAN IS ON</span>
                <h3>Weekend Getaway</h3>
                <p>Good people. Good plans. Great memories.</p>
                <div className="visual-status">
                  <span>●</span> Bash in progress
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
