import { motion } from "framer-motion";

function Contact() {
  const contacts = [
    {
      label: "Email",
      href: "mailto:nachitomar53@gmail.com",
      logo: "https://cdn.simpleicons.org/gmail/EA4335",
      value: "nachitomar53@gmail.com",
    },
    {
      label: "Telephone",
      href: "tel:+33751013971",
      logo: "https://cdn.simpleicons.org/whatsapp/25D366",
      value: "+33 751013971",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/omar-nachit/",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
      value: "linkedin.com/in/omar-nachit",
    },
    {
      label: "GitHub",
      href: "https://github.com/omarnachit",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      value: "github.com/omarnachit",
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="glass-card p-8"
        >
          <p className="section-kicker">Contact</p>
          <h2 className="section-title">Disponible pour stage</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-zinc-600 dark:text-zinc-300">
            Je recherche un stage en développement Web Full Stack de 3 à 6 mois,
            à partir d&apos;avril 2027, pour mettre mes compétences au service de projets
            concrets et évoluer au sein d&apos;une équipe technique.
          </p>

          <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                className="group flex items-center gap-3 rounded-xl border border-zinc-300 bg-white px-4 py-3 font-semibold text-zinc-700 transition hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                href={contact.href}
                target={contact.label === "Email" || contact.label === "Telephone" ? "_self" : "_blank"}
                rel={contact.label === "Email" || contact.label === "Telephone" ? undefined : "noreferrer"}
              >
                <img src={contact.logo} alt={contact.label} className="h-5 w-5" loading="lazy" />
                {contact.value}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
