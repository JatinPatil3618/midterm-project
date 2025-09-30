// App.js
import React, { useState } from "react";

const CorporationTaxCalculator = () => {
  const [customerId, setCustomerId] = useState("");
  const [baseTariff, setBaseTariff] = useState(0);
  const [advancePayment, setAdvancePayment] = useState(0);
  const [paymentDate, setPaymentDate] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [totalTax, setTotalTax] = useState(0);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [billAfterDiscount, setBillAfterDiscount] = useState(0);
  const [lateFee, setLateFee] = useState(0);
  const [totalBill, setTotalBill] = useState(0);

  // Calculate taxes dynamically
  const calculateTotalTax = (tariff) => {
    const base = parseFloat(tariff) || 0;
    const houseTax = 0.1 * base;
    const drainageTax = 0.06 * (base + houseTax);
    const maintenanceTax = 0.05 * base;
    const total = base + houseTax + drainageTax + maintenanceTax;

    setTotalTax(total);
  };

  // Check discount
  const applyDiscount = () => {
    let discountPercent = 0;

    if (totalTax >= 100 && totalTax <= 4000) discountPercent = 5;
    else if (totalTax >= 4001 && totalTax <= 5000) discountPercent = 10;
    else if (totalTax >= 5001 && totalTax <= 6000) discountPercent = 12;
    else if (totalTax >= 6001 && totalTax <= 7000) discountPercent = 14;

    const discount = (discountPercent / 100) * totalTax;
    setDiscountAmount(discount);
    setBillAfterDiscount(totalTax - discount);
  };

  // Late fee
  const applyLateFee = () => {
    const payment = new Date(paymentDate);
    const due = new Date(dueDate);
    const daysLate = Math.floor((payment - due) / (1000 * 60 * 60 * 24));

    let finePercent = 0;
    if (daysLate < 30) finePercent = 10;
    else if (daysLate >= 31 && daysLate <= 60) finePercent = 15;
    else if (daysLate > 60) finePercent = 25;

    const fineAmount = (finePercent / 100) * (totalTax - discountAmount);
    setLateFee(fineAmount);
    setTotalBill(totalTax - discountAmount + fineAmount);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f4f6f9", padding: "40px" }}>
      <div
        style={{
          maxWidth: "700px",
          margin: "auto",
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#2c3e50",
            marginBottom: "20px",
          }}
        >
          🏛 Corporation Tax Bill Calculator
        </h2>

        {/* Form Inputs */}
        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Customer ID:</label>
          <input
            type="text"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Base Tariff:</label>
          <input
            type="number"
            value={baseTariff}
            onChange={(e) => {
              setBaseTariff(e.target.value);
              calculateTotalTax(e.target.value);
            }}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Advance Payment:</label>
          <input
            type="number"
            value={advancePayment}
            onChange={(e) => setAdvancePayment(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Date of Payment:</label>
          <input
            type="date"
            value={paymentDate}
            onChange={(e) => setPaymentDate(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontWeight: "bold" }}>Due Date:</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Output Section */}
        <h3 style={{ color: "#2980b9" }}>
          💰 Total Tax: {totalTax.toFixed(2)}
        </h3>

        <button onClick={applyDiscount} style={buttonStyle}>
          ✅ Check Discount
        </button>
        {discountAmount > 0 && (
          <p style={resultText}>
            🎉 Discount: <b>{discountAmount.toFixed(2)}</b> | Bill After
            Discount: <b>{billAfterDiscount.toFixed(2)}</b>
          </p>
        )}

        <button onClick={applyLateFee} style={{ ...buttonStyle, marginTop: "10px", background: "#e74c3c" }}>
          ⚠ Check Payment
        </button>
        {totalBill > 0 && (
          <p style={resultText}>
            ⏰ Late Fee: <b>{lateFee.toFixed(2)}</b> | Total Bill To Pay:{" "}
            <b>{totalBill.toFixed(2)}</b>
          </p>
        )}
      </div>
    </div>
  );
};

// Shared styles
const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

const buttonStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  background: "#27ae60",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
};

const resultText = {
  marginTop: "15px",
  fontSize: "16px",
  color: "#2c3e50",
};

export default CorporationTaxCalculator;

