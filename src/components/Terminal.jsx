import TerminalWindow from "./terminal/TerminalWindow";
import ModalFl from "./ModalFl";

// Load the modal and its contents as a unit so the dialog never suspends after opening.
export default function Terminal({ onClose }) {
  return (
    <ModalFl isOpen onRequestClose={onClose} title="Terminal" customChrome
      width="max-w-4xl" height="h-[70vh] max-h-[640px]">
      <TerminalWindow variant="modal" onClose={onClose}/>
    </ModalFl>
  );
}
