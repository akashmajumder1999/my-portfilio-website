import '../styles/About.css'

function ArrowUpRight() {
  return <span className="arrow" aria-hidden="true">↗</span>
}

function About() {
  return (
    <section className="about section-wrap" id="about">
      <div className="section-heading"><p className="eyebrow">01 / About me</p><h2>Passionate about building better experiences for the web.</h2></div>
      <div className="about-grid">
        <div className="about-portrait">
          <div className="portrait-frame">
            <img src="/profile.jpg" alt="Akash Majumder, Frontend Developer" />
          </div>
          <span className="portrait-label">AK / FRONTEND DEVELOPER</span>
        </div>
        <div className="about-statement"><span className="quote-mark">“</span><p>Good digital work sits at the intersection of clarity, curiosity, and care.</p></div>
        <div className="about-copy">
          <p>I&apos;m Akash Chandra Majmder, a beginner frontend developer from Bangladesh. I&apos;m focused on building modern, responsive and user-friendly websites with a strong attention to clarity and detail.</p>
          <p>I don&apos;t have professional work experience yet. I&apos;m building my foundation through consistent practice, personal projects and a continuous curiosity about better ways to build for the web.</p>
          <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  )
}

export default About
