import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import roomsData from "../data/roomsData";
import { FaWifi, FaCoffee, FaBed, FaConciergeBell } from "react-icons/fa";


function Rooms() {
  const navigate = useNavigate();

  const handleBooking = (room) => {
    navigate("/booking", { state: { room } });
  };

  const filterRooms=roomsData.sort(()=> 0.5 - Math.random()).slice(0,6);

  return (
    <Container className="mt-4">
      <h2 className="mb-4 text-center">Available Rooms For Booking</h2>
      <hr />
      <Row className="justify-content-center">
        {filterRooms.map((room, index) => (
          <Col key={index} md={4} sm={6} className="mb-4 d-flex justify-content-center">
            <Card 
              className="shadow-sm text-center"
              style={{ height: "470px", width: "100%" }} 
            >
              {room.image && (
                <Card.Img 
                  variant="top" 
                  src={room.image} 
                  alt={room.name} 
                  style={{ height: "220px", objectFit: "cover" }}
                />
              )}

              <Card.Body className="p-2">
                <Card.Title className="fw-bold fs-6">{room.name}</Card.Title>
                <Card.Text className="small">{room.description}</Card.Text>
                <Card.Text>
                  <strong>₹{room.price}</strong>

                  <div className="d-flex justify-content-between text-muted small mb-2">
  <div><FaWifi className="me-1" /> Wifi</div>
  <div>Ensuite <FaBed className="me-1" /> </div>
</div>
<div className="d-flex justify-content-between text-muted small mb-2">
  <div><FaCoffee className="me-1" /> Breakfast</div>
  <div> Room Service <FaConciergeBell className="me-1" /></div>
</div>
                </Card.Text>
                <Button variant="primary" size="sm">
                  View Details
                </Button>
                &nbsp;
                <Button variant="primary" size="sm" onClick={() => handleBooking(room)}>
                  Book Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Rooms;
