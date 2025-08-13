import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";
import moment from "moment";

function AllocationItemReOpen({ itemSelect, GetListDef, ReloadDataSelected, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let strSql = `UPDATE [Item Allocation Journal] set [Status]=1,[Login ID]=N'${userID}',[Last Date Modified]='${moment(new Date()).format('YYYY-MM-DD HH:mm:ss')}' WHERE [Document No_]=N'${AccessData.IsDBNULL(itemSelect.DocumentNo, '')}' AND [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};
        UPDATE [Gen_ Journal Line] set [Status]=1 WHERE [Document No_]=N'${AccessData.IsDBNULL(itemSelect.DocumentNo, '')}';`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      await ReloadDataSelected(itemSelect.DocumentNo);
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã mở lại ${itemSelect.DocumentNo} thành công`,
      });
      setLoading(false);
      return { status: "success" };

    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể mở lại\r\n` + pC.toString(),
      });
      setLoading(false);
    }

    setLoading(false);
  };
  return (
    <>
      <Button type={1} item={null} hide={false} title={"Mở lại"} 
      HandleButtonClick={handleSubmit} 
      params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default AllocationItemReOpen;
