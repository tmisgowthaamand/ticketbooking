import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { MapPin, Search, Ticket, CreditCard, Home, User, TrendingUp } from 'lucide-react';
import { transportModes, popularRoutes, offers } from '../mockData';
import BottomNav from '../components/BottomNav';
import * as Icons from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');

  const handlePlanJourney = () => {
    if (fromLocation && toLocation) {
      navigate('/plan-journey', { state: { from: fromLocation, to: toLocation } });
    } else {
      navigate('/plan-journey');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#E63946] to-[#F77F00] text-white p-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">Chennai One</h1>
              <p className="text-white/90 text-sm">Book Tickets for All Transport</p>
            </div>
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl font-bold text-[#E63946]">1</span>
            </div>
          </div>

          {/* Quick Journey Planner */}
          <Card className="p-4 bg-white/95 backdrop-blur-sm shadow-xl">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E63946]/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#E63946]" />
                </div>
                <Input
                  placeholder="From (e.g., Chennai Central)"
                  value={fromLocation}
                  onChange={(e) => setFromLocation(e.target.value)}
                  className="flex-1 border-0 bg-gray-50 focus:ring-2 focus:ring-[#E63946]/20"
                />
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F77F00]/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#F77F00]" />
                </div>
                <Input
                  placeholder="To (e.g., T Nagar)"
                  value={toLocation}
                  onChange={(e) => setToLocation(e.target.value)}
                  className="flex-1 border-0 bg-gray-50 focus:ring-2 focus:ring-[#F77F00]/20"
                />
              </div>
              <Button
                onClick={handlePlanJourney}
                className="w-full bg-gradient-to-r from-[#E63946] to-[#F77F00] hover:from-[#D62839] hover:to-[#E66F00] text-white font-semibold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Search className="w-5 h-5 mr-2" />
                Plan Your Journey
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Special Offer Banner */}
        <Card className="bg-gradient-to-r from-[#E63946] to-[#F77F00] text-white p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-1">Re 1 Ticket Offer!</h3>
              <p className="text-sm text-white/90">Book any journey for just ₹1</p>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold backdrop-blur-sm">
              ₹1
            </div>
          </div>
        </Card>

        {/* Transport Modes */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-[#E63946]" />
            Book Tickets
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {transportModes.map((mode) => {
              const IconComponent = Icons[mode.icon];
              return (
                <Card
                  key={mode.id}
                  onClick={() => navigate('/book-ticket', { state: { mode: mode.id } })}
                  className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${mode.color}15 0%, ${mode.color}05 100%)`
                  }}
                >
                  <div className="text-center">
                    <div
                      className="w-16 h-16 mx-auto mb-3 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: mode.color }}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm">{mode.name}</h3>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Popular Routes */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Popular Routes</h2>
          <div className="space-y-3">
            {popularRoutes.map((route, index) => {
              const mode = transportModes.find(m => m.id === route.mode);
              const IconComponent = Icons[mode.icon];
              return (
                <Card
                  key={index}
                  onClick={() => navigate('/plan-journey', { state: { from: route.from, to: route.to } })}
                  className="p-4 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${mode.color}20` }}
                      >
                        <IconComponent className="w-6 h-6" style={{ color: mode.color }} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{route.from} → {route.to}</p>
                        <p className="text-sm text-gray-500">{route.duration} • {mode.name}</p>
                      </div>
                    </div>
                    <div className="text-[#E63946] group-hover:translate-x-2 transition-transform duration-300">
                      →
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Card
            onClick={() => navigate('/my-tickets')}
            className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group bg-gradient-to-br from-[#E63946]/5 to-[#F77F00]/5"
          >
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#E63946] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Ticket className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900">My Tickets</h3>
            </div>
          </Card>
          <Card
            onClick={() => navigate('/smart-services')}
            className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group bg-gradient-to-br from-[#06A77D]/5 to-[#2A9D8F]/5"
          >
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#06A77D] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Home className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900">Smart Services</h3>
            </div>
          </Card>
        </div>
      </div>

      <BottomNav active="home" />
    </div>
  );
};

export default HomePage;