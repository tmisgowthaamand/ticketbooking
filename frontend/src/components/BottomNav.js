import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, Ticket, CreditCard, User } from 'lucide-react';

const BottomNav = ({ active }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, path: '/' },
    { id: 'plan', label: 'Plan', icon: Search, path: '/plan-journey' },
    { id: 'tickets', label: 'Tickets', icon: Ticket, path: '/my-tickets' },
    { id: 'services', label: 'Services', icon: CreditCard, path: '/smart-services' },
    { id: 'profile', label: 'Profile', icon: User, path: '/profile' }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-4xl mx-auto px-2 py-2">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center justify-center py-2 px-4 rounded-xl transition-all duration-300 ${
                  active
                    ? 'text-[#E63946] bg-[#E63946]/10'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-6 h-6 mb-1 transition-transform duration-300 ${
                  active ? 'scale-110' : ''
                }`} />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BottomNav;