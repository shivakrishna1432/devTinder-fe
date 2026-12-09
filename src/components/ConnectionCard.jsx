const ConnectionCard = ({ user }) => {
  if (!user) return;
  const { firstName, photoUrl, about } = user?.senderId;
  return (
    <div className="card bg-base-200 w-80 shadow-sm">
      <figure>
        <img
          src={photoUrl}
          className="h-80 w-full rounded-md"
          alt="profile-photo"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{firstName}</h2>
        <p>{about}</p>
      </div>
    </div>
  );
};

export default ConnectionCard;
