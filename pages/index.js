import Head from 'next/head'
import dynamic from 'next/dynamic'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import MarqueeBand from '../components/MarqueeBand'
import About from '../components/About'
import Skills from '../components/Skills'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Certifications from '../components/Certifications'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const Cursor = dynamic(() => import('../components/Cursor'), { ssr: false })

export default function Home() {
  return (
    <>
      <Head>
        <title>Baiju G · Full-Stack .NET Engineer & AI Architect</title>
        <meta name="description" content="Senior Full-Stack .NET Engineer & AI/RAG Architect with 5+ years experience. Specialised in ASP.NET Core, Azure, AWS, Microservices, and AI-native development with LLMs and RAG pipelines." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Baiju G · Full-Stack .NET Engineer & AI Architect" />
        <meta property="og:description" content="Senior engineer specialised in .NET, AI/RAG, Azure & AWS, Microservices, SQL Server." />
        <meta property="og:type" content="website" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" />
      </Head>

      {/* Noise grain overlay */}
      <div className="noise-overlay" />

      {/* Custom cursor */}
      <Cursor />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <MarqueeBand />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
