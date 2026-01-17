import { useState } from "react";
import API from "../api/axios";

const RegisterUser = () => {
  const [userName, setuserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      const res = await API.post("/register", {
        userName,
        email,
        password,
      });

      alert(res.data.message);
    } catch (error) {
      alert(error.response.data.message);
    }
  };
  return (
    <>
      <div>Register Here</div>

      <input
        type="text"
        placeholder="username"
        onChange={(e) => setuserName(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>Register</button>
    </>
  );
};

export default RegisterUser;
