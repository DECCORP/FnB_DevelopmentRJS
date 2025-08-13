import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";

function SalesBarcodeReturnPost({ itemSelect, GetListDef, ReloadDataSelected, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    if(!itemSelect || itemSelect.No==="" || itemSelect.RowID<1){
      ms="Lỗi bạn chưa chọn dữ liệu để ghi sổ";
    }
    if(ms !== "") {
      setNotic({
        result: "error",
        message: ms,
      });
      setLoading(false);
      return { status: "success" };
    }
    else{
      let h = await AccessData.APISalesBarcodeReturnPost(idsql, pwsql, itemSelect.No, userID);
      if (h) {
        code = h.code[0];
        ms = h.message[0];
      }
      if (code === 100 || code === 200) {
        await ReloadDataSelected(itemSelect.No);
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã ghi sổ ${itemSelect.No} thành công`,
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
  };


  return (
    <>
      <Button type={1} item={null} hide={false} title={"Ghi sổ"} 
        HandleButtonClick={handleSubmit} 
        params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default SalesBarcodeReturnPost;
