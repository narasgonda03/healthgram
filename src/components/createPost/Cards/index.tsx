'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { ChevronDown } from 'lucide-react';
import { useCreateActivity } from '@/hooks/createPost/createPost.action';
import { CreateActivityPayload } from '@/lib/services/createPost.service';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  createActivitySchema,
  CreateActivityFormValues,
} from '@/lib/validators/createActivity.schema';

const visibilityMap: Record<string, 'public' | 'followers' | 'private'> = {
  Everyone: 'public',
  Followers: 'followers',
  'Only You': 'private',
} as const;

const sportCategoryMap = {
  Run: 1,
  Ride: 2,
  Walk: 3,
  Swimming: 4,
};

export default function CreatePostForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('Everyone');
  const { mutate: createActivity, isPending } = useCreateActivity({
    onSuccess: () => {
      reset();
      setSelected('Everyone');
      setIsOpen(false);
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateActivityFormValues>({
    resolver: zodResolver(createActivitySchema),
    defaultValues: {
      hr: 0,
      min: 0,
      sec: 0,
    },
  });

  const onSubmit = (values: CreateActivityFormValues) => {
    const hours = values.hr ?? 0;
    const minutes = values.min ?? 0;
    const seconds = values.sec ?? 0;
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;

    const formattedDate = new Date(values.date)
      .toLocaleDateString('en-GB')
      .split('/')
      .join('-');

    const activityCategory = sportCategoryMap[values.sport];
    const visibilityType = visibilityMap[selected];

    const payload: CreateActivityPayload = {
      activityCategory,
      title: values.title,
      description: values.description ?? '',
      visibilityType,
      distance: values.distance,
      steps: values.steps,
      imageLink: values.imageLink || undefined,
      videoLink: values.videoLink || undefined,
      startTime: values.time,
      endTime: calculateEndTime(values.time, totalSeconds),
      date: formattedDate,
      pincode: values.pincode,
      locality: values.locality,
      state: values.state,
      caloriesBurned: values.caloriesBurned,
      activityRoute: {},
    };

    createActivity(payload);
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
    return `${endHours.toString().padStart(2, '0')}:${endMinutes
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mx-auto w-4/5 p-6">
        <h1 className="mb-6 text-3xl font-bold">Upload Activity</h1>

        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-xs">Distance (km)</label>
            <Input
              type="number"
              step="any"
              {...register('distance', { valueAsNumber: true })}
            />
            {errors.distance && (
              <p className="text-xs text-red-500">{errors.distance.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs">Duration</label>
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="hh"
                {...register('hr', { valueAsNumber: true })}
              />
              <Input
                type="number"
                placeholder="mm"
                {...register('min', { valueAsNumber: true })}
              />
              <Input
                type="number"
                placeholder="ss"
                {...register('sec', { valueAsNumber: true })}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs">Steps</label>
            <Input
              type="number"
              {...register('steps', { valueAsNumber: true })}
            />
            {errors.steps && (
              <p className="text-xs text-red-500">{errors.steps.message}</p>
            )}
          </div>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-xs">Sport</label>
            <select
              {...register('sport')}
              className="w-full rounded border px-2 py-1"
            >
              <option value="Run">Run</option>
              <option value="Ride">Ride</option>
              <option value="Walk">Walk</option>
              <option value="Swimming">Swimming</option>
            </select>
          </div>
          <div>
            <label className="block text-xs">Date & Time</label>
            <div className="flex gap-2">
              <Input type="date" {...register('date')} />
              <Input type="time" {...register('time')} />
            </div>
            {(errors.date || errors.time) && (
              <p className="text-xs text-red-500">
                {errors.date?.message || errors.time?.message}
              </p>
            )}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-xs">Title</label>
          <Input type="text" {...register('title')} />
          {errors.title && (
            <p className="text-xs text-red-500">{errors.title.message}</p>
          )}
        </div>
        <div className="mb-4">
          <label className="block text-xs">Description</label>
          <textarea
            {...register('description')}
            placeholder="How did it go?"
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-xs">Image Link</label>
            <Input type="text" {...register('imageLink')} />
            {errors.imageLink && (
              <p className="text-xs text-red-500">{errors.imageLink.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs">Video Link</label>
            <Input type="text" {...register('videoLink')} />
            {errors.videoLink && (
              <p className="text-xs text-red-500">{errors.videoLink.message}</p>
            )}
          </div>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-xs">Pincode</label>
            <Input type="text" {...register('pincode')} />
            {errors.pincode && (
              <p className="text-xs text-red-500">{errors.pincode.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs">Locality</label>
            <Input type="text" {...register('locality')} />
            {errors.locality && (
              <p className="text-xs text-red-500">{errors.locality.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs">State</label>
            <Input type="text" {...register('state')} />
            {errors.state && (
              <p className="text-xs text-red-500">{errors.state.message}</p>
            )}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-xs">Calories Burned</label>
          <Input
            type="number"
            {...register('caloriesBurned', { valueAsNumber: true })}
          />
          {errors.caloriesBurned && (
            <p className="text-xs text-red-500">
              {errors.caloriesBurned.message}
            </p>
          )}
        </div>

        <div className="mb-6 rounded-md border p-4">
          <h3 className="mb-2 text-sm">Privacy Controls</h3>
          <div
            className="flex cursor-pointer items-center justify-between"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div>
              <p className="text-xs font-semibold">{selected}</p>
            </div>
            <ChevronDown
              className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </div>
          {isOpen && (
            <div className="mt-3 space-y-2">
              {Object.keys(visibilityMap)
                .filter((label) => label !== selected)
                .map((label) => (
                  <div
                    key={label}
                    className="cursor-pointer border-t pt-2"
                    onClick={() => {
                      setSelected(label);
                      setIsOpen(false);
                    }}
                  >
                    <p className="text-xs font-semibold">{label}</p>
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="flex gap-4">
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
