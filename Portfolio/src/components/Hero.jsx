import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative scroll-mt-24 overflow-hidden px-4 pb-24 pt-28 sm:px-6 sm:pb-32 sm:pt-32 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-gray-300/40 blur-3xl dark:bg-gray-600/30" />
        <div className="absolute -left-16 bottom-10 h-64 w-64 rounded-full bg-gray-400/25 blur-3xl dark:bg-gray-500/20" />
      </div>

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gray-300 bg-surface-muted/80 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-ink-muted dark:border-gray-600 dark:bg-gray-800/60">
            <span className="h-1.5 w-1.5 rounded-full bg-gray-600 dark:bg-gray-300" aria-hidden />
            Buenos Aires, Argentina
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Marcos Nahuel{' '}
            <span className="bg-gradient-to-r from-gray-700 to-gray-500 bg-clip-text text-transparent dark:from-gray-200 dark:to-gray-400">
              Pérez
            </span>
          </h1>
          <p className="mt-4 text-lg font-medium text-gray-600 dark:text-gray-300 sm:text-xl">
            Técnico en Computación
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Apasionado por la informática, con foco en hardware y bases sólidas en programación. Busco
            entender los sistemas en profundidad y construir soluciones claras y eficientes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#proyectos"
            className="inline-flex items-center justify-center rounded-xl bg-gray-800 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-gray-900/15 transition hover:bg-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white dark:focus-visible:ring-gray-400"
          >
            Ver proyectos
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-xl border-2 border-gray-300 bg-transparent px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-gray-400 hover:bg-gray-100/50 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-800/50"
          >
            Contactame
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-16 flex flex-wrap gap-8 border-t border-gray-200 pt-10 dark:border-gray-700"
        >
          {[
            { k: 'Enfoque', v: 'Hardware & sistemas' },
            { k: 'Stack', v: 'Web full-stack' },
            { k: 'Meta', v: 'Soluciones eficientes' },
          ].map((item) => (
            <div key={item.k}>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{item.k}</p>
              <p className="mt-1 text-sm font-medium text-ink">{item.v}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
