// File: frontend/src/components/ReceiptModal.jsx

import React from 'react';
import './ReceiptModal.css'; 

function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Checkout Successful!</h2>
        <p><strong>Receipt ID:</strong> {receipt.receiptId}</p>
        <p><strong>Date:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
        <p><strong>Total Paid:</strong> ${receipt.total.toFixed(2)}</p>
        <h3>Items:</h3>
        <ul>
          {receipt.itemsPurchased.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <button onClick={onClose} className="close-btn">
          Close
        </button>
      </div>
    </div>
  );
}

export default ReceiptModal;