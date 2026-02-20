import React from "react";
import style from "./Modal.module.css";
const Modal: React.FC<{
  children: React.ReactNode;
}> = (props) => {
  return (
    <>
      <div className={style.backdrop} ></div>
      <dialog className={style.modal} open>
        {props.children}
      </dialog>
    </>
  );
};

export default Modal;
