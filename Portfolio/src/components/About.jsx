import { useState } from 'react'
import { motion } from 'framer-motion'

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
}

export default function About() {
  const [photoOk, setPhotoOk] = useState(true)

  return (
    <section
      id="sobre-mi"
      className="scroll-mt-24 border-t border-gray-200 bg-surface-muted/50 px-4 py-20 dark:border-gray-800 dark:bg-gray-900/40 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...fade}>
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
            Sobre mí
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Perfil profesional
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            {...fade}
            transition={{ ...fade.transition, delay: 0.05 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-200 to-gray-400 shadow-xl dark:border-gray-600 dark:from-gray-700 dark:to-gray-900 lg:mx-0">
              {photoOk ? (
                <img
                  src="/profile.jpg"
                  alt="Marcos Nahuel Pérez"
                  className="h-full w-full object-cover object-top"
                  onError={() => setPhotoOk(false)}
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/80 bg-gray-600 text-3xl font-bold text-white shadow-inner dark:border-gray-800 dark:bg-gray-500">
                    MP
                  </div>
                  <p className="mt-6 text-sm font-medium text-gray-800 dark:text-gray-200">
                    Foto próximamente
                  </p>
                  <p className="mt-1 text-xs text-gray-600 dark:text-gray-400">
                    Guardá tu foto como <code className="rounded bg-black/10 px-1 dark:bg-white/10">public/profile.jpg</code>
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            {...fade}
            transition={{ ...fade.transition, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="prose prose-gray max-w-none dark:prose-invert">
              <p className="text-lg leading-relaxed text-ink-muted">
                Soy un apasionado por la informática, con un enfoque especial en el hardware y un sólido
                conocimiento en programación. Me interesa comprender a fondo el funcionamiento de los sistemas
                y perfeccionar mis habilidades para crear soluciones innovadoras y eficientes.
              </p>
            </div>

            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-200 bg-surface p-5 dark:border-gray-700 dark:bg-surface">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Ubicación</dt>
                <dd className="mt-2 flex items-center gap-2 text-ink">
                  <PinIcon className="h-5 w-5 shrink-0 text-gray-500" />
                  Buenos Aires, Argentina
                </dd>
              </div>
              <div className="rounded-xl border border-gray-200 bg-surface p-5 dark:border-gray-700 dark:bg-surface">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Rol</dt>
                <dd className="mt-2 text-ink">Técnico en Computación</dd>
              </div>
              <div className="rounded-xl border border-gray-200 bg-surface p-5 sm:col-span-2 dark:border-gray-700 dark:bg-surface">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Contacto directo</dt>
                <dd className="mt-2">
                  <a
                    href="mailto:marcos.remi06@gmail.com"
                    className="font-medium text-gray-800 underline-offset-4 transition hover:underline dark:text-gray-200"
                  >
                    marcos.remi06@gmail.com
                  </a>
                </dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function PinIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}
