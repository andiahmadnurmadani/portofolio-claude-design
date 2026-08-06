import { useContent } from './lib/useContent';
import { ScrollProgress } from './components/motion';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Areas from './sections/Areas';
import Stats from './sections/Stats';
import Work from './sections/Work';
import Journey from './sections/Journey';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import './sections/sections.css';

export default function App() {
  const content = useContent();

  if (!content) {
    return <div className="boot serif">Andi<span className="boot-dot">.</span></div>;
  }

  return (
    <>
      <ScrollProgress />
      <Navbar profile={content.profile} />
      <main>
        <Hero profile={content.profile} />
        <Areas areas={content.areas} />
        <Stats stats={content.stats} />
        <Work projects={content.projects} />
        <Journey experiences={content.experiences} />
        <Achievements achievements={content.achievements} />
        <Contact profile={content.profile} />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span className="serif">{content.profile.name}</span>
          <span className="mono footer-year">© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </>
  );
}
