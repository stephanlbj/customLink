import { SmartPrefetchLink } from "../components/SmartPrefetchLink";

export default function Checkout() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">🛒 Checkout</h1>
      <p className="mt-2">
        Cette page est critique et préchargée dès qu’elle est visible.
      </p>

      <nav className="mt-4">
        <SmartPrefetchLink href="/">Accueil</SmartPrefetchLink>
        <SmartPrefetchLink href="/dashboard" critical>
          Dashboard
        </SmartPrefetchLink>
      </nav>
    </main>
  );
}
