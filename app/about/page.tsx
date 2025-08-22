import { SmartPrefetchLink } from "../components/SmartPrefetchLink";

export default function About() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">ℹ️ About</h1>
      <p className="mt-2">Ceci est la page À propos.</p>

      <nav className="mt-4">
        <SmartPrefetchLink href="/">Accueil</SmartPrefetchLink>
        <SmartPrefetchLink href="/contact">Contact</SmartPrefetchLink>
      </nav>
    </main>
  );
}
