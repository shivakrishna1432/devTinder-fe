const FeedCard = ({ user }) => {
  if (!user) return null;
  console.log(user);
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
          <button className="btn btn-primary">Ignore</button>
          <button className="btn btn-secondary">Interest</button>
        </div>
      </div>
    </div>
  );
};

export default FeedCard;
