import React from "react";
import style from "./Modal.module.css";
const Modal: React.FC<{
  children: React.ReactNode;
  onOpen: () => void;
  onClose: () => void;
}> = (props) => {
  return (
    <>
      <div className={style.backdrop} onClick={props.onClose}></div>
      <dialog className={style.modal} open>
        {props.children}
      </dialog>
    </>
  );
};

export default Modal;
