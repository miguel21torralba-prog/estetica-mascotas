// components/ServiceCard.tsx
import Link from "next/link";

type Props = {
  title: string;
  description: string;
  image: string;
  href: string;
  tone?: "theme" | "teal";
};

export default function ServiceCard({
  title,
  description,
  image,
  href,
  tone = "theme",
}: Props) {
  const teal = tone === "teal";

  return (
    <Link
      href={href}
      className={
        "group flex w-80 flex-col overflow-hidden rounded-2xl border shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl " +
        (teal
          ? "border-white/10 bg-white/[0.06] hover:border-amber-300/40"
          : "border-foreground/10 bg-foreground/5")
      }
    >
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className={"text-lg font-semibold leading-snug " + (teal ? "text-white" : "")}>
          {title}
        </h3>
        <p
          className={
            "line-clamp-2 text-sm " + (teal ? "text-white/60" : "text-foreground/60")
          }
        >
          {description}
        </p>

        <span
          className={
            "mt-auto pt-3 text-sm font-medium " +
            (teal ? "text-amber-300" : "text-accent")
          }
        >
          Ver más{" "}
          <span className="inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
