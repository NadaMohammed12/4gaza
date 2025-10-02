import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useDonation } from "./components/DonationContext.jsx";

// read keys from env
const STRIPE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const PAYPAL_CLIENT_ID = import.meta.env.VITE_PAYPAL_CLIENT_ID;

const stripePromise = STRIPE_KEY ? loadStripe(STRIPE_KEY) : null;

function loadPayPalSdk(clientId) {
  return new Promise((resolve, reject) => {
    if (!clientId) return reject(new Error("Missing PayPal client id"));
    if (window.paypal) return resolve(window.paypal);
    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}&currency=USD`;
    script.async = true;
    script.onload = () => resolve(window.paypal);
    script.onerror = (e) => reject(e || new Error("PayPal SDK failed to load"));
    document.head.appendChild(script);
  });
}

function CardForm({ amount, setDone }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const { setCurrent } = useDonation() || {};

  // if Stripe key missing, show small message
  if (!stripePromise) {
    return (
      <div className="p-4 rounded bg-yellow-50 border border-yellow-200 text-sm text-yellow-800">
        Stripe is not configured. Please set <code>VITE_STRIPE_PUBLISHABLE_KEY</code>.
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);

    try {
      const amt = Math.max(1, Math.round(Number(amount) || 1));

      const res = await fetch("/.netlify/functions/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amt }),
      });

      const data = await res.json();
      if (!data || !data.clientSecret) {
        console.error("create-payment-intent response:", data);
        alert("❌ حدث خطأ أثناء تهيئة الدفع.");
        setLoading(false);
        return;
      }

      const card = elements.getElement(CardElement);
      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: { card },
      });

      if (result.error) {
        alert("❌ " + (result.error.message || "Payment failed"));
      } else if (result.paymentIntent && result.paymentIntent.status === "succeeded") {
        // success
        setDone(true);
        setCurrent && setCurrent((prev) => (Number(prev) || 0) + amt);
        window.scrollTo({ top: 0, behavior: "smooth" });
        // clear card input safely
        if (card && card.clear) card.clear();
      } else {
        console.warn("confirmCardPayment unexpected result:", result);
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ خطأ: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="border p-3 rounded-lg bg-white">
        <CardElement />
      </div>
      <button
        type="submit"
        disabled={!amount || loading}
        className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50 transition"
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
}

export default function Donate() {
  const { t } = useTranslation();
  const [amount, setAmount] = useState(15);
  const [activeTab, setActiveTab] = useState("card");
  const [done, setDone] = useState(false);
  const presetAmounts = [10, 15, 25, 50];
  const { current, setCurrent } = useDonation() || { current: 2425, setCurrent: null };

  // PayPal: load SDK dynamically and render once, cleanup on unmount or tab change
  useEffect(() => {
    let paypalButtonsInstance = null;
    let cancelled = false;

    async function renderPayPal() {
      try {
        const paypal = await loadPayPalSdk(PAYPAL_CLIENT_ID);
        if (cancelled) return;
        const container = document.getElementById("paypal-button-container");
        if (!container) return;
        // clear previous render
        container.innerHTML = "";

        paypalButtonsInstance = paypal.Buttons({
          style: { layout: "vertical", color: "gold" },
          createOrder: (data, actions) => {
            const amt = parseFloat(amount) || 1;
            return actions.order.create({ purchase_units: [{ amount: { value: amt } }] });
          },
          onApprove: async (data, actions) => {
            await actions.order.capture();
            setDone(true);
            setCurrent && setCurrent((prev) => (Number(prev) || 0) + (parseFloat(amount) || 1));
            window.scrollTo({ top: 0, behavior: "smooth" });
          },
          onError: (err) => {
            console.error("PayPal error:", err);
            alert("PayPal error: " + (err && err.message ? err.message : err));
          },
        });

        if (paypalButtonsInstance.isEligible && paypalButtonsInstance.isEligible()) {
          paypalButtonsInstance.render("#paypal-button-container");
        } else {
          // some combinations may not be eligible; still try render
          paypalButtonsInstance.render("#paypal-button-container");
        }
      } catch (err) {
        console.error("Failed to load/render PayPal", err);
      }
    }

    if (activeTab === "paypal") renderPayPal();

    return () => {
      cancelled = true;
      try {
        if (paypalButtonsInstance && paypalButtonsInstance.close) paypalButtonsInstance.close();
        const container = document.getElementById("paypal-button-container");
        if (container) container.innerHTML = "";
      } catch (e) {
        /* ignore cleanup errors */
      }
    };
  }, [amount, activeTab]);

  const goal = 15000;
  const progress = Math.min(((Number(current) || 0) / goal) * 100, 100);

  return (
    <div className="relative">
      {/* Overlay + Modal */}
      {done && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-xl shadow text-center max-w-sm w-full">
            <div className="text-5xl text-green-600 mb-2">✔️</div>
            <div className="font-bold mb-1 text-lg">✅ {t("thankYou")}</div>
            <button
              onClick={() => {
                setDone(false);
                setAmount("");
              }}
              className="mt-3 bg-green-600 text-white px-4 py-2 rounded"
            >
              Ok
            </button>
          </div>
        </div>
      )}

      <div className={`min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 py-12 transition ${done ? "blur-sm" : ""}`}>
        <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-8 space-y-6">
          <h1 className="text-3xl font-bold text-center text-gray-800">{t("donate")}</h1>
          <p className="text-center text-gray-600">{t("slide1Description")}❤️</p>

          {/* Preset Amounts */}
          <div className="flex flex-wrap gap-2 justify-center">
            {presetAmounts.map((amt) => (
              <button
                key={amt}
                onClick={() => setAmount(amt)}
                className={`px-4 py-2 rounded-lg border ${
                  amount == amt ? "bg-green-600 text-white border-green-600" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
              >
                ${amt}
              </button>
            ))}
          </div>

          {/* Custom Amount */}
          <input
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="أدخل مبلغ مخصص"
          />

          {/* Tabs */}
          <div className="flex mb-2">
            <button
              onClick={() => setActiveTab("card")}
              className={`flex-1 py-2 font-semibold rounded-l-xl ${activeTab === "card" ? "bg-green-600 text-white" : "bg-gray-200"}`}
            >
              Card
            </button>
            <button
              onClick={() => setActiveTab("paypal")}
              className={`flex-1 py-2 font-semibold rounded-r-xl ${activeTab === "paypal" ? "bg-green-600 text-white" : "bg-gray-200"}`}
            >
              PayPal
            </button>
          </div>

          {/* Stripe */}
          {activeTab === "card" && (
            <Elements stripe={stripePromise}>
              <CardForm amount={amount} setDone={setDone} />
            </Elements>
          )}

          {/* PayPal */}
          {activeTab === "paypal" && <div id="paypal-button-container" className="mt-2"></div>}

          {/* Progress */}
          <div className="bg-gray-100 rounded-lg p-4 text-center">
            <p className="font-medium text-gray-800">
              {t("amountRaised")} <span className="text-green-600 font-bold">${(Number(current) || 0).toLocaleString("en-US")}</span>
            </p>
            <p className="text-gray-600">{t("from")} ${goal.toLocaleString("en-US")}</p>
            <div className="w-full bg-gray-300 rounded-full h-3 mt-3">
              <div className="bg-green-500 h-3 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
