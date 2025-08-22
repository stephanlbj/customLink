import { SmartPrefetchLink } from "../components/SmartPrefetchLink";

export default function Contact() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">📞 Contact</h1>
      <p className="mt-2">Voici la page Contact.</p>

      <nav className="mt-4">
        <SmartPrefetchLink href="/">Accueil</SmartPrefetchLink>
        <SmartPrefetchLink href="/about">À propos</SmartPrefetchLink>
      </nav>
    </main>
  );
}
