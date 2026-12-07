"use client";

import type { Customer } from "@/components/admin/types";
import { formatDateOfBirth } from "@/lib/date-of-birth";

type AdminDashboardProps = {
  customers: Customer[];
  scannerOn: boolean;
  scanError: string;
  notice: string;
  selected: Customer | null;
  purchaseVerified: boolean;
  billNumber: string;
  billAmount: string;
  rewardText: string;
  busy: boolean;
  lookingUp: boolean;
  onToggleScanner: () => void;
  onLookup: (raw: string) => void;
  onBillNumberChange: (value: string) => void;
  onBillAmountChange: (value: string) => void;
  onPurchaseVerifiedChange: (value: boolean) => void;
  onRecordPurchase: () => void;
  onRewardTextChange: (value: string) => void;
  onOpenReward: (customer: Customer) => void;
  onMarkRewardSent: (customer: Customer) => void;
  onCreatePin: (customer: Customer) => void;
  onSelectCustomer: (customer: Customer) => void;
};

export function AdminDashboard({
  customers,
  scannerOn,
  scanError,
  notice,
  selected,
  purchaseVerified,
  billNumber,
  billAmount,
  rewardText,
  busy,
  lookingUp,
  onToggleScanner,
  onLookup,
  onBillNumberChange,
  onBillAmountChange,
  onPurchaseVerifiedChange,
  onRecordPurchase,
  onRewardTextChange,
  onOpenReward,
  onMarkRewardSent,
  onCreatePin,
  onSelectCustomer,
}: AdminDashboardProps) {
  const unlockedCount = customers.filter(
    (customer) => customer.rewardStatus === "unlocked"
  ).length;
  const rewardsSent = customers.reduce(
    (total, customer) => total + Number(customer.rewardsSent || 0),
    0
  );

  return (
    <>
      <section className="mt-7 grid gap-3 sm:grid-cols-3">
        <StatCard label="Registered customers" value={customers.length} />
        <StatCard label="Rewards unlocked" value={unlockedCount} />
        <StatCard label="Rewards sent" value={rewardsSent} />
      </section>

      <PurchaseRecorder
        scannerOn={scannerOn}
        scanError={scanError}
        notice={notice}
        selected={selected}
        purchaseVerified={purchaseVerified}
        billNumber={billNumber}
        billAmount={billAmount}
        busy={busy}
        lookingUp={lookingUp}
        onToggleScanner={onToggleScanner}
        onLookup={onLookup}
        onBillNumberChange={onBillNumberChange}
        onBillAmountChange={onBillAmountChange}
        onPurchaseVerifiedChange={onPurchaseVerifiedChange}
        onRecordPurchase={onRecordPurchase}
      />

      <CustomerProgress
        customers={customers}
        rewardText={rewardText}
        busy={busy}
        selected={selected}
        billNumber={billNumber}
        billAmount={billAmount}
        purchaseVerified={purchaseVerified}
        onRewardTextChange={onRewardTextChange}
        onOpenReward={onOpenReward}
        onMarkRewardSent={onMarkRewardSent}
        onCreatePin={onCreatePin}
        onSelectCustomer={onSelectCustomer}
        onBillNumberChange={onBillNumberChange}
        onBillAmountChange={onBillAmountChange}
        onPurchaseVerifiedChange={onPurchaseVerifiedChange}
        onRecordPurchase={onRecordPurchase}
      />
    </>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
    </div>
  );
}

