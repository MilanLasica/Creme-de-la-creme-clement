/**
 * Header Component
 */

import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          🎮 BehaviorGames
        </Link>
        <nav className="flex gap-6">
          <Link to="/" className="hover:text-blue-400 transition-colors">
            Home
          </Link>
          <Link to="/results" className="hover:text-blue-400 transition-colors">
            Results
          </Link>
        </nav>
      </div>
    </header>
  );
};

