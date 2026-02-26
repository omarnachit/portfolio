import { motion } from "framer-motion";

function Contact() {
  const contacts = [
    {
      label: "Email",
      href: "mailto:votremail@email.com",
      logo: "https://cdn.simpleicons.org/gmail/EA4335",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/votreprofil",
      logo: "https://cdn.simpleicons.org/linkedin/0A66C2",
    },
    {
      label: "GitHub",
      href: "https://github.com/votreprofil",
      logo: "https://cdn.simpleicons.org/github/181717",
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
          <p className="section-kicker">Opportunites</p>
          <h2 className="section-title">Contact</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-zinc-600 dark:text-zinc-300">
            Je recherche une alternance en developpement web full stack dans des entreprises en France.
            Je peux intervenir sur des missions front-end React, back-end Node.js et integration de bases PostgreSQL/Supabase.
          </p>

          <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                className="group flex items-center gap-3 rounded-xl border border-zinc-300 bg-white px-4 py-3 font-semibold text-zinc-700 transition hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                href={contact.href}
                target={contact.label === "Email" ? "_self" : "_blank"}
                rel={contact.label === "Email" ? undefined : "noreferrer"}
              >
                <img src={contact.logo} alt={contact.label} className="h-5 w-5" loading="lazy" />
                {contact.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;