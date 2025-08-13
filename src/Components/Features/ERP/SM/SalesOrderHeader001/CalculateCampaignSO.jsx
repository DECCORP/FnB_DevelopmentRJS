// import { IoIosTrash } from "react-icons/io";
// import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function CalculateCampaignSO({ itemSelect, GetListDef, LoadDataSelectedAndOpenDetail, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  // const tb = "Sales Order Header";
  // const tbLine = "Sales Order Line";
  const handleSubmit = async () => {
    setLoading(true);
      //let strSql = ``;
      let pC = await AccessData.APICalculatingCampaignSalesOrderERP(idsql, pwsql,1,itemSelect.No,userID);
      if (pC.value[0].toString() === "success") {
        LoadDataSelectedAndOpenDetail(itemSelect.No);
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Tính khuyến mãi ${itemSelect.No} thành công`,
        });
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể tính khuyến mãi\r\n${pC.value[0]}`,
        });
        setLoading(false);
      }
    setLoading(false);
  };
  return (
    <>
      <Button type={1} item={null} hide={false} title={"Tính KM"} 
      HandleButtonClick={handleSubmit} 
      params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default CalculateCampaignSO;
