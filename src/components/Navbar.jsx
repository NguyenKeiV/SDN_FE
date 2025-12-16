import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import { Navbar as BNavbar, Nav, Container, Button } from "react-bootstrap";

const Navbar = () => {
  const { isAuthenticated, user, isAdmin } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <BNavbar bg="primary" variant="dark" expand="lg" className="mb-4">
      <Container>
        <BNavbar.Brand as={Link} to="/">
          Quiz App
        </BNavbar.Brand>
        <BNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {isAuthenticated ? (
              <>
                <Nav.Link as={Link} to="/quizzes">
                  Quizzes
                </Nav.Link>

                {isAdmin && (
                  <>
                    <Nav.Link as={Link} to="/admin/questions">
                      Manage Questions
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/quizzes">
                      Manage Quizzes
                    </Nav.Link>
                  </>
                )}

                <Nav.Item className="d-flex align-items-center ms-3">
                  <span className="text-white me-3">
                    Welcome, {user?.username} {isAdmin && "(Admin)"}
                  </span>
                  <Button
                    variant="outline-light"
                    size="sm"
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                </Nav.Item>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/signup">
                  Signup
                </Nav.Link>
              </>
            )}
          </Nav>
        </BNavbar.Collapse>
      </Container>
    </BNavbar>
  );
};

export default Navbar;
