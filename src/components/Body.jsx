import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

const Body = () => {
  const user = useSelector((store) => store.user.user);
  const dispatch = useDispatch();
  const fetchUser = async () => {
    if (user) return;
    const res = await axios.get(`${BASE_URL}/profile/view`, {
      withCredentials: true,
    });
    dispatch(addUser(res?.data));
  };
  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Body;
