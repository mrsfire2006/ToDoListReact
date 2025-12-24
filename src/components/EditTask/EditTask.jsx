import { useContext, useState } from "react";
import { taskContext } from "../../contexts/taskContext";
import "./EditTask.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";

function EditTask({ show, setShow, task }) {
  const [tasks, setTasks] = useContext(taskContext);

  const [editTask, setEditTask] = useState(task);

  function handleEditClick() {
    if (editTask.title.trim() === "" || editTask.content.trim() === "") return;
    const newTasks = tasks.map((t) =>
      t.id === task.id ? { ...editTask, id: t.id } : t
    );
    setTasks(newTasks);
    setShow(false);
  }
  if (show) {
    return (
      <div className="mask">
        <div className="editTask">
          <h3 className="text">تعديل المهمه</h3>
          <div className="edit" dir="rtl">
            <TextField
              id="outlined-basic"
              className="inputTitle item"
              label="العنوان"
              variant="standard"
              value={editTask.title}
              onChange={(e) => {
                setEditTask({ ...editTask, title: e.target.value });
              }}
            />
            <TextField
              id="outlined-basic"
              className="inputDesc item"
              label="التفاصيل"
              variant="standard"
              value={editTask.content}
              onChange={(e) => {
                setEditTask({ ...editTask, content: e.target.value });
              }}
            />
          </div>
          <div className="procedures">
            <Button
              className="btn"
              color="secondary"
              size="large"
              onClick={() => setShow(false)}
            >
              الغاء
            </Button>
            <Button
              className="btn"
              color="secondary"
              size="large"
              onClick={() => handleEditClick()}
            >
              تعديل
            </Button>
          </div>
        </div>
      </div>
    );
  } else {
    return <></>;
  }
}

export default EditTask;
