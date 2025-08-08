import UserProfileDashboard from '@/components/user-dashboard';
import ProfileStats from '@/components/user-dashboard/profile-Status';

export default function UserDashboardPage() {
  return (
    <div>
      <UserProfileDashboard />
      <div className="min-h-screen bg-gray-50 px-4 py-10">
        <ProfileStats />
      </div>
    </div>
  );
}
