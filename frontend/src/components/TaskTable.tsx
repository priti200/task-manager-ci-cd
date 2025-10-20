import React, { useState } from "react";
import { Table, Button, Input, message } from "antd";
import { getTasks, deleteTask, executeTask, searchTasks } from "../api/taskApi";
import TaskExecutionModal from "./TaskExecutionModal";

const TaskTable = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [executions, setExecutions] = useState<any[]>([]);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      message.error("Failed to fetch tasks");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      message.success("Task deleted");
      fetchTasks();
    } catch {
      message.error("Delete failed");
    }
  };

  const handleExecute = async (id: string) => {
    try {
      const res = await executeTask(id);
      message.success("Task executed!");
      setExecutions(res.data.taskExecutions || []);
      setModalVisible(true);
      fetchTasks();
    } catch {
      message.error("Execution failed");
    }
  };

  const handleSearch = async () => {
    if (!searchTerm) return fetchTasks();
    try {
      const res = await searchTasks(searchTerm);
      setTasks(res.data);
    } catch {
      message.error("No tasks found");
      setTasks([]);
    }
  };

  React.useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <Input.Search
        placeholder="Search tasks by name"
        enterButton="Search"
        onSearch={handleSearch}
        onChange={e => setSearchTerm(e.target.value)}
        style={{ marginBottom: 16, width: 300 }}
      />
      <Table dataSource={tasks} rowKey="id">
        <Table.Column title="Name" dataIndex="name" key="name" />
        <Table.Column title="Owner" dataIndex="owner" key="owner" />
        <Table.Column title="Command" dataIndex="command" key="command" />
        <Table.Column
          title="Actions"
          key="actions"
          render={(_, task: any) => (
            <>
              <Button onClick={() => handleExecute(task.id)} type="primary">Run</Button>{" "}
              <Button onClick={() => handleDelete(task.id)} danger>Delete</Button>{" "}
              <Button onClick={() => { setExecutions(task.taskExecutions); setModalVisible(true); }}>Output</Button>
            </>
          )}
        />
      </Table>

      <TaskExecutionModal
        visible={modalVisible}
        executions={executions}
        onClose={() => setModalVisible(false)}
      />
    </div>
  );
};

export default TaskTable;
