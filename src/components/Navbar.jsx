import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Search, ShoppingBag, User } from 'lucide-react';
import { usePrompts } from '../context/PromptContext';
import { Button } from './Button';

export const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Browse', path: '/browse' },
    { name: 'Upload', path: '/upload' },
  ];

  const { user, logout } = usePrompts();

  return (
    <nav className="sticky top-0 z-40 w-full glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <Sparkles className="h-6 w-6 text-primary-600 group-hover:animate-pulse" />
              <span className="font-bold text-xl text-gradient">PromptMarket</span>
            </Link>
            
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      location.pathname === link.path
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-slate-500 hover:text-primary-600 transition-colors">
              <ShoppingBag className="h-5 w-5" />
            </Link>
            
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-700 hidden sm:block">
                  Hi, {user.name}
                </span>
                <Button variant="outline" size="sm" onClick={logout}>
                  Logout
                </Button>
              </div>
            ) : (
              <Link to="/auth">
                <Button variant="outline" className="hidden sm:flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
