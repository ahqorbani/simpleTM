import { Container, Stack, Typography } from "@mui/material";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";

export default function App() {
  return (
    <Container
      maxWidth="sm"
      sx={{ background: "#00b3ffaa", color: "#fff", p: 5, borderRadius: 5 }}
    >
      <Stack spacing={3} mt={4}>
        <Typography variant="h4" sx={{ p: 2, color: "#fff" }}>
          Task Manager
        </Typography>
        <TaskForm />
        <FilterBar />
        <TaskList />
      </Stack>
    </Container>
  );
}
