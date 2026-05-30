function HeaderPage() {
  return (
    <header style={{ background: '#1a1a2e', padding: '16px', textAlign: 'center' }}>
      <h1 style={{ color: '#fff', margin: 0 }}>Lhorygen H. Guardiano</h1>
      <nav style={{ marginTop: '10px' }}>
        {['home','about','skills','projects','hobbies','education','achievements','resume','contact','gallery'].map(page => (
          <a key={page} href={`/${page}`} style={{ color: '#a8d8ea', margin: '0 8px', textTransform: 'capitalize', textDecoration: 'none' }}>
            {page}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default HeaderPage