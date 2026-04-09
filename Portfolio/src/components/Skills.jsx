import { motion } from 'framer-motion'

const CATEGORIES = [
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: '⚛' },
      { name: 'JavaScript', icon: 'JS' },
      { name: 'HTML5', icon: '</>' },
      { name: 'CSS3', icon: '#' },
      { name: 'Tailwind CSS', icon: 'TW' },
    ],
  },
  {
    title: 'Backend & lenguajes',
    items: [
      { name: 'Node.js', icon: '⬢' },
      { name: 'Python', icon: '🐍' },
      { name: 'APIs REST', icon: '⇄' },
    ],
  },
  {
    title: 'Datos',
    items: [
      { name: 'SQL', icon: '◇' },
      { name: 'Bases de datos relacionales', icon: '🗄' },
    ],
  },
  {
    title: 'Herramientas & entorno',
    items: [
      { name: 'Git', icon: '⎇' },
      { name: 'GitHub', icon: '◎' },
      { name: 'VS Code', icon: '{}' },
      { name: 'Windows / Linux', icon: '◫' },
    ],
  },
  {
    title: 'Hardware & sistemas',
    items: [
      { name: 'Ensamblaje y diagnóstico', icon: '⚙' },
      { name: 'Arquitectura de PC', icon: '▤' },
    ],
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

export default function Skills() {
  return (
    <section
      id="habilidades"
      className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
            Habilidades
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Tecnologías y competencias
          </h2>
          <p className="mt-4 max-w-2xl text-ink-muted">
            Herramientas que uso para desarrollar, documentar y mantener proyectos, junto con mi base en hardware
            y sistemas.
          </p>
        </motion.div>

        <div className="mt-14 space-y-12">
          {CATEGORIES.map((cat, catIndex) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: catIndex * 0.05 }}
            >
              <h3 className="mb-4 flex items-center gap-3 text-lg font-semibold text-ink">
                <span className="h-px flex-1 max-w-[3rem] bg-gradient-to-r from-gray-400 to-transparent dark:from-gray-500" />
                {cat.title}
              </h3>
              <motion.ul
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                className="flex flex-wrap gap-3"
              >
                {cat.items.map((tech) => (
                  <motion.li
                    key={tech.name}
                    variants={item}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="group"
                  >
                    <span className="flex items-center gap-3 rounded-xl border border-gray-200 bg-surface-muted px-4 py-3 shadow-sm transition hover:border-gray-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800/40 dark:hover:border-gray-600">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-800 text-sm font-bold text-white dark:bg-gray-200 dark:text-gray-900">
                        {tech.icon}
                      </span>
                      <span className="text-sm font-medium text-ink">{tech.name}</span>
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
