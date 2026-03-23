function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div>
      <div>
        {children}
        <br />
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default Modal;