// components/FormShell.tsx
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

type Props = {
  title: string;
  accent: string;
  subtitle?: string;
  children: ReactNode;
};

export default function FormShell({ title, accent, subtitle, children }: Props) {
  return (
    <div className={poppins.className + " text-white"}>
      <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-6 py-16">
        <header className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold tracking-tight">
            {title} <span className="text-amber-300">{accent}</span>
          </h1>
          {subtitle && <p className="text-white/65">{subtitle}</p>}
        </header>

        <div className="form-dark rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-lg sm:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}