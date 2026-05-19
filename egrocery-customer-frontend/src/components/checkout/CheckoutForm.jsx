import React, { useState } from "react";
import ShippingForm from "./ShippingForm";
import PaymentForm from "./PaymentForm";

const STEPS = [
  { num: 1, icon: "📦", label: "Shipping" },
  { num: 2, icon: "💳", label: "Payment" },
];

const CheckoutForm = ({ onSubmit, user }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    paymentMethod: "cash-on-delivery", // default to COD
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: "",
  });

  const updateFormData = (data) => setFormData((prev) => ({ ...prev, ...data }));

  return (
    <div className="checkout-form">

      {/* ── Step Indicator ── */}
      <div style={s.stepBar}>
        {STEPS.map((step, i) => (
          <React.Fragment key={step.num}>
            <div style={s.stepItem}>
              <div style={{
                ...s.stepCircle,
                background: currentStep >= step.num ? "linear-gradient(135deg,#1a7a4a,#0f5c35)" : "#e5e7eb",
                color: currentStep >= step.num ? "white" : "#9ca3af",
              }}>
                {currentStep > step.num ? "✓" : step.icon}
              </div>
              <span style={{ ...s.stepLabel, color: currentStep >= step.num ? "#0f3d22" : "#9ca3af", fontWeight: currentStep === step.num ? 700 : 400 }}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ ...s.stepLine, background: currentStep > 1 ? "#1a7a4a" : "#e5e7eb" }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {currentStep === 1 && (
        <ShippingForm
          formData={formData}
          onUpdate={updateFormData}
          onNext={() => setCurrentStep(2)}
        />
      )}

      {currentStep === 2 && (
        <PaymentForm
          formData={formData}
          onUpdate={updateFormData}
          onBack={() => setCurrentStep(1)}
          onSubmit={() => onSubmit(formData)}
        />
      )}
    </div>
  );
};

const s = {
  stepBar: {
    display: "flex", alignItems: "center", marginBottom: "2rem",
    background: "white", borderRadius: 16, padding: "1.25rem 1.5rem",
    boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
  },
  stepItem: { display: "flex", alignItems: "center", gap: "0.75rem" },
  stepCircle: {
    width: 44, height: 44, borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "1.2rem", fontWeight: 700, flexShrink: 0,
    transition: "all 0.3s",
  },
  stepLabel: { fontSize: "0.95rem", transition: "all 0.3s" },
  stepLine: { flex: 1, height: 3, borderRadius: 2, margin: "0 1rem", transition: "background 0.3s" },
};

export default CheckoutForm;
