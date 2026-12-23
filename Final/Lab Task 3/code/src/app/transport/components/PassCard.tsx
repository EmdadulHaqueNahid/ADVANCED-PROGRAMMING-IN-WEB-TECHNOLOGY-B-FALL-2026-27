import { FEE_PER_MONTH, type Application } from "../validate";

type PassCardProps = Application & { onReset: () => void };

export default function PassCard({
  fullName,
  studentId,
  route,
  slot,
  months,
  onReset,
}: PassCardProps) {
  const total = FEE_PER_MONTH * months;

  return (
    <div className="w-full max-w-md rounded-xl border-t-8 border-green-500 bg-white p-6 text-gray-900 shadow-lg">
      <h2 className="mb-4 text-2xl font-bold text-green-700">Transport Pass Confirmed</h2>

      <div className="space-y-2">
        <p><span className="font-semibold">Name:</span> {fullName}</p>
        <p><span className="font-semibold">Student ID:</span> {studentId}</p>
        <p><span className="font-semibold">Route:</span> {route}</p>
        <p><span className="font-semibold">Pickup slot:</span> {slot}</p>
        <p><span className="font-semibold">Months:</span> {months}</p>
      </div>

      <p className="mt-4 border-t border-gray-200 pt-4 text-2xl font-bold">
        Total fee: {total} Tk
      </p>
      <p className="text-sm text-gray-500">
        {FEE_PER_MONTH} Tk x {months} {months === 1 ? "month" : "months"}
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 w-full rounded-md bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}