import { aboutStory, companyValues, teamMembers } from '../data/mockData'

export function AboutPage() {
  return (
    <div className="page">
      <section className="page-header">
        <span className="eyebrow">About Us</span>
        <h1>{aboutStory.headline}</h1>
        <div className="story-copy">
          {aboutStory.paragraphs.map((paragraph, index) => (
            <p key={index} className="lead">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Our Values</h2>
          <p>Principles that guide how we design, build, and collaborate.</p>
        </div>
        <div className="card-grid three-col">
          {companyValues.map((value) => (
            <article key={value.id} className="card">
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Meet the Team</h2>
          <p>The people behind our projects and client partnerships.</p>
        </div>
        <div className="card-grid two-col">
          {teamMembers.map((member) => (
            <article key={member.id} className="card team-card">
              <div className="avatar" aria-hidden="true">
                {member.initials}
              </div>
              <div className="team-info">
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p>{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
