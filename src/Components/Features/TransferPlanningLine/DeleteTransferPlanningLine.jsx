import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Loading from "../../Common/Loading";

function DeleteTransferPlanningLine({
  itemSelect,
  idsql,
  pwsql,
  GetListItem,
  ResetValueColumn,
  Page,
  headerNo,
  setNotic,
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    let strSql = "";
    strSql += "DELETE FROM [Transfer Planning Line] ";
    strSql +=
      " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListItem(Page, headerNo);
      setNotic({
        result: "success",
        message: `Bạn đã xóa thành công mã hàng hóa ${itemSelect.ItemNo}`,
      });
      setIsLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
          opens="delete-transfer-planning-line"
        />
        <Modal.Body
          name="delete-transfer-planning-line"
          title="Xóa chi tiết đơn hàng"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn chi tiết đơn hàng có mshh {itemSelect.ItemNo}{" "}
            không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}

export default DeleteTransferPlanningLine;
