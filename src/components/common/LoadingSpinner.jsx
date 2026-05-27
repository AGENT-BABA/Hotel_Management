const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="loader-wrap">
      <div className="loading-spinner" />
      <p>{message}</p>
    </div>
  );
};

export default LoadingSpinner;
