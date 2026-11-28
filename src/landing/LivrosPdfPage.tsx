import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Download, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LandingFooter } from './components/LandingFooter';
import { LandingNavbar } from './components/LandingNavbar';
import { getBookDownloadUrl, getBookViewUrl, pdfBooks } from './data/booksPdf';

export function LivrosPdfPage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="landing-shell flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
      <LandingNavbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar ao início
          </Link>
        </motion.div>

        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="mb-2 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: 'var(--landing-links)' }} />
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Livros em PDF</h1>
          </div>
          <p className="pl-[22px] text-sm text-muted-foreground">
            Clique na capa para abrir o livro no navegador ou utilize o botão de download quando disponível.
          </p>
        </motion.header>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5">
          {pdfBooks.map((book, index) => {
            const viewUrl = getBookViewUrl(book);
            const downloadUrl = getBookDownloadUrl(book);

            return (
              <motion.article
                key={book.id}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : Math.min(index * 0.03, 0.3), duration: 0.4 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/25"
              >
                <a
                  href={viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Abrir ${book.title} no navegador`}
                  className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-gray-100/80 p-3 dark:bg-white/[0.03]">
                    <img
                      src={encodeURI(book.coverSrc)}
                      alt={`Capa de ${book.title}`}
                      loading="lazy"
                      className="h-full w-full object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-background/85 px-2 py-0.5 text-[10px] font-semibold text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      <ExternalLink className="h-2.5 w-2.5" />
                      Abrir
                    </span>
                  </div>

                  <div className="flex flex-1 items-center justify-center px-3 pt-3 pb-2">
                    <h2 className="line-clamp-2 text-center font-sans text-xs font-semibold leading-snug text-foreground sm:text-[13px]">
                      {book.title}
                    </h2>
                  </div>
                </a>

                {downloadUrl && (
                  <div className="px-3 pb-3 pt-1">
                    <a
                      href={downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      title={`Baixar PDF: ${book.title}`}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-gray-50 px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-gray-100 hover:text-foreground dark:bg-white/[0.03] dark:hover:bg-white/[0.07]"
                    >
                      <Download className="h-3 w-3 shrink-0" />
                      <span>Baixar PDF</span>
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
