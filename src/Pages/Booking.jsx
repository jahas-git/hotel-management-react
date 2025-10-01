import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BookingContext } from "../context/BookingContext";
import { Container, Form, Row, Col, Button, Card } from "react-bootstrap";

function Booking() {
  const { setBookings } = useContext(BookingContext);
  const location = useLocation();
  const navigate = useNavigate();
  const room = location.state?.room;

  const [formData, setFormData] = useState({
    name: "",email: "",phone: "",checkIn: "",checkOut: "", paymentMethod: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleConfirm = (e) => {
    e.preventDefault();

    if (window.confirm("Do you want to confirm the booking?")) {
      const booking = { ...formData, room };
      setBookings((prev) => [...prev, booking]);
      navigate("/confirm", { state: { booking } });
    }
  };

  if (!room) return <p>No room selected! Please go back and select a room.</p>;

  return (
    <Container className="mt-4 mb-5">
      <Card className="shadow-lg p-4">
        <h2 className="mb-4 text-center">Booking Form for {room.name}</h2>

        <Form onSubmit={handleConfirm}>
          <Row className="mb-3">
        <Col md={6}>
             <Form.Group controlId="formName">
            <Form.Label>Your Name</Form.Label>
              <Form.Control type="text" name="name" placeholder="Enter your name"  required
onChange={handleChange}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
            <Form.Group controlId="formEmail">
                <Form.Label>Email</Form.Label>
               <Form.Control type="email"
                  name="email" placeholder="Enter your email" required
    onChange={handleChange}
                />
              </Form.Group>
         </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group controlId="formPhone">
         <Form.Label>Phone Number</Form.Label>
                <Form.Control type="tel" name="phone"
                  placeholder="Enter phone number"required onChange={handleChange}
                />
            </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group controlId="formPayment">
               <Form.Label>Payment Method</Form.Label>
        <Form.Select name="paymentMethod" required onChange={handleChange}
                >
                  <option value="">Select payment method</option>
                  <option value="credit">Credit Card</option>
                  <option value="debit">Debit Card</option>
                  <option value="upi">UPI</option>
                  <option value="cash">Cash on Arrival</option>
             </Form.Select>
            </Form.Group>
          </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
        <Form.Group controlId="formCheckIn">
                <Form.Label>Check-In Date</Form.Label>
             <Form.Control
                  type="date"name="checkIn" required onChange={handleChange}
                />
           </Form.Group>
            </Col>
            <Col md={6}>
           <Form.Group controlId="formCheckOut">
                <Form.Label>Check-Out Date</Form.Label>
                <Form.Control
                 type="date" name="checkOut" required onChange={handleChange}
                />
             </Form.Group>
          </Col>
          </Row>

          <div className="text-center">
            <Button type="submit" variant="primary" size="lg">
              Confirm Booking
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
}

export default Booking;
