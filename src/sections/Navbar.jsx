import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function Navbar({ profile }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = [
    ['#areas', 'Keahlian'],
    ['#work', 'Karya'],
    ['#journey', 'Perjalanan'],
    ['#contact', 'Kontak'],
  ];

  return (
    <motion.nav
      className={`nav ${scrolled ? 'nav-scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container nav-inner">
        <a href="#top" className="nav-logo serif">Andi<span className="nav-logo-dot">.</span></a>
        <button className="nav-burger" onClick={() => setOpen(!open)} aria-label="menu">
          <span /><span />
        </button>
        <div className={`nav-links ${open ? 'nav-links-open' : ''}`}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="/admin" className="nav-cta">Admin</a>
        </div>
      </div>
    </motion.nav>
  );
}
