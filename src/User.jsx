import React, { useState } from "react";

function User() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [responseData, setResponseData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();   // 👈 yaha data milta hai
      setResponseData(data);               // state me store
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />
        <button type="submit">Submit</button>
      </form>

      {/* 👇 Server se aaya data show kar rahe hain */}
      {responseData && (
        <div>
          <h3>Server Response:</h3>
          <p>Name: {responseData.name}</p>
          <p>Email: {responseData.email}</p>
        </div>
      )}
    </div>
  );
}

export default User;

//       const response = await fetch("http://localhost:5000/users", {  yeh url hamrai backend ka hai  jab hum frontend form per apna data dalengai toh  wo esh url per jayaga aur save ho go lakin usasai phele hum backend bana padega
// import express from "express";
// import cors from "cors";

// const app = express();

// app.use(cors());
// app.use(express.json()); // 👈 important

// app.post("/users", (req, res) => {
//   const { name, email } = req.body;

//   console.log("Received:", name, email);

//   res.json({
//     name,
//     email,
//   });
// });

// app.listen(5000, () => {
//   console.log("Server running on http://localhost:5000");
// });