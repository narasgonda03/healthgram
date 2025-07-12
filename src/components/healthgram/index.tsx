import Sidebar from './sidebar';
import MidContent from './midContent';
import { ActivityCard } from './cards';

const HealthGramHomePage = () => {
  return (
    <>
      <div className=" ml-12 flex flex-1 flex-col px-4 py-6">
        <MidContent />
      </div>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="-ml-96 -mt-11 flex-1 px-4 py-6">
          <ActivityCard
            userName="Tushar Shendkar"
            userAvatar="/Assets/user.svg"
            time="Yesterday at 11:18 AM"
            calories={300}
            avgHR={150}
            kudos={5}
            image="/Assets/healthgram/imagethird.png"
            title="Morning Ride"
            comment={{
              name: 'Ajay Supekar',
              avatar: '/Assets/user.svg',
              message: 'Great job!',
              timeAgo: '2 hours ago',
            }}
          />

          <ActivityCard
            userName="Ramesh Pawar"
            userAvatar="/Assets/user.svg"
            time="July 5, 2025 at 1:06 PM· Lower Hutt City, New Zealand"
            calories={280}
            avgHR={145}
            activityMap={[
              '/Assets/healthgram/lunch-run.png',
              '/Assets/healthgram/secondimage.png',
              '/Assets/healthgram/lunch-run2.png',
            ]}
            kudos={3}
            image="/Assets/healthgram/imagesecond.png"
            title="Lunch Run"
            comment={{
              name: 'Meena Jain',
              avatar: '/Assets/user.svg',
              message: 'Impressive ride!',
              timeAgo: '1 hour ago',
            }}
          />
        </div>
      </div>
    </>
  );
};

export default HealthGramHomePage;
