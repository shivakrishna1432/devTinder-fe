import api from "@/lib/api";
import { useDispatch } from "react-redux";
import { API_ENDPOINTS } from "@/lib/constants";
import { removeUserFomRequests } from "./requestsSlice";
import MemberCard from "@/components/shared/MemberCard";

const RequestCard = ({ user }) => {
  const dispatch = useDispatch();
  const sender = user?.senderId;

  return (
    <MemberCard
      user={sender}
      meta="Wants to connect"
      actions={[
        { value: "rejected", label: "Reject", variant: "quiet" },
        { value: "accepted", label: "Accept", variant: "primary" },
      ]}
      onAction={(status) =>
        api.post(`${API_ENDPOINTS.reviewRequest}/${status}/${user._id}`)
      }
      onDismiss={() => dispatch(removeUserFomRequests(sender?._id))}
    />
  );
};

export default RequestCard;
