import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";

export default function MyNavbar() {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/users">My App</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/users">Users</Nav.Link>
          <Nav.Link as={Link} to="/about">About</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}
