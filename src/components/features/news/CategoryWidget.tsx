import Link from "next/link";

const CATEGORIES = [
  { value: "", label: "Semua" },
  { value: "ORGANISASI", label: "Organisasi" },
  { value: "SEMINAR", label: "Seminar" },
  { value: "WORKSHOP", label: "Workshop" },
  { value: "PERTEMUAN_RUTIN", label: "Pertemuan Rutin" },
  { value: "KERJASAMA", label: "Kerjasama" },
  { value: "PRESTASI_ANGGOTA", label: "Prestasi Anggota" },
];

interface CategoryWidgetProps {
  activeCategory?: string;
  searchQuery?: string;
}

export function CategoryWidget({
  activeCategory = "",
  searchQuery = "",
}: CategoryWidgetProps) {
  return (
    <nav aria-label="Kategori berita" className="border-y border-border">
      <div className="flex flex-wrap items-center gap-x-6">
        {CATEGORIES.map((category) => {
          const params = new URLSearchParams();
          if (searchQuery) params.set("q", searchQuery);

          if (category.value) {
            params.set("kategori", category.value);
          }

          const href = params.size ? `/news?${params}` : "/news";
          const active = activeCategory === category.value;

          return (
            <Link
              key={category.value || "all"}
              href={href}
              aria-current={active ? "page" : undefined}
              className={[
                "border-b-2 py-3 text-sm font-medium transition-colors",
                active
                  ? "border-primary-700 text-primary-800"
                  : "border-transparent text-foreground-muted hover:border-primary-200 hover:text-primary-700",
              ].join(" ")}
            >
              {category.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}