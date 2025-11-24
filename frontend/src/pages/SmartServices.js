import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { ArrowLeft, Home, Droplet, Zap, ParkingCircle, Building2, FileText } from 'lucide-react';
import { smartServices } from '../mockData';
import { paySmartService, getPaymentHistory } from '../services/api';
import * as Icons from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { toast } from 'sonner';

const SmartServices = () => {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);
  const [billNumber, setBillNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentHistory, setPaymentHistory] = useState([]);

  useEffect(() => {
    fetchPaymentHistory();
  }, []);

  const fetchPaymentHistory = async () => {
    try {
      const history = await getPaymentHistory();
      setPaymentHistory(history.slice(0, 2));
    } catch (error) {
      console.error('Error loading payment history:', error);
    }
  };

  const handleServiceClick = (service) => {
    setSelectedService(service);
    // Mock data for demonstration
    if (service.id === 1) {
      setBillNumber('PT2025001234');
      setAmount('5000');
    } else if (service.id === 2) {
      setBillNumber('WB2025005678');
      setAmount('450');
    } else if (service.id === 3) {
      setBillNumber('EB2025009876');
      setAmount('1200');
    } else if (service.id === 4) {
      setBillNumber('PF2025004321');
      setAmount('100');
    }
  };

  const handlePayBill = async () => {
    try {
      const paymentData = {
        serviceType: selectedService.id === 1 ? 'property_tax' : 
                     selectedService.id === 2 ? 'water_bill' :
                     selectedService.id === 3 ? 'electricity_bill' : 'parking_fee',
        serviceName: selectedService.name,
        billNumber,
        amount: parseInt(amount),
        paymentMethod: 'upi'
      };
      
      await paySmartService(paymentData);
      toast.success(`Payment of ₹${amount} successful!`);
      setSelectedService(null);
      setBillNumber('');
      setAmount('');
      fetchPaymentHistory();
    } catch (error) {
      toast.error('Payment failed');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#E63946] to-[#F77F00] text-white p-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-4">
            <Button
              onClick={() => navigate('/')}
              variant="ghost"
              className="text-white hover:bg-white/20 mr-3 p-2"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-2xl font-bold">Smart City Services</h1>
          </div>
          <p className="text-white/90 text-sm">Pay your bills instantly</p>
        </div>
      </div>

      {/* Services Grid */}
      {!selectedService && (
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 gap-4">
            {smartServices.map((service) => {
              const IconComponent = Icons[service.icon];
              return (
                <Card
                  key={service.id}
                  onClick={() => handleServiceClick(service)}
                  className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${service.color}15 0%, ${service.color}05 100%)`
                  }}
                >
                  <div className="text-center">
                    <div
                      className="w-16 h-16 mx-auto mb-3 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: service.color }}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm">{service.name}</h3>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Recent Payments */}
          <div className="mt-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Payments</h2>
            <div className="space-y-3">
              {paymentHistory.length > 0 ? (
                paymentHistory.map((payment) => {
                  const service = smartServices.find(s => 
                    s.name.toLowerCase().includes(payment.serviceType.replace('_', ' '))
                  ) || smartServices[0];
                  const IconComponent = Icons[service.icon];
                  return (
                    <Card key={payment.id} className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-12 h-12 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: `${service.color}10` }}
                          >
                            <IconComponent className="w-6 h-6" style={{ color: service.color }} />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{payment.serviceName}</p>
                            <p className="text-sm text-gray-500">{payment.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">₹{payment.amount}</p>
                          <p className="text-xs text-green-600">Paid</p>
                        </div>
                      </div>
                    </Card>
                  );
                })
              ) : (
                <Card className="p-8 text-center">
                  <p className="text-gray-500">No payment history</p>
                </Card>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Payment Screen */}
      {selectedService && (
        <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                style={{ backgroundColor: selectedService.color }}
              >
                {(() => {
                  const IconComponent = Icons[selectedService.icon];
                  return <IconComponent className="w-8 h-8 text-white" />;
                })()}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{selectedService.name}</h2>
                <p className="text-sm text-gray-500">Enter bill details to proceed</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Bill Number
                </label>
                <Input
                  value={billNumber}
                  onChange={(e) => setBillNumber(e.target.value)}
                  className="border-gray-300 focus:ring-2 focus:ring-[#E63946]/20"
                  placeholder="Enter bill number"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Amount (₹)
                </label>
                <Input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  type="number"
                  className="border-gray-300 focus:ring-2 focus:ring-[#E63946]/20"
                  placeholder="Enter amount"
                />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Bill Summary</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Bill Number</span>
                <span className="font-semibold text-gray-900">{billNumber || '-'}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Service</span>
                <span className="font-semibold text-gray-900">{selectedService.name}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Convenience Fee</span>
                <span className="font-semibold text-gray-900">₹0</span>
              </div>
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">Total Amount</span>
                  <span className="text-2xl font-bold text-[#E63946]">₹{amount || '0'}</span>
                </div>
              </div>
            </div>
          </Card>

          <div className="flex gap-3">
            <Button
              onClick={() => setSelectedService(null)}
              variant="outline"
              className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePayBill}
              disabled={!billNumber || !amount}
              className="flex-1 bg-gradient-to-r from-[#E63946] to-[#F77F00] hover:from-[#D62839] hover:to-[#E66F00] text-white font-semibold disabled:opacity-50"
            >
              Pay ₹{amount || '0'}
            </Button>
          </div>
        </div>
      )}

      <BottomNav active="services" />
    </div>
  );
};

export default SmartServices;