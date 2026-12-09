import { useEffect } from "react";
import api from "../utils/api";
import { API_ENDPOINTS } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import FeedCard from "./FeedCard";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed.feedData);

  const getFeed = async () => {
    try {
      const res = await api.get(API_ENDPOINTS.feed);
      dispatch(addFeed(res?.data?.data));
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    getFeed();
  }, []);

  if (!feed) return;

  if (feed.length <= 0)
    return <h1 className="flex justify-center my-10">No new users found!</h1>;

  return (
    <>
      <h1 className="text-2xl font-bold text-center my-2">Your feed</h1>

      {feed?.length > 0 ? (
        <div className="flex justify-center my-4">
          <FeedCard user={feed[0]} />
        </div>
      ) : (
        <p className="text-center">No users available in your feed.</p>
      )}
    </>
  );
};
export default Feed;
