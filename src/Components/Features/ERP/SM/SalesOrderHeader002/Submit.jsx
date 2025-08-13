// import { IoIosTrash } from "react-icons/io";
// import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function Submit({ itemSelect, GetListDef, LoadDataSelectedAndOpenDetail, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  // const tb = "Sales Order Header";
  // const tbLine = "Sales Order Line";
  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    let h = await AccessData.APISubmitSOETC(idsql, pwsql, itemSelect.No,itemSelect.JobNo,itemSelect.SelltoCustomerNo, userID);
    if (h) {
      code = h.code[0];
      ms = h.message[0];
    }
    if (code === 100 || code === 200) {
      await LoadDataSelectedAndOpenDetail(itemSelect.No);
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xác nhận ${itemSelect.No} thành công`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      await LoadDataSelectedAndOpenDetail(itemSelect.No);
      setNotic({
        result: "error",
        message: ms,
      });
      setLoading(false);
    }
  };
  return (
    <>
      <Button type={1} item={null} hide={false} title={"Xác nhận"} 
      HandleButtonClick={handleSubmit} 
      params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default Submit;
