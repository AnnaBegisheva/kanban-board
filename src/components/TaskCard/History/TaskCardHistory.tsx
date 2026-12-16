import { getActionsByTaskId } from '@services/api';
import { useQuery } from '@tanstack/react-query';
import { Collapse, Timeline, Typography } from 'antd';
import { memo } from 'react';

import TaskHistoryItem from '../TaskHistoryItem/TaskHistoryItem';

type TaskHistoryProps = {
  taskId: string;
};

const TaskCardHistory: React.FC<TaskHistoryProps> = memo(({ taskId }) => {
  const { data: actions } = useQuery({
    queryKey: ['actions', taskId],
    queryFn: () => getActionsByTaskId(taskId),
  });

  const timelineItems =
    actions?.map((activity) => ({
      key: activity.id,
      content: <TaskHistoryItem activity={activity} />,
    })) ?? [];

  return (
    <section>
      <Typography.Text strong>История изменений: </Typography.Text>

      {actions?.length ? (
        <Collapse>
          <Collapse.Panel key="activity" header="Показать историю">
            <Timeline items={timelineItems} />
          </Collapse.Panel>
        </Collapse>
      ) : (
        <div>Нет изменений </div>
      )}
    </section>
  );
});
export default TaskCardHistory;
