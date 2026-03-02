import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function User() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );

        const data = await response.json();
        setUser(data);

      } catch (error) {
        console.log("Error fetching user:", error);
      }
    };

    fetchUser();
  }, [id]);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>User Details</h2>

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>City:</strong> {user.address?.city}</p>
      <p><strong>Company:</strong> {user.company?.name}</p>
    </div>
  );
}
export default User;