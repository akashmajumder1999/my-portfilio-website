import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

const profile = {
  name: 'Akash Chandra Majmder',
  role: 'Frontend Developer',
  email: '',
  location: 'Bangladesh',
  socialLinks: {
    github: 'https://github.com/akashmajumder1999',
    linkedin: 'https://www.linkedin.com/in/akash-coding/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3B%2FGapLXJDR9eV3Oi%2FRmaQww%3D%3D',
  },
}
const currentYear = new Date().getFullYear()
const skills = [
  { name: 'HTML', type: 'Markup', level: '01', icon: '<>' }, { name: 'CSS', type: 'Visual systems', level: '02', icon: '✦' },
  { name: 'JavaScript', type: 'Interactions', level: '03', icon: 'JS' }, { name: 'React.js', type: 'Components', level: '04', icon: '⚛' },
  { name: 'Git & GitHub', type: 'Version control', level: '05', icon: '⌘' }, { name: 'AI Automation', type: 'Intelligent workflows', level: '06', icon: '✦' },
]
function App() {
  return (
    <div className="site-shell">
      <Navbar name={profile.name} role={profile.role} />
      <main>
        <Hero location={profile.location} role={profile.role} socialLinks={profile.socialLinks} />
        <About />
        <Skills skills={skills} />
        <Projects />
        <Education />
        <Contact email={profile.email} socialLinks={profile.socialLinks} />
      </main>
      <Footer name={profile.name} year={currentYear} socialLinks={profile.socialLinks} />
    </div>
  )
}
export default App
