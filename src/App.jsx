import './App.css'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Feature from './components/Feature.jsx'
import Footer from './components/Footer.jsx'
function App() {
  return (
    <div className="page-shell">
      <Header />
      {/* Component hint: This navbar can become a Navbar component later. */}
      <main className="main-content">
        {/* Component hint: This hero section can become a Hero component later. */}
        <Hero />

        {/* Component hint: This feature section can become a Features component later. */}
        <Feature />
      </main>

      {/* Component hint: This footer can become a Footer component later. */}
      <Footer />
    </div>
  )
}

export default App
