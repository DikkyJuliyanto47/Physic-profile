import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { publicMetadata } from "@/config/seo";
import { getPublishedNews, normalizeNewsCategory, normalizeNewsQuery } from "@/lib/data";
import { Container, PageBreadcrumb, Section } from "@/components/ui";
import {
  CategoryWidget,
  FeaturedNews,
  NewsList,
  NewsSearch,
} from "@/components/features/news";

interface BeritaPageProps {
  searchParams: Promise<{
    kategori?: string | string[];
    q?: string | string[];
  }>;
}

export const metadata = publicMetadata(
  "Berita PSI Surabaya",
  "Berita organisasi, kegiatan ilmiah, dan informasi terbaru Physical Society of Indonesia Cabang Surabaya.",
  "/news",
);

export default async function BeritaPage({ searchParams }: BeritaPageProps) {
  const params = await searchParams;
  const kategori = normalizeNewsCategory(params.kategori);
  const query = normalizeNewsQuery(params.q);
  const newsItems = await getPublishedNews(kategori, query);

  const isFiltered = Boolean(kategori || query);

  const featuredNews = isFiltered ? undefined : newsItems[0];
  const archiveNews = isFiltered ? newsItems : newsItems.slice(1);

  return (
    <Section className="pt-10 lg:pt-12">
      <BreadcrumbJsonLd
        items={[
          { name: "Beranda", path: "/" },
          { name: "Berita", path: "/news" },
        ]}
      />
      <Container>
        <div className="flex flex-col gap-8">
          <PageBreadcrumb
            items={[{ label: "Beranda", href: "/" }, { label: "Berita" }]}
          />

          {featuredNews && <FeaturedNews item={featuredNews} />}

          <section className="flex flex-col gap-5 pt-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-primary-950 sm:text-3xl">
                Semua Berita
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-muted">
                Informasi dan perkembangan terbaru dari PSI Cabang Surabaya.
              </p>
            </div>

            <NewsSearch key={query} />

            <CategoryWidget activeCategory={kategori} searchQuery={query} />

            <NewsList items={archiveNews} />
          </section>
        </div>
      </Container>
    </Section>
  );
}
