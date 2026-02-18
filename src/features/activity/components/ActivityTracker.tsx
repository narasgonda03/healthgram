'use client';

import { useState, useRef, useEffect } from 'react';
import {
  PlayIcon,
  PauseIcon,
  SquareIcon,
  Timer,
  Footprints,
} from 'lucide-react';
import { calculateDistance } from '../utils/distance';
import LiveLocationMap from '@/components/map/LiveLocationMap';

interface Props {
  type: string;
  onFinish: (data: any) => void;
}

export default function ActivityTracker({ type, onFinish }: Props) {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [distance, setDistance] = useState(0);
  const [steps, setSteps] = useState(0);
  const [time, setTime] = useState(0);

  const [currentPosition, setCurrentPosition] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [path, setPath] = useState<{ lat: number; lng: number }[]>([]);

  const watchRef = useRef<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const lastPositionRef = useRef<GeolocationPosition | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (watchRef.current) navigator.geolocation.clearWatch(watchRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      if (startTimeRef.current) {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
        setTime(elapsed);
      }
    }, 1000);
  };

  const startGPS = () => {
    watchRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const newPoint = { lat, lng };

        setCurrentPosition(newPoint);
        setPath((prev) => [...prev, newPoint]);

        if (lastPositionRef.current) {
          const dist = calculateDistance(
            lastPositionRef.current.coords.latitude,
            lastPositionRef.current.coords.longitude,
            lat,
            lng
          );

          if (dist < 0.005) return;

          setDistance((d) => d + dist);
          setSteps((s) => s + Math.floor((dist * 1000) / 0.75));
        }

        lastPositionRef.current = position;
      },
      () => {},
      { enableHighAccuracy: true }
    );
  };

  const startActivity = () => {
    setIsRunning(true);
    setIsPaused(false);
    setDistance(0);
    setSteps(0);
    setTime(0);
    setPath([]);
    lastPositionRef.current = null;

    startTimeRef.current = Date.now();

    startTimer();
    startGPS();
  };

  const pauseActivity = () => {
    setIsPaused(true);
    if (watchRef.current) navigator.geolocation.clearWatch(watchRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const resumeActivity = () => {
    setIsPaused(false);
    if (startTimeRef.current) {
      startTimeRef.current = Date.now() - time * 1000;
    }
    startTimer();
    startGPS();
  };

  const stopActivity = () => {
    if (watchRef.current) navigator.geolocation.clearWatch(watchRef.current);
    if (timerRef.current) clearInterval(timerRef.current);

    let finalTime = time;
    if (startTimeRef.current) {
      finalTime = Math.floor((Date.now() - startTimeRef.current) / 1000);
    }

    const calories = Math.floor(distance * 60);

    onFinish({
      steps,
      distance,
      time: finalTime,
      calories,
      path,
      currentPosition,
      type,
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <div className="pt-6 text-center">
        <h1 className="text-4xl font-bold">{distance.toFixed(2)} km</h1>
        <p className="text-gray-500">{type}</p>
      </div>

      <div className="px-4 py-4">
        <LiveLocationMap currentPosition={currentPosition} path={path} />
      </div>

      <div className="grid grid-cols-2 gap-5 px-6">
        <div className="rounded-2xl bg-gray-100 p-5 text-center">
          <Timer className="mx-auto mb-2" />
          <p className="text-2xl font-bold">{time}s</p>
          <p>Time</p>
        </div>

        <div className="rounded-2xl bg-gray-100 p-5 text-center">
          <Footprints className="mx-auto mb-2" />
          <p className="text-2xl font-bold">{steps}</p>
          <p>Steps</p>
        </div>
      </div>

      <div className="flex justify-center gap-4 py-10">
        {!isRunning && (
          <button
            onClick={startActivity}
            className="flex items-center gap-2 rounded-full bg-green-500 px-8 py-3 text-white"
          >
            <PlayIcon /> Start
          </button>
        )}

        {isRunning && !isPaused && (
          <button
            onClick={pauseActivity}
            className="flex items-center gap-2 rounded-full bg-yellow-500 px-8 py-3 text-white"
          >
            <PauseIcon /> Pause
          </button>
        )}

        {isRunning && isPaused && (
          <button
            onClick={resumeActivity}
            className="flex items-center gap-2 rounded-full bg-blue-500 px-8 py-3 text-white"
          >
            <PlayIcon /> Resume
          </button>
        )}

        {isRunning && (
          <button
            onClick={stopActivity}
            className="flex items-center gap-2 rounded-full bg-red-500 px-8 py-3 text-white"
          >
            <SquareIcon /> Stop
          </button>
        )}
      </div>
    </div>
  );
}
