// src/App.jsx
import { useState } from "react";
import TodosList from "./todolist";

const TodoApp = () => {
  const [todosList, setTodosList] = useState([]);
  const [inputString, setInputString] = useState("");

  const inputOnchange = (event) => {
    setInputString(event.target.value);
  };

  const addTodo = () => {
    if (inputString.trim() === "") return;

    const newTodoObj = {
      id: Date.now(),
      taskName: inputString,
    };

    setTodosList([...todosList, newTodoObj]);
    setInputString("");
  };

  const deleteTodo = (taskIDToBeDeleted) => {
    const updatedTodos = todosList.filter(
      (todo) => todo.id !== taskIDToBeDeleted
    );

    setTodosList(updatedTodos);
  };

  return (
    <div className="flex justify-center flex-col items-center p-10">
      <h1 className="text-3xl font-bold mb-5">
        Todo Application
      </h1>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter Todo"
          className="border border-black px-4 py-2 rounded"
          onChange={inputOnchange}
          value={inputString}
        />

        <button
          className="px-4 py-2 bg-amber-200 border rounded cursor-pointer"
          onClick={addTodo}
        >
          Add Todo
        </button>
      </div>

      <TodosList
        todosListArray={todosList}
        deleteTodoFunction={deleteTodo}
      />
    </div>
  );
};

export default TodoApp;