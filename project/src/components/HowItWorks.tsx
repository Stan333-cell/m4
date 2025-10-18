import { Phone, Calendar, Car, Sparkles } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <Phone className="w-12 h-12" />,
      number: '01',
      title: 'Spune-ne ce ai nevoie',
      description: 'Îți ascultăm dorințele și găsim soluția perfectă pentru mașina ta.'
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      number: '02',
      title: 'Alege când și unde',
      description: 'Setează data, ora și locul care îți convine. Noi ne deplasăm direct la tine, acasă sau la birou.'
    },
    {
      icon: <Car className="w-12 h-12" />,
      number: '03',
      title: 'Relaxează-te',
      description: 'În timp ce noi transformăm mașina ta, tu te poți ocupa de treburile tale sau poți să te relaxezi.'
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      number: '04',
      title: 'Bucură-te de rezultat',
      description: 'Mașina ta strălucește ca nouă! Calitate impecabilă și satisfacție garantată.'
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Cum <span className="text-[#C9A961]">Funcționează?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Proces simplu și transparent. În 4 pași simpli, mașina ta va arăta impecabil.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-black p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="absolute -top-4 -right-4 text-6xl font-bold text-[#C9A961]/10">
                {step.number}
              </div>

              <div className="relative z-10">
                <div className="text-[#C9A961] mb-6 transform hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>

                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform translate-x-1/2 -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-[#C9A961]/30" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-[#C9A961]/10 to-transparent border border-[#C9A961]/20 rounded-lg px-8 py-6">
            <p className="text-gray-300 text-lg">
              <span className="text-[#C9A961] font-bold">Scapi de drumuri și cozi</span>, noi venim la tine!{' '}
              <span className="text-white font-semibold">Rapid, comod și fără stres.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
