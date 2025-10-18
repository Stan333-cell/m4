import { Check } from 'lucide-react';

export default function Pricing() {

  const packages = [
    {
      name: 'Pachet Basic',
      price: '150',
      popular: false,
      features: [
        'Spălare exterioară completă',
        'Spumare activă profesională',
        'Uscare și protecție caroserie',
        'Degresare jante',
        'Luciu anvelope',
        'Aspirare interioară rapidă'
      ]
    },
    {
      name: 'Pachet Premium',
      price: '280',
      popular: true,
      features: [
        'Tot din pachetul Basic',
        'Curățare interioară completă',
        'Hidratare bord și plastice',
        'Dressing chedere și presuri',
        'Curățare geamuri interior/exterior',
        'Tratament piele premium',
        'Curățare praguri'
      ]
    },
    {
      name: 'Pachet Ultimate',
      price: '450',
      popular: false,
      features: [
        'Tot din pachetul Premium',
        'Injecție-extracție scaune',
        'Curățare profundă mochete',
        'Curățare compartiment motor',
        'Polish ușor caroserie',
        'Alimentare lichid parbriz',
        'Îndepărtare pete profesională',
        'Dezinfectare interior cu ozon'
      ]
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Pachete & <span className="text-[#C9A961]">Prețuri</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Alege pachetul perfect pentru nevoile mașinii tale. Toate prețurile includ servicii mobile.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-lg p-8 transition-all duration-300 cursor-pointer ${
                pkg.popular
                  ? 'bg-gradient-to-b from-[#C9A961]/20 to-black border-2 border-[#C9A961] transform md:scale-105 shadow-2xl hover:scale-110 hover:shadow-[#C9A961]/30'
                  : 'bg-black border border-[#C9A961]/20 hover:border-[#C9A961]/60 hover:transform hover:scale-105 hover:shadow-xl'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#C9A961] text-black px-6 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide">
                    Cel Mai Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">{pkg.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-5xl font-bold text-[#C9A961]">{pkg.price}</span>
                  <span className="text-gray-400 ml-2">Lei</span>
                </div>
                <p className="text-gray-500 text-sm">începând de la</p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-gray-300">
                    <Check className="w-5 h-5 text-[#C9A961] mr-3 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="tel:0770434921"
                className={`block w-full text-center py-3.5 rounded-sm font-bold transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-[#C9A961] text-black hover:bg-[#B89951] transform hover:scale-105'
                    : 'bg-zinc-900 text-[#C9A961] border border-[#C9A961]/30 hover:bg-[#C9A961] hover:text-black'
                }`}
              >
                Rezervă Acum
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            Fiecare mașină este unică. Îți oferim un plan de îngrijire complet personalizat, adaptat nevoilor tale.
          </p>
          <a
            href="tel:0770434921"
            className="inline-block bg-[#C9A961] text-black px-8 py-4 rounded-sm font-bold text-lg hover:bg-[#B89951] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[#C9A961]/50"
          >
            Contactează-ne
          </a>
        </div>
      </div>
    </section>
  );
}
