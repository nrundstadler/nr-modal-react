import { useState } from "react";

/**
 * A custom hook to manage modal state
 * @param {boolean} initialState - Initial state of the modal (open or closed)
 * @returns {Object} Modal state and control functions
 * @returns {boolean} returns.isOpen - Current state of the modal
 * @returns {Function} returns.open - Function to open the modal
 * @returns {Function} returns.close - Function to close the modal
 */
export const useModal = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return {
    isOpen,
    open,
    close,
  };
};
