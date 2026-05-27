const Alert = ({ type = 'info', message, onClose, dismissible = true }) => {
  return (
    <div className={`app-alert alert-${type}`}>
      <span className="alert-icon">{type === 'success' ? 'OK' : type === 'error' ? '!' : type === 'warning' ? '!' : 'i'}</span>
      <p>{message}</p>
      {dismissible && onClose && (
        <button type="button" onClick={onClose} aria-label="Dismiss alert">
          X
        </button>
      )}
    </div>
  );
};

export default Alert;
