import React, { useState } from "react";

function User() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]); // array state

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      name: name,
      email: email,
    };

    // 👇 Purane users + naya user add
    setUsers([...users, newUser]);

    setName("");
    setEmail("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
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

      <h3>Submitted Data:</h3>

      {users.map((user, index) => (
        <div key={index}>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <h1>iloveyou</h1>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default User;

// pheleai wale branch eight --

// User form fill karta hai →
// Submit karta hai →
// React backend ko data bhejta hai →Server jo data bhejega wo data me aayega
// Backend response bhejta hai →
// React state update karta hai →
// UI update ho jata hai.
// const data = await response.json(); data print karnai kai liya dobara response variable jismai ek url ko call kiya ja raha ab ussai data niklanai kai liya  phele bheja ja raha the lakin esh liya ja raha hai uskai baad  responseData use satat mai rakh liya jayega

// nine branch  kai liya comment
// 🔹 Line by Line Explanation
// 1️⃣ e.preventDefault();

// Form submit hone par page reload hota hai.
// Ye line reload ko stop karti hai ✅

// 2️⃣ const newUser = { name, email };

// Ek object bana rahe ho jisme:

// name → jo user ne input kiya

// email → jo user ne input kiya

// Example:

// {
//   name: "Ansh",
//   email: "ansh@gmail.com"
// }
// 3️⃣ setUsers([...users, newUser]);

// Ye sabse important line hai 🔥

// users = purane users ka array

// ...users = purane sab users copy karo

// newUser = naya user add karo

// Matlab:
// Purana data delete nahi hoga ❌
// Naya data list me add hoga ✅

// 4️⃣ setName("") & setEmail("")

// Submit ke baad input box empty kar deta hai.