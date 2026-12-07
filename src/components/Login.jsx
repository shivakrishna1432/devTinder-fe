import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import api from "../utils/api";
import { API_ENDPOINTS, ROUTES } from "../utils/constants";
import { getApiErrorMessage } from "../utils/apiError";
import LoadingSpinner from "./LoadingSpinner";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await api.post(API_ENDPOINTS.login, { email, password });

      dispatch(addUser(res.data.user));
      navigate(ROUTES.feed, { replace: true });
    } catch (e) {
      setError(getApiErrorMessage(e, "Unable to sign in. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-[65vh] items-center justify-center px-4 py-2">
      <section
        className="card border border-base-300 bg-base-200 shadow-md"
        style={{ width: "min(100%, 24rem)" }}
      >
        <div className="card-body gap-6 p-6 sm:p-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              DevTinder
            </p>
            <h1 className="mt-2 text-3xl font-bold">Welcome back</h1>
            <p className="mt-2 text-sm text-base-content/65">
              Sign in to continue to your developer community.
            </p>
          </div>

          {error && (
            <div className="alert alert-error" role="alert">
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <fieldset className="fieldset gap-4" disabled={loading}>
              <div>
                <label className="label mb-1 font-semibold" htmlFor="email">
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="input w-full"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError(null);
                  }}
                />
              </div>
              <div>
                <label className="label mb-1 font-semibold" htmlFor="password">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="input w-full"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError(null);
                  }}
                />
              </div>
            </fieldset>

            <button
              type="submit"
              className="btn btn-primary mt-4 w-full"
              disabled={loading}
            >
              {loading && <LoadingSpinner label="Signing in" />}
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Login;
