// import { IoIosTrash } from "react-icons/io";
// import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function ReOpen({ 
  itemSelect, 
  GetListDef, 
  LoadDataSelectedAndOpenDetail, 
  PageF,
  title="Mở lại" }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID  } = location.state.params.tb[0];

  // const tb = "Sales Order Header";
  // const tbLine = "Sales Order Line";
  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    let h = await AccessData.APIReOpenSO(idsql, pwsql, itemSelect.No, userID);
    if (h) {
      code = h.code[0];
      ms = h.message[0];
    }
    if (code === 100 || code === 200) {
      await LoadDataSelectedAndOpenDetail(itemSelect.No);
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã ${String(title).toLocaleLowerCase()} ${itemSelect.No} thành công`,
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
export default ReOpen;
