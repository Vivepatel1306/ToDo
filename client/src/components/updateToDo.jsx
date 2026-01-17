import { useEffect, useState } from "react";
import API from "../api/axios";

const UpdateToDo = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (!user) return;

    const todos = JSON.parse(localStorage.getItem(`${user._id}.todo`) || "[]");

    if (todos.length > 0) {
      setTitle(todos[0].title);
      setDescription(todos[0].description);
    }
  }, []);

  const handleUpdate = async () => {
    if (!user) {
      alert("Not Logged In");
      return;
    }

    try {
      const todos = JSON.parse(
        localStorage.getItem(`${user._id}.todo`) || "[]",
      );

      if (todos.length === 0) return;

      const todoId = todos[0]._id;

      const res = await API.put(`/update/${todoId}`, {
        newTitle: title,
        newDescription: description,
      });

      if (res.data.success) {
        alert("Todo updated successfully");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={handleUpdate}>change</button>
    </>
  );
};

export default UpdateToDo;
