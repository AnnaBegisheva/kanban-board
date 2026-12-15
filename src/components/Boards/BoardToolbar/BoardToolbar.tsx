import { DownOutlined, LineChartOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Input, Select } from 'antd';

import styles from './boardToolbar.module.scss';
import type { BoardFilters } from '@services/types';

// REVIEW: Когда поиск/фильтры будут реализованы, их состояние должно
// жить не здесь, а в BoardPage или store, чтобы Board мог его читать

interface BoardToolbarProps {
  filters: BoardFilters;
  onFiltersChange: (filters: BoardFilters) => void;
  onReset: () => void;
}

const BoardToolbar: React.FC<BoardToolbarProps> = ({ filters, onFiltersChange, onReset }) => {
  const handleSearch = (value: string) => {
    onFiltersChange({
      ...filters,
      search: value,
    });
  };

  return (
    <div className={styles.toolbar}>
      <div className={styles.left}>
        <Input
          className={styles.search}
          placeholder="Search tasks..."
          suffix={<SearchOutlined />}
          // value={filters.search}
          onChange={(event) => handleSearch(event.target.value)}
        />

        <Select
          mode="multiple"
          placeholder="Filter by deadline"
          // value={filters.due}
          options={[
            { label: 'Overdue', value: 'overdue' },
            { label: 'Due today', value: 'today' },
            { label: 'Without due date', value: 'withoutDue' },
            { label: 'Completed on time', value: 'completedOnTime' },
          ]}
          onChange={(due) => onFiltersChange({ ...filters, due })}
        />

        {/* <Button>
          Epic
          <DownOutlined />
        </Button> */}
      </div>

      <div className={styles.right}>
        <div className={styles.group}>
          <span>GROUP BY</span>

          <Button>
            None
            <DownOutlined />
          </Button>
        </div>

        <Button icon={<LineChartOutlined />}>Insights</Button>
      </div>
    </div>
  );
};

export default BoardToolbar;
