import { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState<string>("");        // เก็บค่าที่พิมพ์ใน input
  const [tasks, setTasks] = useState<string[]>([]);    // เก็บรายการงานทั้งหมด

  const addTask = () => {
    if (task.trim() === "") return;                    // กัน input ว่าง
    setTasks([...tasks, task]);                         // เพิ่ม task ลงใน array
    setTask("");                                       // เคลียร์ input หลังเพิ่ม
  };

  const deleteTask = (index: number) => {
    const updatedTasks = [...tasks];
    updatedTasks.splice(index, 1);
    setTasks(updatedTasks);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>My To-do List</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="พิมพ์งานที่ต้องทำ..."
      />

      <button onClick={addTask} style={{ marginLeft: "10px" }}>
        Add
      </button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((t, index) => (
          <li key={index} style={{ margin: "5px 0" }}>
            {t}
            <button
              onClick={() => deleteTask(index)}
              style={{
                marginLeft: "10px",
                color: "red",
                border: "1px solid #000000ff",  
                backgroundColor: "white",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              ลบ
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
