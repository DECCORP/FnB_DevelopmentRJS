import { debounce } from "lodash";
import { useContext, createContext, useState, useEffect } from "react";
import { GrClose } from "react-icons/gr";

const ModalContext = createContext();

function Modal({ children }) {
  const [openName, setOpenName] = useState("");

  const open = setOpenName;
  const close = () => setOpenName("");

  const childrenArray = Array.isArray(children) ? children : [children];
  // const buttons = childrenArray.filter(child => child.type?.name === "Open");
  // const modals = childrenArray.filter(child => child.type?.name === "Body");
  const buttons = childrenArray.filter(child => child.type === Open);
  const modals = childrenArray.filter(child => child.type === Body);

  return (
    <ModalContext.Provider value={{ openName, open, close }}>
      {/* <div>{children}</div> */}
      <div>
        {buttons}
        {openName && modals}
      </div>
    </ModalContext.Provider>
  );
}

function Open({ title, opens, className, handleOpen = async () => {} }) {
  const { open } = useContext(ModalContext);

  return (
    <button className={`cursor-pointer ${className} flex w-7 h-7 mx-1 items-center justify-center rounded-sm cursor-pointer mb-1`}
      type="button" onClick={async () => {  await handleOpen();  open(opens);  }} title={title}>
      {title}
    </button>
  );
}


function Body({
  name,
  typeWModal = "",
  title,
  closeBtn = false,
  typeBtn = "success",
  titleBtn,
  iconBtn,
  hideFooter=false,
  handleSubmit,
  handleClear = () => {},
  handleLoad = async () => {},
  loadData = false,
  bodyClass="",
  children,
  width,
}) {
  const { openName, close } = useContext(ModalContext);
  const isOpen = name === openName;
  useEffect(() => {
    (async () => {
      if (loadData) {
       await handleLoad();
      }
    })(); 
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <>
      <div className="modal" id="md1">
        <div className={width ? `modalwidth ${width}` : "modaldiv2"}>
          <div className={`modaldiv3`}>
            <div
              className={`headerModal0 ${
                typeWModal === "e"
                  ? "bg-[#ff0000]"
                  : typeWModal === "w"
                  ? "bg-[#fab237]"
                  : typeWModal === "s"
                  ? "bg-[#02ad24]"
                  : typeWModal === "v"
                  ? "bg-[#0909d6]"
                  : null
              }`}
            >
              <h4
                className={`text-base font-bold ${
                  typeWModal !== "" ? "text-[#fff]" : null
                }`}
              >
                {title}
              </h4>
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
            <div className={`${bodyClass===""?`${hideFooter===false?`bodyModal`:`bodyModalhideFooter`} mb-2`:bodyClass}`}>
              <div className="leading-relaxed flex flex-1 justify-start">
                {children}                
              </div>
            </div>
            {hideFooter === false ?
              <div className="footerModal0">
                {!!titleBtn && (
                  <button
                    className={`flex ${typeBtn === "success" &&
                      "flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      } ${typeBtn === "update" &&
                      "flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      } ${typeBtn === "warning" &&
                      "text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      }
                  ${typeBtn === "voting" &&
                      "flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                      }
                   `}
                    type="button"
                    onClick={debounce(() => {
                      handleSubmit().then((response) => {
                        if (response?.status === "success") {
                          // handleClear();
                          close();
                        }
                      });
                    }, 500)}
                  >
                    {iconBtn}
                    {titleBtn}
                  </button>
                )}
                {closeBtn && (
                  <button
                    className={
                      closeBtn === "d"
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
              : <></>}
          </div>
        </div>
      </div>
      <div className="opacity-60 fixed inset-0 z-30 bg-black"></div>
    </>
  );
}

Modal.Open = Open;
Modal.Body = Body;

export default Modal;
