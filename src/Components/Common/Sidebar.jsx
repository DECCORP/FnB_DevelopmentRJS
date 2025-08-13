function SidebarHeader({ title, children }) {
  return (
    <div className="flex justify-between items-center p-2 bg-gray-300">
      <span className="font-semibold">{title}</span>
      {children}
    </div>
  );
}

export { SidebarHeader };
