const Modal = ({
  isOpen,
  title,
  children,
  onClose,
  onConfirm,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isLoading = false,
}) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="modal-backdrop" onClick={onClose} />

      <div className="modal-shell">
        <section className="app-modal" role="dialog" aria-modal="true" aria-label={title}>
          <div className="modal-head">
            <h2>{title}</h2>
            <button type="button" onClick={onClose} className="modal-close" aria-label="Close modal">
              X
            </button>
          </div>

          <div className="modal-content">{children}</div>

          {onConfirm && (
            <div className="card-actions modal-actions">
              <button type="button" onClick={onClose} className="btn-ghost">
                {cancelText}
              </button>
              <button type="button" onClick={onConfirm} disabled={isLoading} className="btn-primary">
                {isLoading ? 'Processing...' : confirmText}
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
};

export default Modal;
