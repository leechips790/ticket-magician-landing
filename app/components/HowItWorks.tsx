export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Share Your Ticket Details",
      description: "Tell us which games you typically can't attend. We'll analyze your tickets and create a custom selling strategy.",
      icon: "📝"
    },
    {
      number: 2,
      title: "We Handle All The Sales",
      description: "Our team lists, markets, and sells your tickets on premium platforms. You do absolutely nothing.",
      icon: "🎯"
    },
    {
      number: 3,
      title: "Get Paid Monthly",
      description: "Receive 70% of every sale via direct deposit. Full transparency with detailed reporting every month.",
      icon: "💰"
    }
  ];

  return (
    <section id="how-it-works" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Three simple steps to start earning passive income from your unused season tickets
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow h-full">
                <div className="text-6xl mb-4">{step.icon}</div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              {step.number < 3 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <svg className="w-8 h-8 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Why Choose Ticket Magician?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <div className="text-3xl mr-4">✅</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Licensed & Insured</h4>
                <p className="text-gray-600 text-sm">Fully licensed ticket broker with 15+ years in the Atlanta market</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-3xl mr-4">✅</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Zero Risk</h4>
                <p className="text-gray-600 text-sm">No upfront costs. No exclusivity requirements. Cancel anytime.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-3xl mr-4">✅</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Premium Platforms</h4>
                <p className="text-gray-600 text-sm">We sell on StubHub, SeatGeek, Vivid Seats, and more for maximum exposure</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-3xl mr-4">✅</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Full Transparency</h4>
                <p className="text-gray-600 text-sm">Detailed monthly reports showing every sale, price, and your exact earnings</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-3xl mr-4">✅</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Local Expertise</h4>
                <p className="text-gray-600 text-sm">We know Atlanta sports markets inside and out—maximizing your revenue</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="text-3xl mr-4">✅</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Flexible Control</h4>
                <p className="text-gray-600 text-sm">Keep any games you want. We only sell what you authorize.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
