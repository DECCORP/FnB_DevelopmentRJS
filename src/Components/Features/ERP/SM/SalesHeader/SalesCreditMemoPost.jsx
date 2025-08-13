// import { IoIosTrash } from "react-icons/io";
// import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function SalesCreditMemoPost({ 
  itemSelect, 
  GetListDef, 
  //LoadDataSelected, 
  ResetValueColumn,
  PageF,
  title="Ghi sổ" }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID  } = location.state.params.tb[0];

  const tb = "Sales Header";
  const handleSubmit = async () => {
    setLoading(true);
    let pC = await AccessData.APISalesCreditMemoPost(idsql, pwsql, itemSelect.No, tb, userID);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn("g");
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã ${String(title).toLocaleLowerCase()} ${itemSelect.No} thành công`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể ${String(title).toLocaleLowerCase()}?\r\n ${pC.value[0].toString()}`,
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
export default SalesCreditMemoPost;
