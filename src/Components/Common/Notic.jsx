import { useState } from "react";
import { GrClose } from "react-icons/gr";

function Notic({ type, title, content, typeW, clear, onTop }) {
  const [isClose, setIsClose] = useState(false);

  const CloseNotic = () => {
    clear();
    setIsClose(true);
  };

  if (isClose) return null;

  return (
    <>
      <div className={`modal ${onTop && onTop!==""?onTop:"bg-[#00000060]"}`} id="md2">
        <div className="modaldiv2">
          <div className="modaldiv3">
            <div
              className={`headerModal ${
                typeW === "e"
                  ? "bg-[#ff0000]"
                  : typeW === "w"
                  ? "bg-[#fab237]"
                  : typeW === "s"
                  ? "bg-[#02ad24]"
                  : null
              }`}
            >
              <h3
                className={`text-lg font-bold ${
                  typeW !== "" ? "text-[#fff]" : null
                }`}
              >
                {title}
              </h3>
              <button
                className="btnCloseModal"
                onClick={() => {
                  CloseNotic();
                }}
              >
                {" "}
                <GrClose size={18} color={type !== "" ? "#fff" : "#787878"} />
              </button>
            </div>
            <div className="bodyModal">
              <p className="leading-relaxed text-wrap">{String(content).replaceAll(".newline",".\r\n")}</p>
            </div>
            <div className="footerModal">
              <button
                className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button"
                onClick={() => {
                  CloseNotic();
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-60 fixed inset-0 z-40 bg-black"></div>
    </>
  );
}

export default Notic;
