"use client"

import { Header } from "@/components/header"
import { useI18n } from "@/lib/i18n"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { About } from "@/components/about"
import  CTA  from "@/components/cta"
import { Footer } from "@/components/footer"
import ChatbotWidget from "@/components/chatbot-widget"
import { I18nProvider } from "@/lib/i18n"

export default function Home() {
  return (
    <>
      <I18nProvider>
        <Header />
        <main>
          <Hero />
          <Projects />
          <Services />
          <Process />
          <About />
          <CTA />
        </main>
        <Footer />
      </I18nProvider>

      <ChatbotWidget />
    </>
  )
}

function Projects() {
  const { locale } = useI18n()
  const es = locale === "es"
  const projects = [
    { name: "VERLO", url: "https://verlo.lat", domain: "verlo.lat", industry: "PROPTECH / ARGENTINA", color: "bg-pink-100 text-pink-950", title: es ? "Una nueva forma de alquilar en Argentina." : "A new way to rent in Argentina.", description: es ? "Marketplace inmobiliario que conecta propietarios e inquilinos y digitaliza el camino hacia el contrato de alquiler." : "A real estate marketplace connecting landlords and tenants and digitizing the rental journey.", features: es ? ["Matching inmobiliario", "Identidad biométrica", "Contratos y firma electrónica", "Pagos y garantías", "Notificaciones automáticas"] : ["Real estate matching", "Biometric identity", "Contracts and electronic signatures", "Payments and guarantees", "Automated notifications"] },
    { name: "VAMO NENE", url: "https://vamonene.com", domain: "vamonene.com", industry: "DIGITAL COMMERCE / GLOBAL", color: "bg-amber-100 text-stone-950", title: es ? "Un negocio digital con compradores en todo el mundo." : "A digital business with customers around the world.", description: es ? "Plataforma de monetización de contenidos con venta directa, pagos internacionales mediante Stripe y acceso privado para compradores." : "A content monetization platform with direct sales, international Stripe payments and private customer access.", features: es ? ["Stripe", "Compradores internacionales", "Comercio digital directo", "Acceso privado", "WhatsApp"] : ["Stripe", "International customers", "Direct digital commerce", "Private access", "WhatsApp"] }
  ]
  return (
    <section id="projects" className="scroll-mt-20 bg-secondary/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-xs font-mono uppercase tracking-wider text-primary">{es ? "Portfolio / En producción" : "Portfolio / Live products"}</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{es ? "Negocios digitales reales." : "Real digital businesses."}</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{es ? "Dos industrias, dos modelos de negocio y productos que podés explorar hoy." : "Two industries, two business models and products you can explore today."}</p>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {projects.map(p => (
            <article key={p.name} className="overflow-hidden rounded-2xl border border-border bg-background">
              <div className={p.color + " flex min-h-56 flex-col justify-between p-8 sm:p-10"}>
                <span className="text-xs font-semibold tracking-widest">{p.industry}</span>
                <div><h3 className="text-5xl font-bold tracking-tight">{p.name}</h3><p className="mt-3 text-sm">{p.domain}</p></div>
              </div>
              <div className="p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{es ? "En producción" : "Live in production"}</p>
                <h4 className="mt-3 text-2xl font-bold text-foreground">{p.title}</h4>
                <p className="mt-4 leading-relaxed text-muted-foreground">{p.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">{p.features.map(f => <li key={f} className="rounded-full border border-border px-3 py-1 text-sm text-foreground">{f}</li>)}</ul>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90">{es ? "Explorar plataforma" : "Explore platform"} <span aria-hidden="true" className="ml-2">↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
