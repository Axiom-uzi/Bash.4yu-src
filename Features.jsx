
const stages = [
  {
    number: '01',
    title: 'Discover',
    description: 'Find events, places and experiences worth getting out for.',
    icon: '✦',
  },
  {
    number: '02',
    title: 'Connect',
    description: 'Bring your friends, communities and favourite people together.',
    icon: '↗',
  },
  {
    number: '03',
    title: 'Plot',
    description: 'Turn that random group-chat idea into an actual plan.',
    icon: '◎',
  },
  {
    number: '04',
    title: 'Coordinate',
    description: 'Organise dates, itineraries, tasks and all the little details.',
    icon: '⌘',
  },
  {
    number: '05',
    title: 'Contribute',
    description: 'Pool resources, manage contributions and share the costs.',
    icon: '＋',
  },
  {
    number: '06',
    title: 'Experience',
    description: 'Show up, make memories and enjoy the experience.',
    icon: '✧',
  },
]

function Features() {
  return (
    <section className="features-section" id="features">
      <div className="container">

        <div className="features-heading">
          <span className="section-label">HOW BASH 4YU WORKS</span>

          <h2>
            From <span>Chat</span> To
            <br /> <span>Bash4YU</span>.
          </h2>

          <p>
            Six simple stages. One shared experience.
            Everything your group needs to make it happen.
          </p>
        </div>

        <div className="row g-4">
          {stages.map((stage) => (
            <div className="col-md-6 col-lg-4" key={stage.number}>
              <div className="feature-card h-100">
                <div className="feature-card-top">
                  <span className="feature-icon">{stage.icon}</span>
                  <span className="feature-number">{stage.number}</span>
                </div>

                <h3>{stage.title}</h3>
                <p>{stage.description}</p>

                <span className="feature-arrow">↗</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Features
