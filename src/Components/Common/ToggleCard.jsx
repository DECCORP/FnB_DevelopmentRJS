import { FaAngleUp, FaAngleDown } from "react-icons/fa";
import { useState } from "react";

function ToggleCard({ Icon, title, children, openDefault = false }) {
  const [isOpen, setIsOpen] = useState(openDefault);
  return (
    <div className="w-full bg-[#fff] my-8 rounded-md shadow-xl p-2">
      <div className="flex justify-between items-center py-1">
        <div className="flex gap-2 items-center">
          {Icon && <Icon size={16} color="#1e3a8a" />}
          <span className="font-semibold text-blue-900">{title}</span>
        </div>
        {isOpen ? (
          <FaAngleUp
            onClick={() => setIsOpen(false)}
            className="cursor-pointer"
          />
        ) : (
          <FaAngleDown
            onClick={() => setIsOpen(true)}
            className="cursor-pointer"
          />
        )}
      </div>

      {isOpen && (
        <>
          <hr />
          <div>{children}</div>
        </>
      )}
    </div>
  );
}

export default ToggleCard;
