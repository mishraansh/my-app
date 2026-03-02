import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import UserDetails from "./UserDetails"; 

function User() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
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

      {/* 👇 name pass kar rahe hain */}
      <UserDetails userId={id} name={user.name} />
    </div>
  );
}

export default User;