function PurchaseRecorder({
  scannerOn,
  scanError,
  notice,
  selected,
  purchaseVerified,
  billNumber,
  billAmount,
  busy,
  lookingUp,
  onToggleScanner,
  onLookup,
  onBillNumberChange,
  onBillAmountChange,
  onPurchaseVerifiedChange,
  onRecordPurchase,
}: Pick<
  AdminDashboardProps,
  | "scannerOn"
  | "scanError"
  | "notice"
  | "selected"
  | "purchaseVerified"
  | "billNumber"
  | "billAmount"
  | "busy"
  | "lookingUp"
  | "onToggleScanner"
  | "onLookup"
  | "onBillNumberChange"
  | "onBillAmountChange"
  | "onPurchaseVerifiedChange"
  | "onRecordPurchase"
>) {
  return (
    <section className="mt-7 rounded-2xl border border-line bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Record customer purchase</h2>
          <p className="mt-1 text-sm text-muted">
            Find the customer by ID, membership QR, or mobile number. One paid bill of at least ₹200 counts per calendar day.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleScanner}
          className="rounded-full bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-[0.98]"
        >
          {scannerOn ? "Stop scanner" : "Open QR scanner"}
        </button>
      </div>

      {scannerOn && (
        <div id="epic-qr-reader" className="mt-4 max-w-sm overflow-hidden rounded-xl" />
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <input
          id="manual-qr"
          placeholder="Customer ID, QR, or mobile number"
          disabled={lookingUp}
          className="min-w-0 flex-1 rounded-xl border border-line bg-white p-3 text-sm text-ink disabled:opacity-60"
        />
        <button
          type="button"
          disabled={lookingUp}
          aria-busy={lookingUp}
          onClick={() => {
            const element = document.getElementById("manual-qr") as HTMLInputElement | null;
            if (element) onLookup(element.value);
          }}
          className="inline-flex min-w-36 items-center justify-center gap-2 rounded-xl border-2 border-brand bg-white px-4 py-3 text-sm font-semibold text-brand transition hover:bg-cream disabled:cursor-wait disabled:opacity-70"
        >
          {lookingUp ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand border-t-transparent" />
              Finding…
            </>
          ) : (
            "Find customer"
          )}
        </button>
      </div>

      {scanError && (
        <p role="alert" className="mt-3 rounded-xl border border-brand bg-white p-3 text-sm text-brand">
          {scanError}
        </p>
      )}
      {notice && (
        <p className="mt-3 rounded-xl bg-gold p-3 text-sm font-medium text-ink">{notice}</p>
      )}

      {selected && (
        <SelectedCustomer
          customer={selected}
          billNumber={billNumber}
          billAmount={billAmount}
          purchaseVerified={purchaseVerified}
          busy={busy}
          onBillNumberChange={onBillNumberChange}
          onBillAmountChange={onBillAmountChange}
          onPurchaseVerifiedChange={onPurchaseVerifiedChange}
          onRecordPurchase={onRecordPurchase}
        />
      )}
    </section>
  );
}

function SelectedCustomer({
  customer,
  billNumber,
  billAmount,
  purchaseVerified,
  busy,
  onBillNumberChange,
  onBillAmountChange,
  onPurchaseVerifiedChange,
  onRecordPurchase,
}: {
  customer: Customer;
  billNumber: string;
  billAmount: string;
  purchaseVerified: boolean;
  busy: boolean;
  onBillNumberChange: (value: string) => void;
  onBillAmountChange: (value: string) => void;
  onPurchaseVerifiedChange: (value: boolean) => void;
  onRecordPurchase: () => void;
}) {
  return (
    <div className="mt-5 rounded-2xl bg-cream p-4">
      <h3 className="text-lg font-bold">{customer.name}</h3>
      <p className="text-sm font-medium text-ink">
        Customer ID: {customer.customerCode || "Legacy customer"}
      </p>
      <p className="text-sm text-muted">
        +91 {customer.phone} · {customer.visitCount || 0}/{customer.requiredVisits || 10} purchases completed
      </p>
      {customer.dateOfBirth && (
        <p className="text-sm text-muted">Born {formatDateOfBirth(customer.dateOfBirth)}</p>
      )}

      <PurchaseMeter count={customer.visitCount || 0} required={customer.requiredVisits || 10} barClass="h-3" className="my-3" />

      <PurchaseFields
        billNumber={billNumber}
        billAmount={billAmount}
        purchaseVerified={purchaseVerified}
        busy={busy}
        onBillNumberChange={onBillNumberChange}
        onBillAmountChange={onBillAmountChange}
        onPurchaseVerifiedChange={onPurchaseVerifiedChange}
        onRecordPurchase={onRecordPurchase}
      />
    </div>
  );
}

