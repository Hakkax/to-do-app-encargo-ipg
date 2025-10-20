function TaskList({ tasks, deleteTask }) {
  return (
    <ul className="task-list">
      {tasks.length === 0 ? (
        <p className="no-tasks">No hay tareas pendientes</p>
      ) : (
        tasks.map((task) => (
          <li key={task.id}>
            <span>{task.text}</span>
            <button onClick={() => deleteTask(task.id)}>Eliminar</button>
          </li>
        ))
      )}
    </ul>
  );
}

export default TaskList;
