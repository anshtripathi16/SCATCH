import React, { useState } from "react";
import {
  X,
  Lock,
  Smartphone,
  CreditCard,
  Building2,
  Banknote,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  Sparkles,
  QrCode,
} from "lucide-react";

const BANKS = [
  "HDFC Bank",
  "ICICI Bank",
  "State Bank of India",
  "Axis Bank",
  "Kotak Mahindra",
  "Bank of Baroda",
];

const UPI_APPS = ["Google Pay", "PhonePe", "Paytm", "BHIM UPI"];

const formatCardNumber = (value) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();

const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
};

const PaymentGatewayModal = ({
  isOpen,
  amount,
  initialMethod = "UPI",
  customerName = "",
  onClose,
  onSuccess,
}) => {
  const [method, setMethod] = useState(initialMethod);
  const [stage, setStage] = useState("form"); // "form" | "processing" | "success"
  const [error, setError] = useState("");
  const [txnId, setTxnId] = useState("");

  // UPI State
  const [upiMode, setUpiMode] = useState("id"); // "id" | "qr"
  const [upiId, setUpiId] = useState("");
  const [selectedUpiApp, setSelectedUpiApp] = useState(UPI_APPS[0]);

  // Card State
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState(customerName);
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // Net Banking State
  const [selectedBank, setSelectedBank] = useState(BANKS[0]);

  if (!isOpen) return null;

  const validateAndPay = (e) => {
    e.preventDefault();
    setError("");

    if (method === "UPI" && upiMode === "id") {
      if (!/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
        setError("Enter a valid UPI ID (e.g. name@okaxis).");
        return;
      }
    }

    if (method === "Card") {
      const digits = cardNumber.replace(/\s/g, "");
      if (digits.length !== 16) {
        setError("Enter a valid 16-digit card number.");
        return;
      }
      if (!cardName.trim()) {
        setError("Enter the cardholder name.");
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
        setError("Enter expiry in MM/YY format.");
        return;
      }
      if (!/^\d{3,4}$/.test(cardCvv)) {
        setError("Enter a valid 3 or 4 digit CVV.");
        return;
      }
    }

    setStage("processing");
    const generatedTxn = `PAY-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Date.now()
      .toString()
      .slice(-6)}`;
    setTxnId(generatedTxn);

    setTimeout(() => {
      setStage("success");
      const labelMap = {
        UPI: upiMode === "qr" ? `UPI QR (${selectedUpiApp})` : `UPI (${upiId.trim()})`,
        Card: `Card (•••• ${cardNumber.replace(/\s/g, "").slice(-4)})`,
        NetBanking: `Net Banking (${selectedBank})`,
        COD: "Cash on Delivery",
      };
      setTimeout(() => {
        onSuccess({
          paymentId: generatedTxn,
          paymentMethod: labelMap[method] || method,
          paymentStatus: method === "COD" ? "Pay on Delivery" : "Paid",
        });
      }, 1200);
    }, 1600);
  };

  return (
    <div className="pg-backdrop" role="dialog" aria-modal="true" aria-label="SCATCH Payment Gateway">
      <div className="pg-modal">
        {/* Top Header */}
        <div className="pg-header">
          <div className="pg-brand-group">
            <div className="pg-brand-icon">
              <Sparkles size={18} color="#ffffff" />
            </div>
            <div>
              <h3>SCATCH Secure Pay</h3>
              <p>Test / Sandbox Payment Gateway</p>
            </div>
          </div>

          <div className="pg-header-right">
            <div className="pg-amount-pill">₹{amount.toLocaleString()}</div>
            {stage === "form" && (
              <button type="button" className="pg-close-btn" onClick={onClose} aria-label="Close payment modal">
                <X size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Body */}
        {stage === "form" && (
          <form onSubmit={validateAndPay} className="pg-body">
            {/* Method Tabs */}
            <div className="pg-methods-tabs">
              <button
                type="button"
                className={`pg-tab ${method === "UPI" ? "active" : ""}`}
                onClick={() => { setMethod("UPI"); setError(""); }}
              >
                <Smartphone size={18} />
                <span>UPI</span>
              </button>
              <button
                type="button"
                className={`pg-tab ${method === "Card" ? "active" : ""}`}
                onClick={() => { setMethod("Card"); setError(""); }}
              >
                <CreditCard size={18} />
                <span>Card</span>
              </button>
              <button
                type="button"
                className={`pg-tab ${method === "NetBanking" ? "active" : ""}`}
                onClick={() => { setMethod("NetBanking"); setError(""); }}
              >
                <Building2 size={18} />
                <span>Net Banking</span>
              </button>
              <button
                type="button"
                className={`pg-tab ${method === "COD" ? "active" : ""}`}
                onClick={() => { setMethod("COD"); setError(""); }}
              >
                <Banknote size={18} />
                <span>COD</span>
              </button>
            </div>

            {error && <div className="pg-error-banner">{error}</div>}

            {/* UPI Panel */}
            {method === "UPI" && (
              <div className="pg-panel">
                <div className="pg-sub-toggle">
                  <button
                    type="button"
                    className={upiMode === "id" ? "active" : ""}
                    onClick={() => setUpiMode("id")}
                  >
                    Pay via UPI ID
                  </button>
                  <button
                    type="button"
                    className={upiMode === "qr" ? "active" : ""}
                    onClick={() => setUpiMode("qr")}
                  >
                    <QrCode size={14} /> Scan QR Code
                  </button>
                </div>

                {upiMode === "id" ? (
                  <>
                    <div className="form-group">
                      <label>Enter UPI ID</label>
                      <input
                        type="text"
                        placeholder="yourname@okaxis"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                    </div>
                    <div className="pg-chip-row">
                      {UPI_APPS.map((app) => (
                        <button
                          key={app}
                          type="button"
                          className={`pg-option-chip ${selectedUpiApp === app ? "active" : ""}`}
                          onClick={() => setSelectedUpiApp(app)}
                        >
                          {app}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="pg-qr-box">
                    <div className="pg-qr-frame">
                      <QrCode size={112} color="#282c3f" strokeWidth={1.5} />
                    </div>
                    <p>Scan with {selectedUpiApp} or any UPI app (Simulated)</p>
                    <span className="pg-qr-amount">Pay ₹{amount.toLocaleString()}</span>
                  </div>
                )}
              </div>
            )}

            {/* Card Panel */}
            {method === "Card" && (
              <div className="pg-panel">
                <div className="pg-card-preview">
                  <div className="pg-card-top">
                    <span>SCATCH PAY</span>
                    <CreditCard size={22} />
                  </div>
                  <div className="pg-card-digits">
                    {cardNumber || "•••• •••• •••• ••••"}
                  </div>
                  <div className="pg-card-bottom">
                    <div>
                      <small>CARDHOLDER</small>
                      <p>{cardName || "YOUR NAME"}</p>
                    </div>
                    <div>
                      <small>VALID THRU</small>
                      <p>{cardExpiry || "MM/YY"}</p>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="4242 4242 4242 4242"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  />
                </div>

                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="Full name on card"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                  />
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label>Expiry (MM/YY)</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="08/29"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      placeholder="•••"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    />
                  </div>
                </div>

                <p className="pg-sandbox-note">
                  Demo checkout only — do not enter real credit/debit card details.
                </p>
              </div>
            )}

            {/* Net Banking Panel */}
            {method === "NetBanking" && (
              <div className="pg-panel">
                <p className="pg-panel-label">Select your bank</p>
                <div className="pg-bank-grid">
                  {BANKS.map((bank) => (
                    <button
                      key={bank}
                      type="button"
                      className={`pg-bank-card ${selectedBank === bank ? "active" : ""}`}
                      onClick={() => setSelectedBank(bank)}
                    >
                      <Building2 size={18} />
                      <span>{bank}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* COD Panel */}
            {method === "COD" && (
              <div className="pg-panel pg-cod-box">
                <Banknote size={40} color="#ff3f6c" />
                <h4>Pay ₹{amount.toLocaleString()} on Delivery</h4>
                <p>
                  Pay via cash or UPI to our delivery partner when your SCATCH
                  order arrives at your doorstep.
                </p>
              </div>
            )}

            <button type="submit" className="pg-pay-btn shimmer-btn">
              <Lock size={16} />
              <span>
                {method === "COD"
                  ? `CONFIRM ORDER (₹${amount.toLocaleString()})`
                  : `PAY ₹${amount.toLocaleString()} SECURELY`}
              </span>
            </button>

            <div className="pg-footer-trust">
              <ShieldCheck size={15} />
              <span>256-bit SSL encrypted • Sandbox payment simulation</span>
            </div>
          </form>
        )}

        {stage === "processing" && (
          <div className="pg-status-view">
            <div className="pg-spinner-ring">
              <Loader2 size={44} className="pg-spin" color="#ff3f6c" />
            </div>
            <h4>
              {method === "COD" ? "Confirming Your Order..." : "Processing Payment..."}
            </h4>
            <p>Please do not refresh or close this window.</p>
          </div>
        )}

        {stage === "success" && (
          <div className="pg-status-view">
            <div className="pg-success-circle">
              <CheckCircle2 size={48} color="#15803d" />
            </div>
            <h4>
              {method === "COD" ? "Order Confirmed!" : "Payment Successful!"}
            </h4>
            <p className="pg-txn-id">Transaction ID: {txnId}</p>
            <p>Redirecting you to your orders...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentGatewayModal;

