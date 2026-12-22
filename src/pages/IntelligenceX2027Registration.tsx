import { Link } from "react-router-dom";
import { intelligenceX2027Prices } from "@/data/intelligenceX2027Prices";

export default function IntelligenceX2027Registration() {
  return (
    <div className="min-h-screen bg-white">
      <section className="py-16">
        <div className="container mx-auto max-w-4xl space-y-8 px-6">
          <Link
            to="/events/intelligencex-2027"
            className="text-sm font-medium text-[#003d7b] hover:underline"
          >
            ← Back to IntelligenceX 2027
          </Link>

          <header>
        
            <h1 className="text-3xl font-bold text-gray-900">IntelligenceX 2027 Registration</h1>
          </header>

          <section className="rounded-xl border border-[#003d7b]/20 bg-[#f0f6ff] p-6">
            <h2 className="text-lg font-semibold text-[#003d7b]">Registration is not open yet</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">
              Registration categories, fees, and opening dates will be announced here.
            </p>
           
          </section>

          {intelligenceX2027Prices.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-gray-900">Planned registration tiers</h2>
              <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200">
                {intelligenceX2027Prices.map((tier) => (
                  <li key={tier.key} className="p-5">
                    <h3 className="font-semibold text-gray-900">{tier.label}</h3>
                    {tier.deadline && <p className="mt-1 text-sm text-gray-600">{tier.deadline}</p>}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </section>
    </div>
  );
}
