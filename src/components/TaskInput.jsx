import { useState } from "react";

function TaskInput({ addTask }) {
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    addTask(inputValue);
    setInputValue("");
  };

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleAdd}>Agregar</button>
    </div>
  );
}

export default TaskInput;
