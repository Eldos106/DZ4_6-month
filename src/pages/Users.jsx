import { Card, Button, Row, Col } from "react-bootstrap";

const users = [
  { id: 1, name: "Alice Johnson", email: "alice@mail.com", avatar: "https://i.pravatar.cc/150?img=1" },
  { id: 2, name: "Bob Smith", email: "bob@mail.com", avatar: "https://i.pravatar.cc/150?img=2" },
  { id: 3, name: "Charlie Brown", email: "charlie@mail.com", avatar: "https://i.pravatar.cc/150?img=3" },
  { id: 4, name: "David Lee", email: "david@mail.com", avatar: "https://i.pravatar.cc/150?img=4" },
  { id: 5, name: "Eva Green", email: "eva@mail.com", avatar: "https://i.pravatar.cc/150?img=5" },
];

export default function Users() {
  return (
    <div>
      <h2 className="mb-5 text-center text-primary">Users (React-Bootstrap)</h2>
      <Row>
        {users.map((user) => (
          <Col md={4} sm={6} xs={12} key={user.id} className="mb-4">
            <Card
              className="shadow-sm h-100 border-0"
              style={{ transition: "transform 0.3s", cursor: "pointer" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <Card.Img
                variant="top"
                src={user.avatar}
                style={{ borderRadius: "50%", width: "120px", height: "120px", margin: "20px auto 10px" }}
              />
              <Card.Body className="text-center">
                <Card.Title className="text-primary">{user.name}</Card.Title>
                <Card.Text className="text-muted">{user.email}</Card.Text>
                <Button
                  variant="outline-primary"
                  style={{ borderRadius: "25px", padding: "5px 20px" }}
                >
                  View Profile
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
