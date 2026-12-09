import { useDispatch, useSelector } from "react-redux";
import api from "../utils/api";
import { API_ENDPOINTS } from "../utils/constants";
import { addConnections } from "../utils/connectionSlice";
import { useEffect } from "react";
import ConnectionCard from "./connectionCard";

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections.connections);
  if (!connections) return;
  const fetchConnections = async () => {
    try {
      const res = await api.get(API_ENDPOINTS.connections);
      dispatch(addConnections(res?.data?.data));
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    fetchConnections();
  }, []);
  if (connections.length <= 0)
    return <h1 className="flex justify-center my-10">No Connections found!</h1>;

  return (
    <>
      <h1 className="text-2xl font-bold text-center my-2">Your Connections</h1>
      <div className="flex gap-4 flex-wrap m-3 justify-center">
        {connections?.map((user) => (
          <ConnectionCard user={user} key={user._id} />
        ))}
      </div>
    </>
  );
};

export default Connections;
