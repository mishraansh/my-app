function App() {
  const names = ["Ansh", "Rahul", "Aman"];

  return (
    <div>
      {names.map((name, index) => (
        <h3 key={index}>{name}</h3>
      ))}
    </div>
  );
 }
// ✅ 1️⃣ List Rendering Kya Hota Hai?

// Jab hume array ke data ko UI me show karna hota hai, tab hum map() use karte hain.

// JavaScript ka map() function har item par loop chala kar naya array return karta hai.
// Ye har element ke liye ek <h3> bana raha hai.
// ✅ 2️⃣ Keys in List (Bahut Important)

// React ko pata hona chahiye ki:

// Kaunsa item change hua?
// Kaunsa delete hua?
// Kaunsa new add hua?

// Isliye har element ko ek unique key dena zaruri hai.

// 🎯 Sahi Tarika (Best Practice)

// Agar API se data aa raha ho:

// Example from
// 👉 JSONPlaceholder

// {users.map((user) => (
//   <div key={user.id}>
//     <h3>{user.name}</h3>
//     <p>{user.email}</p>
//   </div>
// ))}

// ✔️ Yahan user.id unique hai
// ✔️ Ye best practice hai

// ❌ Galat Practice
// key={index}

// Index use karna avoid karo agar:

// List dynamic hai

// Items add/delete ho sakte hain

// Kyuki React galat item update kar sakta hai.