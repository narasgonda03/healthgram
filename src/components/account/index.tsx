import AccountTabs from './accountTab';

const Account = () => {
  return (
    <div className="flex flex-col gap-5 px-4">
      <div className="flex flex-col gap-3">
        <p className="text-priamary-600 text-heading-1 desktop:text-desktop-heading-1">
          User Account
        </p>
        <AccountTabs />
      </div>
    </div>
  );
};

export default Account;
