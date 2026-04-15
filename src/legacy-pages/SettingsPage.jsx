import { useEffect, useState } from "react";
import Button from "../components/Button";
import Card from "../components/Card";

export default function SettingsPage({ data, isLoading }) {
  const [form, setForm] = useState({
    whatsappTemplate: "",
    delayMinutes: 5,
    autoCancel: false,
  });

  useEffect(() => {
    if (data.settings) {
      setForm(data.settings);
    }
  }, [data.settings]);

  if (isLoading) {
    return <p className="text-sm text-gray-500">???? ????? ?????????...</p>;
  }

  return (
    <Card title="??????? WhatsApp ? COD">
      <div className="space-y-4">
        <label className="block space-y-2">
          <span className="text-sm font-semibold">????? ??????</span>
          <textarea
            rows={4}
            value={form.whatsappTemplate}
            onChange={(e) => setForm((prev) => ({ ...prev, whatsappTemplate: e.target.value }))}
            className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold">??? ??????? ??? ????? ??????? (????????)</span>
          <input
            type="number"
            min="1"
            value={form.delayMinutes}
            onChange={(e) => setForm((prev) => ({ ...prev, delayMinutes: Number(e.target.value) }))}
            className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 dark:border-gray-700 dark:bg-gray-800"
          />
        </label>

        <label className="flex items-center justify-between rounded-xl border border-gray-200 p-3 dark:border-gray-700">
          <span className="text-sm font-semibold">??????? ???????? ?????? ????? ??? ??????</span>
          <button
            type="button"
            onClick={() => setForm((prev) => ({ ...prev, autoCancel: !prev.autoCancel }))}
            className={`relative h-7 w-12 rounded-full transition ${form.autoCancel ? "bg-emerald-600" : "bg-gray-300 dark:bg-gray-600"}`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
                form.autoCancel ? "right-1" : "right-6"
              }`}
            />
          </button>
        </label>

        <Button>??? ?????????</Button>
      </div>
    </Card>
  );
}
