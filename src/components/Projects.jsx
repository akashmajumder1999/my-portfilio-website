import { useEffect, useState } from 'react'
import '../styles/Projects.css'

function ArrowUpRight() {
  return <span className="arrow" aria-hidden="true">↗</span>
}

const GITHUB_PROFILE_URL = 'https://github.com/akashmajumder1999'
const GITHUB_REPOSITORIES_URL = 'https://api.github.com/users/akashmajumder1999/repos?sort=updated&per_page=100'
const tones = ['peach', 'blue', 'lime']

function Projects() {
  const [repositories, setRepositories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadRepositories() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(GITHUB_REPOSITORIES_URL, { signal: controller.signal })
        if (!response.ok) throw new Error('GitHub repositories could not be loaded.')
        const data = await response.json()
        setRepositories(Array.isArray(data) ? data : [])
      } catch (requestError) {
        if (requestError.name !== 'AbortError') setError(requestError.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadRepositories()
    return () => controller.abort()
  }, [retryCount])

  return (
    <section className="projects section-wrap" id="projects">
      <div className="projects-heading">
        <div className="section-heading"><p className="eyebrow">03 / GitHub projects</p><h2>Work worth exploring.</h2><p className="section-description">Public repositories from Akash&apos;s GitHub profile, sorted by latest update.</p></div>
        <a className="github-profile-button" href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">View GitHub profile <ArrowUpRight /></a>
      </div>
      {loading && <div className="project-state" role="status">Loading public GitHub repositories…</div>}
      {!loading && error && <div className="project-state project-state-error" role="alert"><p>{error}</p><button type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again</button></div>}
      {!loading && !error && repositories.length === 0 && <div className="project-state" role="status">No public repositories were found.</div>}
      {!loading && !error && repositories.length > 0 && <div className="project-grid">{repositories.map((repository, index) => <article className={`project-card ${tones[index % tones.length]}`} key={repository.id}><div className="project-visual"><span className="project-index">{String(index + 1).padStart(2, '0')}</span><span className="project-shape" /><span className="project-arrow"><ArrowUpRight /></span></div><div className="project-info"><div><p className="project-kicker">GitHub repository</p><h3>{repository.name}</h3><p>{repository.description || 'No description provided.'}</p></div><div><p className="technology-label">Programming language</p><div className="tag-row"><span className="tag">{repository.language || 'Not specified'}</span></div></div><a className="project-source-link" href={repository.html_url} target="_blank" rel="noopener noreferrer">View source code <ArrowUpRight /></a></div></article>)}</div>}
    </section>
  )
}

export default Projects
