import { motion } from 'framer-motion'

const ROLES = [
  {
    company: 'ETH KIPU',
    role: 'Pasante',
    period: 'ago. 2024 — dic. 2024',
    description:
      'Participé en el proyecto diseñando presentaciones, la cultura de la empresa, iconos y comprendiendo la lógica del código.',
  },
]

export default function Experience() {
  return (
    <section
      id="experiencia"
      className="scroll-mt-24 border-t border-gray-200 bg-surface-muted/50 px-4 py-20 dark:border-gray-800 dark:bg-gray-900/40 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
            Experiencia
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Trayectoria laboral
          </h2>
        </motion.div>

        <div className="relative mt-14">
          <div
            className="absolute left-[11px] top-2 bottom-4 w-0.5 bg-gradient-to-b from-gray-400 via-gray-300 to-transparent dark:from-gray-500 dark:via-gray-600 md:left-1/2 md:-ml-px"
            aria-hidden
          />

          <ul className="space-y-12">
            {ROLES.map((job, i) => (
              <motion.li
                key={job.company + job.period}
                initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col gap-4 md:grid md:grid-cols-2 md:gap-8 ${
                  i % 2 === 0 ? '' : 'md:text-right'
                }`}
              >
                <div
                  className={`pl-10 md:pl-0 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:order-2 md:pl-12 md:text-left'}`}
                >
                  <span className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-gray-300 bg-surface dark:border-gray-500 dark:bg-gray-800 md:left-1/2 md:-ml-3">
                    <span className="h-2 w-2 rounded-full bg-gray-600 dark:bg-gray-300" />
                  </span>
                  <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {job.period}
                  </p>
                  <p className="mt-1 text-xl font-bold text-ink">{job.company}</p>
                  <p className="text-base font-medium text-gray-600 dark:text-gray-300">{job.role}</p>
                </div>
                <div
                  className={`pl-10 md:pl-0 ${i % 2 === 0 ? 'md:pl-12' : 'md:order-1 md:pr-12 md:text-right'}`}
                >
                  <div className="rounded-2xl border border-gray-200 bg-surface p-6 shadow-sm dark:border-gray-700 dark:bg-surface">
                    <p className="text-ink-muted leading-relaxed">{job.description}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
