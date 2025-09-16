import React from "react";

const taskLists = [
  {
    title: "Grocery",
    createdBy: "rahul@mobzway.com",
    noOfTasks: 5,
    creationTime: "11/9/2025, 09:30:11 am",
    lastUpdated: "11/9/2025, 11:32:52 am",
  },
  {
    title: "Mobzway Projects",
    createdBy: "mohit@mobzway.com",
    noOfTasks: 7,
    creationTime: "11/9/2025, 09:45:27 am",
    lastUpdated: "11/9/2025, 11:32:52 am",
  },
  {
    title: "Java Course",
    createdBy: "john.doe@company.com",
    noOfTasks: 2,
    creationTime: "11/9/2025, 10:15:32 am",
    lastUpdated: "11/9/2025, 11:24:54 am",
  },
  {
    title: "Python Learning",
    createdBy: "alex@outlook.com",
    noOfTasks: 3,
    creationTime: "11/9/2025, 10:22:48 am",
    lastUpdated: "11/9/2025, 11:26:14 am",
  },
  {
    title: "App Development",
    createdBy: "sneha@itfirm.com",
    noOfTasks: 8,
    creationTime: "11/9/2025, 10:40:10 am",
    lastUpdated: "11/9/2025, 11:29:14 am",
  },
  {
    title: "Testing Team",
    createdBy: "harry@designhub.com",
    noOfTasks: 4,
    creationTime: "11/9/2025, 10:55:16 am",
    lastUpdated: "11/9/2025, 11:30:10 am",
  },
  {
    title: "UI/UX Tasks",
    createdBy: "lucy@consulting.com",
    noOfTasks: 6,
    creationTime: "11/9/2025, 11:05:22 am",
    lastUpdated: "11/9/2025, 11:35:10 am",
  },
  {
    title: "Data Analysis",
    createdBy: "mark@company.com",
    noOfTasks: 3,
    creationTime: "11/9/2025, 11:15:18 am",
    lastUpdated: "11/9/2025, 11:38:40 am",
  },
  {
    title: "Marketing Plans",
    createdBy: "admin@mobzway.com",
    noOfTasks: 9,
    creationTime: "11/9/2025, 11:20:30 am",
    lastUpdated: "11/9/2025, 11:39:14 am",
  },
  {
    title: "Finance Reports",
    createdBy: "tina@fintech.com",
    noOfTasks: 5,
    creationTime: "11/9/2025, 11:25:45 am",
    lastUpdated: "11/9/2025, 11:40:10 am",
  },
];

function TaskListsTable() {
  return (
    <div className="table-container">
      <h2>Task Lists</h2>
      <table>
        <thead>
          <tr>
            <th>Task List Title</th>
            <th>Created By</th>
            <th>No of Tasks</th>
            <th>Creation Time</th>
            <th>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {taskLists.map((t, index) => (
            <tr key={index}>
              <td>{t.title}</td>
              <td>{t.createdBy}</td>
              <td>{t.noOfTasks}</td>
              <td>{t.creationTime}</td>
              <td>{t.lastUpdated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskListsTable;
