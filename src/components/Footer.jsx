import '../styles/Footer.css'
import SocialIcon from './SocialIcon'

function Footer({ name, year, socialLinks }) {
  return <footer className="site-footer"><span>© {year} {name}</span><span>Frontend Developer · Bangladesh</span><a className="footer-social-link" href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Visit Akash on LinkedIn"><SocialIcon name="linkedin" /> LinkedIn</a><a href="#home">Back to top ↑</a></footer>
}

export default Footer
