import React from 'react'
import Modal from 'react-modal';
import Draggable from 'react-draggable';
Modal.setAppElement('#root');
const ModalFl = ({
  isOpen,
  onRequestClose,
  children,
  title,
  width = "max-w-3xl",
  height = "h-3/4",
  // When true, ModalFl skips its own generic header/frame and just
  // provides the draggable + react-modal plumbing — the child renders its
  // own chrome instead (it must include an element with class
  // "modal-header" so react-draggable still has a drag handle).
  customChrome = false,
}) => {
  const nodeRef = React.useRef(null);
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel={title || "Modal"}
      className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75"
      overlayClassName="fixed inset-0 z-50 bg-black bg-opacity-50"
    >
      <Draggable nodeRef={nodeRef} handle=".modal-header" cancel="button" bounds="parent">
        <div
          ref={nodeRef}
          className={`${customChrome ? "" : "bg-primary rounded-lg shadow-lg"} w-full ${width} ${height} flex flex-col`}
        >
          {!customChrome && (
            <div className="modal-header flex justify-between items-center p-4 cursor-move">
              <h2 className="text-2xl font-bold">{title}</h2>
              <button onClick={onRequestClose} className="text-gray-500 hover:text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}
          {children}
        </div>
      </Draggable>
    </Modal>
  )
}

export default ModalFl
