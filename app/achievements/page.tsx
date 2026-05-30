import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function AchievementsPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Achievements & Awards</h1>
        <ul>
          <li>
            <strong>Achiever</strong> – Alaminos Integrated National High School, 2023
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>Best in Best in Music</strong> – Alaminos Integrated National High School, 2023
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>Achievement 3</strong> – Achivement, 2013
          </li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default AchievementsPage