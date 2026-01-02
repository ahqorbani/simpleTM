import { useState } from "react";
import { Button, TextField, Stack } from "@mui/material";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/taskSlice";

type NewTask = {
  title: string;
  description: string;
  completed: boolean;
};

export default function TaskForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const submitHandler = () => {
    if (!title.trim()) return;

    const newTask: NewTask = {
      title: title.trim(),
      description: description.trim(),
      completed: false,
    };

    dispatch(addTask(newTask));

    setTitle("");
    setDescription("");
  };

  return (
    <Stack spacing={2}>
      <TextField
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <TextField
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        multiline
        rows={2}
      />
      <Button
        variant="contained"
        onClick={submitHandler}
        disabled={!title.trim()}
        sx={{ color: "#fff", background: "#1100ffff" }}
      >
        Add Task
      </Button>
    </Stack>
  );
}
