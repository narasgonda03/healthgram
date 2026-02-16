'use client';

import { useState, useRef } from 'react';
import { Play, Pause, Square, Timer, Footprints, MapPin } from 'lucide-react';
import { calculateDistance } from '../utils/distance';
import { saveActivity } from '../services/activity.service';
import ActivitySummary from './ActivitySummary';

export default function ActivityTracker({ type }: { type: string }) {
  const [tracking, setTracking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [distance, setDistance] = useState(0);
  const [time, setTime] = useState(0);
  const [steps, setSteps] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const prevLocation = useRef<{ lat: number; lng: number } | null>(null);
  const watchId = useRef<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isPausedRef = useRef(false);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  /* START TRACKING */
  function startTracking() {
    setTracking(true);
    setPaused(false);
    isPausedRef.current = false;

    timerRef.current = setInterval(() => {
      if (!isPausedRef.current) setTime((t) => t + 1);
    }, 1000);

    watchId.current = navigator.geolocation.watchPosition(
      (position) => {
        if (isPausedRef.current) return;

        const { latitude, longitude, accuracy } = position.coords;
        if (accuracy > 30) return;

        if (prevLocation.current) {
          const dist = calculateDistance(
            prevLocation.current.lat,
            prevLocation.current.lng,
            latitude,
            longitude
          );

          if (dist > 0.01) {
            setDistance((d) => d + dist);
            setSteps((s) => s + Math.floor(dist * 1312));
            prevLocation.current = { lat: latitude, lng: longitude };
          }
        } else {
          prevLocation.current = { lat: latitude, lng: longitude };
        }
      },
      (err) => console.error(err),
      { enableHighAccuracy: true }
    );
  }

  /* PAUSE / RESUME */
  function togglePause() {
    const nextState = !paused;
    setPaused(nextState);
    isPausedRef.current = nextState;
  }

  /* STOP → OPEN SUMMARY */
  function handleStop() {
    if (watchId.current !== null)
      navigator.geolocation.clearWatch(watchId.current);

    if (timerRef.current) clearInterval(timerRef.current);

    setTracking(false);
    setPaused(false);
    setShowSummary(true);
  }

  /* SAVE ACTIVITY */
  async function handleSaveActivity() {
    const activityData = {
      type,
      distance: parseFloat(distance.toFixed(2)),
      duration: time,
      steps,
      isPost: true,
      content: `Completed a ${distance.toFixed(2)} km ${type} session!`,
    };

    try {
      await saveActivity(activityData);
      alert('Activity Saved Successfully!');
    } catch (err) {
      console.error(err);
    }

    // reset tracker
    setDistance(0);
    setTime(0);
    setSteps(0);
    prevLocation.current = null;
    setShowSummary(false);
  }

  /* SHOW SUMMARY SCREEN */
  if (showSummary) {
    return (
      <ActivitySummary
        distance={distance}
        duration={time}
        steps={steps}
        type={type}
        onSave={handleSaveActivity}
        onCancel={() => setShowSummary(false)}
      />
    );
  }

  /* MAIN TRACKER UI */
  return (
    <div className="activity-card mx-auto mb-8 max-w-[380px]">
      <div className="activity-header-gradient">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1">
          <MapPin size={14} />
          <span className="text-xs font-bold">{type}</span>
        </div>
        <h2 className="text-6xl font-bold">{distance.toFixed(2)}</h2>
        <p>Kilometers</p>
      </div>

      <div className="p-8">
        <div className="mb-10 grid grid-cols-2 gap-4">
          <div className="stat-box-blue">
            <Timer size={22} />
            <p>{formatTime(time)}</p>
            <small>Duration</small>
          </div>

          <div className="stat-box-emerald">
            <Footprints size={22} />
            <p>{steps}</p>
            <small>Steps</small>
          </div>
        </div>

        {!tracking ? (
          <button onClick={startTracking} className="btn-start">
            <Play size={18} /> START ACTIVITY
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={togglePause}
              className={paused ? 'btn-resume' : 'btn-pause'}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
              {paused ? 'RESUME' : 'PAUSE'}
            </button>

            <button onClick={handleStop} className="btn-stop">
              <Square size={16} /> STOP
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
