import { useContext, createContext, useState } from "react";
import { GrClose } from "react-icons/gr";

const ModalContext = createContext();

function Modal2({ children }) {
  const [openName, setOpenName] = useState("");

  const open = setOpenName;
  const close = () => setOpenName("");

  return (
    <ModalContext.Provider value={{ openName, open, close }}>
      <div>{children}</div>
    </ModalContext.Provider>
  );
}

function Open({ title, opens, className }) {
  const { open } = useContext(ModalContext);

  return (
    <button
      className={className}
      type="button"
      onClick={() => {
        open(opens);
      }}
    >
      {title}
    </button>
  );
}

function Body({
  name,
  typeWModal = "",
  title,
  closeBtn = false,
  typeBtn = "primary",
  titleBtn,
  iconBtn,
  handleSubmit,
  handleClear = () => { },
  children,
}) {
  const { openName, close } = useContext(ModalContext);
  if (name !== openName) return null;
  return (
    <>
      <div className="modal" id="md1">
        <div className="modaldiv2">
          <div className="modaldiv3">
            <div
              className={`headerModal0 ${typeWModal === "e"
                ? "bg-[#ff0000]"
                : typeWModal === "w"
                  ? "bg-[#fab237]"
                  : typeWModal === "s"
                    ? "bg-[#02ad24]"
                    : null
                }`}
            >
              <h3
                className={`text-lg font-bold ${typeWModal !== "" ? "text-[#fff]" : null
                  }`}
              >
                {title}
              </h3>
              <button
                className="btnCloseModal"
                onClick={() => {
                  handleClear();
                  close();
                }}
              >
                <GrClose
                  size={18}
                  color={typeWModal !== "" ? "#fff" : "#787878"}
                />
              </button>
            </div>
            <div className="bodyModal">
              <p className="leading-relaxed text-wrap">
                {children}
              </p>
            </div>
            <div className="footerModal0">
              {!!titleBtn && (
                <button
                  className={`flex ${typeBtn === "primary" &&
                    "bg-[#3a94e3] hover:bg-[#0909d6] font-semibold uppercase"
                    } ${typeBtn === "success" &&
                    "flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    } ${typeBtn === "update" &&
                    "flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    } ${typeBtn === "warning" &&
                    "text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    } `}
                  type="button"
                  onClick={() => {
                    handleSubmit().then((response) => {
                      if (response?.status === "success") {
                        // handleClear();
                        close();
                      }
                    });
                  }}
                >
                  {iconBtn}
                  {titleBtn}
                </button>
              )}
              {closeBtn && (
                <button
                  className={closeBtn === "d"
                    ? "text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    : "flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                    }
                  type="button"
                  onClick={() => {
                    handleClear();
                    close();
                  }}
                >
                  {closeBtn === "d" ? "No" : "Hủy bỏ"}
                </button>

              )}


            </div>
          </div>
        </div>
      </div>
      <div className="opacity-70 fixed inset-0 z-30 bg-black"></div>
    </>
  );
}

Modal2.Open = Open;
Modal2.Body = Body;

export default Modal2;
