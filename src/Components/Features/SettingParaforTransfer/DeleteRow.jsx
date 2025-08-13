import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import { useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import { useAppContext } from "../../../Context/AppProvider";

function DeleteRow({
  itemSelect,
  idsql,
  pwsql,
  setNotic,
  GetListDef,
  ResetValueColumn,
  PageF,
}) {
  const {setLoading} = useAppContext();
  const handleSubmit = async () => {
    setLoading(true);
    let strSql = "";
    strSql = "DELETE FROM [Setting Para_ for Transfer] ";
    strSql +=
      " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      await GetListDef(PageF);
      ResetValueColumn();
      setNotic({
        result: "success",
        message: `Bạn đã xóa ${itemSelect.dDebitCredit} - ${itemSelect.Description} thành công!!!`,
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
          opens="delete-row"
        />
        <Modal.Body
          name="delete-row"
          title="Xóa dữ liệu"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa dữ liệu {itemSelect.dDebitCredit} - {itemSelect.Description}{" "}
            không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default DeleteRow;
