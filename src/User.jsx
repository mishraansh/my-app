import { useEffect, useState } from "react";
import UserDetails from "./UserDetails";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      <h2>Users Page</h2>

      {/* 👇 users pass kiya */}
      <UserDetails users={users} />
    </div>
  );
}

export default Users;
