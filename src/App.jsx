import './App.css'
import Footer from './components/footer'
import Header from './components/header'
import HeroSection from './components/heroSection'
import Features from './components/features'

function App() {
  return (
    <div className="page-shell">
      {/*  Header */}
      <Header />

      <main className="main-content">
        {/* Hero section */}
        <HeroSection />
        {/*Feature setion */}
        <Features />
      </main>
      
      {/* footer */}
      <Footer />

    </div>
  )
}

export default App
