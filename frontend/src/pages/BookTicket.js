import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowLeft, IndianRupee, CreditCard, Smartphone, Wallet } from 'lucide-react';
import { transportModes } from '../mockData';
import { bookTicket } from '../services/api';
import * as Icons from 'lucide-react';
import { toast } from 'sonner';

const BookTicket = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { route, from, to, mode } = location.state || {};
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);

  const paymentMethods = [
    { id: 'upi', name: 'UPI', icon: Smartphone, color: '#06A77D' },
    { id: 'card', name: 'Card', icon: CreditCard, color: '#E63946' },
    { id: 'wallet', name: 'Wallet', icon: Wallet, color: '#F77F00' }
  ];

  const handleBookTicket = async () => {
    setProcessing(true);
    try {
      const ticketData = {
        from: from || 'Chennai Central',
        to: to || 'T Nagar',
        mode: route?.modes?.[0] || 'metro',
        fare: 1,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        paymentMethod: paymentMethod,
        routeDetails: route
      };
      
      await bookTicket(ticketData);
      toast.success('Ticket booked successfully!');
      navigate('/my-tickets');
    } catch (error) {
      toast.error('Error booking ticket');
      console.error(error);
    } finally {
      setProcessing(false);
    }
  };

  const totalFare = route?.fare || 40;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#E63946] to-[#F77F00] text-white p-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-4">
            <Button
              onClick={() => navigate(-1)}
              variant="ghost"
              className="text-white hover:bg-white/20 mr-3 p-2"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-2xl font-bold">Book Ticket</h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Journey Details */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Journey Details</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600">From</span>
              <span className="font-semibold text-gray-900">{from || 'Chennai Central'}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600">To</span>
              <span className="font-semibold text-gray-900">{to || 'T Nagar'}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600">Mode</span>
              <div className="flex items-center gap-2">
                {route?.modes ? (
                  route.modes.map((modeId, idx) => {
                    const modeData = transportModes.find(m => m.id === modeId);
                    const IconComponent = Icons[modeData.icon];
                    return (
                      <div key={idx} className="flex items-center gap-1">
                        <IconComponent className="w-4 h-4" style={{ color: modeData.color }} />
                        <span className="font-semibold text-gray-900 text-sm">{modeData.name}</span>
                        {idx < route.modes.length - 1 && <span className="text-gray-400 mx-1">→</span>}
                      </div>
                    );
                  })
                ) : (
                  <span className="font-semibold text-gray-900">Metro Rail</span>
                )}
              </div>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-gray-600">Duration</span>
              <span className="font-semibold text-gray-900">{route?.duration || '25 min'}</span>
            </div>
          </div>
        </Card>

        {/* Fare Breakdown */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Fare Breakdown</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600">Base Fare</span>
              <span className="font-semibold text-gray-900">₹{totalFare}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600">Booking Fee</span>
              <span className="font-semibold text-gray-900">₹0</span>
            </div>
            <div className="flex items-center justify-between py-2 text-green-600">
              <span>Special Offer Discount</span>
              <span className="font-semibold">-₹{totalFare > 1 ? totalFare - 1 : 0}</span>
            </div>
            <div className="border-t border-gray-200 pt-3 mt-3">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">Total Amount</span>
                <div className="text-2xl font-bold text-[#E63946] flex items-center">
                  <IndianRupee className="w-6 h-6" />
                  1
                </div>
              </div>
              <p className="text-xs text-green-600 text-right mt-1">Re 1 Offer Applied!</p>
            </div>
          </div>
        </Card>

        {/* Payment Method */}
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Select Payment Method</h2>
          <div className="space-y-3">
            {paymentMethods.map((method) => {
              const IconComponent = method.icon;
              return (
                <div
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    paymentMethod === method.id
                      ? 'border-[#E63946] bg-[#E63946]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${method.color}20` }}
                    >
                      <IconComponent className="w-6 h-6" style={{ color: method.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{method.name}</p>
                      <p className="text-xs text-gray-500">Fast & Secure</p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                        paymentMethod === method.id
                          ? 'border-[#E63946] bg-[#E63946]'
                          : 'border-gray-300'
                      }`}
                    >
                      {paymentMethod === method.id && (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Book Button */}
        <Button
          onClick={handleBookTicket}
          disabled={processing}
          className="w-full bg-gradient-to-r from-[#E63946] to-[#F77F00] hover:from-[#D62839] hover:to-[#E66F00] text-white font-bold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
        >
          {processing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Processing Payment...</span>
            </div>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <CreditCard className="w-5 h-5" />
              Pay ₹1 & Book Ticket
            </span>
          )}
        </Button>
      </div>
    </div>
  );
};

export default BookTicket;