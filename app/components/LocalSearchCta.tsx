import { pages } from '@/app/lib/seoContent';

const targets = pages
  .filter(
    (p) =>
      p.type === 'service_hub' ||
      p.type === 'location' ||
      p.type === 'industry',
  )
  .slice(0, 6);

export const LocalSearchCta = () => {
  return (
    <section aria-labelledby="local-search" className="w-full">
      <div className="max-w-6xl mx-auto bg-[#1a1a1a] border border-white/10 p-8 md:p-12 rounded-3xl">
        <h2 id="local-search" className="text-3xl font-bold text-white mb-3">
          Need a website or web app?
        </h2>
        <p className="text-gray-400 mb-8 max-w-2xl">
          The pages below cover website work for businesses in Vaijapur and
          Chhatrapati Sambhajinagar. Each one states what is built and how to get
          a quote.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {targets.map((page) => (
            <a
              key={page.slug}
              href={page.slug}
              className="group bg-white/5 border border-white/10 p-6 rounded-2xl transition-all hover:border-primary/40"
            >
              <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                {page.h1}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {page.meta_description}
              </p>
            </a>
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          <a
            href="/contact"
            className="px-6 py-3 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors"
          >
            Send a project enquiry
          </a>
        </div>
      </div>
    </section>
  );
};