import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./Navbar";
import Footer from "./Footer";
import api from "../utils/api";
import { API_ENDPOINTS } from "../utils/constants";
import { getApiErrorMessage } from "../utils/apiError";
import { addUser } from "../utils/userSlice";

const Body = () => {
  const [sessionError, setSessionError] = useState(null);
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();

  useEffect(() => {
    if (user) return;

    const controller = new AbortController();

    const restoreSession = async () => {
      try {
        const { data } = await api.get(API_ENDPOINTS.profile, {
          signal: controller.signal,
        });
        dispatch(addUser(data));
      } catch (error) {
        if (controller.signal.aborted) return;

        const status = error.response?.status;
        if (![400, 401, 403].includes(status)) {
          setSessionError(
            getApiErrorMessage(
              error,
              "Your session could not be restored. Please sign in.",
            ),
          );
        }
      }
    };

    restoreSession();
    return () => controller.abort();
  }, [dispatch, user]);

  return (
    <>
      <Navbar />
      {sessionError && !user && (
        <div className="alert alert-warning mx-auto my-3 max-w-7xl" role="status">
          {sessionError}
        </div>
      )}
      <Outlet />
      <Footer />
    </>
  );
};

export default Body;
