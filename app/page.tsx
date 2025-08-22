import { SmartPrefetchLink } from "./components/SmartPrefetchLink";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">🏠 Home</h1>
      <p className="mt-2">Bienvenue sur la page d’accueil.</p>

      <nav className="mt-4">
        {/* Liens normaux → intention-based */}
        <SmartPrefetchLink href="/about">À propos</SmartPrefetchLink>
        <SmartPrefetchLink href="/contact">Contact</SmartPrefetchLink>

        {/* Liens critiques → prefetch auto */}
        <SmartPrefetchLink href="/dashboard" critical>
          Dashboard
        </SmartPrefetchLink>
        <SmartPrefetchLink href="/checkout" critical>
          Checkout
        </SmartPrefetchLink>
      </nav>
    </main>
  );
}
