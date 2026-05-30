import HeaderPage from '@/app/components/header/page'
import FooterPage from '@/app/components/footer/page'

function ContactPage() {
  return (
    <div>
      <HeaderPage />
      <main style={{ padding: '40px', minHeight: '80vh' }}>
        <h1>Contact Me</h1>
        <p>Feel free to reach out to me through any of the following:</p>

        <ul>
          <li>
            <strong>Lhorygenguardiano@gmail.com:</strong> youremail@example.com
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>Facebook:</strong> facebook.com/ghenguardiano
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>GitHub:</strong> github.com/ghenguardiano05
          </li>
          <li style={{ marginTop: '15px' }}>
            <strong>LinkedIn:</strong> linkedin.com/in/ghenguardiano99
          </li>
        </ul>
      </main>
      <FooterPage />
    </div>
  )
}

export default ContactPage