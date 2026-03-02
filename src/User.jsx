import UserDetails from "./UserDetails";

function User() {
  const { data, loading, error } = UserDetails(
    "https://jsonplaceholder.typicode.com/users",
  );

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div>
      <h1>User List</h1>
      {data.map((user) => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default User;

// phele app.jsx call kerega user.jsx ko phir   userdetails(url) jo call kiyua gaya hai phir wo chalega phir wahan sai teeno parmeter mai data  ayaga phir map ki madad sai wo data collect karengai
