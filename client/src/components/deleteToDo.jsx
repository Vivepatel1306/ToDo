import { useEffect } from "react";
import { useState } from "react";
import API from "../api/axios";

const DeleteToDo = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [ToDos, setToDos] = useState([]);

  useEffect(() => {
    if (!user) return;

    const todos = JSON.parse(localStorage.getItem(`${user._id}.todo`) || "[]");
    setToDos(todos);
  }, []);

  const handleDelete = async (todoId) => {
    try {
      const res = await API.delete(`/delete/${todoId}`);
      if (res.data.success) {
        setToDos((prev) => prev.filter((todo) => todo._id !== todoId));
      }
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <>
      {ToDos.length === 0 ? (
        <h1>ToDos Not Found</h1>
      ) : (
        ToDos.map((todo) => (
          <div key={todo._id}>
            <h2>{todo.title}</h2>
            <h3>{todo.description}</h3>
            <button onClick={() => handleDelete(todo._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </>
  );
};

export default DeleteToDo