import { useState } from "react";
import { Form, Button, Card, Container, Row, Col, InputGroup } from "react-bootstrap";
import { FaUserAlt, FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Sign Up Submitted Successfully!");
    navigate("/");
  };

const handleLogin = () => {
    navigate("/login");
  }

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center vh-100 bg-light"
    >
      <Row className="w-100 justify-content-center">
        <Col md={6} lg={4}>
          <Card className="p-4 shadow-lg border-0 rounded-4">
            <h3 className="text-center mb-3 fw-bold text-success">Create Account</h3>
            <p className="text-center text-muted mb-4">
              Please fill in the details to register
            </p>

            <Form onSubmit={handleSubmit}>
              {/* Full Name */}
              <Form.Group className="mb-3">
                <InputGroup>
                  <InputGroup.Text>
                    <FaUserAlt />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Enter full name"
                    required
                  />
                </InputGroup>
              </Form.Group>

              {/* Email */}
              <Form.Group className="mb-3">
                <InputGroup>
                  <InputGroup.Text>
                    <FaEnvelope />
                  </InputGroup.Text>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    required
                  />
                </InputGroup>
              </Form.Group>

              {/* Password */}
              <Form.Group className="mb-3">
                <InputGroup>
                  <InputGroup.Text>
                    <FaLock />
                  </InputGroup.Text>
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    required
                  />
                  <InputGroup.Text
                    role="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>

              {/* Confirm Password */}
              <Form.Group className="mb-3">
                <InputGroup>
                  <InputGroup.Text>
                    <FaLock />
                  </InputGroup.Text>
                  <Form.Control
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm password"
                    required
                  />
                  <InputGroup.Text
                    role="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>

              {/* Terms & Conditions */}
              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  label={
                    <>
                      I agree to the{" "}
                      <a href="/terms" className="text-decoration-none">
                        Terms & Conditions
                      </a>
                    </>
                  }
                  required
                />
              </Form.Group>

              {/* Sign Up Button */}
              <Button
                type="submit"
                variant="success"
                className="w-100 py-2 fw-semibold shadow-sm rounded-3"
              >
                Sign Up
              </Button>
            </Form>

            {/* Already have account */}
            <Button onClick={handleLogin} className="w-100 py-2 fw-semibold shadow-sm rounded-3 mt-3">
              Login
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Signup;
