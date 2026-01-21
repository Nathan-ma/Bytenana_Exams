import React from "react";
import "./App.css";

// Define the User interface
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  company: {
    name: string;
  };
  address: {
    city: string;
  };
}

function App() {
  // Static users - Candidate will replace this with API fetch
  const users: User[] = [
    {
      id: 1,
      name: "Leanne Graham",
      username: "Bret",
      email: "leanne@example.com",
      phone: "1-770-736-8031",
      company: { name: "Romaguera-Crona" },
      address: { city: "Gwenborough" },
    },
    {
      id: 2,
      name: "Ervin Howell",
      username: "Antonette",
      email: "ervin@example.com",
      phone: "010-692-6593",
      company: { name: "Deckow-Crist" },
      address: { city: "Wisokyburgh" },
    },
  ];

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">User Dashboard</h1>
      <div className="users-grid">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

// Type the props for UserCard
interface UserCardProps {
  user: User;
}

function UserCard({ user }: UserCardProps) {
  return (
    <div className="user-card">
      <div className="user-header">
        <div className="user-avatar">{user.name.charAt(0)}</div>
        <h3 className="user-name">{user.name}</h3>
      </div>
      <div className="user-info">
        <p>
          <strong>Username:</strong> {user.username}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Phone:</strong> {user.phone}
        </p>
        <p>
          <strong>Company:</strong> {user.company.name}
        </p>
        <p>
          <strong>City:</strong> {user.address.city}
        </p>
      </div>
    </div>
  );
}

export default App;
