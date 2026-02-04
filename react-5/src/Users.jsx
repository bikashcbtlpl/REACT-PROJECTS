import { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h3 className="status-text">Loading users...</h3>;
  }

  return (
    <div className="user-container">
      <h2>User List</h2>

      {users.map((user) => (
        <div className="user-card" key={user.id}>
          <strong>{user.name}</strong>
          <br />
          <span>{user.email}</span>
        </div>
      ))}
    </div>
  );
}

export default Users;
