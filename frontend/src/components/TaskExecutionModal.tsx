import React from "react";
import { Modal, List } from "antd";

interface Execution {
  startTime: string;
  endTime: string;
  output: string;
}

const TaskExecutionModal = ({
  visible,
  onClose,
  executions
}: {
  visible: boolean;
  onClose: () => void;
  executions: Execution[];
}) => {
  return (
    <Modal visible={visible} title="Task Executions" onCancel={onClose} footer={null}>
      <List
        dataSource={executions}
        renderItem={item => (
          <List.Item>
            <div>
              <strong>{item.startTime} → {item.endTime}</strong>
              <pre>{item.output}</pre>
            </div>
          </List.Item>
        )}
      />
    </Modal>
  );
};

export default TaskExecutionModal;
