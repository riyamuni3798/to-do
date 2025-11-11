import { useState } from "react";
import { MdDeleteForever, MdEdit } from "react-icons/md";

function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Add new task
  const handleAdd = () => {
    if (task.trim() === "") return;
    const newTodo = { id: Date.now(), text: task, completed: false };
    setTodos([...todos, newTodo]);
    setTask("");
  };

  // Delete task
  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // Toggle complete
  const handleToggle = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Enable Edit Mode
  const handleEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  // Save updated text
  const handleUpdate = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: editText } : t
      )
    );
    setEditId(null);
    setEditText("");
  };

  // Clear all
  const handleClearAll = () => setTodos([]);

  return (
    <div className="flex justify-center items-start min-h-screen bg-purple-900 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-3xl font-bold text-green-600 text-center mb-4">
          To-Do List
        </h1>

        {/* Input */}
        <div className="flex items-center border border-green-300 rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Add a new task"
            className="flex-1 p-2 outline-none text-gray-700"
          />
          <button
            onClick={handleAdd}
            type="button"
            className="bg-green-500 text-white px-4 py-2 hover:bg-green-600 transition"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-2">
          {todos.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center bg-white p-2 shadow rounded-lg hover:bg-pink-100 transition-all"
            >
              <div className="flex items-center space-x-2 flex-1">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => handleToggle(t.id)}
                  className="w-5 h-5 accent-green-500"
                />

                {/* Show input if editing */}
                {editId === t.id ? (
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 border border-gray-300 p-1 rounded"
                  />
                ) : (
                  <p
                    className={`${
                      t.completed
                        ? "line-through text-gray-400"
                        : "text-gray-700"
                    }`}
                  >
                    {t.text}
                  </p>
                )}
              </div>

              <div className="flex gap-2 justify-end">
                {editId === t.id ? (
                  <button
                    onClick={() => handleUpdate(t.id)}
                    className="bg-orange-500 text-white px-2 py-1 rounded text-sm hover:bg-orange-600"
                  >
                    Update
                  </button>
                ) : (
                  <span
                    onClick={() => handleEdit(t.id, t.text)}
                    className="text-orange-500 text-2xl cursor-pointer"
                  >
                    <MdEdit />
                  </span>
                )}

                <span
                  onClick={() => handleDelete(t.id)}
                  className="text-red-500 text-2xl cursor-pointer"
                >
                  <MdDeleteForever />
                </span>
              </div>
            </li>
          ))}
        </ul>

        {/* Clear All */}
        {todos.length > 0 && (
          <button
            onClick={handleClearAll}
            type="button"
            className="bg-red-500 text-white rounded px-4 py-2 mt-4 hover:bg-red-700 transition w-full"
          >
            Clear All
          </button>
        )}
      </div>
    </div>
  );
}

export default Todo;
