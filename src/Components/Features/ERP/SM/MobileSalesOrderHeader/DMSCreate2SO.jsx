// import { IoIosTrash } from "react-icons/io";
// import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function DMSCreate2SO({ 
  itemSelect, 
  GetListDef, 
  RollBackMainPage, 
  PageF,
  title="Tạo SO" }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID  } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";    
    if(!itemSelect || itemSelect.RowID < 1){
      code = "error";
      ms = "Bạn chưa chọn đơn hàng DMS để tạo đơn hàng SO";
    }
    if (code !== "") {
      setNotic({
        result: code,
        message: ms,
      });
      setLoading(false);
    }
    else {

      let h = await AccessData.APIDMSCreate2SO(idsql, pwsql, itemSelect.No, userID);
      if (h) {
        code = h.code[0];
        ms = h.message[0];
      }
      if (code === 100 || code === 200) {
        await RollBackMainPage();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã ${String(title).toLocaleLowerCase()} #${itemSelect.No} thành công với số đơn hàng SO #${ms}`,
        });
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: ms,
        });
        setLoading(false);
      }
    }
    setLoading(false);
  };
  return (
    <>
      <Button type={1} item={null} hide={false} title={title} 
      HandleButtonClick={handleSubmit} 
      params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default DMSCreate2SO;
