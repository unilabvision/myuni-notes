import { AppHeader } from "@/components/AppHeader";
import {
  CreateNotebookCard,
  FeaturedNotebookCard,
  NotebookCard,
} from "@/components/home/NotebookCards";
import { notebooks } from "@/lib/mock-data";

export default function HomePage() {
  const featured = notebooks.filter((n) => n.featured).slice(0, 3);
  const recent = notebooks;
  const isEmpty = notebooks.length === 0;

  return (
    <div className="home-ambient min-h-dvh">
      <AppHeader />

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <section className="animate-fade-up">
          <header className="mb-5 w-full sm:mb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-ui sm:tracking-[0.22em]">
              MyUNI Notes
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-syne)] text-[1.75rem] font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              <span className="text-gradient-brand">Not defterlerin</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
              Kaynaklarını bir araya getir, sohbet et, çalışmanı Studio ile
              şekillendir — her şey hesabına özel.
            </p>
            <div
              className="mt-4 h-px w-14 bg-gradient-to-r from-primary-ui to-transparent sm:w-16"
              aria-hidden
            />
          </header>

          {isEmpty ? (
            <div className="panel-gradient flex min-h-[140px] items-center rounded-2xl px-5 py-8 sm:min-h-[168px] sm:px-8 sm:py-10">
              <div className="relative z-[1] w-full max-w-xl">
                <p className="font-[family-name:var(--font-syne)] text-base font-medium tracking-tight text-foreground sm:text-lg">
                  Öne çıkanlar henüz boş
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Oluşturduğun not defterleri burada hesabına özel görünür. İlk
                  defterinle bu alan canlanır.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {featured.map((notebook) => (
                <FeaturedNotebookCard key={notebook.id} notebook={notebook} />
              ))}
            </div>
          )}
        </section>

        <section
          className="mt-10 animate-fade-up sm:mt-12"
          style={{ animationDelay: "80ms" }}
        >
          <header className="mb-4 w-full sm:mb-5">
            <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold leading-tight tracking-tight text-foreground sm:text-2xl">
              Son kullanılan not defterleri
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Çalışmaya kaldığın yerden devam et
            </p>
          </header>

          <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            <CreateNotebookCard />
            {recent.map((notebook, index) => (
              <NotebookCard
                key={notebook.id}
                notebook={notebook}
                index={index + 1}
              />
            ))}
          </div>

          {isEmpty ? (
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:mt-5">
              Bu alan hesabına özeldir. Sağ üstten giriş yapıp ilk not
              defterini oluşturarak başla.
            </p>
          ) : null}
        </section>
      </main>
    </div>
  );
}
