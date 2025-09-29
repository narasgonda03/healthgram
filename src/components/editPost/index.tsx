'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { AlertTriangle, ChevronDown } from 'lucide-react';
import { useUpdateActivity } from '@/hooks/activity/useUpdateActivityDetails';
import { useActivityDetails } from '@/hooks/activity/useActivityDetails';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  updateActivitySchema,
  UpdateActivityFormValues,
} from '@/lib/validators/createActivity.schema';
import { useRouter, useParams } from 'next/navigation';
import { isActivityEditable } from '@/lib/utils/activityUtils';

const visibilityMap: Record<string, 'public' | 'followers' | 'private'> = {
  Everyone: 'public',
  Followers: 'followers',
  'Only You': 'private',
} as const;

const reverseVisibilityMap = {
  public: 'Everyone',
  followers: 'Followers',
  private: 'Only You',
} as const;

const sportCategoryMap = {
  Run: 1,
  Ride: 2,
  Walk: 3,
  Swimming: 4,
} as const;

const reverseSportCategoryMap = {
  1: 'Run',
  2: 'Ride',
  3: 'Walk',
  4: 'Swimming',
} as const;

const categoryTitleToSportMap: Record<
  string,
  'Run' | 'Ride' | 'Walk' | 'Swimming'
> = {
  Cycling: 'Ride',
  Running: 'Run',
  Walking: 'Walk',
  Swimming: 'Swimming',
  Run: 'Run',
  Ride: 'Ride',
  Walk: 'Walk',
};

interface EditPostFormProps {
  onCancel?: () => void;
  onSuccess?: () => void;
}

