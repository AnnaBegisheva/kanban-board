import Board from '@components/Boards/Board/Board';
import BoardHeader from '@components/Boards/BoardHeader/BoardHeader';
import BoardToolbar from '@components/Boards/BoardToolbar/BoardToolbar';
import NotFoundPage from '@pages/NotFoundPage/NotFoundPage';
import { getBoardById } from '@services/api';
import type { BoardFilters } from '@services/types';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useParams } from 'react-router';

import styles from './boardPage.module.scss';

const BoardPage = () => {
  const { id } = useParams<{ id: string }>();

  const [filters, setFilters] = useState<BoardFilters>({
    search: '',
    due: [],
    labels: [],
  });

  const { data: board } = useQuery({
    queryKey: ['currentBoard', id],
    queryFn: () => getBoardById(id!),
  });

  if (!id || !board) {
    return <NotFoundPage />;
  }

  return (
    <main className={styles.boardPage}>
      <BoardHeader boardName={board.name} />
      <BoardToolbar filters={filters} onFiltersChange={setFilters} />
      <Board boardId={board.id} filters={filters} />
    </main>
  );
};

export default BoardPage;
