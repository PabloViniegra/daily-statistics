import { getStatistics } from "@/lib/statistics";
import { LazyStatisticCard } from "@/components/statistics/lazy-statistic-card";

export default async function RSCStatistics() {
  const statisticsShort = await getStatistics();

  return (
    <article className="w-full max-w-7xl mx-auto px-4">
      <header className="text-center my-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-sans tracking-tight">
          Dashboard de Estadísticas Diarias
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-serif leading-relaxed">
          Explora métricas empresariales y KPIs en tiempo real con nuestros
          gráficos interactivos. Visualiza datos importantes para la toma de
          decisiones estratégicas y análisis de rendimiento.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-muted-foreground">
          <span className="px-3 py-1 bg-muted rounded-full font-mono">
            Analytics
          </span>
          <span className="px-3 py-1 bg-muted rounded-full font-mono">
            Business Intelligence
          </span>
          <span className="px-3 py-1 bg-muted rounded-full font-mono">
            Data Visualization
          </span>
          <span className="px-3 py-1 bg-muted rounded-full font-mono">
            Real-time Metrics
          </span>
        </div>
      </header>

      <section aria-labelledby="statistics-grid-title">
        <h2 id="statistics-grid-title" className="sr-only">
          Gráficos y visualizaciones de estadísticas
        </h2>
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
        >
          {statisticsShort.map((statistic, index) => (
            <LazyStatisticCard
              key={`${statistic.id}-${index}`}
              statisticId={statistic.id}
              title={statistic.title}
            />
          ))}
        </div>
      </section>
    </article>
  );
}
