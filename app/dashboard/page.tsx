import { SmartPrefetchLink } from "../components/SmartPrefetchLink";

export default function Dashboard() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">📊 Dashboard</h1>
      <p className="mt-2">Page critique préchargée automatiquement.</p>

      <nav className="mt-4">
        <SmartPrefetchLink href="/">Accueil</SmartPrefetchLink>
        <SmartPrefetchLink href="/checkout" critical>
          Checkout
        </SmartPrefetchLink>
      </nav>
    </main>
  );
}
