import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function ReOpen({ 
  itemSelect, 
  GetListDef, 
  ReloadDataSelected,   
  PageF,
  }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID  } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";    
    if(!itemSelect || itemSelect.RowID < 1){
      code = "error";
      ms = "Bạn chưa chọn chứng từ để mở lại";
    }
    else if(itemSelect.Status > 4 || itemSelect.Status < 2){
      code = "error";
      ms = "Trạng thái chứng từ không thể mở lại";
    }
    if (code !== "") {
      setNotic({
        result: code,
        message: ms,
      });
      setLoading(false);
    }
    else {

      let strSQL = `UPDATE [Suggested Payment Header] SET [Status]=1,[TotalAmount]=0 WHERE [No_]=N'${itemSelect.No}';
        UPDATE [Suggested Payment Line] SET [Status]=1 WHERE [Document No_]=N'${itemSelect.No}';`;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
      if (pC.value[0].toString() === "success") {
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã mở lại ${itemSelect.No} thành công`,
        });
        await ReloadDataSelected(itemSelect.No);
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể mở lại??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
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
export default ReOpen;
