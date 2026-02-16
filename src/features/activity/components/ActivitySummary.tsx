'use client';

interface Props {
  distance: number;
  duration: number;
  steps: number;
  type: string;
  onSave: () => void;
  onCancel: () => void;
}

export default function ActivitySummary({
  distance,
  duration,
  steps,
  type,
  onSave,
  onCancel,
}: Props) {
  const mins = Math.floor(duration / 60);
  const secs = duration % 60;

  return (
    <div className="activity-card p-8 text-center">
      <h1 className="mb-6 text-2xl font-bold">Activity Summary</h1>

      <div className="space-y-3 text-lg">
        <p>
          <b>Activity:</b> {type}
        </p>
        <p>
          <b>Distance:</b> {distance.toFixed(2)} km
        </p>
        <p>
          <b>Duration:</b> {mins}:{secs.toString().padStart(2, '0')}
        </p>
        <p>
          <b>Steps:</b> {steps}
        </p>
      </div>

      <div className="mt-8 flex justify-center gap-4">
        <button onClick={onCancel} className="btn-stop">
          Discard
        </button>
        <button onClick={onSave} className="btn-start">
          Save Activity
        </button>
      </div>
    </div>
  );
}
