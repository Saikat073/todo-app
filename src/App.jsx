import { useState, useEffect } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  // LOAD TODOS
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // SAVE TODOS
  useEffect(() => {
    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    );
  }, [todos]);

  const addTodo = () => {
    if (todo.trim() === "") return;

    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newTodo = {
      text: todo,
      completed: false,
      time: currentTime,
    };

    setTodos([...todos, newTodo]);

    setTodo("");
  };

  const deleteTodo = (indexToDelete) => {
    const updatedTodos = todos.filter(
      (_, index) => index !== indexToDelete
    );

    setTodos(updatedTodos);
  };

  const toggleComplete = (indexToToggle) => {
    const updatedTodos = todos.map((item, index) => {
      if (index === indexToToggle) {
        return {
          ...item,
          completed: !item.completed,
        };
      }

      return item;
    });

    setTodos(updatedTodos);
  };

  const completedCount = todos.filter(
    (item) => item.completed
  ).length;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white w-[450px] p-6 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-2">
          Todo App
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Daily Goal: {completedCount} / {todos.length}
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter Todo"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTodo();
              }
            }}
            className="flex-1 border border-gray-300 p-3 rounded-lg outline-none"
          />

          <button
            onClick={addTodo}
            className="bg-black text-white px-5 rounded-lg"
          >
            Add
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {todos.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-100 p-4 rounded-lg hover:bg-gray-200 transition-all"
            >
              <div>
                <p
                  onClick={() => toggleComplete(index)}
                  className={`cursor-pointer text-lg transition-all ${
                    item.completed
                      ? "line-through text-gray-400"
                      : "text-black"
                  }`}
                >
                  {item.text}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  {item.time}
                </p>
              </div>

              <button
                onClick={() => deleteTodo(index)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;