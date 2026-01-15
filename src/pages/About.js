export default function About(){
  return (
    <div className="container about">
      <h2>About Me</h2>
      <div className="about-grid">
        <div className="profile-card">
          <img src="https://via.placeholder.com/300x300.png?text=Profile" alt="profile" className="profile-pic" />
          <h3>Alex Creator</h3>
          <div style={{color:'var(--muted)',marginTop:6}}>Writer • Builder • Learner</div>
          <div className="badges">
            <div className="badge">React</div>
            <div className="badge">UI Design</div>
            <div className="badge">Productivity</div>
            <div className="badge">Education</div>
          </div>
        </div>
        <div>
          <p className="bio">I’m a curious creator who writes about technology, lifestyle, and learning. I enjoy building small projects and sharing practical ideas. My goal is to make useful, clear guides and experiments that help others learn and build faster.</p>
          <h3>What I Do</h3>
          <ul>
            <li>Build small web apps and UI experiments.</li>
            <li>Write practical guides on productivity and learning.</li>
            <li>Mentor and share simple engineering workflows.</li>
          </ul>
          <h3>Contact</h3>
          <p>Connect on social links in the footer, or leave a comment on any post — I read them all.</p>
        </div>
      </div>
    </div>
  )
}
