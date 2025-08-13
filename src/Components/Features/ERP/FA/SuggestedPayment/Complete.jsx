import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function Complete({ 
  itemSelect, 
  GetListDef, 
  RollBackMainPage,   
  PageF,
  }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";    
    if(!itemSelect || itemSelect.RowID < 1){
      code = "error";
      ms = "Bạn chưa chọn chứng từ để hoàn thành";
    }
    else if(itemSelect.Status < 4 || itemSelect.Status>5){
      code = "error";
      ms = "Trạng thái chứng từ không thể hoàn thành";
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
            ms = "1.Lỗi chưa nhập chi tiết đề nghị thanh toán không thể hoàn thành";
          }
        }else{
          code = "error";
          ms = "2.Lỗi không tìm thấy chi tiết đề nghị thanh toán không thể hoàn thành";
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

      let strSQL = `UPDATE [Suggested Payment Header] SET [Status]=100 WHERE [No_]=N'${itemSelect.No}';
          UPDATE [Suggested Payment Line] SET [Status]=100 WHERE [Document No_]=N'${itemSelect.No}';`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
      if (pC.value[0].toString() === "success") {
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã hoàn thành ${itemSelect.No} thành công`,
        });
        RollBackMainPage();
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể hoàn thành??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
    }
    setLoading(false);
  };
  return (
    <>
      <Button type={1} item={null} hide={false} title={"Hoàn thành"} 
      HandleButtonClick={handleSubmit} 
      params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default Complete;
