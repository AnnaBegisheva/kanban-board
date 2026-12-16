export type Column = {
  id: string;
  name: string;
  tasks?: Task[];
};

export type Board = {
  id: string;
  name: string;
  closed?: boolean;
  columns: Column[];
  tasks: Task[];
};

type idLabel = {
  id: string;
  name: string;
  color: string;
};

export type Task = {
  id: string;
  idShort: string;
  name: string;
  assignee?: string;
  desc?: string;
  idList: Column['id'];
  date?: string;
  // REVIEW: категории прописать константой и выводить через typeof
  // TODO: будут ли категории меняться / задаваться при создании доски? если да, то как лучше их обрабатывать и стилизовать?
  category?: 'billing' | 'accounts' | 'forms' | 'other'; // label
  dateLastActivity?: string;
  idLabels?: idLabel['id'][]; // = categories
  pos: number; // position of the task in the list
  due?: string | null; // due date
  dueComplete?: boolean; // whether the task is completed or not
};

export type TaskValues = Omit<Task, 'id' | 'idList' | 'date'>;

export type TaskAction = {
  id: string;
  memberCreator: {
    id: string;
    fullName: string;
    avatarUrl: string;
  };
  date: string;
  type: string;
  data: {
    listBefore: {
      id: string;
      name: string;
    };
    listAfter: {
      id: string;
      name: string;
    };
  };
};

export type DueFilter = 'overdue' | 'today' | 'withoutDue' | 'completedOnTime';

export interface BoardFilters {
  search: string;
  due: DueFilter[];
  labels: string[];
}
