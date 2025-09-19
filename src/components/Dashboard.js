import React, { useState } from "react";
import UsersTable from "./UsersTable";
import TaskListsTable from "./TaskListsTable";
import TasksTable from "./TasksTable";
import "./Dashboard.css";
// import { db } from "../firebase";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("users");

  const logout = () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "/";
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h2>Admin</h2>
        <ul>
          <li
            className={activeTab === "users" ? "active" : ""}
            onClick={() => setActiveTab("users")}
          >
            Users
          </li>
          <li
            className={activeTab === "tasklists" ? "active" : ""}
            onClick={() => setActiveTab("tasklists")}
          >
            Task Lists
          </li>
          <li
            className={activeTab === "tasks" ? "active" : ""}
            onClick={() => setActiveTab("tasks")}
          >
            Tasks
          </li>
        </ul>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
      <div className="main-content">
        <h1>Back Office Panel</h1>
        {activeTab === "users" && <UsersTable />}
        {activeTab === "tasklists" && <TaskListsTable />}
        {activeTab === "tasks" && <TasksTable />}
      </div>
    </div>
  );
}

export default Dashboard;
