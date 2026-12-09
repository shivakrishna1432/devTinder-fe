import React from "react";
import api from "../utils/api";
import { removeUserFomRequests } from "../utils/requestsSlice";
import { useDispatch } from "react-redux";

const RequestCard = ({ user }) => {
  const dispatch = useDispatch();
  if (!user) return;
  const handleStatus = async (status, id) => {
    try {
      const res = await api.post(
        `http://localhost:7777/request/review/${status}/${id}`,
      );
      dispatch(removeUserFomRequests(id));
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <>
      <div className="card bg-base-200 w-80 shadow-sm">
        <figure>
          <img
            src={user?.senderId?.photoUrl}
            className="h-80 w-full rounded-md"
            alt="profile-photo"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{user?.senderId?.firstName}</h2>
          <p>{user?.senderId?.about}</p>
          <div className="card-actions justify-center">
            <button
              className="btn btn-primary"
              onClick={() => handleStatus("rejected", user.senderId._id)}
            >
              Reject
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => handleStatus("accepted", user.senderId._id)}
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default RequestCard;
