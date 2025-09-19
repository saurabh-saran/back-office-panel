import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

function TasksTable() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const usersSnap = await getDocs(collection(db, "users"));
      let allTasks = [];
      for (let userDoc of usersSnap.docs) {
        const todoListsSnap = await getDocs(
          collection(db, "users", userDoc.id, "todoLists")
        );
        for (let todoList of todoListsSnap.docs) {
          const listTitle = todoList.data().name;
          const tasksSnap = await getDocs(
            collection(
              db,
              "users",
              userDoc.id,
              "todoLists",
              todoList.id,
              "tasks"
            )
          );
          tasksSnap.forEach((taskDoc) => {
            allTasks.push({
              title: taskDoc.data().title,
              description: taskDoc.data().description,
              taskList: listTitle,
              createdBy: userDoc.data().email,
              createdAt: taskDoc.data().createdAt
                ? taskDoc.data().createdAt.toDate().toLocaleString()
                : "",
            });
          });
        }
      }
      setTasks(allTasks);
    };
    fetchTasks();
  }, []);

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
          {tasks.map((task, idx) => (
            <tr key={idx}>
              <td>{idx + 1}</td>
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
