'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { ChevronDown } from 'lucide-react';
import { useCreateActivity } from '@/hooks/createPost/createPost.action';
import { CreateActivityPayload } from '@/lib/services/createPost.service';

type TagOption = {
  id: string;
  label: string;
};

const tags: TagOption[] = [
  { id: 'commute', label: 'Commute' },
  { id: 'treadmill', label: 'Treadmill' },
];

const visibilityMap: Record<string, 'public' | 'followers' | 'private'> = {
  Everyone: 'public',
  Followers: 'followers',
  'Only You': 'private',
} as const;

const sportCategoryMap = {
  Run: 1,
  Ride: 2,
  Walk: 3,
};

export default function CreatePostForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('Everyone');
  const { mutate: createActivity, isPending } = useCreateActivity();

  const options = [
    {
      label: 'Everyone',
      description:
        'Anyone on Strava can view this activity. This activity will be visible on segment and challenge leaderboards, and other Strava features.',
    },
    {
      label: 'Followers',
      description:
        "Only your followers will be able to access this activity's details. This activity will not appear on segment or challenge leaderboards, but may still count toward some challenge goals.",
    },
    {
      label: 'Only You',
      description:
        "This activity is private. Only you can view it. It won't show up on leaderboards or elsewhere on Strava, including group activities or Flybys.",
    },
  ];

  const selectedOption = options.find((opt) => opt.label === selected);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const hours = parseInt(formData.get('hr') as string) || 0;
    const minutes = parseInt(formData.get('min') as string) || 0;
    const seconds = parseInt(formData.get('sec') as string) || 0;
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;
    const date = formData.get('date') as string;
    const time = formData.get('time') as string;
    const formattedDate = new Date(date)
      .toLocaleDateString('en-GB')
      .split('/')
      .join('-');
    const sport = formData.get('sport') as string;
    const activityCategory =
      sportCategoryMap[sport as keyof typeof sportCategoryMap] || 1;
    const isValidVisibilityType = (
      type: string
    ): type is 'public' | 'followers' | 'private' => {
      return ['public', 'followers', 'private'].includes(type);
    };
    const visibilityType = visibilityMap[selected];
    if (!isValidVisibilityType(visibilityType)) {
      console.error('Invalid visibility type');
      return;
    }

    const steps = parseInt(formData.get('steps') as string) || 0;

    const payload: CreateActivityPayload = {
      activityCategory,
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      visibilityType,
      distance: parseFloat(formData.get('distance') as string) || 0,
      steps,
      startTime: time,
      endTime: calculateEndTime(time, totalSeconds),
      date: formattedDate,
      pincode: '411057',
      locality: 'Pune',
      state: 'Maharashtra',
      caloriesBurned: 0,
      duration: totalSeconds,
      elevation: parseFloat(formData.get('elevation') as string) || 0,
      typeOfRun: formData.get('typeOfRun') as string,
      tags: [formData.get('tag') as string].filter(Boolean),
      perceivedEffort: parseInt(formData.get('perceivedEffort') as string) || 0,
    };

    try {
      await createActivity(payload);
    } catch (error) {
      console.error('Failed to create activity:', error);
    }
  };

  const calculateEndTime = (
    startTime: string,
    durationSeconds: number
  ): string => {
    const [hours, minutes] = startTime.split(':').map(Number);
    const totalMinutes =
      hours * 60 + minutes + Math.floor(durationSeconds / 60);
    const endHours = Math.floor(totalMinutes / 60) % 24;
    const endMinutes = totalMinutes % 60;
    return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mx-auto w-4/5 p-6">
        <h1 className="mb-6 text-3xl font-bold">Upload Post</h1>
        <div className="mb-2 grid grid-cols-1 gap-2 md:grid-cols-4">
          <div>
            <label className="block py-1 text-xs">Distance</label>
            <div className="flex flex-auto">
              <Input
                type="text"
                name="distance"
                className="rounded-l border px-3 py-2 text-xs"
                placeholder="Distance"
              />
              <select
                name="distanceUnit"
                className="rounded-r border border-l-0 px-2 py-2 text-xs"
                defaultValue="kilometers"
              >
                <option>kilometers</option>
                <option>miles</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block py-1 text-xs">Duration</label>
            <div className="flex border border-gray-300 text-center">
              <div className="flex items-center border-r border-gray-300 px-3">
                <input
                  type="text"
                  name="hr"
                  className="w-full text-center outline-none"
                  placeholder="00"
                  defaultValue="01"
                />
                <span className="ml-1 text-xs text-gray-400">hr</span>
              </div>
              <div className="flex items-center border-r border-gray-300 px-3">
                <input
                  type="text"
                  name="min"
                  className="w-full text-center outline-none"
                  placeholder="00"
                  defaultValue="00"
                />
                <span className="text-xs text-gray-400">min</span>
              </div>
              <div className="flex items-center px-3 py-1">
                <input
                  type="text"
                  name="sec"
                  className="w-full text-center outline-none"
                  placeholder="00"
                  defaultValue="00"
                />
                <span className="ml-1 text-xs text-gray-400">s</span>
              </div>
            </div>
          </div>
          <div>
            <label className="block px-4 py-1 text-xs">Elevation</label>
            <div className="flex flex-auto px-4">
              <input
                type="text"
                name="elevation"
                className="rounded-l border px-4 py-2 text-xs"
                placeholder="Elevation"
              />
              <select
                name="elevationUnit"
                className="rounded-r border border-l-0 px-4 py-2 text-xs"
                defaultValue="meters"
              >
                <option>meters</option>
                <option>feet</option>
              </select>
            </div>
          </div>
          <div className="px-4">
            <label className="block px-4 py-1 text-xs">Steps</label>
            <div className="flex flex-auto px-4">
              <input
                type="number"
                name="steps"
                className="w-full rounded border px-4 py-2 text-xs"
                placeholder="Number of steps"
                min="0"
              />
            </div>
          </div>
        </div>
        <hr className="my-6 bg-black" />
        <div className="mb-4 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <label className="block text-xs">Sport</label>
            <select
              name="sport"
              className="w-full rounded border px-1 py-2 text-sm"
              defaultValue="Run"
            >
              <option>Run</option>
              <option>Ride</option>
              <option>Walk</option>
            </select>
          </div>

          <div className="">
            <label className="block text-xs">Date & Time</label>
            <div className="flex w-fit overflow-hidden border border-gray-300">
              <input
                type="date"
                name="date"
                className="border-r border-gray-300 px-1 py-1 outline-none"
              />
              <input
                type="time"
                name="time"
                className="px-1 py-1 outline-none"
              />
            </div>
          </div>
        </div>
        <div className="mb-4">
          <label className="ttext-xs block">Title</label>
          <div className="grid md:grid-cols-2">
            <input
              type="text"
              name="title"
              placeholder="Lunch Run"
              className="w-full rounded border px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="block text-xs">Description</label>
          <textarea
            name="description"
            placeholder="How'd it go? Share more about your activity and use @ to tag someone."
            className="h-28 w-1/2 rounded border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <hr className="my-6" />
        <div className="flex">
          <div className="w-2/4">
            <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs">Type of Run</label>
                <select
                  className="w-full rounded border px-3 py-2 text-sm"
                  name="typeOfRun"
                  defaultValue=""
                >
                  <option value=""></option>
                  <option value="race">Race</option>
                  <option value="long">Long</option>
                  <option value="tempo">Tempo</option>
                </select>
              </div>

              <div>
                <h2 className="mb-1 block text-xs">Tags</h2>
                <div className="flex gap-4">
                  {tags.map((tag) => (
                    <label
                      key={tag.id}
                      className="flex cursor-pointer items-center gap-2 rounded-md border border-gray-500 px-2 py-2 text-xs"
                      style={{
                        clipPath:
                          'polygon(10% 0, 100% 10, 100% 100%, 10% 100%, 0 50%)',
                      }}
                    >
                      <input
                        type="radio"
                        name="tag"
                        value={tag.id}
                        className="form-radio text-blue-600"
                      />
                      {tag.label}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="mr-4 grid grid-cols-1 gap-2">
              <div className="w-full">
                <label className="mb-1 text-xs">Private Notes</label>
                <textarea
                  name="notes"
                  placeholder="Jot down private notes here. Only you can see these."
                  rows={5}
                  className="w-full rounded border px-3 py-2 text-sm"
                />
              </div>

              <div className="w-full rounded-md border bg-white p-4 shadow">
                <h3 className="mb-2 text-sm">Privacy Controls</h3>
                <p className="text-xs">WHO CAN SEE?</p>

                {/* Selected option (always visible) */}
                <div
                  className="mt-2 flex cursor-pointer items-center justify-between"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <div>
                    <p className="text-xs font-semibold">
                      {selectedOption?.label}
                    </p>
                    <p className="text-xs text-gray-500">
                      {selectedOption?.description}
                    </p>
                  </div>
                  <ChevronDown
                    className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </div>

                {/* Dropdown options (excluding selected one) */}
                {isOpen && (
                  <div className="mt-3 space-y-3">
                    {options
                      .filter((opt) => opt.label !== selected)
                      .map((opt) => (
                        <div
                          key={opt.label}
                          className="cursor-pointer border-t-2 pt-2"
                          onClick={() => {
                            setSelected(opt.label);
                            setIsOpen(false);
                          }}
                        >
                          <p className="text-xs font-semibold">{opt.label}</p>
                          <p className="text-xs text-gray-500">
                            {opt.description}
                          </p>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="mx-auto w-2/4 max-w-4xl p-2">
            <div className="mb-6">
              <label htmlFor="shoes" className="block text-xs text-gray-700">
                Shoes
              </label>
              <div className="flex items-center space-x-2">
                <select
                  id="shoes"
                  name="shoes"
                  className="mt-1 block w-60 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
                >
                  <option className="text-sm">No Shoes</option>
                </select>
                <button className="text-sm text-blue-600 hover:underline">
                  + New Shoes
                </button>
              </div>
            </div>
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <label className="block text-xs text-gray-700">
                  Perceived Exertion
                  <span className="cursor-pointer px-3 text-xs text-gray-400">
                    ⓘ
                  </span>
                </label>
              </div>
              <div className="flex">
                <div className="mr-4 mt-7 w-2/4">
                  <p className="mb-3 text-sm font-semibold text-gray-600">
                    How did that activity feel?
                  </p>
                  <div className="mt-6">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      name="perceivedEffort"
                      className="h-1 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
                    />
                    <div className="mt-2 flex justify-between text-xs text-gray-500">
                      <span>Easy</span>
                      <span>Moderate</span>
                      <span>Max Effort</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 w-2/4 rounded-md bg-gray-100 p-4 text-xs text-gray-700">
                  <strong className="mb-1 block font-semibold">
                    What Is Perceived Exertion?
                  </strong>
                  <p>
                    Perceived Exertion is how hard your workout felt overall.
                    Add it to your activities to track how your body is
                    responding to your training. Perceived Exertion can also be
                    used in place of heart rate data with subscription features,
                    so you can better understand how your fitness is trending
                    over time.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs text-gray-700">
                  Hidden Details
                  <span className="cursor-pointer px-2 text-xs text-gray-400">
                    ⓘ
                  </span>
                </label>
              </div>
              <div className="mt-3 space-y-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="hiddenDetailsStartTime"
                    className="form-checkbox h-4 w-4 text-blue-600"
                  />
                  <span className="text-sm text-gray-700">Start Time</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="hiddenDetailsCalories"
                    className="form-checkbox h-4 w-4 text-blue-600"
                  />
                  <span className="text-sm text-gray-700">Calories</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="hiddenDetailsPace"
                    className="form-checkbox h-4 w-4 text-blue-600"
                  />
                  <span className="text-sm text-gray-700">Pace</span>
                </label>
              </div>
            </div>
          </div>
        </div>
        <hr className="my-6" />
        <div className="max-2xl flex gap-4 pt-4">
          <button
            type="submit"
            className="rounded bg-blue-700 px-5 py-2 text-white disabled:opacity-50"
            disabled={isPending}
          >
            {isPending ? 'Creating...' : 'Create'}
          </button>
          <button type="button" className="font-medium text-blue-600">
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
