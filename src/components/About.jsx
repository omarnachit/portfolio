import { motion } from "framer-motion";

function About() {
  const points = [
    "Licence professionnelle CNEA - Université de Nîmes, antenne de Mende (2026-2027)",
    "DTS Développement Digital option Web Full Stack - OFPPT, Rabat",
    "Conception front-end, back-end, API REST et bases de données",
    "Recherche d'un stage de 3 à 6 mois en développement web, à partir d'avril 2027",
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
          <p className="section-kicker">Profil professionnel</p>
          <h2 className="section-title">À propos</h2>
          <p className="mt-5 max-w-4xl leading-relaxed text-zinc-600 dark:text-zinc-300">
            Je suis étudiant en Licence professionnelle CNEA (Communication numérique
            et E-activités) à l&apos;Université de Nîmes. Titulaire d&apos;un Diplôme de
            Technicien Spécialisé en Développement Web Full Stack, je maîtrise la
            création d&apos;interfaces responsives, le développement front-end et
            back-end, la conception d&apos;API REST et la gestion de bases de données.
            Ma formation actuelle me permet aussi de développer mes compétences en
            UX/UI design, communication numérique et création de sites avec WordPress.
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
