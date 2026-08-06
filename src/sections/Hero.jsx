import { motion } from 'motion/react';
import { SplitWords, Reveal, Marquee, Parallax } from '../components/motion';

export default function Hero({ profile }) {
  const roles = ['Server Administration', 'Full-Stack Development', 'Problem Solving', 'Infrastructure', 'Leadership', 'Technology'];
  return (
    <header className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-left">
          <Reveal delay={0.1}>
            <p className="hero-kicker mono">{profile.location} — open for opportunity</p>
          </Reveal>

          <h1 className="hero-title serif">
            <SplitWords text={profile.name} delay={0.2} immediate />
          </h1>

          <div className="hero-row">
            <Reveal delay={0.55} className="hero-role-wrap">
              <p className="hero-role serif">{profile.title}</p>
              <p className="hero-amp serif">&amp; technology generalist</p>
            </Reveal>
            <Reveal delay={0.7} className="hero-tagline-wrap">
              <p className="hero-tagline">{profile.tagline}</p>
              <div className="hero-ctas">
                <motion.a
                  href="#work"
                  className="btn-primary"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Lihat karya
                </motion.a>
                <motion.a
                  href="#contact"
                  className="btn-line"
                  whileHover={{ x: 6 }}
                >
                  Hubungi saya →
                </motion.a>
              </div>
            </Reveal>
          </div>
        </div>

        <Parallax offset={26} className="hero-photo-wrap">
          <motion.div
            className="hero-photo"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src="/assets/portrait.jpg" alt={profile.name} />
          </motion.div>
        </Parallax>
      </div>

      <div className="hero-marquee">
        <Marquee duration={30}>
          {roles.map((r) => (
            <span className="marquee-item serif" key={r}>
              {r} <span className="marquee-dot">✳</span>{' '}
            </span>
          ))}
        </Marquee>
      </div>
    </header>
  );
}
