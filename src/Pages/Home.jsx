import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Row, Col, Button, Container, Card } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import packages from "../data/packageData";

function Home() {
  const navigate = useNavigate();
  const navigate2 = useNavigate();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!checkIn || !checkOut) {
      toast.error("Please select both Check-In and Check-Out dates!");
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      toast.warning("Check-Out date must be after Check-In date!");
      return;
    }

    if (!guests || guests <= 0) {
      toast.error("Please enter the number of guests!");
      return;
    }

    toast.success("Checking room availability...");
    setTimeout(() => navigate("/rooms"), 1200);
  };

  const handlePackages = (e) => {
    e.preventDefault();
    navigate2("/");
  };

  return (
    <>
      <section className="position-relative" style={{ height: "100vh" }}>
        <img
          src="/home/photo-1494256997604-768d1f608cac (1).avif"
          alt="Hotel"
          className="img-fluid object-fit-cover w-100 h-100 position-absolute"
        />

        <div className="container position-absolute top-50 start-50 translate-middle text-center text-white">
          <div className="mb-5">
            <h1 className="fw-bold">Welcome to Mountain Haven Hotel</h1>
          </div>

          {/* ✅ FORM START */}
          <Form
            onSubmit={handleSearch}
            className="p-4 rounded shadow-lg bg-dark bg-opacity-50 d-inline-block"
          >
            <p className="lead text-center">Check Rooms Availability</p>

            <Row className="g-3 align-items-center">
              <Col md={4}>
                <Form.Group controlId="checkIn">
                  <Form.Control
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    
                    size="lg"
                  />
                  <p className="fw-semibold">Check In</p>
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group controlId="checkOut">
                  <Form.Control
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    size="lg"
                  />
                  <p className="fw-semibold">Check Out</p>
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group controlId="guests">
                  <Form.Control
                    type="number"
                    placeholder="Guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    size="lg"
                  />
                  <p className="fw-semibold">Guests</p>
                </Form.Group>
              </Col>

              <Col xs={12} className="text-center">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="px-5 mt-3"
                >
                  Check Availability
                </Button>
              </Col>
            </Row>
          </Form>
        </div>
      </section>

      <ToastContainer position="top-center" autoClose={2000}  />

      <section className="container py-5 text-center">
        <h1 className="text-danger">ABOUT US</h1>
        <p className="fw-semibold fs-5">
          Bellevue Hotel offers a premium experience with breathtaking views,
          sophisticated rooms, and personalized services. Each room is designed
          to provide a sense of calm and luxury, making it your perfect home away
          from home. From fine dining to spa indulgence, every moment here is
          crafted for your satisfaction.
        </p>
      </section>
      <hr />

      <section>
        <div className="container text-center">
          <Row>
            {/* <Col md={6} className="mb-4">
              <h1 className="fw-bold">THIS IS PARADISE</h1>
              <p className="fw-semibold fs-5">
                At Bellevue Hotel, we redefine hospitality. Our dedicated staff,
                24-hour concierge service, and attention to detail set us apart.
                Whether you're planning a romantic getaway, a family vacation, or
                a corporate stay, we ensure a seamless and memorable experience
                from check-in to check-out
              </p>
            </Col> */}
            <Col md={12} className="mb-4">
              <img src="/home/pexels-pixabay-261102.jpg" alt="Paradise" className="img-fluid" style={{height: "600px",  objectFit: "cover" ,width:"100%"}}  />
            </Col>
          </Row>
        </div>
      </section>

      <Container
        fluid
        
      >
        <div style={{ backgroundColor: "rgb(216, 221, 227)", textAlign: "center" }}
        className="my-5 mx-5">
        <Row className="g-3 mx-5 my-5 align-items-center">
             <Col md={6}>
            <img src="/home/hotel-del-coronado-views-suite-K1TOS1-K1TOJ1-1600x900-1 (1).jpg" alt=""  className="img-fluid mb-4" />
          </Col>
          <Col md={6} className="my-5">
            <h1 className="fw-bold">5 STAR HOSPITALITY</h1>
            <p className="text-start mt-4">
              At our hotel, hospitality is more than a service—it's a promise.
              From the moment you arrive, we strive to make you feel at home with
              a warm welcome, personalized attention, and a commitment to your
              comfort. Our dedicated staff ensures every detail is taken care of,
              whether you're here for business or leisure. With elegant
              accommodations, modern amenities, and a focus on exceptional
              service, we aim to create a relaxing and memorable experience for
              every guest. Your satisfaction is our priority, and your smile is
              our greatest reward.
            </p>
          </Col>

       
        </Row>
        </div>
        <hr />


 <div style={{ backgroundColor: "rgb(216, 221, 227)", textAlign: "center" }}
        className="my-5 mx-5">
        <Row className="g-3 mx-5 my-5 align-items-center">
          
            <Col md={6} className="my-5">
            <h1 className="fw-bold">TRANSPORTATION INCLUDED
</h1>
            <p className="text-start mt-4">
          Our transportation service is built on the principles of reliability, comfort, and genuine hospitality. We understand that every journey matters—whether it’s a daily commute, a business trip, or a vacation ride. That’s why we go the extra mile to ensure each passenger enjoys a smooth, stress-free experience. From well-maintained vehicles to friendly, professional drivers, we aim to make your travel not just efficient, but enjoyable. With a strong commitment to customer care, we transform transportation into a service you can trust and look forward to.
            </p>
          </Col>
             <Col md={6}>
            <img src="/home/transfer-1 (1).jpg" alt=""  className="img-fluid mb-4" />
          </Col>
        

       
        </Row></div>
        <hr />
        <div style={{ backgroundColor: "rgb(216, 221, 227)", textAlign: "center" }}
        className="my-5 mx-5">
        <Row className="g-3 mx-5 my-5 align-items-center">
             <Col md={6}>
            <img src="/home/empty-convention-center-hall-7989328 (1).webp" alt=""  className="img-fluid mb-4" />
          </Col>
          <Col md={6} className="my-5">
            <h1 className="fw-bold">CONFERENCE CENTRE
</h1>
            <p className="text-start mt-4">
         Our conference center offers seamless transportation solutions to ensure every guest arrives on time and without stress. We provide shuttle services to and from major airports, hotels, and local transit hubs, making travel simple for both local and international attendees. With scheduled pickups, dedicated drop-off points, and real-time coordination, our transportation support helps streamline event logistics and enhance the overall experience for organizers and participants alike
            </p>
          </Col>

       
        </Row></div>
      </Container>


      <section>
        <div className="container text-center my-5">
          <h1 className="fw-bold text-danger">PACKAGES</h1>
          <p className="text-start mt-4">Explore our exclusive packages designed to enhance your stay and provide exceptional value. Whether you're here for business or leisure, we have the perfect package for you.</p>


        <Row className="g-4">
          {packages.map((pkg) => (
            <Col md={4} key={pkg.id}>
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src={pkg.image}
                  alt={pkg.name}
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{pkg.name}</Card.Title>
                  <Card.Text>{pkg.description}</Card.Text>
                  <h5 className="fw-bold mt-4">${pkg.price}</h5>
                  <Button variant="dark" className="mt-2 " onClick={handlePackages}>
                    More Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        </div>
      </section>
    </>
  );
}

export default Home;
