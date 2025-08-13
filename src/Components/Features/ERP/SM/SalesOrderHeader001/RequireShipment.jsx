// import { IoIosTrash } from "react-icons/io";
// import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function RequireShipment({ itemSelect, GetListDef, LoadDataSelectedAndOpenDetail, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  // const tb = "Sales Order Header";
  // const tbLine = "Sales Order Line";
  const handleSubmit = async () => {
    setLoading(true);
      let code = "";
      let ms = "";
      let pC = await AccessData.APISOUpdateShipmentRequest(idsql, pwsql,itemSelect.No,userID);
      if (pC) {
        code = pC.code[0];
        ms = pC.message[0];
      }
      if (code === 100 || code === 200) {
        LoadDataSelectedAndOpenDetail(itemSelect.No);
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã yêu cầu xuất kho ${itemSelect.No} thành công`,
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
    setLoading(false);
  };
  return (
    <>
      <Button type={1} item={null} hide={false} title={"Y/c xuất kho"} 
      HandleButtonClick={handleSubmit} 
      params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default RequireShipment;
