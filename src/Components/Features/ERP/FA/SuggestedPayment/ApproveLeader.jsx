import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function ApproveLeader({ 
  itemSelect, 
  GetListDef, 
  ReloadDataSelected,   
  PageF,
  }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql  } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";    
    if(!itemSelect || itemSelect.RowID < 1){
      code = "error";
      ms = "Bạn chưa chọn chứng từ để duyệt trưởng phòng";
    }
    else if(itemSelect.Status !== 2){
      code = "error";
      ms = "Trạng thái chứng từ không thể duyệt trưởng phòng";
    }
    else {
      let strSQL = `SELECT TOP 1
                a.[RowID] RowID                
                FROM [Suggested Payment Line] a
                WHERE a.[Document No_] = N'${itemSelect.No}'
                ORDER BY a.[RowID];`;

      let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      if (h) {
        let list = h.value[0];
        if(list && list[0]){
          let rid = parseInt(AccessData.IsDBNULL(list[0].RowID,0));
          if(rid<1){
            code = "error";
            ms = "1.Lỗi chưa nhập chi tiết đề nghị thanh toán không thể duyệt";
          }
        }else{
          code = "error";
          ms = "2.Lỗi không tìm thấy chi tiết đề nghị thanh toán không thể duyệt";
        }
      }
    }
    if (code !== "") {
      setNotic({
        result: code,
        message: ms,
      });
      setLoading(false);
    }
    else {

      let strSQL = `UPDATE [Suggested Payment Header] SET [Status]=3 WHERE [No_]=N'${itemSelect.No}';
          UPDATE [Suggested Payment Line] SET [Status]=3 WHERE [Document No_]=N'${itemSelect.No}';`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
      if (pC.value[0].toString() === "success") {
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã duyệt trưởng phòng ${itemSelect.No} thành công`,
        });
        await ReloadDataSelected(itemSelect.No);
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể duyệt trưởng phòng??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
    }
    setLoading(false);
  };
  return (
    <>
      <Button type={1} item={null} hide={false} title={"Duyệt TP"} 
      HandleButtonClick={handleSubmit} 
      params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default ApproveLeader;
