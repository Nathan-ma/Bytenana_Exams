import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [d, setD] = useState<any>([]);
  const [v, setV] = useState("");
  const [b, setB] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => r.json())
      .then((j) => {
        console.log(j);
        setD(j);
      });
  }, []);

  let x = d;

  if (v !== "") {
    x = [];
    for (let i = 0; i < d.length; i++) {
      if (d[i].name.toLowerCase().includes(v.toLowerCase())) {
        x.push(d[i]);
      }
    }
  }

  if (b) {
    x.sort((a: any, b: any) => {
      if (a.name < b.name) {
        return -1;
      }
      if (a.name > b.name) {
        return 1;
      }
      return 0;
    });
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ color: "blue" }}>User Dashboard</h1>
      <input
        type="text"
        placeholder="search..."
        style={{ padding: "10px", margin: "10px" }}
        onChange={(e) => setV(e.target.value)}
      />
      <button
        onClick={() => setB(!b)}
        style={{
          backgroundColor: "red",
          color: "white",
          padding: "10px",
          border: "none",
        }}
      >
        Sort
      </button>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {x.map((u: any) => (
          <div
            key={u.id}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
              width: "200px",
            }}
          >
            <div
              style={{
                backgroundColor: "#ccc",
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                textAlign: "center",
                lineHeight: "30px",
              }}
            >
              {u.name[0]}
            </div>
            <h3>{u.name}</h3>
            <p>
              <b>Username:</b> {u.username}
            </p>
            <p>
              <b>Email:</b> {u.email}
            </p>
            <p>
              <b>Phone:</b> {u.phone}
            </p>
            <p>
              <b>Company:</b> {u.company.name}
            </p>
            <p>
              <b>City:</b> {u.address.city}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;