function PurchaseFields({
  billNumber,
  billAmount,
  purchaseVerified,
  busy,
  onBillNumberChange,
  onBillAmountChange,
  onPurchaseVerifiedChange,
  onRecordPurchase,
}: {
  billNumber: string;
  billAmount: string;
  purchaseVerified: boolean;
  busy: boolean;
  onBillNumberChange: (value: string) => void;
  onBillAmountChange: (value: string) => void;
  onPurchaseVerifiedChange: (value: boolean) => void;
  onRecordPurchase: () => void;
}) {
  return (
    <div>
      <label className="mb-3 block text-sm font-medium">
        Unique bill number
        <input
          value={billNumber}
          onChange={(event) => onBillNumberChange(event.target.value)}
          placeholder="Example: EPIC-1025"
          maxLength={120}
          className="mt-1 w-full rounded-xl border border-line bg-white p-3 text-ink"
        />
      </label>
      <label className="mb-3 block text-sm font-medium">
        Bill amount after discount (₹)
        <input
          inputMode="decimal"
          value={billAmount}
          onChange={(event) => onBillAmountChange(event.target.value)}
          placeholder="250"
          className="mt-1 w-full rounded-xl border border-line bg-white p-3 text-ink"
        />
      </label>

      <label className="flex items-start gap-2 text-sm">
        <input
          type="checkbox"
          checked={purchaseVerified}
          onChange={(event) => onPurchaseVerifiedChange(event.target.checked)}
          className="mt-1"
        />
        I verified that this is a genuine qualifying purchase and the bill number is correct.
      </label>

      <button
        type="button"
        disabled={!purchaseVerified || !billNumber.trim() || !billAmount.trim() || busy}
        onClick={onRecordPurchase}
        className="mt-4 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {busy ? "Recording…" : "Confirm & record purchase"}
      </button>
    </div>
  );
}

function CustomerProgress({
  customers,
  rewardText,
  busy,
  selected,
  billNumber,
  billAmount,
  purchaseVerified,
  onRewardTextChange,
  onOpenReward,
  onMarkRewardSent,
  onCreatePin,
  onSelectCustomer,
  onBillNumberChange,
  onBillAmountChange,
  onPurchaseVerifiedChange,
  onRecordPurchase,
}: Pick<
  AdminDashboardProps,
  | "customers"
  | "rewardText"
  | "busy"
  | "selected"
  | "billNumber"
  | "billAmount"
  | "purchaseVerified"
  | "onRewardTextChange"
  | "onOpenReward"
  | "onMarkRewardSent"
  | "onCreatePin"
  | "onSelectCustomer"
  | "onBillNumberChange"
  | "onBillAmountChange"
  | "onPurchaseVerifiedChange"
  | "onRecordPurchase"
>) {
  return (
    <section className="mt-7">
      <h2 className="text-xl font-bold">Customer progress</h2>
      <p className="mt-1 text-sm text-muted">
        One qualifying visit per customer per calendar day. The same bill cannot be used twice.
      </p>

      <div className="mt-4 space-y-3">
        {customers.map((customer) => (
          <CustomerCard
            key={customer.id}
            customer={customer}
            selected={Boolean(customer.customerCode) && selected?.customerCode === customer.customerCode}
            rewardText={rewardText}
            busy={busy}
            billNumber={billNumber}
            billAmount={billAmount}
            purchaseVerified={purchaseVerified}
            onRewardTextChange={onRewardTextChange}
            onOpenReward={onOpenReward}
            onMarkRewardSent={onMarkRewardSent}
            onCreatePin={onCreatePin}
            onSelect={() => onSelectCustomer(customer)}
            onBillNumberChange={onBillNumberChange}
            onBillAmountChange={onBillAmountChange}
            onPurchaseVerifiedChange={onPurchaseVerifiedChange}
            onRecordPurchase={onRecordPurchase}
          />
        ))}

        {customers.length === 0 && (
          <p className="rounded-xl border border-dashed border-line p-8 text-center text-muted">
            No customers registered yet.
          </p>
        )}
      </div>
    </section>
  );
}

