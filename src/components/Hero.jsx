import { motion } from "framer-motion";

function Hero() {
  return (
    <section id="hero" className="pt-28 sm:pt-36">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8 sm:p-10"
        >
          <p className="section-kicker">Alternance en France</p>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-100">
            Omar   Nachit
          </h1>
          <p className="mt-4 text-xl font-semibold text-zinc-600 dark:text-zinc-300">
            Developpeur Full Stack
          </p>
          <p className="mt-6 max-w-3xl leading-relaxed text-zinc-600 dark:text-zinc-300">
            Etudiant a ISTA en developpement web full stack, avec 2 ans d&apos;experience pratique sur des projets React et Node.js.
            Je cible des entreprises en France pour contribuer a des produits web performants et evolutifs.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
              ISTA - Dev Web Full Stack
            </span>
            <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
              2 ans d&apos;experience
            </span>
            <span className="rounded-full border border-brand-500/30 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600 dark:bg-brand-500/10 dark:text-brand-500">
              Cible: Entreprises Francaises
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              Voir mes projets
            </a>
            <a href="#contact" className="btn-secondary">
              Contacter
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;