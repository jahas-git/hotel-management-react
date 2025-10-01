import React from 'react'
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Location() {
  return (
    <Container className="my-5">
      <h2 className="text-center fw-bold mb-4">
        GET IN TOUCH
        <div
          style={{
            width: "120px",
            height: "3px",
            backgroundColor: "tomato",
            margin: "8px auto",
          }}
        ></div>
      </h2>
      <Row className="align-items-start">
        <Col md={6} className="mb-4">
          <div className="mb-4 d-flex">
            <FaPhoneAlt size={30} color="tomato" className="me-3" />
            <div>
              <h5 className="fw-bold">Give Us a Call</h5>
              <p className="mb-0">+91 98765 43210</p>
              <p>(080) 2654 1234</p>
            </div>
          </div>

          <div className="mb-4 d-flex">
            <FaEnvelope size={30} color="tomato" className="me-3" />
            <div>
              <h5 className="fw-bold">Send Us an Email</h5>
              <p className="mb-0">hotel123@gmail.com</p>
              <p>bellevue@gmail.com</p>
            </div>
          </div>

          <div className="mb-4 d-flex">
            <FaMapMarkerAlt size={30} color="tomato" className="me-3" />
            <div>
              <h5 className="fw-bold">Drop By and Talk</h5>
              <p>
                Etiam cursus sapien quis ligula rhoncus, quis sollicitudin dolor
                ultricies. Cras tempus aliquet quam.
              </p>
            </div>
          </div>
        </Col>

        <Col md={6}>
                    <iframe
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3722.9571049277306!2d75.86800607480808!3d10.981865989179655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTDCsDU4JzU0LjciTiA3NcKwNTInMTQuMSJF!5e1!3m2!1sen!2sin!4v1758778629320!5m2!1sen!2sin"
            width="100%"height="350"style={{ border: 0 }}allowFullScreen=""loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </Col>
      </Row>
    </Container>
  );
}

export default Location