'use client';

import MainContentAndCards from './mainContent';
import Profile from './profile';
import SuggestionsList from './Suggestions';
import Header from './header';

const HealthGramHomePage = () => {
  return (
    <div className="py-auto flex min-h-screen px-4">
      <div className="w-full lg:sticky">
        <Header />
        <div className="mx-auto my-auto flex w-full max-w-[1400px] flex-col gap-7 lg:flex-row">
          <div className="hidden h-[407px] w-full rounded-lg opacity-100 lg:sticky lg:top-24 lg:block lg:w-[422px]">
            <Profile />
          </div>
          <div className="mb-32 flex h-auto w-full flex-col gap-6 rounded-lg opacity-100 lg:w-[500px]">
            <MainContentAndCards />
          </div>
          <div className="hidden h-[407px] w-full rounded-lg opacity-100 lg:sticky lg:top-24 lg:mb-32 lg:block lg:flex-1">
            <SuggestionsList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthGramHomePage;
