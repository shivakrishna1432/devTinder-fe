import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "./LoadingSpinner";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("shiva@gmail.com");
  const [password, setPassword] = useState("Shiva@123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const handleLogin = async () => {
    try {
      setError(null);
      setLoading(true);

      const res = await axios.post(
        `${BASE_URL}/login`,
        { email, password },
        { withCredentials: true },
      );

      dispatch(addUser(res?.data?.user));
      navigate("/feed");
    } catch (e) {
      setError(e.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex justify-center my-4">
      <div className="card card-border bg-base-200 w-96">
        <div className="card-body">
          <h2 className="card-title justify-center text-2xl">Login</h2>
          {error && (
            <span className="text-center font-semibold text-red-400">
              {error}
            </span>
          )}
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
            <button
              className="btn btn-primary"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? <LoadingSpinner /> : "Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
