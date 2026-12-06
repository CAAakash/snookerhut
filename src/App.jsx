import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout, { BookingShell } from './components/Layout';
import Home from './pages/Home';
import Booking from './pages/Booking';
import Bookinggames from './pages/Booking_games';
import Confirmation from './pages/Confirmation';
import EditBooking from './pages/EditBooking';
import UpdatedConfirmation from './pages/UpdatedConfirmation';
import AdminDashboard from './pages/AdminDashboard';
import Aboutus from './pages/aboutus';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route
            path="/booking"
            element={<BookingShell kicker="Reserve" title={<>Book your <em>table</em></>}><Booking /></BookingShell>}
          />
          <Route
            path="/bookinggames"
            element={<BookingShell kicker="Reserve" title={<>Book your <em>game</em></>}><Bookinggames /></BookingShell>}
          />
          <Route path="/confirmation" element={<div className="section narrow"><Confirmation /></div>} />
          <Route path="/editbooking" element={<div className="section narrow"><EditBooking /></div>} />
          <Route path="/updatedconfirmation" element={<div className="section narrow"><UpdatedConfirmation /></div>} />
        </Route>
        <Route path="/admindashboard" element={<div className="admin-shell"><AdminDashboard /></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
