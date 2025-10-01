import React from "react";
import { Container, Card, Button } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

function Confirm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { booking } = location.state || {};

  if (!booking) return <p>No booking found!</p>;

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "linear-gradient(135deg, #6dd5ed, #2193b0)" }}
    >
      <Card
        className="text-center p-4"
        style={{
          background: "rgba(255,255,255,0.95)", color: "#333",borderRadius: "15px",boxShadow: "0px 8px 20px rgba(0,0,0,0.2)", animation: "fadeIn 1s ease-in-out",
        }}
      >
        <FaCheckCircle className="align-self-center"
          style={{ fontSize: "60px", color: "#28a745", marginBottom: "15px" }}
        />
        <h2 className="fw-bold">Thank you for booking with us!</h2>
        <p className="mt-2">We will contact you soon with your booking details.</p>
        <Button
          className="mt-3"
          style={{
            background: "#28a745",border: "none",padding: "10px 20px",borderRadius: "30px",fontSize: "18px",
          }}
          onClick={() => navigate("/dashboard")}
        >
          View Details
        </Button>
      </Card>
    </Container>
  );
}

export default Confirm;