export default function EditPostForm({
  onCancel,
  onSuccess,
}: EditPostFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('Everyone');
  const router = useRouter();
  const params = useParams();

  // Get activityId from URL params
  const activityId = params.id as string;

  const {
    data: activityData,
    isLoading: isLoadingActivity,
    error,
  } = useActivityDetails(activityId);
  const { mutate: updateActivity, isPending } = useUpdateActivity();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<UpdateActivityFormValues>({
    resolver: zodResolver(updateActivitySchema),
    defaultValues: {
      id: activityId,
      hr: 0,
      min: 0,
      sec: 0,
      distance: 0,
      steps: 0,
      caloriesBurned: 0,
      title: '',
      description: '',
      sport: 'Run',
      date: '',
      time: '',
      pincode: '',
      locality: '',
      state: '',
      imageLink: '',
      videoLink: '',
    },
  });

  // Check if activity is editable (within 24 hours)
  const isEditable = useMemo(() => {
    if (!activityData?.updatedAt) {
      console.log('No updatedAt found, assuming not editable');
      return false;
    }

    const editable = isActivityEditable(activityData.updatedAt);
    console.log(`Activity ${activityId} editability:`, editable);
    return editable;
  }, [activityData?.updatedAt, activityId]);

  // Pre-fill form when activity data is loaded
  useEffect(() => {
    if (activityData) {
      console.log('📝 Pre-filling form with activity data:', activityData);

      // Set basic fields
      setValue('title', activityData.title || '');
      setValue('description', activityData.description || '');
      setValue('distance', activityData.distance || 0);
      setValue('steps', activityData.steps || 0);
      setValue('caloriesBurned', activityData.caloriesBurned || 0);
      setValue('pincode', activityData.pincode?.toString() || '');
      setValue('locality', activityData.locality || '');
      setValue('state', activityData.state || '');
      setValue('imageLink', activityData.imageLink || '');
      setValue('videoLink', activityData.videoLink || '');

      // Set sport category - handle both object and number formats
      let sport: 'Run' | 'Ride' | 'Walk' | 'Swimming' = 'Run';
      if (activityData.activityCategory) {
        if (typeof activityData.activityCategory === 'object') {
          const categoryTitle = activityData.activityCategory.title;
          sport = categoryTitleToSportMap[categoryTitle] || 'Run';
          console.log(
            '🔍 Mapped sport from category title:',
            categoryTitle,
            '->',
            sport
          );
        } else if (typeof activityData.activityCategory === 'number') {
          sport =
            reverseSportCategoryMap[
              activityData.activityCategory as keyof typeof reverseSportCategoryMap
            ] || 'Run';
          console.log(
            '🔍 Mapped sport from category ID:',
            activityData.activityCategory,
            '->',
            sport
          );
        }
      }
      setValue('sport', sport);

      // Set visibility
      const visibilityType = activityData.visibilityType;
      const visibility =
        reverseVisibilityMap[
          visibilityType as keyof typeof reverseVisibilityMap
        ] || 'Everyone';
      setSelected(visibility);

      // Parse and set date (convert DD-MM-YYYY to YYYY-MM-DD)
      if (activityData.date) {
        try {
          const [day, month, year] = activityData.date.split('-').map(Number);
          const formattedDate = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
          setValue('date', formattedDate);
        } catch (error) {
          console.error('❌ Error parsing date:', error);
        }
      }

      // Set time
      if (activityData.startTime) {
        setValue('time', activityData.startTime);
      }

      // Calculate and set duration from startTime and endTime
      if (activityData.startTime && activityData.endTime) {
        const duration = calculateDuration(
          activityData.startTime,
          activityData.endTime
        );
        setValue('hr', Math.floor(duration / 3600));
        setValue('min', Math.floor((duration % 3600) / 60));
        setValue('sec', duration % 60);
      }

      console.log('✅ Form pre-filling completed');
    }
  }, [activityData, setValue]);

  const calculateDuration = (startTime: string, endTime: string): number => {
    try {
      const [startHours, startMinutes] = startTime.split(':').map(Number);
      const [endHours, endMinutes] = endTime.split(':').map(Number);

      const startTotalMinutes = startHours * 60 + startMinutes;
      const endTotalMinutes = endHours * 60 + endMinutes;

      let durationMinutes = endTotalMinutes - startTotalMinutes;

      if (durationMinutes < 0) {
        durationMinutes += 24 * 60;
      }

      return durationMinutes * 60;
    } catch (error) {
      console.error('❌ Error calculating duration:', error);
      return 0;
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

  const formatDateForAPI = (dateString: string): string => {
    const [year, month, day] = dateString.split('-').map(Number);
    return `${day.toString().padStart(2, '0')}-${month.toString().padStart(2, '0')}-${year}`;
  };

  const onSubmit = (values: UpdateActivityFormValues) => {
    if (!activityData) {
      console.error('❌ No activity data available');
      return;
    }

    // Double check editability before submitting
    if (!isEditable) {
      alert(
        'This activity can no longer be edited as it is older than 24 hours.'
      );
      return;
    }

    console.log('📤 Form values on submit:', values);

    const hours = values.hr ?? 0;
    const minutes = values.min ?? 0;
    const seconds = values.sec ?? 0;
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;

    const formattedDate = formatDateForAPI(values.date || '');

    const activityCategory =
      sportCategoryMap[values.sport as keyof typeof sportCategoryMap];
    const visibilityType = visibilityMap[selected];

    const payload = {
      activityCategory,
      title: values.title,
      description: values.description ?? '',
      visibilityType,
      distance: values.distance,
      steps: values.steps,
      imageLink: values.imageLink || null,
      videoLink: values.videoLink || null,
      startTime: values.time,
      endTime: calculateEndTime(values.time || '', totalSeconds),
      date: formattedDate,
      pincode: values.pincode ? parseInt(values.pincode) : null,
      locality: values.locality,
      state: values.state,
      caloriesBurned: values.caloriesBurned,
      avgSpeed: activityData.avgSpeed || 0,
    };

    console.log('📤 Submitting update payload:', payload);

    updateActivity(
      { id: activityId, data: payload },
      {
        onSuccess: () => {
          console.log('✅ Activity updated successfully');
          if (onSuccess) {
            onSuccess();
          } else {
            router.push('/user-dashboard');
          }
        },
        onError: (error) => {
          console.error('❌ Error updating activity:', error);
          alert('Failed to update activity. Please try again.');
        },
      }
    );
  };

  if (isLoadingActivity) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Loading activity data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-red-500">
          Error loading activity data: {(error as Error).message}
        </div>
      </div>
    );
  }

  if (!activityData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg text-red-500">No activity data found</div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mx-auto p-6">
        <h1 className="mb-6 text-3xl font-bold">Edit Activity</h1>

        {/* Editability Warning */}
        {!isEditable && (
          <div className="mb-6 rounded-md border border-amber-300 bg-amber-50 p-4">
            <div className="flex items-center">
              <AlertTriangle className="mr-2 h-5 w-5 text-amber-500" />
              <h3 className="text-sm font-medium text-amber-800">
                Editing Restricted
              </h3>
            </div>
            <p className="mt-2 text-sm text-amber-700">
              This activity is older than 24 hours and can no longer be edited.
              You can only view the activity details.
            </p>
          </div>
        )}

        {/* Rest of your form JSX remains the same */}
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-xs">Distance (km)</label>
            <Input
              type="number"
              step="any"
              {...register('distance', { valueAsNumber: true })}
              disabled={!isEditable}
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
                {...register('hr', { valueAsNumber: true, min: 0 })}
                disabled={!isEditable}
              />
              <Input
                type="number"
                placeholder="mm"
                {...register('min', { valueAsNumber: true, min: 0, max: 59 })}
                disabled={!isEditable}
              />
              <Input
                type="number"
                placeholder="ss"
                {...register('sec', { valueAsNumber: true, min: 0, max: 59 })}
                disabled={!isEditable}
              />
            </div>
            {(errors.hr || errors.min || errors.sec) && (
              <p className="text-xs text-red-500">
                Please enter valid duration values
              </p>
            )}
          </div>
          <div>
            <label className="block text-xs">Steps</label>
            <Input
              type="number"
              {...register('steps', { valueAsNumber: true })}
              disabled={!isEditable}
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
              disabled={!isEditable}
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
              <Input type="date" {...register('date')} disabled={!isEditable} />
              <Input type="time" {...register('time')} disabled={!isEditable} />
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
          <Input type="text" {...register('title')} disabled={!isEditable} />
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
            rows={3}
            disabled={!isEditable}
          />
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-xs">Image Link</label>
            <Input
              type="text"
              {...register('imageLink')}
              disabled={!isEditable}
            />
            {errors.imageLink && (
              <p className="text-xs text-red-500">{errors.imageLink.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs">Video Link</label>
            <Input
              type="text"
              {...register('videoLink')}
              disabled={!isEditable}
            />
            {errors.videoLink && (
              <p className="text-xs text-red-500">{errors.videoLink.message}</p>
            )}
          </div>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-xs">Pincode</label>
            <Input
              type="text"
              {...register('pincode')}
              disabled={!isEditable}
            />
            {errors.pincode && (
              <p className="text-xs text-red-500">{errors.pincode.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs">Locality</label>
            <Input
              type="text"
              {...register('locality')}
              disabled={!isEditable}
            />
            {errors.locality && (
              <p className="text-xs text-red-500">{errors.locality.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs">State</label>
            <Input type="text" {...register('state')} disabled={!isEditable} />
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
            disabled={!isEditable}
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
            onClick={() => isEditable && setIsOpen(!isOpen)}
          >
            <div>
              <p className="text-xs font-semibold">{selected}</p>
              <p className="text-xs text-gray-500">
                {selected === 'Everyone' && 'Anyone can see this activity'}
                {selected === 'Followers' && 'Only your followers can see this'}
                {selected === 'Only You' && 'Only you can see this activity'}
              </p>
            </div>
            {isEditable && (
              <ChevronDown
                className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            )}
          </div>
          {isOpen && isEditable && (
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
            className={`rounded px-5 py-2 text-white ${
              isEditable
                ? 'bg-blue-700 hover:bg-blue-800'
                : 'cursor-not-allowed bg-gray-400'
            } disabled:opacity-50`}
            disabled={isPending || !isEditable}
          >
            {isPending
              ? 'Updating...'
              : isEditable
                ? 'Update Activity'
                : 'Editing Expired'}
          </button>
          <button
            type="button"
            className="font-medium text-blue-600"
            onClick={onCancel || (() => router.push('/user-dashboard'))}
            disabled={isPending}
          >
            {isEditable ? 'Cancel' : 'Back'}
          </button>
        </div>
      </div>
    </form>
  );
}
