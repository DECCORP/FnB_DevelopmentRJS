import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import AccessData from "../../../AccessData/AccessData";
import { useAppContext } from "../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function DeleteReport({ itemSelect, GetListDef, ResetValueColumn, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let strSql = "";
    strSql += "DELETE FROM [RequirementDocument] ";
    strSql +=
      " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa thông tin Tờ trình ${itemSelect.No} thành công`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
      });
    }
    setLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
          opens="delete-report"
        />
        <Modal.Body
          name="delete-report"
          title="Xóa thông tin Tờ trình"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa thông tin Tờ trình
            {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default DeleteReport;
