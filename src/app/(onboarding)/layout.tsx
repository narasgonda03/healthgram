interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col gap-4 bg-white px-4 pb-4 desktop:flex-row desktop:justify-center desktop:gap-24 desktop:rounded-lg desktop:p-5 desktop:shadow-shadow">
      <div className="flex items-center justify-center desktop:max-w-[842px] desktop:self-start">
        <img
          src={
            'https://ik.imagekit.io/g8p2yoxuc/onboarding.png?updatedAt=1746730190848'
          }
          alt=""
          className="desktop:h-[473px] desktop:w-[706px]"
        />
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

export default Layout;
