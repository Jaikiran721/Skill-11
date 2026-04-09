import React, { useEffect, useState } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Users from API</h2>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && users.length === 0 && (
        <p>No users available</p>
      )}

      {!loading &&
        !error &&
        users.map((u) => (
          <p key={u.id}>
            <strong>{u.name}</strong><br />
            Email: {u.email} <br />
            Phone: {u.phone}
          </p>
        ))}
    </div>
  );
};

export default UserList;