import { useState } from "react";
import { GrClose } from "react-icons/gr";

function Confirm({ title, content, clear }) {
  const [isClose, setIsClose] = useState(false);

  const CloseConfirm = () => {
    clear();
    setIsClose(true);
  };

  if (isClose) return null;

  return (
    <>
      <div className="modal">
        <div className="relative my-6 mx-auto w-[700px] bg-stone-300">
          <div className="border-0 rounded-[4px] shadow-lg relative flex flex-col w-full bg-gray-100 outline-none focus:outline-none h-[300px]">
            <div className="headerModal">
              <h3 className="text-lg font-bold">{title}</h3>
              <button
                className="btnCloseModal"
                onClick={() => {
                  CloseConfirm();
                }}
              >
                <GrClose size={18} color="#787878" />
              </button>
            </div>
            <div className="bodyModal">
              <p className="leading-relaxed text-wrap">{content}</p>
            </div>
            <div className="footerModal">
              <button
                className="text-[#fff] bg-blue-500 font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150 rounded-lg"
                type="button"
                onClick={() => {
                  CloseConfirm();
                }}
              >
                Tiếp tục
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-20 fixed inset-0 z-40 bg-black"></div>
    </>
  );
}

export default Confirm;
