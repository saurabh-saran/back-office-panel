import React from "react";

const tasks = [
  {
    title: "Sell",
    description: "Need to sell this product",
    taskList: "Grocery",
    createdBy: "rahul@mobzway.com",
    createdAt: "11/9/2025, 5:13:30 pm",
  },
  {
    title: "Buy",
    description: "Want to buy a new phone",
    taskList: "Mobzway Projects",
    createdBy: "mohit@mobzway.com",
    createdAt: "11/9/2025, 5:15:30 pm",
  },
  {
    title: "Create Java Notes",
    description: "Prepare Java documentation",
    taskList: "Java Course",
    createdBy: "john.doe@company.com",
    createdAt: "11/9/2025, 5:20:30 pm",
  },
  {
    title: "Python Assignment",
    description: "Submit Python homework",
    taskList: "Python Learning",
    createdBy: "alex@outlook.com",
    createdAt: "11/9/2025, 5:25:30 pm",
  },
  {
    title: "Develop Mobile App",
    description: "Build new mobile application",
    taskList: "App Development",
    createdBy: "sneha@itfirm.com",
    createdAt: "11/9/2025, 5:30:30 pm",
  },
  {
    title: "Test Feature",
    description: "Testing new feature release",
    taskList: "Testing Team",
    createdBy: "harry@designhub.com",
    createdAt: "11/9/2025, 5:35:30 pm",
  },
  {
    title: "Design Mockups",
    description: "Create UI mockups",
    taskList: "UI/UX Tasks",
    createdBy: "lucy@consulting.com",
    createdAt: "11/9/2025, 5:40:30 pm",
  },
  {
    title: "Data Cleaning",
    description: "Clean the raw data",
    taskList: "Data Analysis",
    createdBy: "mark@company.com",
    createdAt: "11/9/2025, 5:45:30 pm",
  },
  {
    title: "Create Marketing Plan",
    description: "Plan Q4 campaign",
    taskList: "Marketing Plans",
    createdBy: "admin@mobzway.com",
    createdAt: "11/9/2025, 5:50:30 pm",
  },
  {
    title: "Finance Audit",
    description: "Review Q3 finance reports",
    taskList: "Finance Reports",
    createdBy: "tina@fintech.com",
    createdAt: "11/9/2025, 5:55:30 pm",
  },
];

function TasksTable() {
  return (
    <div className="table-container">
      <h2>Tasks</h2>
      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Task Title</th>
            <th>Description</th>
            <th>Task List</th>
            <th>Created By</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>{task.taskList}</td>
              <td>{task.createdBy}</td>
              <td>{task.createdAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TasksTable;
