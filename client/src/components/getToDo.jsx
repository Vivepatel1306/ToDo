import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export const GetToDo = () => {
  const [todo, setTodo] = useState([]);
  const navigate = useNavigate();


  function handleNavigate(currentToDo) {
    console.log("current ToDo"+currentToDo);

    navigate(`/update/${JSON.stringify(currentToDo)}`);
  }

  const getToDohandler = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      console.log(user);
      if (!user || !user.id) {
        alert("user not logged in");
        return;
      }
      console.log(user.id);
      const res = await API.get(`/get/${user.id}`);

      if (res.data.success) {
        setTodo(res.data.todo);
        console.log("ALl Todo"+res.data.todo);
        // setTitle(...res.data.todo.title);
        // setDescription(...res.data.todo.description);
        alert(res.data.success);
      }
    } catch (error) {
      alert(error.response.data.message || "something woring");
    }
  };

  return (
    <>
      <div>ToDo's</div>
      {todo.length === 0 ? (
        <h1>No ToDo Found</h1>
      ) : (
        todo.map((todo) => {
          return (
            <div key={todo._id}>
              <h5>{todo.title}</h5>
              <h6>{todo.description}</h6>
              <p>{todo.createdBy}</p>
              <button onClick={()=>handleNavigate(todo._id)}>Edit</button>
            </div>
          );
        })
      )}
      <button onClick={getToDohandler}>Get ToDo</button>
    </>
  );
};

export default GetToDo;
