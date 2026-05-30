import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function ProjectsPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Projects</h1>
        <ul>
          <li>
            <strong>Portfolio Website</strong> – A personal portfolio built with Next.js
          </li>
          <li>
            <strong>Project 2</strong> – Description of your project here.
          </li>
          <li>
            <strong>Project 3</strong> – Description of your project here.
          </li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default ProjectsPage