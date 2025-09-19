import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

function TaskListsTable() {
  const [taskLists, setTaskLists] = useState([]);

  useEffect(() => {
    const fetchTaskLists = async () => {
      const usersSnap = await getDocs(collection(db, "users"));
      let allTaskLists = [];
      for (let userDoc of usersSnap.docs) {
        const todoListsSnap = await getDocs(
          collection(db, "users", userDoc.id, "todoLists")
        );
        todoListsSnap.forEach((docSnap) => {
          allTaskLists.push({
            title: docSnap.data().name,
            createdBy: userDoc.data().email,
            noOfTasks: 0, // Will calculate below
            creationTime: docSnap.data().createdAt
              ? docSnap.data().createdAt.toDate().toLocaleString()
              : "",
            lastUpdated: "", // Optional: keep blank for now
            userId: userDoc.id,
            listId: docSnap.id,
          });
        });
      }
      // Now fetch number of tasks for each list
      for (let list of allTaskLists) {
        const tasksSnap = await getDocs(
          collection(
            db,
            "users",
            list.userId,
            "todoLists",
            list.listId,
            "tasks"
          )
        );
        list.noOfTasks = tasksSnap.size;
      }
      setTaskLists(allTaskLists);
    };
    fetchTaskLists();
  }, []);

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
          </tr>
        </thead>
        <tbody>
          {taskLists.map((t, idx) => (
            <tr key={idx}>
              <td>{t.title}</td>
              <td>{t.createdBy}</td>
              <td>{t.noOfTasks}</td>
              <td>{t.creationTime}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskListsTable;
