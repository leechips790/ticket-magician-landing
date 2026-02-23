export default function SocialProof() {
  const testimonials = [
    {
      name: "Michael Chen",
      company: "Chen & Associates",
      role: "Managing Partner",
      text: "We had Hawks season tickets gathering dust. Now they're making us $8,000+ per season. Kevin handles everything—it's completely hands-off.",
      earnings: "$8,200/season"
    },
    {
      name: "Sarah Martinez",
      company: "Atlanta Marketing Group",
      role: "CEO",
      text: "I was skeptical at first, but Kevin's team is professional and transparent. We get paid every month like clockwork. Best passive income stream we've found.",
      earnings: "$12,500/season"
    },
    {
      name: "David Thompson",
      company: "Thompson Construction",
      role: "Owner",
      text: "Between client meetings and job sites, we only used maybe 5 Braves games. Now we're monetizing the other 40+. Wish I'd done this years ago.",
      earnings: "$6,800/season"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Atlanta Business Owners
          </h2>
          <p className="text-lg text-gray-600">
            Real results from real clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-xs text-gray-500">{testimonial.company}</div>
                </div>
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <div className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                {testimonial.earnings}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-700">50+</div>
              <div className="text-sm text-gray-600 mt-1">Active Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-700">$2M+</div>
              <div className="text-sm text-gray-600 mt-1">Tickets Sold</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-700">98%</div>
              <div className="text-sm text-gray-600 mt-1">Sell Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-700">15+</div>
              <div className="text-sm text-gray-600 mt-1">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