function CustomerCard({
  customer,
  selected,
  rewardText,
  busy,
  billNumber,
  billAmount,
  purchaseVerified,
  onRewardTextChange,
  onOpenReward,
  onMarkRewardSent,
  onCreatePin,
  onSelect,
  onBillNumberChange,
  onBillAmountChange,
  onPurchaseVerifiedChange,
  onRecordPurchase,
}: {
  customer: Customer;
  selected: boolean;
  rewardText: string;
  busy: boolean;
  billNumber: string;
  billAmount: string;
  purchaseVerified: boolean;
  onRewardTextChange: (value: string) => void;
  onOpenReward: (customer: Customer) => void;
  onMarkRewardSent: (customer: Customer) => void;
  onCreatePin: (customer: Customer) => void;
  onSelect: () => void;
  onBillNumberChange: (value: string) => void;
  onBillAmountChange: (value: string) => void;
  onPurchaseVerifiedChange: (value: boolean) => void;
  onRecordPurchase: () => void;
}) {
  const unlocked = customer.rewardStatus === "unlocked";

  return (
    <article
      id={customer.customerCode ? `customer-${customer.customerCode}` : undefined}
      className={`rounded-2xl border bg-white p-5 shadow-sm ${selected ? "border-brand" : "border-line"}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-bold">{customer.name}</h3>
          <p className="text-sm font-medium text-ink">
            {customer.customerCode || "Legacy customer"}
          </p>
          <p className="text-sm text-muted">+91 {customer.phone}</p>
          {customer.dateOfBirth && (
            <p className="text-sm text-muted">Born {formatDateOfBirth(customer.dateOfBirth)}</p>
          )}
          <p className="text-sm font-semibold text-ink">
            Login PIN: {customer.loginPin || "Not created yet"}
          </p>
          {!customer.loginPin && customer.customerCode && (
            <button
              type="button"
              disabled={busy}
              onClick={() => onCreatePin(customer)}
              className="mt-2 rounded-xl border border-line bg-white px-3 py-2 text-xs font-semibold text-muted"
            >
              Create PIN to share
            </button>
          )}
        </div>

        <div className="flex flex-col items-end gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              unlocked ? "bg-gold text-ink" : "bg-cream text-muted"
            }`}
          >
            {unlocked ? "Reward unlocked" : `${customer.visitCount || 0}/${customer.requiredVisits || 10} purchases`}
          </span>
          {customer.customerCode && (
            <button
              type="button"
              onClick={onSelect}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition active:scale-[0.98] ${
                selected ? "bg-brand text-white" : "border-2 border-brand bg-white text-brand hover:bg-cream"
              }`}
            >
              {selected ? "Selected" : "Select"}
            </button>
          )}
        </div>
      </div>

      <PurchaseMeter count={customer.visitCount || 0} required={customer.requiredVisits || 10} barClass="h-2" className="mt-3" />

      {selected && (
        <div className="mt-4 rounded-2xl bg-cream p-4">
          <p className="mb-3 text-sm font-semibold text-ink">Enter this purchase</p>
          <PurchaseFields
            billNumber={billNumber}
            billAmount={billAmount}
            purchaseVerified={purchaseVerified}
            busy={busy}
            onBillNumberChange={onBillNumberChange}
            onBillAmountChange={onBillAmountChange}
            onPurchaseVerifiedChange={onPurchaseVerifiedChange}
            onRecordPurchase={onRecordPurchase}
          />
        </div>
      )}

      {unlocked && (
        <div className="mt-4 space-y-2">
          <textarea
            value={rewardText}
            onChange={(event) => onRewardTextChange(event.target.value)}
            className="w-full rounded-xl border border-line bg-white p-3 text-sm text-ink"
            rows={3}
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onOpenReward(customer)}
              className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-95 active:scale-[0.98]"
            >
              Open WhatsApp reward
            </button>
                        </div>
                        <p className="text-xs text-muted">
                          The customer opens a separate redemption QR. Confirm it in Reward redemption. Visit counts cannot be edited here.
                        </p>
        </div>
      )}
    </article>
  );
}

function PurchaseMeter({
  count,
  required,
  barClass,
  className,
}: {
  count: number;
  required: number;
  barClass: string;
  className: string;
}) {
  const steps = Math.max(1, required);
  return (
    <div className={`${className} flex gap-1`}>
      {Array.from({ length: steps }, (_, index) => index + 1).map((step) => (
        <div
          key={step}
          className={`${barClass} flex-1 rounded-full ${
            step <= count ? "bg-gold" : "bg-line"
          }`}
        />
      ))}
    </div>
  );
}
