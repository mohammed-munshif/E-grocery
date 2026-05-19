import React, { useState } from "react";

const PaymentForm = ({ formData, onUpdate, onBack, onSubmit }) => {
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    onUpdate({ [name]: value });
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const parts = [];
    for (let i = 0; i < v.length; i += 4) parts.push(v.substring(i, i + 4));
    return parts.join(" ") || v;
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    return v.length >= 2 ? v.substring(0, 2) + "/" + v.substring(2, 4) : v;
  };

  const handleCardNumberChange = (e) =>
    onUpdate({ cardNumber: formatCardNumber(e.target.value) });

  const handleExpiryChange = (e) =>
    onUpdate({ expiryDate: formatExpiryDate(e.target.value) });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (formData.paymentMethod === "card") {
      if (!formData.cardNumber?.replace(/\s/g, ""))
        newErrors.cardNumber = "Card number is required";
      else if (formData.cardNumber.replace(/\s/g, "").length < 13)
        newErrors.cardNumber = "Invalid card number";

      if (!formData.expiryDate) newErrors.expiryDate = "Expiry date is required";
      else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate))
        newErrors.expiryDate = "Invalid format (MM/YY)";

      if (!formData.cvv) newErrors.cvv = "CVV is required";
      else if (formData.cvv.length < 3) newErrors.cvv = "Invalid CVV";

      if (!formData.nameOnCard?.trim())
        newErrors.nameOnCard = "Name on card is required";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) onSubmit();
  };

  const s = {
    section: { background: "white", borderRadius: 16, padding: "2rem", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" },
    title: { fontSize: "1.3rem", fontWeight: 700, color: "#0f3d22", marginBottom: "1.5rem" },
    methodsRow: { display: "flex", gap: "1rem", marginBottom: "1.5rem" },
    methodBtn: (active) => ({
      flex: 1, padding: "1rem", border: `2px solid ${active ? "#1a7a4a" : "#e5e7eb"}`,
      borderRadius: 12, background: active ? "#f0faf4" : "white", cursor: "pointer",
      display: "flex", alignItems: "center", gap: "0.75rem", transition: "all 0.2s",
      fontWeight: active ? 700 : 500, color: active ? "#0f3d22" : "#6b7280",
    }),
    methodIcon: { fontSize: "1.5rem" },
    methodLabel: { display: "flex", flexDirection: "column", textAlign: "left" },
    methodName: { fontWeight: 700, fontSize: "0.95rem" },
    methodDesc: { fontSize: "0.75rem", opacity: 0.7 },
    codBox: {
      background: "#f0faf4", border: "2px dashed #1a7a4a", borderRadius: 12,
      padding: "1.5rem", textAlign: "center", color: "#0f3d22",
    },
    codIcon: { fontSize: "3rem", marginBottom: "0.5rem" },
    codTitle: { fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.25rem" },
    codDesc: { fontSize: "0.9rem", opacity: 0.8 },
    formGroup: { marginBottom: "1rem" },
    label: { display: "block", fontWeight: 600, color: "#374151", marginBottom: "0.4rem", fontSize: "0.9rem" },
    input: (err) => ({
      width: "100%", padding: "0.75rem 1rem", border: `2px solid ${err ? "#ef4444" : "#e5e7eb"}`,
      borderRadius: 10, fontSize: "1rem", outline: "none", boxSizing: "border-box",
      transition: "border 0.2s",
    }),
    row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" },
    err: { color: "#ef4444", fontSize: "0.8rem", marginTop: "0.25rem" },
    cardVisual: {
      background: "linear-gradient(135deg, #0f3d22, #1a7a4a)", borderRadius: 16,
      padding: "1.5rem", color: "white", marginBottom: "1.5rem",
      boxShadow: "0 8px 24px rgba(15,61,34,0.3)",
    },
    cardBank: { fontSize: "0.8rem", opacity: 0.7, marginBottom: "1rem", letterSpacing: 2 },
    cardNum: { fontSize: "1.2rem", letterSpacing: 4, fontWeight: 600, marginBottom: "1rem", fontFamily: "monospace" },
    cardBottom: { display: "flex", justifyContent: "space-between", fontSize: "0.8rem" },
    actions: { display: "flex", gap: "1rem", marginTop: "1.5rem" },
    backBtn: {
      flex: 1, padding: "0.9rem", background: "white", border: "2px solid #e5e7eb",
      borderRadius: 50, fontWeight: 700, cursor: "pointer", color: "#6b7280",
    },
    submitBtn: {
      flex: 2, padding: "0.9rem", background: "linear-gradient(135deg,#1a7a4a,#0f5c35)",
      color: "white", border: "none", borderRadius: 50, fontWeight: 700,
      cursor: "pointer", fontSize: "1rem",
    },
  };

  const displayCard = formData.cardNumber || "•••• •••• •••• ••••";
  const displayExpiry = formData.expiryDate || "MM/YY";
  const displayName = formData.nameOnCard || "YOUR NAME";

  return (
    <form onSubmit={handleSubmit}>
      <div style={s.section}>
        <div style={s.title}>💳 Payment Method</div>

        {/* Payment Method Selector */}
        <div style={s.methodsRow}>
          <button
            type="button"
            style={s.methodBtn(formData.paymentMethod === "cash-on-delivery")}
            onClick={() => onUpdate({ paymentMethod: "cash-on-delivery" })}
          >
            <span style={s.methodIcon}>💵</span>
            <div style={s.methodLabel}>
              <span style={s.methodName}>Cash on Delivery</span>
              <span style={s.methodDesc}>Pay when you receive</span>
            </div>
          </button>

          <button
            type="button"
            style={s.methodBtn(formData.paymentMethod === "card")}
            onClick={() => onUpdate({ paymentMethod: "card" })}
          >
            <span style={s.methodIcon}>💳</span>
            <div style={s.methodLabel}>
              <span style={s.methodName}>Card Payment</span>
              <span style={s.methodDesc}>Credit / Debit card</span>
            </div>
          </button>
        </div>

        {/* Cash on Delivery */}
        {formData.paymentMethod === "cash-on-delivery" && (
          <div style={s.codBox}>
            <div style={s.codIcon}>🏠</div>
            <div style={s.codTitle}>Cash on Delivery</div>
            <div style={s.codDesc}>
              Pay with cash when your order arrives at your doorstep.<br />
              No online payment required!
            </div>
          </div>
        )}

        {/* Card Payment */}
        {formData.paymentMethod === "card" && (
          <>
            {/* Visual Card */}
            <div style={s.cardVisual}>
              <div style={s.cardBank}>e GROCERY BANK</div>
              <div style={s.cardNum}>{displayCard}</div>
              <div style={s.cardBottom}>
                <div>
                  <div style={{ opacity: 0.7, fontSize: "0.7rem" }}>CARDHOLDER</div>
                  <div style={{ fontWeight: 600 }}>{displayName}</div>
                </div>
                <div>
                  <div style={{ opacity: 0.7, fontSize: "0.7rem" }}>EXPIRES</div>
                  <div style={{ fontWeight: 600 }}>{displayExpiry}</div>
                </div>
                <div style={{ fontSize: "1.5rem", opacity: 0.9 }}>💳</div>
              </div>
            </div>

            {/* Card Fields */}
            <div style={s.formGroup}>
              <label style={s.label}>Card Number *</label>
              <input
                type="text"
                style={s.input(errors.cardNumber)}
                value={formData.cardNumber || ""}
                onChange={handleCardNumberChange}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
              />
              {errors.cardNumber && <div style={s.err}>{errors.cardNumber}</div>}
            </div>

            <div style={s.row}>
              <div style={s.formGroup}>
                <label style={s.label}>Expiry Date *</label>
                <input
                  type="text"
                  style={s.input(errors.expiryDate)}
                  value={formData.expiryDate || ""}
                  onChange={handleExpiryChange}
                  placeholder="MM/YY"
                  maxLength="5"
                />
                {errors.expiryDate && <div style={s.err}>{errors.expiryDate}</div>}
              </div>

              <div style={s.formGroup}>
                <label style={s.label}>CVV *</label>
                <input
                  type="password"
                  style={s.input(errors.cvv)}
                  value={formData.cvv || ""}
                  onChange={handleChange}
                  name="cvv"
                  placeholder="•••"
                  maxLength="4"
                />
                {errors.cvv && <div style={s.err}>{errors.cvv}</div>}
              </div>
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>Name on Card *</label>
              <input
                type="text"
                style={s.input(errors.nameOnCard)}
                value={formData.nameOnCard || ""}
                onChange={handleChange}
                name="nameOnCard"
                placeholder="As shown on card"
              />
              {errors.nameOnCard && <div style={s.err}>{errors.nameOnCard}</div>}
            </div>
          </>
        )}
      </div>

      <div style={s.actions}>
        <button type="button" style={s.backBtn} onClick={onBack}>
          ← Back
        </button>
        <button type="submit" style={s.submitBtn}>
          {formData.paymentMethod === "cash-on-delivery"
            ? "🏠 Place Order (Pay on Delivery)"
            : "💳 Pay & Place Order"}
        </button>
      </div>
    </form>
  );
};

export default PaymentForm;
