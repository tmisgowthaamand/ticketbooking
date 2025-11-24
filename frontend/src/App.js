import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import HomePage from './pages/HomePage';
import PlanJourney from './pages/PlanJourney';
import BookTicket from './pages/BookTicket';
import MyTickets from './pages/MyTickets';
import SmartServices from './pages/SmartServices';
import Profile from './pages/Profile';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/plan-journey" element={<PlanJourney />} />
          <Route path="/book-ticket" element={<BookTicket />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          <Route path="/smart-services" element={<SmartServices />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;