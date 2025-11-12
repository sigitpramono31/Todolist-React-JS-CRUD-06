import React from 'react';
import { Table, Button, Badge } from 'react-bootstrap';

const badgePriority = {
  Low: "success",
  Medium: "warning",
  High: "danger"
};
const badgeStatus = {
  "To Do": "secondary",
  "In Progress": "info",
  "Done": "success"
};

const TaskList = ({ tasks, deleteTask, showEditForm }) => (
  <Table hover responsive className="my-3 shadow-sm rounded">
    <thead className="table-dark">
      <tr>
        <th>Task</th>
        <th>Priority</th>
        <th>Status</th>
        <th style={{width: "130px"}}>Actions</th>
      </tr>
    </thead>
    <tbody>
      {tasks.map(task => (
        <tr key={task.id}>
          <td>{task.name}</td>
          <td>
            <Badge bg={badgePriority[task.priority]}>{task.priority}</Badge>
          </td>
          <td>
            <Badge bg={badgeStatus[task.status]}>{task.status}</Badge>
          </td>
          <td>
            <Button variant="outline-info" size="sm" onClick={() => showEditForm(task)} className="me-2">
              <i className="bi bi-pencil-square"></i> Edit
            </Button>
            <Button variant="outline-danger" size="sm" onClick={() => deleteTask(task.id)}>
              <i className="bi bi-trash"></i> Delete
            </Button>
          </td>
        </tr>
      ))}
    </tbody>
  </Table>
);

export default TaskList;
