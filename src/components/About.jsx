import { motion } from "framer-motion";

function About() {
  const points = [
    "Formation ISTA en developpement web full stack",
    "2 ans d'experience en integration, API et bases de donnees",
    "Focus sur la qualite de code, la performance et l'UX",
    "Recherche active d'une alternance dans des entreprises en France",
  ];

  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="glass-card p-8 sm:p-10"
        >
          <p className="section-kicker">Profil Professionnel</p>
          <h2 className="section-title">A propos</h2>
          <p className="mt-5 max-w-4xl leading-relaxed text-zinc-600 dark:text-zinc-300">
            Je developpe des applications web modernes de bout en bout: interfaces React, API Node/Express et modeles SQL.
            Mon objectif est de rejoindre une entreprise en France en alternance, avec une contribution immediate sur les livrables front-end et back-end.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {points.map((point) => (
              <div key={point} className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 shadow-soft dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                {point}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;