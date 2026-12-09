import { useDispatch } from "react-redux";
import api from "../utils/api";
import { API_ENDPOINTS } from "../utils/constants";
import { removeUserFomFeed } from "../utils/feedSlice";

const FeedCard = ({ user }) => {
  const dispatch = useDispatch();
  if (!user) return null;
  const handleStatus = async (status, id) => {
    try {
      const res = await api.post(
        `http://localhost:7777/request/send/${status}/${id}`,
      );
      dispatch(removeUserFomFeed(id));
    } catch (e) {}
  };
  return (
    <div className="card bg-base-200 w-80 shadow-sm">
      <figure>
        <img
          src={user?.photoUrl}
          className="h-80 w-full rounded-md"
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{user?.firstName}</h2>
        <p>{user?.about}</p>
        <div className="card-actions justify-center">
          <button
            className="btn btn-primary"
            onClick={() => handleStatus("ignored", user._id)}
          >
            Ignore
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => handleStatus("interested", user._id)}
          >
            Interest
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedCard;
