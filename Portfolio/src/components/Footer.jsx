export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-gray-200 bg-surface px-4 py-10 dark:border-gray-800 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-center text-sm text-ink-muted sm:text-left">
          © {year} Marcos Nahuel Pérez. Técnico en Computación — Buenos Aires, Argentina.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium">
          <a
            href="#inicio"
            className="text-ink-muted transition hover:text-ink"
          >
            Volver arriba
          </a>
          <a
            href="https://github.com/MarcosPrz06"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-muted transition hover:text-ink"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/marcos-nahuel-perez-846079301"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-muted transition hover:text-ink"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
