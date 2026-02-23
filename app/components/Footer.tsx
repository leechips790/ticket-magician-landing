export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Ticket Magician</h3>
            <p className="text-gray-400">
              Atlanta's premier season ticket monetization service. Turn your unused tickets into passive income.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#calculator" className="hover:text-white transition">Calculator</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition">How It Works</a></li>
              <li><a href="#lead-form" className="hover:text-white transition">Get Started</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Atlanta, GA</li>
              <li>Text: (404) 555-TIXS</li>
              <li>kevin@ticketmagician.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Ticket Magician. All rights reserved.</p>
          <p className="mt-2">Licensed ticket broker. Not affiliated with the NBA, MLB, or NFL.</p>
        </div>
      </div>
    </footer>
  );
}
