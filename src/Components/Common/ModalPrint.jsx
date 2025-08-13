import { useContext, createContext, useState, useEffect } from "react";
import { MdClose } from "react-icons/md";
import Button from "../Views/Button/Button";

//const ModalContext = createContext();

export const ModalPrintContext = createContext();

function ModalPrint({ children }) {
  const [openName, setOpenName] = useState("");

  const open = setOpenName;
  const close = () => setOpenName("");

  const childrenArray = Array.isArray(children) ? children : [children];
  const buttons = childrenArray.filter(child => child.type?.name === "Open" || child.type === Open);
  const modals = childrenArray.filter(child => child.type?.name === "Body" || child.type === Body);
  // const buttons = childrenArray.filter(child => child.type === Open);
  // const modals = childrenArray.filter(child => child.type === Body);

  return (
    <ModalPrintContext.Provider value={{ openName, open, close }}>
      {/* <div>{children}</div> */}
      <div>
        {buttons}
        {openName && modals}
      </div>
    </ModalPrintContext.Provider>
  );
}

function Open({ title, opens, className, handleOpen = async () => {} }) {
  const { open } = useContext(ModalPrintContext);

  return (
    <button className={`cursor-pointer ${className}`}
      type="button" onClick={async () => {  await handleOpen();  open(opens);  }} title={title}>
      {title}
    </button>
  );
}
function Close({ handleClose = async () => {} }) {
  const { close } = useContext(ModalPrintContext);

  useEffect(() => {
    (async () => {
      await handleClose();
      close();
    })();
  }, []);

  return null;
}


function Body({
  name,
  handleLoad = async () => {},
  loadData = false,
  children,
  hideClose,
  width,
}) {
  const { openName, close } = useContext(ModalPrintContext);
  const isOpen = name === openName;
  useEffect(() => {
    (async () => {
      if (loadData) {
       if(await handleLoad()===false){
        close();
       }
      }
    })(); 
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <>
      <div className="modal" id="md1">
        <div className={width ? `modalwidth ${width}` : "modaldiv2"}>
          <div className="modaldiv3">
            {children}
          </div>
        </div>
      </div>
      {!hideClose || hideClose !== 0 ?
        <div className="flex top-0 left-0 fixed z-50 max-[1149px]:justify-center max-[1149px]:items-center">
          <div className={`flex flex-row w-16 max-[1149px]:w-12 h-16 max-[1149px]:h-12 justify-center items-center`}>
            <Button type={0} item={null} hide={false} title={"Đóng"} HandleButtonClick={()=>{close();}} params={{ bgstyle1: "hover:bg-gray-300", wh: "p-1" }}
              icon={<MdClose size={28} color='#636363' />} />
          </div>
        </div>
        :<></>}
      <div className="opacity-60 fixed inset-0 z-30 bg-black"></div>
    </>
  );
}

ModalPrint.Open = Open;
ModalPrint.Close = Close;
ModalPrint.Body = Body;
export default ModalPrint;
