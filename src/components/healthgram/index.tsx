import MainContentAndCards from './mainContent';
import Profile from './profile';
import SuggestionsList from './Suggestions';

const HealthGramHomePage = () => {
  return (
    <>
      <div className="min-h-screen bg-[#F5F7FF] px-5 py-6">
        <div className="flex flex-col lg:flex-row gap-7 w-full max-w-[1400px] mx-auto">
          <div className="w-full lg:w-[422px] h-[407px] rounded-lg opacity-100">
            <Profile />
          </div>

          <div className="w-full lg:w-[500px] h-[2851px] flex flex-col gap-6 rounded-lg opacity-100">
            <MainContentAndCards />
          </div>

          <div className="w-full lg:flex-1 hidden lg:block">
            <SuggestionsList />
          </div>
        </div>
      </div>
    </>
  );
};

export default HealthGramHomePage;
