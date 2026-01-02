import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../features/tasks/taskSlice";
import type { RootState } from "../app/store";

export default function FilterBar() {
  const dispatch = useDispatch();

  const filter = useSelector((state: RootState) => state.tasks.filter);
  return (
    <ToggleButtonGroup
      exclusive
      onChange={(_, value) => value && dispatch(setFilter(value))}
      defaultValue="all"
      value={filter}
    >
      <ToggleButton value="all">All</ToggleButton>
      <ToggleButton value="active">Active</ToggleButton>
      <ToggleButton value="completed">Completed</ToggleButton>
    </ToggleButtonGroup>
  );
}
