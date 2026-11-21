import { motion } from "framer-motion";

function Certificates() {
  const certificates = [
    {
      title: "Python Programming",
      issuer: "Cisco Networking Academy",
      logo: "https://cdn.simpleicons.org/cisco/1BA0D7",
    },
    {
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      logo: "https://cdn.simpleicons.org/freecodecamp/0A0A23",
    },
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      logo: "https://cdn.simpleicons.org/javascript/F7DF1E",
    },
  ];

  return (
    <section id="certificates" className="py-16 sm:py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <p className="section-kicker">Certificats</p>
          <h2 className="section-title">Certifications</h2>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {certificates.map((certificate, index) => (
              <motion.article
                key={certificate.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-soft dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex items-center gap-3">
                  <img src={certificate.logo} alt={certificate.issuer} className="h-8 w-8 rounded-md" loading="lazy" />
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                    {certificate.issuer}
                  </p>
                </div>
                <h3 className="mt-4 text-base font-bold text-zinc-900 dark:text-zinc-100">{certificate.title}</h3>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Certificates;
