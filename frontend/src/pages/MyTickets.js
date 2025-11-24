import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ArrowLeft, QrCode, MapPin, Clock, Calendar, Download, Share2 } from 'lucide-react';
import { transportModes } from '../mockData';
import { getUserTickets } from '../services/api';
import * as Icons from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { toast } from 'sonner';

const MyTickets = () => {
  const navigate = useNavigate();
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const userTickets = await getUserTickets();
      setTickets(userTickets);
    } catch (error) {
      console.error('Error loading tickets:', error);
      toast.error('Error loading tickets');
    } finally {
      setLoading(false);
    }
  };

  const activeTickets = tickets.filter(t => t.status === 'active');
  const pastTickets = tickets.filter(t => t.status === 'completed');

  const handleShowQR = (ticket) => {
    setSelectedTicket(ticket);
  };

  const handleDownload = () => {
    toast.success('Ticket downloaded successfully!');
  };

  const handleShare = () => {
    toast.success('Share link copied to clipboard!');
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
            <h1 className="text-2xl font-bold">My Tickets</h1>
          </div>
        </div>
      </div>

      {/* Tickets Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Tabs defaultValue="active" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="active">Active ({activeTickets.length})</TabsTrigger>
            <TabsTrigger value="past">Past ({pastTickets.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {activeTickets.map((ticket) => {
              const mode = transportModes.find(m => m.id === ticket.mode);
              const IconComponent = Icons[mode.icon];
              return (
                <Card key={ticket.id} className="p-5 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${mode.color}20` }}
                      >
                        <IconComponent className="w-6 h-6" style={{ color: mode.color }} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{ticket.from} → {ticket.to}</p>
                        <p className="text-sm text-gray-500">{mode.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-[#E63946]">₹{ticket.fare}</div>
                      <div className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full mt-1">
                        Active
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">Date</p>
                        <p className="text-sm font-semibold text-gray-900">{ticket.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">Time</p>
                        <p className="text-sm font-semibold text-gray-900">{ticket.time}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleShowQR(ticket)}
                      className="flex-1 bg-gradient-to-r from-[#E63946] to-[#F77F00] hover:from-[#D62839] hover:to-[#E66F00] text-white"
                    >
                      <QrCode className="w-4 h-4 mr-2" />
                      Show QR Code
                    </Button>
                    <Button
                      onClick={handleDownload}
                      variant="outline"
                      className="border-[#E63946] text-[#E63946] hover:bg-[#E63946]/10"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              );
            })}
            {activeTickets.length === 0 && (
              <Card className="p-12 text-center">
                <div className="text-gray-400 mb-3">
                  <Icons.Ticket className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Active Tickets</h3>
                <p className="text-gray-500 mb-4">Book your first journey to see tickets here</p>
                <Button
                  onClick={() => navigate('/plan-journey')}
                  className="bg-gradient-to-r from-[#E63946] to-[#F77F00] hover:from-[#D62839] hover:to-[#E66F00] text-white"
                >
                  Plan Journey
                </Button>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            {pastTickets.map((ticket) => {
              const mode = transportModes.find(m => m.id === ticket.mode);
              const IconComponent = Icons[mode.icon];
              return (
                <Card key={ticket.id} className="p-5 opacity-75">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${mode.color}20` }}
                      >
                        <IconComponent className="w-6 h-6" style={{ color: mode.color }} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{ticket.from} → {ticket.to}</p>
                        <p className="text-sm text-gray-500">{mode.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-gray-600">₹{ticket.fare}</div>
                      <div className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full mt-1">
                        Completed
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">Date</p>
                        <p className="text-sm font-semibold text-gray-900">{ticket.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">Time</p>
                        <p className="text-sm font-semibold text-gray-900">{ticket.time}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </TabsContent>
        </Tabs>
      </div>

      {/* QR Code Modal */}
      {selectedTicket && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedTicket(null)}
        >
          <Card
            className="w-full max-w-md p-6 animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Your Ticket</h3>
              <div className="bg-white p-6 rounded-2xl border-2 border-dashed border-gray-300 mb-4">
                <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                  <QrCode className="w-32 h-32 text-gray-400" />
                </div>
                <p className="font-mono text-sm text-gray-600 mb-1">Ticket ID: {selectedTicket.id}</p>
                <p className="text-xs text-gray-500">{selectedTicket.from} → {selectedTicket.to}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleShare}
                  variant="outline"
                  className="flex-1 border-[#E63946] text-[#E63946] hover:bg-[#E63946]/10"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button
                  onClick={() => setSelectedTicket(null)}
                  className="flex-1 bg-gradient-to-r from-[#E63946] to-[#F77F00] hover:from-[#D62839] hover:to-[#E66F00] text-white"
                >
                  Close
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      <BottomNav active="tickets" />
    </div>
  );
};

export default MyTickets;