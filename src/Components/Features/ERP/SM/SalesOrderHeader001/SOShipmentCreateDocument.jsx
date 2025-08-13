// import { IoIosTrash } from "react-icons/io";
// import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";
import moment from "moment";

function SOShipmentCreateDocument({ 
  itemSelect, 
  GetListDef, 
  LoadDataSelectedAndOpenDetail, 
  PageF,
  title="Tạo phiếu xuất" }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID  } = location.state.params.tb[0];

  // const tb = "Sales Order Header";
  // const tbLine = "Sales Order Line";
  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    let h = await AccessData.APISOShipmentCreateDocument(idsql, pwsql, itemSelect.No, userID);
    if (h) {
      code = h.code[0];
      ms = h.message[0];
    }
    if (code === 100 || code === 200) {
      LoadDataSelectedAndOpenDetail(itemSelect.No);
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã ${String(title).toLocaleLowerCase()} ${itemSelect.No} thành công`,
      });
      setLoading(false);
      OpenShipment(moment(new Date()).format("yyyy-01-01"), moment(new Date()).format("yyyy-MM-DD"), itemSelect.LocationCode);
      return { status: "success" };
    }
    else if(code===5111){
      setNotic({
        result: "warning",
        message: `${ms}`,
      });
      setLoading(false);
      OpenShipment(moment(new Date()).format("yyyy-01-01"), moment(new Date()).format("yyyy-MM-DD"), itemSelect.LocationCode);
      return { status: "success" };
    }
    else {
      setNotic({
        result: "error",
        message: ms,
      });
      setLoading(false);
    }
    setLoading(false);
  };

  const OpenShipment = (fd,td,lc) => {
    localStorage.setItem("params_tb", JSON.stringify(location.state.params)); // hoặc sessionStorage
    //docno = docno.replace(/\\/g, "_0_").replace(/\//g, "_0_");
    fd = fd.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    td = td.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    // sc = sc.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    // rp = rp.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    lc = lc.replace(/\\/g, "_11_").replace(/\//g, "_00_");
    let ss1 = fd+"&"+td+"&"+lc;
    window.open("/Frames/WHShipmentHeader/"+ss1+"/0/0/0", "_blank");
  }

  return (
    <>
      <Button type={1} item={null} hide={false} title={title} 
      HandleButtonClick={handleSubmit} 
      params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
    </>
  );
}
export default SOShipmentCreateDocument;
