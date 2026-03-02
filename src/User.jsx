import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import UserDetails from "./UserDetails";

function User() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
      );
      const data = await res.json();
      setUser(data);
    };

    fetchUser();
  }, [id]);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>User Page</h2>
      {/* 👇 Spread operator use kiya */}
      <UserDetails {...user} />
      {/* --Spread operator ... ka use hum object ke saare properties ko alag-alag props me convert karne ke liye karte hain.--
      --Matlab ... object ko tod deta hai (spread kar deta hai).--
      Agar component kisi entity (like user, product, post) ko represent karta
      hai, to pura object spread karke pass karna clean aur scalable approach
      hoti hai. */}
    </div>
  );
}

export default User;
