// import { IoIosTrash } from "react-icons/io";
// import Modal from "../../../../Common/Modal";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Button from "../../../../Views/Button/Button";
import moment from "moment";
import { Modal } from "../../../../Common";

function DMSRejectSO({ 
  itemSelect, 
  GetListDef, 
  RollBackMainPage, 
  PageF,
  title="Từ chối" }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql,UserID: userID  } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let code = "";
    let ms = "";
    if(!itemSelect || itemSelect.RowID < 1){
      code = "error";
      ms = "Bạn chưa chọn đơn hàng để từ chối";
    }
    let strSQL = `UPDATE [Mobile Sales Order Header] set [Status] = 7,[System Date]='${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}' WHERE [No_] = N'${itemSelect.No}';
          UPDATE [Mobile Sales Order Line] set [Status] = 7 WHERE [Document No_] = N'${itemSelect.No}';`;
    const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
    if(code!==""){
      setNotic({
        result: code,
        message: ms,
      });
      setLoading(false);
    }
    else {
      if (pC.value[0].toString() === "success") {
        RollBackMainPage();
        await GetListDef(PageF);
        setLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã ${title.toString().toLowerCase()} #${itemSelect.No} thành công!!!`,
        });
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
        setLoading(false);
      }
    }
    setLoading(false);
  };
  return (
    <>
      {/* <Button type={1} item={null} hide={false} title={title} 
        HandleButtonClick={handleSubmit} 
        params={{ bgstyle1: "hover:bg-red-100", titlestyle: "text-red-600 font-medium" }} /> */}
      <Modal>
        <Modal.Open
          className="text-red-600 font-medium hover:bg-red-100 px-2 py-1 flex w-auto mb-1 mx-1 items-center justify-center rounded-sm "
          title={title}
          opens="delete-report"
        />
        <Modal.Body
          name="delete-report"
          title={title +" đơn hàng bán DMS"}
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            {`Bạn chắc chắn muốn ${title.toString().toLowerCase()} #${itemSelect.No} không???`}
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default DMSRejectSO;
