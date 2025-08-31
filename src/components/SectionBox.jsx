import React from "react";

export default function SectionBox({ children, onClose, modalImg, setModalImg }) {
  return (
    <div className="section-box">
      <div className="section-inner">
        {children}
        <button className="back-btn" onClick={onClose}>بازگشت</button>
      </div>

      {modalImg && (
        <div className="modal-overlay" onClick={() => setModalImg(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setModalImg(null)}>×</button>
            <img src={modalImg} alt="نمونه کار بزرگ" />
          </div>
        </div>
      )}
    </div>
  );
}