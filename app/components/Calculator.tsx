'use client';

import { useState } from 'react';

const TEAMS = [
  { id: 'hawks', name: 'Atlanta Hawks', avgPrice: 85, games: 41 },
  { id: 'braves', name: 'Atlanta Braves', avgPrice: 65, games: 81 },
  { id: 'falcons', name: 'Atlanta Falcons', avgPrice: 150, games: 10 },
];

const SECTIONS = [
  { id: 'lower', name: 'Lower Bowl', multiplier: 1.5 },
  { id: 'club', name: 'Club/Suite', multiplier: 2.5 },
  { id: 'upper', name: 'Upper Bowl', multiplier: 0.8 },
];

export default function Calculator() {
  const [team, setTeam] = useState('hawks');
  const [section, setSection] = useState('lower');
  const [unusedGames, setUnusedGames] = useState(10);
  const [tickets, setTickets] = useState(2);

  const selectedTeam = TEAMS.find(t => t.id === team)!;
  const selectedSection = SECTIONS.find(s => s.id === section)!;

  const baseValue = selectedTeam.avgPrice * selectedSection.multiplier;
  const totalRevenue = baseValue * unusedGames * tickets;
  const yourShare = totalRevenue * 0.7;
  const perMonth = yourShare / (selectedTeam.games / unusedGames);

  return (
    <section id="calculator" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Calculate Your Potential Earnings
          </h2>
          <p className="text-lg text-gray-600">
            See how much passive income you could be making from your unused seats
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Team
              </label>
              <select
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {TEAMS.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Section Type
              </label>
              <select
                value={section}
                onChange={(e) => setSection(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {SECTIONS.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Unused Games Per Season
              </label>
              <input
                type="number"
                min="1"
                max={selectedTeam.games}
                value={unusedGames}
                onChange={(e) => setUnusedGames(Math.max(1, Math.min(selectedTeam.games, parseInt(e.target.value) || 0)))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Number of Tickets
              </label>
              <input
                type="number"
                min="1"
                max="20"
                value={tickets}
                onChange={(e) => setTickets(Math.max(1, Math.min(20, parseInt(e.target.value) || 0)))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-6 border-2 border-primary-300">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-sm font-medium text-primary-700 mb-1">Total Revenue</div>
                <div className="text-3xl font-bold text-primary-900">
                  ${totalRevenue.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-primary-700 mb-1">Your Share (70%)</div>
                <div className="text-3xl font-bold text-green-600">
                  ${yourShare.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-primary-700 mb-1">Per Season</div>
                <div className="text-3xl font-bold text-primary-900">
                  ${yourShare.toLocaleString()}
                </div>
              </div>
            </div>
            <div className="mt-4 text-center text-sm text-primary-700">
              * Estimates based on average market rates. Actual earnings may vary.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
