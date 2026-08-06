import { motion } from 'motion/react';
import { Reveal, SplitWords } from '../components/motion';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Contact({ profile }) {
  return (
    <section className="section contact" id="contact">
      <div className="container contact-inner">
        <Reveal>
          <p className="contact-kicker mono">Tertarik bekerja sama?</p>
        </Reveal>
        <h2 className="contact-title serif">
          <SplitWords text="Mari bicara." />
        </h2>
        <Reveal delay={0.3}>
          <p className="contact-sub">
            Butuh orang yang bisa diandalkan untuk infrastruktur, development,
            atau sekadar memastikan semuanya tetap berjalan — saya orangnya.
          </p>
        </Reveal>
        <Reveal delay={0.45}>
          <div className="contact-links">
            {profile.email && (
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="btn-primary" href={`mailto:${profile.email}`}>
                <FiMail /> Kirim email
              </motion.a>
            )}
            {profile.github && (
              <motion.a whileHover={{ scale: 1.05 }} className="btn-line" href={profile.github} target="_blank" rel="noreferrer">
                <FiGithub /> GitHub
              </motion.a>
            )}
            {profile.linkedin && (
              <motion.a whileHover={{ scale: 1.05 }} className="btn-line" href={profile.linkedin} target="_blank" rel="noreferrer">
                <FiLinkedin /> LinkedIn
              </motion.a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
