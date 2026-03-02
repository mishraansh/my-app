function UserDetails({ id, name, email, phone }) {
  return (
    <div>
      <h3>User ID: {id}</h3>
      <h3>Name: {name}</h3>
      <h3>Email: {email}</h3>
      <h3>Phone: {phone}</h3>
    </div>
  );
}

export default UserDetails;