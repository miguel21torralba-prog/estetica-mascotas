export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Servicios Caninos",
  description: "Corte, baño y accesorios para tu mascota.",
  navItems: [
    { label: "Inicio", href: "/" },
    { label: "Corte", href: "/corte" },
    { label: "Baño", href: "/bano" },
    { label: "Accesorios", href: "/products" },
  ],
  navMenuItems: [
    { label: "Inicio", href: "/" },
    { label: "Corte", href: "/corte" },
    { label: "Baño", href: "/bano" },
    { label: "Accesorios", href: "/products" },
  ],
  links: {
    github: "https://github.com/heroui-inc/heroui",
    twitter: "https://twitter.com/hero_ui",
    docs: "https://heroui.com",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};