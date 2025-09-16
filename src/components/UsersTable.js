import React from "react";

const users = [
  {
    email: "rahul@mobzway.com",
    password: "Rahul@123",
    signupTime: "11/9/2025, 10:00:13 am",
    ip: "106.219.197.187",
  },
  {
    email: "john.doe@company.com",
    password: "John@456",
    signupTime: "11/9/2025, 10:15:32 am",
    ip: "112.79.3.210",
  },
  {
    email: "alex@outlook.com",
    password: "Alex789!",
    signupTime: "11/9/2025, 10:22:48 am",
    ip: "122.181.92.246",
  },
  {
    email: "sneha@itfirm.com",
    password: "Sneha@2025",
    signupTime: "11/9/2025, 10:40:10 am",
    ip: "157.38.10.25",
  },
  {
    email: "mohit@mobzway.com",
    password: "Mohit#99",
    signupTime: "11/9/2025, 10:55:16 am",
    ip: "157.39.22.17",
  },
  {
    email: "harry@designhub.com",
    password: "Harry$12",
    signupTime: "11/9/2025, 11:10:13 am",
    ip: "112.120.33.44",
  },
  {
    email: "lucy@consulting.com",
    password: "Lucy@555",
    signupTime: "11/9/2025, 11:22:45 am",
    ip: "157.41.18.19",
  },
  {
    email: "mark@company.com",
    password: "Mark@007",
    signupTime: "11/9/2025, 11:35:12 am",
    ip: "103.21.31.59",
  },
  {
    email: "admin@mobzway.com",
    password: "Admin@123",
    signupTime: "11/9/2025, 11:50:31 am",
    ip: "157.37.55.12",
  },
  {
    email: "tina@fintech.com",
    password: "Tina!345",
    signupTime: "11/9/2025, 12:05:59 pm",
    ip: "192.168.2.100",
  },
];

function UsersTable() {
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
          {users.map((u, index) => (
            <tr key={index}>
              <td>{u.email}</td>
              <td>{u.password}</td>
              <td>{u.signupTime}</td>
              <td>{u.ip}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;
