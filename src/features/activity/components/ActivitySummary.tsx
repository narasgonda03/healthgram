'use client';

interface Props {
  steps: number;
  calories: number;
  onClose: () => void;
}

export default function ActivitySummary({ steps, calories, onClose }: Props) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60">
      <div className="w-[320px] rounded-3xl bg-white p-8 text-center">
        <h1 className="mb-4 text-2xl font-bold">🎉 Congratulations!</h1>
        <p className="mb-2 text-lg">
          You walked <b>{steps}</b> steps
        </p>
        <p className="mb-6 text-lg">
          Calories burned 🔥 <b>{calories}</b>
        </p>

        <button
          onClick={onClose}
          className="rounded-full bg-green-500 px-6 py-3 text-white"
        >
          Done
        </button>
      </div>
    </div>
  );
}
