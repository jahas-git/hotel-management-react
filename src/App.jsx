import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar.jsx";
import Home from "./Pages/Home.jsx";
import Rooms from "./Pages/Rooms.jsx";
import Booking from "./Pages/Booking.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import Location from "./Pages/Location.jsx";
import Footer from "./Components/Footer.jsx";
import { BookingProvider } from "./context/BookingContext.jsx";
import Confirm from "./Pages/Confirm.jsx";
import Login from "./Components/Login.jsx";
import Signup from "./Components/SignUp.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';


function App() {
  return (
   <BookingProvider>
      <Router>
        <div className="app-layout">
          <Navbar />
          <main className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/rooms" element={<Rooms />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/location" element={<Location />} />
              <Route path="/confirm" element={<Confirm />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </BookingProvider>
    
      
  );
}

export default App;
