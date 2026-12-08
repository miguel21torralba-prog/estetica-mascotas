// app/page.tsx
import ServiceCard from "@/components/ServiceCard";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Home() {
  return (
    <div className={poppins.className + " text-white"}>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16">
        <header className="flex max-w-2xl flex-col items-start gap-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Servicios <span className="text-amber-300">Caninos</span>
          </h1>

          <p className="text-lg text-white/65">
            Todo lo que tu mejor amigo necesita, en un solo lugar.
          </p>
        </header>

        <section className="flex flex-wrap justify-center gap-6 md:justify-start">
          <ServiceCard
            tone="teal"
            title="Corte de pelo"
            description="Dale a tu mascota un estilo limpio y cómodo."
            image="/images/corte.webp"
            href="/corte"
          />

          <ServiceCard
            tone="teal"
            title="Baño para todas las razas"
            description="Mantén a tu mascota limpia y fresca."
            image="/images/bano.webp"
            href="/bano"
          />

          <ServiceCard
            tone="teal"
            title="Venta de accesorios"
            description="Encuentra accesorios para consentir a tu mascota."
            image="/images/accesorios.webp"
            href="/products"
          />
        </section>
      </main>
    </div>
  );
}