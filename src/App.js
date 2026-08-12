import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [cvc, setCvc] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (name.trim() === "") {
      newErrors.name = "Can't be blank";
    }

    if (cardNumber.trim() === "") {
      newErrors.cardNumber = "Can't be blank";
    } else if (!/^\d{16}$/.test(cardNumber.replace(/\s/g, ""))) {
      newErrors.cardNumber = "Wrong format";
    }

    if (month.trim() === "") {
      newErrors.month = "Can't be blank";
    } else if (!/^\d{2}$/.test(month)) {
      newErrors.month = "Wrong format";
    }

    if (year.trim() === "") {
      newErrors.year = "Can't be blank";
    } else if (!/^\d{2}$/.test(year)) {
      newErrors.year = "Wrong format";
    }

    if (cvc.trim() === "") {
      newErrors.cvc = "Can't be blank";
    } else if (!/^\d{3}$/.test(cvc)) {
      newErrors.cvc = "Wrong format";
    }

    setErrors(newErrors);
    setSuccess(Object.keys(newErrors).length === 0);
  };

  return (
    <div className="app">
      <div className="card-section">
        <div className="credit-card">
          <div className="card-logo">◉</div>

          <div className="card-number">
            {cardNumber || "0000 0000 0000 0000"}
          </div>

          <div className="card-bottom">
            <div>
              <small>CARDHOLDER NAME</small>
              <p>{name || "YOUR NAME"}</p>
            </div>

            <div>
              <small>EXP. DATE</small>
              <p>
                {month || "00"}/{year || "00"}
              </p>
            </div>
          </div>
        </div>

        <div className="card-back">
          <div className="black-strip"></div>

          <div className="cvc-box">{cvc || "000"}</div>
        </div>
      </div>

      <div className="form-section">
        <form onSubmit={handleSubmit}>
          <label>CARDHOLDER NAME</label>
          <input
            type="text"
            placeholder="e.g. Jane Appleseed"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p className="error">{errors.name}</p>}

          <label>CARD NUMBER</label>
          <input
            type="text"
            placeholder="e.g. 1234 5678 9123 0000"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
          {errors.cardNumber && <p className="error">{errors.cardNumber}</p>}

          <div className="date-cvc">
            <div>
              <label>EXP. DATE</label>

              <div className="date-inputs">
                <input
                  type="text"
                  placeholder="MM"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                />
                {errors.month && <p className="error">{errors.month}</p>}

                <input
                  type="text"
                  placeholder="YY"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                />
                {errors.year && <p className="error">{errors.year}</p>}
              </div>
            </div>

            <div>
              <label>CVC</label>
              <input
                type="text"
                placeholder="e.g. 123"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
              />
              {errors.cvc && <p className="error">{errors.cvc}</p>}
            </div>
          </div>

          <button type="submit">CONFIRM</button>
          {success && (
            <p className="success-message">
              Card details submitted successfully!
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;
