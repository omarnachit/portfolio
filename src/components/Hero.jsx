import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function Hero() {
  const rotatingRoles = ["Full Stack", "Next.js", "Laravel", "Supabase"];
  const [activeRole, setActiveRole] = useState(0);
  const photoZoom = 1;
  const photoPosition = "30% 50%";

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveRole((current) => (current + 1) % rotatingRoles.length);
    }, 1800);

    return () => clearInterval(timer);
  }, [rotatingRoles.length]);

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
          <div className="flex flex-col-reverse gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="lg:max-w-3xl">
              <p className="section-kicker">Développeur Web Full Stack</p>
              <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-100">
                Omar Nachit
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xl font-semibold text-zinc-600 dark:text-zinc-300">
                <span>Étudiant en Licence Professionnelle CNEA</span>
                <span className="text-zinc-400 dark:text-zinc-500">|</span>
                <span className="relative inline-flex h-8 min-w-[110px] items-center text-brand-600 dark:text-brand-500">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingRoles[activeRole]}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="absolute left-0"
                    >
                      {rotatingRoles[activeRole]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>
              <p class="mt-6 max-w-3xl leading-relaxed text-zinc-600 dark:text-zinc-300">
                Étudiant en Licence professionnelle CNEA à l&apos;Université de Nîmes,
                basé à Mende, je suis titulaire d&apos;un Diplôme de Technicien Spécialisé
                en Développement Web Full Stack. Passionné par la conception d&apos;applications
                modernes, je recherche un stage pour contribuer à des projets concrets
                et renforcer mes compétences au sein d&apos;une équipe technique.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                  Université de Nîmes - Antenne de Mende
                </span>
                <span className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                  DTS Développement Web Full Stack
                </span>
                <span className="rounded-full border border-brand-500/30 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600 dark:bg-brand-500/10 dark:text-brand-500">
                  Stage 3 à 6 mois - Avril 2027
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="btn-primary">
                  Voir mes projets
                </a>
                <a href="#contact" className="btn-secondary">
                  Me contacter
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end lg:pl-8">
              <div className="h-56 w-56 overflow-hidden rounded-full shadow-xl ring-4 ring-white/80 sm:h-72 sm:w-72 lg:h-80 lg:w-80 dark:ring-zinc-200/20">
                <img
                  src="/photo CV.png"
                  alt="Photo de profil d'Omar Nachit"
                  className="h-full w-full object-cover brightness-105 contrast-105"
                  style={{ transform: `scale(${photoZoom})`, objectPosition: photoPosition }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
