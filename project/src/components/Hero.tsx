export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black z-10" />

      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=1920")',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Bring Back Your Car's
          <span className="block text-[#C9A961] mt-2">Showroom Shine</span>
        </h1>

        <p className="text-xl sm:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
          Professional Mobile Car Detailing in București — quality, precision, and protection in every detail.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="tel:0770434921"
            className="bg-[#C9A961] text-black px-10 py-4 rounded-sm text-lg font-bold hover:bg-[#B89951] transition-all duration-300 transform hover:scale-105 shadow-2xl w-full sm:w-auto text-center"
          >
            Book Now
          </a>
          <button
            onClick={() => scrollToSection('services')}
            className="border-2 border-[#C9A961] text-[#C9A961] px-10 py-4 rounded-sm text-lg font-bold hover:bg-[#C9A961] hover:text-black transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
          >
            View Services
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
    </section>
  );
}
