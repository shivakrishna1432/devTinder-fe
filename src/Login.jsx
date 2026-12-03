import axios from "axios";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = async () => {
    const res = await axios.post(
      "http://localhost:7777/login",
      {
        email,
        password,
      },
      { withCredentials: true },
    );
    console.log(res?.data);
  };
  return (
    <div className="flex justify-center my-4">
      <div className="card card-border bg-base-200 w-96">
        <div className="card-body">
          <h2 className="card-title justify-center text-2xl">Login</h2>
          <fieldset className="fieldset gap-4">
            <div>
              <label className="label font-bold mb-1" htmlFor="email">
                Email ID :
              </label>
              <input
                type="text"
                id="email"
                className="input"
                placeholder="Enter email id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="label font-bold mb-1" htmlFor="email">
                Password :
              </label>
              <input
                type="password"
                id="password"
                className="input"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </fieldset>
          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={handleLogin}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
