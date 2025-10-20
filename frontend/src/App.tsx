import React from "react";
import { Layout, Typography } from "antd";
import TaskForm from "./components/TaskForm";
import TaskTable from "./components/TaskTable";

const { Header, Content } = Layout;
const { Title } = Typography;

const App = () => {
  const [refresh, setRefresh] = React.useState(false);

  return (
    <Layout style={{ padding: 20 }}>
      <Header style={{ background: "#fff" }}>
        <Title level={2}>Kaiburr Task Manager</Title>
      </Header>
      <Content style={{ marginTop: 20 }}>
        <TaskForm onTaskCreated={() => setRefresh(!refresh)} />
        <div style={{ marginTop: 40 }}>
          <TaskTable key={refresh ? 1 : 0} />
        </div>
      </Content>
    </Layout>
  );
};

export default App;
