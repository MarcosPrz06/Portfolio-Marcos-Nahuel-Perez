import { motion } from 'framer-motion'

const PROJECTS = [
  {
    name: 'Wedo Taskys',
    description:
      'Página web tipo lista To-Do grupal para trabajar en equipo y mantener el orden. Participé en el desarrollo del front y backend y en la documentación del proyecto.',
    tech: ['React', 'Node.js', 'Colaboración full-stack', 'Documentación'],
    link: 'https://github.com/RenzoPS/wedo-taskys',
  },
]

export default function Projects() {
  return (
    <section id="proyectos" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
            Proyectos
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Trabajos destacados
          </h2>
          <p className="mt-4 max-w-2xl text-ink-muted">
            Proyectos en los que colaboré o que representan mi experiencia práctica.
          </p>
        </motion.div>

        <ul className="mt-14 grid gap-8 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.li
              key={project.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group flex flex-col rounded-2xl border border-gray-200 bg-surface-muted/80 p-8 shadow-sm transition hover:border-gray-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800/30 dark:hover:border-gray-600"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold text-ink">{project.name}</h3>
                <span className="rounded-lg bg-gray-800 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white dark:bg-gray-200 dark:text-gray-900">
                  Repo
                </span>
              </div>
              <p className="flex-1 text-ink-muted leading-relaxed">{project.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-gray-200 bg-surface px-3 py-1 text-xs font-medium text-ink-muted dark:border-gray-600 dark:bg-gray-900/50"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-800 transition group-hover:gap-3 dark:text-gray-200"
              >
                Ver en GitHub
                <ArrowIcon className="h-4 w-4" />
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ArrowIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  )
}
