import '../styles/Hero.css'
import DownloadIcon from './DownloadIcon'
import SocialIcon from './SocialIcon'

function ArrowUpRight() {
  return <span className="arrow" aria-hidden="true">↗</span>
}

function Hero({ location, role, socialLinks }) {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy reveal-up">
        <p className="eyebrow"><span className="status-dot" /> Available for new opportunities</p>
        <h1>Building digital<br /><em>experiences</em> that feel <span className="outline-word">alive.</span></h1>
        <p className="hero-intro">I&apos;m Akash, a beginner {role} building modern, responsive and user-friendly websites while growing through hands-on practice.</p>
        <div className="hero-actions">
          <a className="button" href="#projects">Explore my work <ArrowUpRight /></a>
          <a className="cv-button" href="/Akash_Majumder_Frontend_Developer_CV.pdf" download="Akash_Majumder_Frontend_Developer_CV.pdf"><DownloadIcon /> Download My CV</a>
          <a className="cv-view-button text-link" href="/Akash_Majumder_Frontend_Developer_CV.pdf" target="_blank" rel="noopener noreferrer">View CV <ArrowUpRight /></a>
          <a className="text-link" href="#about">More about me <ArrowUpRight /></a>
        </div>
        <a className="hero-social-link" href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Visit Akash on LinkedIn">
          <SocialIcon name="linkedin" /> <span>LinkedIn</span> <ArrowUpRight />
        </a>
      </div>
      <div className="hero-art reveal-up" aria-hidden="true">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="art-sun">✦</div>
        <div className="art-card card-back">&lt; / &gt;</div>
        <div className="art-card card-front"><span>01</span><strong>Make it<br />meaningful.</strong><small>code / design / detail</small></div>
        <span className="art-star star-one">✦</span><span className="art-star star-two">✧</span>
        <span className="art-caption">Based in<br />{location}</span>
      </div>
      <div className="scroll-cue"><span /> Scroll to explore</div>
    </section>
  )
}

export default Hero
