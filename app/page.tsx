import ServiceCard from "@/components/ServiceCard";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-8 p-8">
      <h1 className="text-4xl font-bold">Servicios Caninos</h1>

      <p className="text-lg text-default-500">
        Todo lo que tu mejor amigo necesita.
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        <ServiceCard
          title="Corte de pelo"
          description="Dale a tu mascota un estilo limpio y cómodo."
          image="/images/corte.webp"
          href="/corte"
        />

        <ServiceCard
          title="Baño para todas las razas"
          description="Mantén a tu mascota limpia y fresca."
          image="/images/bano.webp"
          href="/bano"
        />

        <ServiceCard
          title="Venta de accesorios"
          description="Encuentra accesorios para consentir a tu mascota."
          image="/images/accesorios.webp"
          href="/products"
        />
      </div>
    </main>
  );
}