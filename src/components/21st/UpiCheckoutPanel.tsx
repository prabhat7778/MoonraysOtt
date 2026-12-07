import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { OttId } from "@/data/ottPlans";
import { cn, formatINR } from "@/lib/utils";

export interface CheckoutItemInput {
  platformId: OttId;
  planId: string;
}

interface OrderCreatedResponse {
  orderId: string;
  orderToken?: string;
  itemSummary: string;
  durationSummary: string;
  amountInr: number;
  upiId: string;
  upiUri: string;
  qrDataUrl: string;
  status: string;
}

interface VerifiedOrderResponse {
  orderId: string;
  status: string;
  utrNumber: string;
  amountInr: number;
  itemSummary: string;
  durationSummary: string;
  upiId: string;
  whatsappUrl: string;
}

interface UpiCheckoutPanelProps {
  items: CheckoutItemInput[];
}

export function UpiCheckoutPanel({ items }: UpiCheckoutPanelProps) {
  const [order, setOrder] = useState<OrderCreatedResponse | null>(null);
  const [loadingOrder, setLoadingOrder] = useState(true);
  const [orderError, setOrderError] = useState<string | null>(null);

  const [utr, setUtr] = useState("");
  const [confirmedPayment, setConfirmedPayment] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [verifiedReceipt, setVerifiedReceipt] = useState<VerifiedOrderResponse | null>(null);

  const [copiedUpi, setCopiedUpi] = useState(false);

  const itemsKey = useMemo(
    () => items.map((i) => `${i.platformId}:${i.planId}`).join("|"),
    [items],
  );

  useEffect(() => {
    if (items.length === 0) return;
    let cancelled = false;
    const reqId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    setLoadingOrder(true);
    setOrderError(null);
    setOrder(null);
    setVerifiedReceipt(null);
    setSubmitError(null);
    setUtr("");
    setConfirmedPayment(false);

    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items,
        requestId: reqId,
      }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || "Could not create UPI QR.");
        }
        return data as OrderCreatedResponse;
      })
      .then((data) => {
        if (!cancelled) {
          setOrder(data);
          setLoadingOrder(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setOrderError(
            err instanceof Error ? err.message : "Unable to connect to payment server.",
          );
          setLoadingOrder(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [itemsKey]);

  const handleCopyUpi = async () => {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(order.upiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  const handleUtrChange = (val: string) => {
    setUtr(val.replace(/\D/g, "").slice(0, 12));
    setSubmitError(null);
  };

  const isUtrValid = /^\d{12}$/.test(utr);
  const canSubmit = Boolean(order && isUtrValid && confirmedPayment && !submitting);

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order || !isUtrValid || !confirmedPayment || submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch(`/api/orders/${order.orderId}/verify-utr`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          utrNumber: utr,
          confirmedPayment: true,
          orderToken: order.orderToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Could not verify UTR.");
      }

      const receipt = data as VerifiedOrderResponse;
      setVerifiedReceipt(receipt);

      const popup = window.open(receipt.whatsappUrl, "_blank", "noopener,noreferrer");
      if (!popup) {
        window.location.assign(receipt.whatsappUrl);
      }
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error ? err.message : "Failed to submit UTR. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingOrder) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#ece7dd]" />
        <p className="mt-3 text-xs text-[#a6a095]">Generating QR...</p>
      </div>
    );
  }

  if (orderError || !order) {
    return (
      <div className="rounded-xl border border-rose-400/35 bg-rose-500/10 p-4 text-xs text-rose-100">
        <div className="flex items-start gap-2">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
          <p>{orderError ?? "Unable to load QR code."}</p>
        </div>
      </div>
    );
  }

  if (verifiedReceipt) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-amber-300" />
            <span className="text-sm font-bold text-[#ece7dd]">Verification pending</span>
          </div>
          <span className="font-mono text-xs text-amber-200">{verifiedReceipt.utrNumber}</span>
        </div>

        <a
          href={verifiedReceipt.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#0b1f12] transition-transform hover:brightness-105 active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Verification on WhatsApp</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleVerifySubmit} className="space-y-4">
      {/* 1. Dynamic Amount QR Code */}
      <div className="flex flex-col items-center">
        <div className="rounded-2xl bg-white p-3 shadow-lg">
          <img
            src={order.qrDataUrl}
            alt={`Pay ${formatINR(order.amountInr)} via UPI`}
            className="h-52 w-52 rounded-lg object-contain"
          />
        </div>
        <span className="mt-2 font-mono text-sm font-bold text-[#ece7dd]">
          {formatINR(order.amountInr)}
        </span>
      </div>

      {/* 2. UPI ID */}
      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#ece7dd]/15 bg-[#191919] px-3.5 py-2.5">
        <div className="min-w-0">
          <span className="block text-[10px] tracking-wider text-[#a6a095] uppercase">
            UPI ID
          </span>
          <span className="block truncate font-mono text-xs font-semibold text-[#ece7dd]">
            {order.upiId}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopyUpi}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#ece7dd]/18 bg-[#141414] px-3 py-1.5 text-xs font-semibold text-[#ece7dd] hover:bg-[#222222]"
        >
          {copiedUpi ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span>{copiedUpi ? "Copied" : "Copy"}</span>
        </button>
      </div>

      {/* 3. 12-Digit UTR Number */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor={`utr-${order.orderId}`} className="font-semibold text-[#ece7dd]">
            UTR Number
          </label>
          <span
            className={cn(
              "font-mono text-[11px]",
              isUtrValid ? "text-emerald-300" : "text-[#a6a095]",
            )}
          >
            {utr.length}/12
          </span>
        </div>

        <input
          id={`utr-${order.orderId}`}
          type="text"
          inputMode="numeric"
          pattern="\d{12}"
          maxLength={12}
          required
          value={utr}
          onChange={(e) => handleUtrChange(e.target.value)}
          placeholder="Enter 12-digit UTR number"
          className={cn(
            "h-11 w-full rounded-xl border bg-[#121212] px-3.5 font-mono text-sm tracking-wider text-[#ece7dd] placeholder:font-sans placeholder:tracking-normal placeholder:text-[#7e786f] focus:outline-none",
            utr.length > 0 && !isUtrValid
              ? "border-amber-400/60"
              : isUtrValid
                ? "border-emerald-400/50"
                : "border-[#ece7dd]/18 focus:border-[#ece7dd]/50",
          )}
        />

        {utr.length > 0 && !isUtrValid && (
          <p className="text-[11px] text-amber-300">
            Enter 12 numeric digits ({12 - utr.length} remaining).
          </p>
        )}

        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#ece7dd]/12 bg-[#181818] px-3 py-2.5 text-xs text-[#dcd6cb]">
          <input
            type="checkbox"
            checked={confirmedPayment}
            onChange={(e) => setConfirmedPayment(e.target.checked)}
            className="h-4 w-4 shrink-0 rounded accent-[#ece7dd]"
          />
          <span>I have successfully completed the payment.</span>
        </label>

        {submitError && (
          <div className="flex items-start gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 p-3 text-xs text-rose-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
            <span>{submitError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={!canSubmit}
          className={cn(
            "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold tracking-wider uppercase transition-all",
            canSubmit
              ? "bg-[#ece7dd] text-[#141414] hover:bg-[#f5f1ea] active:scale-[0.98]"
              : "cursor-not-allowed border border-[#ece7dd]/15 bg-[#1f1f1f] text-[#7e786f]",
          )}
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Verifying...</span>
            </>
          ) : (
            <span>CONTINUE FOR PAYMENT VERIFICATION</span>
          )}
        </button>
      </div>
    </form>
  );
}
