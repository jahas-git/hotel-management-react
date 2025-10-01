import { useState } from "react";
import { Form, Button, Card, Container, Row, Col, InputGroup } from "react-bootstrap";
import { FaUserAlt, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login Successful 🚀");
    navigate("/");
  };

  const handleSignup = () => {
    navigate("/signup");
  };

  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center vh-100 bg-light"
    >
      <Row className="w-100 justify-content-center">
        <Col md={6} lg={4}>
<Card className="p-4 shadow-lg border-0 rounded-4">
            <h3 className="text-center mb-4 fw-bold text-primary">Welcome Back</h3>
<p className="text-center text-muted mb-4">
              Please login to your account
            </p>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <InputGroup>
            <InputGroup.Text>
   <FaUserAlt />
                  </InputGroup.Text>
              <Form.Control
                    type="text"
                    placeholder="Enter username"
                    required
                  />
          </InputGroup>
              </Form.Group>

              <Form.Group className="mb-3">
            <InputGroup>
                  <InputGroup.Text>
             <FaLock />
                  </InputGroup.Text>
                  <Form.Control
                    type={showPassword ? "text" : "password"} placeholder="Enter password" required
                  />
                  <InputGroup.Text
                    role="button" onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
              </InputGroup.Text>
                </InputGroup>
              </Form.Group>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <Form.Check type="checkbox" label="Remember me" />
                <a href="#" className="text-decoration-none small">
                  Forgot Password?
                </a>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-100 py-2 fw-semibold shadow-sm rounded-3"
              >
                Login
              </Button>
            </Form>

            <Button
              onClick={handleSignup}
              className="w-100 py-2 fw-semibold shadow-sm rounded-3 mt-3"
              style={{ backgroundColor: "#28a745", border: "none" }}
            >
              Sign Up
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;
