import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function User() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  return (
    <div>
      {user ? (
        <pre>{JSON.stringify(user, null, 2)}</pre>
      ) : (
        "Loading..."
      )}
    </div>
  );
}

export default User;