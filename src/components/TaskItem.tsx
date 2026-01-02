import { Box, Card, Checkbox, Typography } from "@mui/material";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useDispatch } from "react-redux";
import { toggleTask } from "../features/tasks/taskSlice";
import type { Task } from "../features/tasks/types";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";

export default function TaskItem({ task }: { task: Task }) {
  const dispatch = useDispatch();
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    display: "flex",
    alignItems: "center",
    padding: 1,
    marginBottom: 8,
  };

  return (
    <Card ref={setNodeRef} sx={style} {...attributes}>
      <Box {...listeners} sx={{ cursor: "grab", touchAction: "none", m: 1 }}>
        <MenuRoundedIcon />
      </Box>

      <Checkbox
        checked={task.completed}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      <Box sx={{ m: 1 }}>
        <Typography variant="h6">{task.title}</Typography>
        <Typography variant="body2">{task.description}</Typography>
      </Box>
    </Card>
  );
}
