import { useState } from "react";
import API from "../api/axios";

const LoginUser = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handlelogin = async () => {
    try {
      const res = await API.post("/login", {
        email,
        password,
      });

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        alert(res.data.success);
      }
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <>
      <div>Login Here</div>

      <input
        type="text"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handlelogin}>Login</button>
    </>
  );
};

export default LoginUser