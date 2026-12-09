import { useDispatch, useSelector } from "react-redux";
import api from "../utils/api";
import { API_ENDPOINTS } from "../utils/constants";
import { getRequests } from "../utils/requestsSlice";
import RequestCard from "./RequestCard";
import { useEffect } from "react";

const Requests = () => {
  const requests = useSelector((store) => store.requests.requests);
  const dispatch = useDispatch();
  if (!requests) return;
  const fetchRequests = async () => {
    try {
      const res = await api.get(API_ENDPOINTS.getRequests);
      dispatch(getRequests(res?.data?.data));
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    fetchRequests();
  }, []);

  if (requests.length <= 0)
    return <h1 className="flex justify-center my-10">No Requests found!</h1>;

  return (
    <>
      <h1 className="text-2xl font-bold text-center my-2">Your Requests</h1>

      {requests?.length > 0 ? (
        <div className="flex justify-center my-4">
          <RequestCard user={requests[0]} />
        </div>
      ) : (
        <p className="text-center">No requests available now.</p>
      )}
    </>
  );
};

export default Requests;
