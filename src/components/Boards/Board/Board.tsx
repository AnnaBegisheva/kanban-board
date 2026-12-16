import BoardColumn from '@components/Boards/BoardColumn/BoardColumn';
import ModalWindow from '@components/shared/ModalWindow/ModalWindow';
import TaskCard from '@components/TaskCard/TaskCard/TaskCard';
import { DragDropProvider, type DragEndEvent } from '@dnd-kit/react';
import useUpdateTask from '@hooks/useUpdateTask';
import { getCardsByBoardId, getListsByBoardId } from '@services/api';
import type { BoardFilters, Task } from '@services/types';
import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';

import styles from './Board.module.scss';
import { buildColumns } from './buildColumns';

type BoardProps = {
  boardId: string;
  filters?: BoardFilters;
};

const Board: React.FC<BoardProps> = ({ boardId, filters }) => {
  const tasksQueryKey = ['tasks', boardId];
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const { data: columns = [] } = useQuery({
    queryKey: ['columns', boardId],
    queryFn: () => getListsByBoardId(boardId),
  });

  const { data: tasks = [] } = useQuery({
    queryKey: tasksQueryKey,
    queryFn: () => getCardsByBoardId(boardId),
  });

  const filteredTasks = useMemo(() => {
    const search = filters?.search.trim().toLowerCase();

    if (!search) return tasks;

    return tasks.filter((task) => task.name.toLowerCase().includes(search) || String(task.idShort).includes(search));
  }, [tasks, filters?.search]);

  const tasksByColumn = useMemo(() => buildColumns(columns, filteredTasks), [columns, filteredTasks]);
  const selectedTask = useMemo(() => tasks.find((task) => task.id === selectedTaskId) ?? null, [tasks, selectedTaskId]);

  const { mutate: updateTask } = useUpdateTask(boardId);

  const handleCardClick = (taskId: string) => {
    setSelectedTaskId(taskId);
  };

  const handleModalClose = () => {
    setSelectedTaskId(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    if (event.canceled) return;

    const { source, target } = event.operation;
    const taskId = source?.id;
    const targetId = target?.id;

    if (typeof taskId !== 'string' || typeof targetId !== 'string') {
      return;
    }

    const draggedTask = tasks.find((task) => task.id === taskId);

    if (!draggedTask) return;

    const targetTask = tasks.find((task) => task.id === targetId);

    // Если target — колонка
    if (!targetTask) {
      const targetColumn = columns.find((column) => column.id === targetId);

      if (!targetColumn) return;

      const columnTasks = tasks.filter((task) => task.idList === targetId);

      const lastTask = columnTasks.reduce<Task | undefined>(
        (last, task) => (!last || task.pos > last.pos ? task : last),
        undefined,
      );

      updateTask({
        ...draggedTask,
        idList: targetColumn.id,
        pos: lastTask ? lastTask.pos + 1 : 1,
      });

      return;
    }

    if (draggedTask.id === targetTask.id) return;

    // Если target — карточка
    const columnTasks = tasks
      .filter((task) => task.idList === targetTask.idList && task.id !== draggedTask.id)
      .sort((a, b) => a.pos - b.pos);

    const targetIndex = columnTasks.findIndex((task) => task.id === targetId);
    const previousTask = columnTasks[targetIndex - 1];
    const newPos = previousTask ? (targetTask.pos + previousTask.pos) / 2 : targetTask.pos / 2;

    updateTask({
      ...draggedTask,
      idList: targetTask.idList,
      pos: newPos,
    });
  };

  return (
    <DragDropProvider onDragEnd={handleDragEnd}>
      <section className={styles.board}>
        {tasksByColumn.map((column) => (
          <BoardColumn
            key={column.id}
            columnId={column.id}
            tasks={column.tasks ?? []}
            title={column.name}
            onCardClick={handleCardClick}
          />
        ))}
      </section>

      <ModalWindow open={!!selectedTask} onClose={handleModalClose}>
        {selectedTask && <TaskCard task={selectedTask} boardId={boardId} />}
      </ModalWindow>
    </DragDropProvider>
  );
};

export default Board;
