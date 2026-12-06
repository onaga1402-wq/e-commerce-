import { Headset, ShieldCheck, Truck, Undo2, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";

const BENEFITS: { title: string; description: string; icon: LucideIcon; tint: string }[] = [
  {
    title: "Free Shipping",
    description: "On orders over EGP 500",
    icon: Truck,
    tint: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Secure Payment",
    description: "Protected payment details",
    icon: ShieldCheck,
    tint: "bg-sky-50 text-sky-600",
  },
  {
    title: "Easy Returns",
    description: "Returns on eligible items",
    icon: Undo2,
    tint: "bg-amber-50 text-amber-600",
  },
  {
    title: "24/7 Support",
    description: "Phone and email support",
    icon: Headset,
    tint: "bg-violet-50 text-violet-600",
  },
];

export function ServiceBenefits({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section className="bg-mint" aria-label="Service promises">
        <Container className="py-4">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit) => (
              <li key={benefit.title} className="flex min-w-0 items-center gap-3">
                <BenefitIcon benefit={benefit} small />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy">{benefit.title}</p>
                  <p className="text-xs text-copy">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-zinc-50" aria-label="Why shop with FreshCart">
      <Container className="py-8 sm:py-10">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => (
            <li
              key={benefit.title}
              className="flex h-full min-w-0 items-start gap-3 rounded-lg border border-line bg-white p-4"
            >
              <BenefitIcon benefit={benefit} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-navy">{benefit.title}</p>
                <p className="mt-1 text-sm text-copy">{benefit.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function BenefitIcon({
  benefit,
  small = false,
}: {
  benefit: (typeof BENEFITS)[number];
  small?: boolean;
}) {
  const Icon = benefit.icon;
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full",
        small ? "size-9" : "size-11",
        benefit.tint,
      )}
    >
      <Icon className={small ? "size-4" : "size-5"} aria-hidden="true" />
    </span>
  );
}
