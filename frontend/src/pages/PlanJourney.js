import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { ArrowLeft, MapPin, Clock, IndianRupee, TrendingUp, Navigation } from 'lucide-react';
import { transportModes } from '../mockData';
import { getLocations, searchRoutes } from '../services/api';
import * as Icons from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { toast } from 'sonner';

const PlanJourney = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [fromLocation, setFromLocation] = useState(location.state?.from || '');
  const [toLocation, setToLocation] = useState(location.state?.to || '');
  const [routes, setRoutes] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const locs = await getLocations();
      setLocations(locs);
    } catch (error) {
      console.error('Error loading locations:', error);
    }
  };

  const filteredFromLocations = locations.filter(loc =>
    loc.toLowerCase().includes(fromLocation.toLowerCase())
  );

  const filteredToLocations = locations.filter(loc =>
    loc.toLowerCase().includes(toLocation.toLowerCase())
  );

  const handleSearch = async () => {
    if (!fromLocation || !toLocation) {
      toast.error('Please enter both locations');
      return;
    }
    
    setSearching(true);
    try {
      const foundRoutes = await searchRoutes(fromLocation, toLocation);
      setRoutes(foundRoutes);
      if (foundRoutes.length === 0) {
        toast.info('No routes found');
      }
    } catch (error) {
      toast.error('Error searching routes');
      console.error(error);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectRoute = (route) => {
    navigate('/book-ticket', { state: { route, from: fromLocation, to: toLocation } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#E63946] to-[#F77F00] text-white p-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-6">
            <Button
              onClick={() => navigate('/')}
              variant="ghost"
              className="text-white hover:bg-white/20 mr-3 p-2"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-2xl font-bold">Plan Your Journey</h1>
          </div>

          {/* Journey Input */}
          <Card className="p-4 bg-white/95 backdrop-blur-sm shadow-xl">
            <div className="space-y-3 relative">
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E63946]/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#E63946]" />
                  </div>
                  <Input
                    placeholder="From Location"
                    value={fromLocation}
                    onChange={(e) => {
                      setFromLocation(e.target.value);
                      setShowFromSuggestions(true);
                    }}
                    onFocus={() => setShowFromSuggestions(true)}
                    className="flex-1 border-0 bg-gray-50 focus:ring-2 focus:ring-[#E63946]/20"
                  />
                </div>
                {showFromSuggestions && fromLocation && filteredFromLocations.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-10 max-h-48 overflow-y-auto">
                    {filteredFromLocations.map((loc, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setFromLocation(loc);
                          setShowFromSuggestions(false);
                        }}
                        className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0"
                      >
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{loc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F77F00]/10 flex items-center justify-center">
                    <Navigation className="w-5 h-5 text-[#F77F00]" />
                  </div>
                  <Input
                    placeholder="To Location"
                    value={toLocation}
                    onChange={(e) => {
                      setToLocation(e.target.value);
                      setShowToSuggestions(true);
                    }}
                    onFocus={() => setShowToSuggestions(true)}
                    className="flex-1 border-0 bg-gray-50 focus:ring-2 focus:ring-[#F77F00]/20"
                  />
                </div>
                {showToSuggestions && toLocation && filteredToLocations.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-10 max-h-48 overflow-y-auto">
                    {filteredToLocations.map((loc, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setToLocation(loc);
                          setShowToSuggestions(false);
                        }}
                        className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0"
                      >
                        <div className="flex items-center gap-2">
                          <Navigation className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{loc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Button
                onClick={handleSearch}
                disabled={!fromLocation || !toLocation || searching}
                className="w-full bg-gradient-to-r from-[#E63946] to-[#F77F00] hover:from-[#D62839] hover:to-[#E66F00] text-white font-semibold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
              >
                {searching ? 'Searching...' : 'Search Routes'}
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Routes List */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
        {routes.length > 0 && (
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-[#E63946]" />
            Available Routes ({routes.length})
          </h2>
        )}

        {routes.map((route) => (
          <Card
            key={route.id}
            className="p-5 hover:shadow-xl transition-all duration-300 cursor-pointer group"
            onClick={() => handleSelectRoute(route)}
          >
            {route.recommended && (
              <div className="inline-block px-3 py-1 bg-gradient-to-r from-[#E63946] to-[#F77F00] text-white text-xs font-semibold rounded-full mb-3">
                Recommended
              </div>
            )}

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {route.modes.map((modeId, idx) => {
                  const mode = transportModes.find(m => m.id === modeId);
                  const IconComponent = Icons[mode.icon];
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-2"
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${mode.color}20` }}
                      >
                        <IconComponent className="w-5 h-5" style={{ color: mode.color }} />
                      </div>
                      {idx < route.modes.length - 1 && (
                        <span className="text-gray-400">→</span>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-[#E63946] flex items-center">
                  <IndianRupee className="w-5 h-5" />
                  {route.fare}
                </div>
                <div className="text-xs text-gray-500 flex items-center justify-end gap-1">
                  <Clock className="w-3 h-3" />
                  {route.duration}
                </div>
              </div>
            </div>

            {/* Route Steps */}
            <div className="space-y-2 border-t border-gray-100 pt-3">
              {route.steps.map((step, idx) => {
                const mode = transportModes.find(m => m.id === step.mode);
                const IconComponent = Icons[mode.icon];
                return (
                  <div key={idx} className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center mt-1"
                      style={{ backgroundColor: `${mode.color}20` }}
                    >
                      <IconComponent className="w-4 h-4" style={{ color: mode.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">
                        {step.from} → {step.to}
                      </p>
                      <p className="text-xs text-gray-500">
                        {mode.name} {step.route && `(Route ${step.route})`} • {step.duration} • ₹{step.fare}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button
              className="w-full mt-4 bg-gradient-to-r from-[#E63946] to-[#F77F00] hover:from-[#D62839] hover:to-[#E66F00] text-white font-semibold rounded-xl transition-all duration-300"
            >
              Book This Route
            </Button>
          </Card>
        ))}

        {routes.length === 0 && !searching && (
          <Card className="p-8 text-center">
            <div className="text-gray-400 mb-2">
              <MapPin className="w-12 h-12 mx-auto" />
            </div>
            <p className="text-gray-600">Search for routes between your locations</p>
          </Card>
        )}
      </div>

      <BottomNav active="plan" />
    </div>
  );
};

export default PlanJourney;