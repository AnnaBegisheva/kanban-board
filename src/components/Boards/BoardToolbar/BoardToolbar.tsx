import { DownOutlined, LineChartOutlined, SearchOutlined, SlidersOutlined } from '@ant-design/icons';
import type { BoardFilters } from '@services/types';
import { Button, Input, Select } from 'antd';

import styles from './boardToolbar.module.scss';

// REVIEW: Когда поиск/фильтры будут реализованы, их состояние должно
// жить не здесь, а в BoardPage или store, чтобы Board мог его читать

type BoardToolbarProps = {
  filters: BoardFilters;
  onFiltersChange: (filters: BoardFilters) => void;
};

const BoardToolbar: React.FC<BoardToolbarProps> = ({ filters, onFiltersChange }) => {
  const handleSearch = (search: string) => {
    onFiltersChange({
      ...filters,
      search,
    });
  };
  return (
    <div className={styles.toolbar}>
      <div className={styles.left}>
        <Input
          className={styles.search}
          placeholder="Search tasks..."
          suffix={<SearchOutlined />}
          value={filters.search}
          onChange={(event) => handleSearch(event.target.value)}
          allowClear
        />

        <Select
          className={styles.select}
          mode="multiple"
          placeholder="Filter"
          suffixIcon={<SlidersOutlined />}
          // value={filters.due}
          options={[
            { label: 'Overdue', value: 'overdue' },
            { label: 'Due today', value: 'today' },
            { label: 'Without due date', value: 'withoutDue' },
            { label: 'Completed on time', value: 'completedOnTime' },
          ]}
          // onChange={(due) => onFiltersChange({ ...filters, due })}
        />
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
