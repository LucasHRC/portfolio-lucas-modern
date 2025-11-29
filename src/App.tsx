import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import Layout from './components/Layout'
import Loading from './components/Loading'
import ScrollToTop from './components/ScrollToTop'

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Portfolio = lazy(() => import('./pages/Portfolio'))
const Contact = lazy(() => import('./pages/Contact'))
const NeuralMap = lazy(() => import('./pages/NeuralMap'))

// Project pages
const RaceLock = lazy(() => import('./pages/projects/RaceLock'))
const Projet4hirschauer = lazy(() => import('./pages/projects/Projet4hirschauer'))
const STMicroelectronics = lazy(() => import('./pages/projects/STMicroelectronics'))
const Skyvioo = lazy(() => import('./pages/projects/Skyvioo'))
const InnovationDefense = lazy(() => import('./pages/projects/InnovationDefense'))
const PianoPatch = lazy(() => import('./pages/projects/PianoPatch'))
const Microsoft2017 = lazy(() => import('./pages/projects/Microsoft2017'))
const Aquaboulevard = lazy(() => import('./pages/projects/Aquaboulevard'))
const Triathlon = lazy(() => import('./pages/projects/Triathlon'))

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Neural Map - pas de Layout (fullscreen) */}
        <Route path="/neural-map" element={
          <Suspense fallback={<Loading />}>
            <NeuralMap />
          </Suspense>
        } />

        {/* Autres pages avec Layout */}
        <Route path="*" element={
          <Layout>
            <Suspense fallback={<Loading />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/portfolio" element={<Portfolio />} />
                
                {/* Pages projet détaillées */}
                <Route path="/projects/race-lock" element={<RaceLock />} />
                <Route path="/projects/4hirschauer" element={<Projet4hirschauer />} />
                <Route path="/projects/stmicroelectronics" element={<STMicroelectronics />} />
                <Route path="/projects/skyvioo" element={<Skyvioo />} />
                <Route path="/projects/innovation-defense" element={<InnovationDefense />} />
                <Route path="/projects/pianopatch" element={<PianoPatch />} />
                <Route path="/projects/microsoft-2017" element={<Microsoft2017 />} />
                <Route path="/projects/aquaboulevard" element={<Aquaboulevard />} />
                <Route path="/projects/triathlon" element={<Triathlon />} />
                
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </Suspense>
          </Layout>
        } />
      </Routes>
    </Router>
  )
}

export default App
