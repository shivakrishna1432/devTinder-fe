const LoadingSpinner = ({ label = "Loading" }) => (
  <span
    className="loading loading-spinner loading-xs"
    role="status"
    aria-label={label}
  />
);

export default LoadingSpinner;
