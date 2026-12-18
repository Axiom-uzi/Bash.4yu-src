function AboutUs() {
  return (
    <section className="about-section" id="about-us">
      <div className="container">

        {/* Section introduction */}
        <div className="about-heading">
          <p className="section-label">GET TO KNOW BASH.4YU</p>

          <h2>
            Good plans deserve
            <br />
            <span>to leave the group chat.</span>
          </h2>

          <p className="about-intro">
            BASH.4YU is built around a simple idea:
            bringing people together should be easier.
            From spontaneous hangouts to carefully planned
            experiences, we're making it easier to turn
            conversations into something real.
          </p>
        </div>

        {/* About cards */}
        <div className="row g-4 mt-4">

          <div className="col-md-4">
            <div className="about-card">
              <span className="about-number">01</span>
              <h4>The idea</h4>
              <p>
                Every great experience starts somewhere.
                Often, it starts with a message, a suggestion
                or a conversation between friends.
                We want to help make those ideas happen.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="about-card">
              <span className="about-number">02</span>
              <h4>The vision</h4>
              <p>
                We're building a space where people can
                discover experiences, connect with others,
                organise plans and bring their communities
                together.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="about-card">
              <span className="about-number">03</span>
              <h4>The experience</h4>
              <p>
                From finding something to do, to coordinating
                plans and sharing costs, BASH.4YU brings
                the pieces together so you can focus on
                enjoying the moment.
              </p>
            </div>
          </div>

        </div>

        {/* Closing statement */}
        <div className="about-closing">
          <h3>
            <span>Less</span> talking about it.
            <span> More</span> doing it.
          </h3>
        </div>

      </div>
    </section>
  )
}

export default AboutUs