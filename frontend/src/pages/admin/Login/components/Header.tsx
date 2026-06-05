const Header = () => {
  return (
    <nav className="h-16 shadow-xl border-b border-gray-200  flex items-center justify-between px-8">
      <div className="flex items-center space-x-4">
        <h2 className="text-headline-md">Dojo Step</h2>
        <button className="px-3 py-1 text-[9px] bg-primary text-on-primary uppercase font-bold rounded-full">
          Admin Portal
        </button>
      </div>
    </nav>
  );
};

export default Header;
