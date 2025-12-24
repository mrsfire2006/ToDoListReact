import "./Task.css";
import Button from "@mui/material/Button";
import DoneIcon from "@mui/icons-material/Done";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Collapse from "@mui/material/Collapse";
import Container from "@mui/material/Container";
import { useContext, useState } from "react";
import { taskContext } from "../../contexts/taskContext";
import ClearIcon from "@mui/icons-material/Clear";
import EditTask from "../EditTask/EditTask";
function Task({ task }) {
  const [hover, setHover] = useState(false);
  const [tasks, setTasks] = useContext(taskContext);
  const [visible, setVisible] = useState(false);

  function handleComplete() {
    setTasks(
      [...tasks].map((EditTask) => {
        if (EditTask.id === task.id) {
          if (EditTask.completed == false) {
            EditTask.completed = true;
          } else {
            EditTask.completed = false;
          }
        }
        return EditTask;
      })
    );
  }
  function handleDelete() {
    const newTasks = tasks.filter((deleteTask) => {
      return deleteTask.id != task.id;
    });
    setTasks(newTasks);
  }
  return (
    <>
      <div className={`task ${task.completed ? "completed" : "notCompleted"}`}>
        <div className="container">
          <div className="buttons">
            <Button className="btnDelete btn " onClick={handleDelete}>
              <DeleteIcon />
            </Button>
            <Button className="btnEdit btn" onClick={() => setVisible(true)}>
              <EditIcon />
            </Button>
            <Button
              sx={{
                color: task.completed
                  ? "rgba(159, 57, 57, 1)"
                  : " rgb(104, 159, 57)",
              }}
              className="btnDone btn"
              onClick={() => {
                handleComplete();
              }}
            >
              {task.completed ? <ClearIcon /> : <DoneIcon />}
            </Button>
          </div>
          <div className="content">
            <h2>{task.title}</h2>
            <Collapse in={hover} collapsedSize={50}>
              <p
                onMouseMove={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
                {task.content}
              </p>
            </Collapse>
          </div>
        </div>
      </div>
      <EditTask show={visible} task={task}  setShow={setVisible} />
    </>
  );
}

export default Task;
