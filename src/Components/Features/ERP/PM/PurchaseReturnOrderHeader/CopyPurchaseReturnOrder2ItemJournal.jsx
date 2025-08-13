import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";
import moment from "moment";

function CopyPurchaseReturnOrder2ItemJournal({ itemSelect, GetListDef,RollBackMainPage, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID } = location.state.params.tb[0];

  //const tbLine = "Purchase Return Order Line";
  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    if(!itemSelect || itemSelect.No_==="" || itemSelect.RowID<1){
      ms="Lỗi bạn chưa chọn dữ liệu để chuyển xuất kho";
    }else if(itemSelect.Status < 3 || itemSelect.Status > 4){
      ms="Lỗi trạng thái đơn hàng không thể chuyển xuất kho";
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
      let h = await AccessData.APICopyPurchaseReturnOrder2ItemJournal(idsql, pwsql, itemSelect.No_, userID);
      if (h) {
        code = h.code[0];
        ms = h.message[0];
      }
      if (code === 100 || code === 200) {
        //await ReloadDataSelected(itemSelect.No_);
        await GetListDef(PageF);
        await RollBackMainPage();
        setNotic({
          result: "success",
          message: `Bạn đã chuyển xuất kho ${itemSelect.No_} thành công`,
        });
        OpenShipment(moment(new Date()).format("yyyy-01-01"), moment(new Date()).format("yyyy-MM-DD"), itemSelect.LocationCode);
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

  const OpenShipment = (fd, td, lc) => {
    localStorage.setItem("params_tb", JSON.stringify(location.state.params)); // hoặc sessionStorage
    //docno = docno.replace(/\\/g, "_0_").replace(/\//g, "_0_");
    fd = fd.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    td = td.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    // sc = sc.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    // rp = rp.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    lc = lc.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    let ss1 = fd + "&" + td + "&" + lc;
    window.open("/Frames/WHShipmentHeader9/" + ss1 + "/0/0/0", "_blank");
  }

  return (
    <>
      <Button type={1} item={null} hide={false} title={"Chuyển xuất kho"} 
        HandleButtonClick={handleSubmit} 
        params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default CopyPurchaseReturnOrder2ItemJournal;
