import { Card, CardContent, Typography, Button, Box, Grid, Avatar } from "@mui/material";

const users = [
  { id: 1, name: "Alice Johnson", email: "alice@mail.com", avatar: "https://i.pravatar.cc/150?img=1" },
  { id: 2, name: "Bob Smith", email: "bob@mail.com", avatar: "https://i.pravatar.cc/150?img=2" },
  { id: 3, name: "Charlie Brown", email: "charlie@mail.com", avatar: "https://i.pravatar.cc/150?img=3" },
];

export default function About() {
  return (
    <Box sx={{ mt: 5, px: 2 }}>
      {/* Основной текст */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 5 }}>
        <Card
          sx={{
            maxWidth: 450,
            borderRadius: 3,
            boxShadow: 5,
            background: "linear-gradient(135deg, #81ecec, #74b9ff)",
            color: "#fff",
            p: 2
          }}
        >
          <CardContent>
            <Typography variant="h5" component="div" gutterBottom sx={{ fontWeight: 'bold' }}>
              About Project (MUI)
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
                This project demonstrates using two UI libraries in one React app:
                React-Bootstrap for the "Users" page and Material UI for the "About" page.
                Cards are interactive and styled for modern look.
            </Typography>
            <Button
              variant="contained"
              color="secondary"
              sx={{ borderRadius: 3, boxShadow: 3 }}
            >
                Learn More !
            </Button>
          </CardContent>
        </Card>
      </Box>
      <Typography variant="h5" sx={{ mb: 3, textAlign: 'center', fontWeight: 'bold' }}>
        Немного о пользователях
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {users.map(user => (
          <Grid item key={user.id}>
            <Card sx={{ width: 200, textAlign: 'center', p: 2, boxShadow: 3, borderRadius: 3, transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.05)' } }}>
              <Avatar src={user.avatar} alt={user.name} sx={{ width: 80, height: 80, mx: 'auto', mb: 1 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>{user.name}</Typography>
              <Typography variant="body2" color="text.secondary">{user.email}</Typography>
              <Button variant="contained" color="primary" sx={{ mt: 1, borderRadius: 2 }}>Профиль</Button>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
