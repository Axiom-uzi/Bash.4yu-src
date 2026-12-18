
const discoveryCategories = [
  {
    title: 'Events & Entertainment',
    description: 'Concerts, festivals, parties and live experiences.',
    examples: 'Ticketmaster · Eventbrite · KenyaBuzz',
    icon: '♫',
  },
  {
    title: 'Nightlife & Social',
    description: 'Discover nightlife, social gatherings and new spots.',
    examples: 'Resident Advisor · NairobiEvents',
    icon: '✦',
  },
  {
    title: 'Travel & Getaways',
    description: 'Find accommodation, destinations and group escapes.',
    examples: 'Airbnb · Google Maps',
    icon: '↗',
  },
  {
    title: 'Experiences & Activities',
    description: 'Explore activities, adventures and things to do.',
    examples: 'LittleEvents · Local experience providers',
    icon: '◎',
  },
]

function EventDiscovery() {
  return (
    <section className="discovery-section" id="event-discovery">
      <div className="container">

        <div className="discovery-heading">
          <span className="section-label">DISCOVER SOMETHING</span>

          <h2>
            Your next <span>bash</span>
            <br /> starts somewhere.
          </h2>

          <p>
            From concerts and nightlife to weekend getaways.
            Find something worth bringing your people together for.
          </p>
        </div>

        <div className="row g-4">
          {discoveryCategories.map((category, index) => (
            <div className="col-md-6" key={category.title}>
              <div className="discovery-card h-100">

                <div className="discovery-icon">
                  {category.icon}
                </div>

                <span className="discovery-number">
                  0{index + 1}
                </span>

                <h3>{category.title}</h3>

                <p>{category.description}</p>

                <div className="discovery-examples">
                  {category.examples}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default EventDiscovery
