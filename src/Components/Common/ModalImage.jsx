import { debounce } from "lodash";
import { useContext, createContext, useState } from "react";
import { GrClose } from "react-icons/gr";





function ModalImage({
  close,
  children,
  title,
}) {
  return (
    <>
      <div className="justify-center items-center fixed inset-0 z-50 outline-none focus:outline-none " id="md1">
        <div className="relative mx-auto min-w-[400px] w-full h-full">
          <div className="modaldiv3 max-w-full w-full h-full">
            <div className="flex justify-between p-2">
              <h3
                className={`text-lg font-bold ${
                  "text-[#000]"
                }`}
              >
                {title}
              </h3>
              <button
                className="btnCloseModal p-2"
                onClick={() => {
                  close(null);
                }}
              >
                <GrClose
                  size={18}                 
                  color={"#000"}
                />
              </button>
            </div>
            <div className="bodyModal flex justify-center items-center">
              
              {children}
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
    </>
  );
}



export default ModalImage;
