import { useContext } from "react";
import { BookingContext } from "../context/BookingContext";
import { Container, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import './Dashboard.css';
import { FaUser, FaEnvelope, FaPhone, FaCalendarAlt, FaTag } from "react-icons/fa";


function Dashboard() {
  const { bookings } = useContext(BookingContext);    
  const totalPrice = bookings.reduce((sum, b) => sum + (b.room.price || 0), 0);
  const navigate = useNavigate();

  return (
    <>
    <Container className="mt-4">
      <h2 className="text-center mb-4">My Bookings</h2>

      {bookings.length === 0 ? (
        <p className="text-center text-muted">No bookings yet</p>
      ) : (
     <Row className="g-4">
  {bookings.map((b, index) => (
    <Col key={index} md={6} lg={4}>
      <Card className="booking-card">
       {b.room.image && (
        <Card.Img variant="top" src={b.room.image} alt={b.room.name} />
        )}

        <Card.Body className="booking-body">
          <Card.Title className="booking-title">{b.room.name}</Card.Title>
        <Card.Subtitle className="booking-price">
     <FaTag className="me-2" /> ₹{b.room.price}
          </Card.Subtitle>

          <Card.Text className="booking-info">
         <FaUser className="me-2 text-dark" /> <strong>{b.name}</strong> <br />
     <FaEnvelope className="me-2 text-dark" /> {b.email} <br />
      <FaPhone className="me-2 text-dark" /> {b.phone}
          </Card.Text>

        <Card.Text className="booking-stay">
            <FaCalendarAlt className="me-2 text-primary" /> {b.checkIn} → {b.checkOut}
      </Card.Text>
        </Card.Body>
      </Card>
    </Col>
  ))}
</Row>



      )}

      {bookings.length > 0 && (
        <div className="mt-4 text-center">
          <h4 className="fw-bold text-success">Total Spent: ₹{totalPrice}</h4>
        </div>
      )}
      
     {bookings.length>0&& (<div className="text-center mt-4 g-2 mb-4">

        <button  className="btn btn-primary me-2 px-4 py-2 rounded-3 shadow-sm fw-semibold" onClick={() => navigate('/')}>
          Back to Home
        </button>

        <button   className="btn btn-primary px-4 py-2 rounded-3 shadow-sm fw-semibold"
 onClick={() => navigate('/rooms')}>
          Book Another Room
        </button>
      </div>)}
  
    </Container>
</>
  );
}

export default Dashboard;
