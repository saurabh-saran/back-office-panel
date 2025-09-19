import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
// import { db } from "../firebase";

function UsersTable() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const querySnapshot = await getDocs(collection(db, "users"));
      const usersArr = [];
      querySnapshot.forEach((doc) => {
        usersArr.push({ id: doc.id, ...doc.data() });
      });
      setUsers(usersArr);
    };
    fetchUsers();
  }, []);

  return (
    <div className="table-container">
      <h2>Users</h2>
      <table>
        <thead>
          <tr>
            <th>Email</th>
            <th>Password</th>
            <th>Signup Time</th>
            <th>IP</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, idx) => (
            <tr key={idx}>
              <td>{u.email}</td>
              <td>{u.password}</td>
              <td>
                {u.signupTime ? u.signupTime.toDate().toLocaleString() : ""}
              </td>
              <td>{u.ip || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;
