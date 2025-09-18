import { useEffect, useState } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Intentionally wrong URL to test ErrorBoundary
    fetch("https://jsonplaceholder.typicode.com/INVALID_URL")
      .then((res) => {
        if (!res.ok) {
          throw new Error("API request failed!");
        }
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        throw err; // Let ErrorBoundary catch it
      });
  }, []);

  if (loading) return <p className="loading">Loading users...</p>;

  return (
    <ul className="user-list">
      {users.map((user) => (
        <li key={user.id} className="user-item">
          <strong>{user.name}</strong> <br />
          {user.email}
        </li>
      ))}
    </ul>
  );
};

export default UserList;
