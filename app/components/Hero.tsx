'use client';

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Turn Your Unused Season Tickets
            <span className="block text-green-300 mt-2">Into Cash</span>
          </h1>
          <p className="text-xl sm:text-2xl text-green-100 mb-4 max-w-3xl mx-auto">
            Own Hawks, Braves, or Falcons season tickets you don't use?
          </p>
          <p className="text-lg sm:text-xl text-green-200 mb-10 max-w-3xl mx-auto">
            We sell them for you. You earn <strong className="text-white">70% passive income</strong>. Zero hassle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={scrollToForm}
              className="bg-white text-green-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-50 transition-all transform hover:scale-105 shadow-lg"
            >
              Calculate Your Earnings
            </button>
            <a
              href="#how-it-works"
              className="text-white border-2 border-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-green-700 transition-all"
            >
              How It Works
            </a>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-300">70%</div>
              <div className="text-sm text-green-100 mt-1">You Keep</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-300">$0</div>
              <div className="text-sm text-green-100 mt-1">Upfront Cost</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-green-300">100%</div>
              <div className="text-sm text-green-100 mt-1">Hassle-Free</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
