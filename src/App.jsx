import "./App.css";
import Task from "./components/Task/Task";
import Divider from "@mui/material/Divider";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useState } from "react";
import Button from "@mui/material/Button";
import { taskContext } from "./contexts/taskContext";
import TextField from "@mui/material/TextField";
import Fade from "@mui/material/Fade";

import { Tasks } from "./Tasks.js";
import EditTask from "./components/EditTask/EditTask.jsx";

const status = ["all", "completed", "notCompleted"];
function App() {
  const [value, setValue] = useState(status.at(0));
  const [tasks, setTasks] = useState(Tasks);
  const display = tasks.length > 0;

  const [title, setTitle] = useState("");
  const filterList = tasks.filter((task) => {
    if (value === status[1]) return task.completed === true;
    if (value === status[2]) return task.completed === false;
    return true;
  });
  const list =
    filterList.length > 0 ? (
      filterList.map((task) => <Task key={task.id} task={task} />)
    ) : (
      <span style={{ color: "black" }}>No Tasks</span>
    );

  function handleAddTask() {
    if (title.trim() === "") return;
    const newTasks = [...tasks];
    const newTask = {
      id: newTasks.length + 1,
      title: title,
      content: "",
      completed: false,
    };
    newTasks.push(newTask);

    setTasks(newTasks);
  }

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <div className="app">
      <h1 className="projectName">مهامي</h1>
      <Divider orientation="horizontal" flexItem />
      <Tabs
        textColor="secondary"
        indicatorColor="secondary"
        aria-label="secondary tabs example"
        value={value}
        onChange={(e, selected) => {
          handleChange(e, selected);
        }}
      >
        <Tab value={status.at(2)} className="tab" label="غير منجز" />
        <Tab value={status.at(1)} className="tab" label="منجز" />
        <Tab value={status.at(0)} className="tab" label="الكل" />
      </Tabs>
      <div className="filters"></div>
      <taskContext.Provider value={[tasks, setTasks]}>
        <Fade in={display}>
          <div className="lists">{list}</div>
        </Fade>
      </taskContext.Provider>

      <div className="section-add">
        <Button
          className="btnAdd item"
          variant="contained"
          onClick={handleAddTask}
        >
          اضافة
        </Button>
        <TextField
          className="taskInput item"
          id="outlined-basic"
          label="عنوان المهمة"
          variant="outlined"
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
      </div>
    </div>
  );
}

export default App;
