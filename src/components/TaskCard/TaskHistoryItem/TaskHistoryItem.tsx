import type { getActionsByTaskId } from '@services/api';
import { formatDate } from '@utils/formatDate';
import { Typography } from 'antd';
import { memo } from 'react';

type TaskHistoryItemProps = {
  activity: Awaited<ReturnType<typeof getActionsByTaskId>>[number];
};

const TaskHistoryItem: React.FC<TaskHistoryItemProps> = memo(({ activity }) => {
  return (
    <div>
      <Typography.Text strong>{activity.memberCreator.fullName}</Typography.Text>

      <div>
        Статус изменен: {activity.data.listBefore.name}
        {' → '}
        {activity.data.listAfter.name}
      </div>

      <Typography.Text type="secondary">{formatDate(activity.date)}</Typography.Text>
    </div>
  );
});

export default TaskHistoryItem;
