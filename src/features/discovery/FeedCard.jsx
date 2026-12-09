import { useDispatch } from "react-redux";
import api from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/constants";
import { removeUserFomFeed } from "./feedSlice";
import MemberCard from "@/components/shared/MemberCard";

const FeedCard = ({ user }) => {
  const dispatch = useDispatch();

  return (
    <MemberCard
      key={user?._id}
      user={user}
      meta="A potential connection"
      actions={[
        { value: "ignored", label: "Ignore", variant: "quiet" },
        { value: "interested", label: "Interested", variant: "primary" },
      ]}
      onAction={(status, id) =>
        api.post(`${API_ENDPOINTS.sendRequest}/${status}/${id}`)
      }
      onDismiss={() => dispatch(removeUserFomFeed(user._id))}
    />
  );
};

export default FeedCard;
