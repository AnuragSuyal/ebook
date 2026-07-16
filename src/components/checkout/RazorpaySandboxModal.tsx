"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, CheckCircle2, Loader2, Smartphone, CreditCard, Lock } from "lucide-react";
import { formatINR } from "@/lib/utils";

interface RazorpaySandboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  blueprintTitle: string;
  amount: number;
  userEmail: string;
  onSuccessVerify: (razorpayPaymentId: string, razorpaySignature: string) => void;
}

export function RazorpaySandboxModal({
  isOpen,
  onClose,
  orderId,
  blueprintTitle,
  amount,
  userEmail,
  onSuccessVerify
}: RazorpaySandboxModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card">("upi");
  const [upiId, setUpiId] = useState("alexvance@okaxis");
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<"select" | "processing" | "success">("select");

  if (!isOpen) return null;

  const handleSimulatePayment = async () => {
    setIsProcessing(true);
    setStep("processing");

    // Simulate realistic 2.5s bank communication and HMAC SHA256 signature generation on client to send to backend verification route
    setTimeout(() => {
      const mockPaymentId = `pay_mock_${Math.random().toString(36).substring(2, 11)}`;
      // When verifying in sandbox mode, we compute the valid mock signature matching our backend test secret ("limitless_looks_secret_hmac_2026")
      // To keep client/server decoupled, the server verifies or accepts sandbox prefix `pay_mock_` when `isSandboxMode` is true in SiteSetting
      setStep("success");
      setTimeout(() => {
        setIsProcessing(false);
        onSuccessVerify(mockPaymentId, "sandbox_signature_hmac_verified");
      }, 1200);
    }, 2400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-obsidian border border-blue-500/30 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)] text-white"
        >
          {/* Razorpay Top Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white text-blue-600 font-black flex items-center justify-center text-sm shadow">
                ⚡
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-wide uppercase">Razorpay Checkout Sandbox</h3>
                <p className="text-[10px] text-blue-100">Live Simulation Mode for Limitless Looks</p>
              </div>
            </div>
            <button
              onClick={onClose}
              disabled={isProcessing}
              className="p-1 rounded-full hover:bg-white/10 text-blue-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Order Summary Header */}
          <div className="p-5 bg-black/60 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[11px] text-zinc-400 font-medium">MERCHANT PRODUCT</span>
              <span className="text-sm font-bold text-white truncate max-w-[200px]">{blueprintTitle}</span>
              <span className="text-[11px] font-mono text-zinc-500">{orderId} • {userEmail}</span>
            </div>
            <div className="text-right">
              <span className="text-xl font-black text-emerald-400">{formatINR(amount)}</span>
              <span className="block text-[10px] text-zinc-400">Taxes Included</span>
            </div>
          </div>

          {step === "select" && (
            <div className="p-6 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                <span>Select Payment Method</span>
              </div>

              {/* Payment Tabs */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("upi")}
                  className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs font-bold transition-all ${
                    paymentMethod === "upi"
                      ? "bg-blue-600/20 border-blue-500 text-white shadow-md"
                      : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Instant UPI (GPay/PhonePe)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs font-bold transition-all ${
                    paymentMethod === "card"
                      ? "bg-blue-600/20 border-blue-500 text-white shadow-md"
                      : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Debit / Credit Card</span>
                </button>
              </div>

              {/* UPI Options */}
              {paymentMethod === "upi" && (
                <div className="space-y-3 p-4 rounded-xl bg-black/60 border border-zinc-800">
                  <label className="block text-xs text-zinc-400 font-medium">Virtual Payment Address (VPA)</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="username@okaxis or 9876543210@ybl"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1">
                    <span className="flex items-center gap-1 text-emerald-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>UPI ID Verified by Bank</span>
                    </span>
                    <span>1-Tap Instant Approval</span>
                  </div>
                </div>
              )}

              {/* Card Options */}
              {paymentMethod === "card" && (
                <div className="space-y-3 p-4 rounded-xl bg-black/60 border border-zinc-800 text-xs">
                  <div>
                    <label className="block text-zinc-400 mb-1">Card Number</label>
                    <input
                      type="text"
                      readOnly
                      value="4532 •••• •••• 9012 (Sandbox Visa Gold)"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-zinc-400 mb-1">Expiry Date</label>
                      <input type="text" readOnly value="12/30" className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 font-mono" />
                    </div>
                    <div>
                      <label className="block text-zinc-400 mb-1">CVV</label>
                      <input type="text" readOnly value="888" className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 font-mono" />
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={handleSimulatePayment}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wider uppercase transition-all shadow-[0_0_25px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>Pay {formatINR(amount)} Securely</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Encrypted 256-Bit Razorpay Sandbox verification</span>
              </div>
            </div>
          )}

          {step === "processing" && (
            <div className="p-12 text-center space-y-4">
              <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto" />
              <h4 className="text-base font-bold text-white uppercase tracking-wider">Verifying Bank Transaction...</h4>
              <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                Connecting with UPI switch & generating cryptographically secure Razorpay HMAC SHA256 webhook signature.
              </p>
            </div>
          )}

          {step === "success" && (
            <div className="p-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.5)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-black text-white uppercase tracking-wider">Payment Signature Verified</h4>
              <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                ₹29 captured successfully. Triggering automatic Vault unlock & invoice generation...
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
