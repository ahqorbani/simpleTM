import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Task } from "./types";

type Filter = "all" | "completed" | "active";

interface TaskState {
  tasks: Task[];
  filter: Filter;
}

const initialState: TaskState = {
  tasks: [],
  filter: "all",
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Omit<Task, "id">>) => {
      state.tasks.push({
        ...action.payload,
        id: crypto.randomUUID(),
      });
    },
    toggleTask: (state, action: PayloadAction<string>) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    setFilter: (state, action: PayloadAction<Filter>) => {
      state.filter = action.payload;
    },
    reorderTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
    },
  },
});

export const { addTask, toggleTask, setFilter, reorderTasks } =
  taskSlice.actions;

export default taskSlice.reducer;
