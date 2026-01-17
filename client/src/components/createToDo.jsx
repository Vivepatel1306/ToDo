import { useEffect, useState } from "react";
import API from "../api/axios";

const CreateToDo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (user) {
      const storedTodos = JSON.parse(
        localStorage.getItem(`${user._id}.todo`) || "[]"
      );
      setTodos(storedTodos);
    }
  }, []);

  const handlecreateToDo = async () => {
    if (!user) {
      alert("User not logged in");
      return;
    }

    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await API.post("/create", {
        title,
        description,
      });

      if (res.data.success) {
        setTodos((prev) => [...prev, res.data.todo]);
        setTitle("");
        setDescription("");

        const existingToDos = JSON.parse(
          localStorage.getItem(`${user._id}.todo`) || "[]"
        );

        localStorage.setItem(
          `${user._id}.todo`,
          JSON.stringify([...existingToDos, res.data.todo])
        );
      }
    } catch (error) {
      console.log(error.response?.data?.message || "Error in creating todo");
    }
  };

  return (
    <>
      <div>Create ToDo</div>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br />

      <button onClick={handlecreateToDo}>Create ToDo</button>

      <h3>Your Todos</h3>

      {todos.length === 0 ? (
        <p>No todos yet</p>
      ) : (
        todos.map((todo) => (
          <div key={todo._id}>
            <h4>{todo.title}</h4>
            <p>{todo.description}</p>
          </div>
        ))
      )}
    </>
  );
};

export default CreateToDo;
