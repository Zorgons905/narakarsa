import { Card } from "@/components/1_atoms";
import { Carousel } from "@/components/2_molecules";

interface PromoItem {
    id: string;
    title: string;
    subtitle: string;
}

export function NewsPromo({ promos }: { promos: PromoItem[] }) {
    return (
        <section aria-labelledby="news-promo-heading" className="space-y-3">
            <h2
                className="text-lg font-semibold tracking-tight text-[#202124]"
                id="news-promo-heading"
            >
                News & Promo
            </h2>
            <Carousel orientation="horizontal" totalDots={promos.length}>
                {promos.map((promo) => (
                    <Card
                        key={promo.id}
                        className="min-w-[85%] snap-start bg-surface-high p-5 sm:min-w-[75%]"
                    >
                        <h3 className="text-base font-semibold text-on-surface">{promo.title}</h3>
                        <p className="mt-1 text-xs text-on-surface-muted">{promo.subtitle}</p>
                    </Card>
                ))}
            </Carousel>
        </section>
    );
}