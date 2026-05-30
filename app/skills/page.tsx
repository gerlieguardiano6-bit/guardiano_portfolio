import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function SkillsPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Skills</h1>
        <ul>
          <li>Creativity</li>
          <li>Leadership</li>
          <li>video Editing</li>
          <li>Organization</li>
          <li>Teamwork</li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default SkillsPage