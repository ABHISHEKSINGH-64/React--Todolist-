// src/todolist.jsx
const TodosList = ({
  todosListArray,
  deleteTodoFunction,
}) => {
  return (
    <div className="mt-8">
      {todosListArray.length === 0 ? (
        <h2 className="text-gray-500">
          No Todos Added
        </h2>
      ) : (
        todosListArray.map((task) => (
          <div
            key={task.id}
            className="flex justify-between items-center gap-10 border p-3 rounded mt-3 min-w-[300px]"
          >
            <h1>{task.taskName}</h1>

            <button
              className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
              onClick={() =>
                deleteTodoFunction(task.id)
              }
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default TodosList;