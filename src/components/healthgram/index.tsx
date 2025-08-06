'use client';
import { useActivities } from '@/hooks/activity/activity.action';
import MainContentAndCards from './mainContent';
import Profile from './profile';
import SuggestionsList from './Suggestions';
import { useActivityCategories } from '@/hooks/activity/useActivityCategories';

const HealthGramHomePage = () => {
  const { activities } = useActivities();
  const { data: activityCategories } = useActivityCategories();
  console.log('Activity Categories:', activityCategories);

  console.log('Activities:', activities.data);
  return (
    <div className="py-auto min-h-screen px-4">
      <div className="mx-auto my-auto flex w-full max-w-[1400px] flex-col gap-7 lg:flex-row">
        <div className="top-24 h-[407px] w-full rounded-lg opacity-100 lg:sticky lg:w-[422px]">
          <Profile />
        </div>

        <div className="mb-32 flex h-auto w-full flex-col gap-6 rounded-lg opacity-100 lg:w-[500px]">
          <MainContentAndCards />
        </div>

        <div className="top-24 mb-32 hidden h-[407px] w-full rounded-lg opacity-100 lg:sticky lg:block lg:flex-1">
          <SuggestionsList />
        </div>
      </div>
    </div>
  );
};

export default HealthGramHomePage;
