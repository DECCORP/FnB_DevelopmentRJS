import { CiLogout } from "react-icons/ci";

function RDInfoDetail({ title, children, isOpen, onOpen }) {
  return (
    <div className="p-2">
      {/* title */}
      <div className="flex justify-between items-center">
        <span className="block text-base font-semibold pb-2">{title}</span>
        {!isOpen && (
          <button onClick={() => onOpen()}>
            <CiLogout />
          </button>
        )}
      </div>
      <hr />
      {/* main */}
      <div>{children}</div>
    </div>
  );
}

export default RDInfoDetail;
