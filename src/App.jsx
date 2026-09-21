import { useEffect, useState } from 'react'
import Lenis from '@studio-freight/lenis'
import { Navbar } from './components/navbar/Navbar'
import { Home } from './components/home/Home'
import { trackVisit } from './utils/visits'

export const App = () => {
  const [isViewingProject, setIsViewingProject] = useState(false);

  useEffect(() => {
    // Evita que el navegador recuerde la posición de scroll al recargar (F5)
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.lenis = lenis;

    lenis.scrollTo(0, { immediate: true });

    let rafId;
    const loop = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenis.destroy();
      window.lenis = null;
    };
  }, []);

  useEffect(() => {
    // Suma 1 visita por sesión (solo en producción). No afecta la UI.
    trackVisit();
  }, []);

  return (
    <main>
      <Navbar isViewingProject={isViewingProject} setIsViewingProject={setIsViewingProject} />  
      <Home isViewingProject={isViewingProject} setIsViewingProject={setIsViewingProject} />
    </main>
  )
}

export default App