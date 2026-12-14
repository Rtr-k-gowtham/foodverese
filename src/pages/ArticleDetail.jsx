import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, BookOpen } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Container from '../components/common/Container';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import CTASection from '../components/common/CTASection';
import { articleDetails } from '../data/pagesData';

/**
 * Dedicated Article & Culinary Insight Detail Page (/articles/:articleId).
 */
export default function ArticleDetail() {
  const { articleId } = useParams();
  const article =
    articleDetails.find((a) => a.id === articleId) || articleDetails[0];

  const relatedArticles = articleDetails
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-[#292725]">
      <Header />

      <main>
        <PageHero
          label={article.category}
          title={article.title}
          breadcrumbs={[
            { label: 'Contact & Resources', to: '/contact' },
            { label: 'Articles', to: '/contact#articles' },
            { label: article.title },
          ]}
        />

        <section className="bg-white py-12 lg:py-16">
          <Container>
            <div className="mx-auto max-w-4xl">
              <div className="mb-6">
                <Link
                  to="/contact#articles"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#741B20] hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Articles &amp; Insights
                </Link>
              </div>

              {/* Meta Bar */}
              <div className="flex flex-wrap items-center gap-4 border-b border-[#E5E0D8] pb-5 text-[13px] text-[#5C5752]">
                <span className="rounded-[3px] bg-[#38651C] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-[#741B20]" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#B69A63]" />
                  {article.readTime}
                </span>
              </div>

              {/* Lead Summary */}
              <p className="mt-6 text-[17px] font-medium leading-[1.7] text-[#292725]">
                {article.description}
              </p>

              {/* Featured Image */}
              <div className="mt-7 overflow-hidden border border-[#E5E0D8] bg-white p-2">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Key Takeaways Box */}
              <div className="mt-8 border border-[#E5E0D8] bg-white p-6 sm:p-7">
                <p className="font-cursive text-[16px] font-medium text-[#741B20]">
                  Executive Summary
                </p>
                <h2 className="mt-1 text-[16px] font-semibold uppercase tracking-[0.06em] text-[#292725]">
                  Key Takeaways
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {article.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#292725]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38651C]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Article Body Sections */}
              <div className="mt-9 space-y-8">
                {article.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h2 className="text-xl font-semibold text-[#292725] sm:text-2xl">
                      {sec.heading}
                    </h2>
                    <p className="mt-3 text-[15px] leading-[1.8] text-[#5C5752]">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Strip */}
              <div className="mt-10 flex flex-wrap items-center gap-3.5 border-t border-[#E5E0D8] pt-8">
                {article.relatedLink && (
                  <Button to={article.relatedLink.to} variant="primary" size="lg">
                    {article.relatedLink.label}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
                <Button to="/contact" variant="outlineDark" size="lg">
                  Request Product Samples
                </Button>
              </div>
            </div>
          </Container>
        </section>

        {/* Related Articles */}
        <section className="border-t border-[#E5E0D8] bg-white py-14 lg:py-16">
          <Container>
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-cursive text-[16px] font-medium text-[#741B20]">
                  Further Reading
                </p>
                <h2 className="text-2xl font-semibold text-[#292725]">
                  More Industry Insights
                </h2>
              </div>
              <Link
                to="/contact#articles"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#741B20] hover:underline"
              >
                All Articles
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/articles/${rel.id}`}
                  className="group flex flex-col border border-[#E5E0D8] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A63]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border border-[#E5E0D8] bg-white">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <span className="inline-block rounded-[3px] bg-[#38651C] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                        {rel.category}
                      </span>
                      <h3 className="mt-2 text-[16px] font-semibold leading-snug text-[#292725] group-hover:text-[#741B20]">
                        {rel.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-[#5C5752]">
                        {rel.description}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#741B20]">
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <CTASection
          label="Connect With Foodverse"
          title="Ready to Standardise Your Culinary Supply?"
          description="Speak with our Nagpur team for B2B product trials, technical sheets, or private-label partnerships."
          primaryButton={{ label: 'Get in Touch', to: '/contact' }}
          secondaryButton={{ label: 'Explore Products', to: '/products' }}
        />
      </main>

      <Footer />
    </div>
  );
}
