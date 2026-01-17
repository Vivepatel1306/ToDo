import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

import LoginUser from "./pages/login";
import RegisterUser from "./pages/register";
import ProtectedRoute from "./Routes/ProtectedRoute";
import CreateToDo from "./components/createToDo";
import GetToDo from "./components/getToDo";
import UpdateToDo from "./components/updateToDo";
import DeleteToDo from "./components/deleteToDo";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<LoginUser />} />
      <Route path="/register" element={<RegisterUser />} />
      <Route element={<ProtectedRoute />} >
      <Route path="/create" element={<CreateToDo/>} />
      <Route path="/get" element={<GetToDo/>} />
      <Route path="/update" element={<UpdateToDo/>} />
      <Route path="/delete" element={<DeleteToDo/>} />
      </Route>
      {/* <Route path="*" element={<h2>404 Not Found</h2>} /> */}
    </Routes>
  );
};

export default App;
