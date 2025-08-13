import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import AccessData from "../../../AccessData/AccessData";
import { useAppContext } from "../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function DeleteDepartmentStructure({
  itemSelect,
  GetListDef,
  ResetValueColumn,
  PageF,
}) {
  const { setLoading, setNotic } = useAppContext();
  const params = useLocation().state.params;
  const { UserID, id: idsql, pw: pwsql } = params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let strSql = `UPDATE [DepartmentStructure] set [Blocked]=1,LastDateModified=GETDATE(), LastUserModified=N'${UserID}'  WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
    let pC = await AccessData.SetDatabase(
      idsql,
      pwsql,
      `${strSql};`//`${strSql};${strSqlDeleteDocEntry};${strSqlDeleteDMeetingDocEntry}`
    );
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa thông tin kiểu sơ đồ chỗ ngồi ${itemSelect.Code} thành công`,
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
          title={<IoIosTrash size={18} color="#fff" title="Xóa" />}
          opens="delete-department-structure"
        />
        <Modal.Body
          name="delete-department-structure"
          title="Xóa kiểu sơ đồ chỗ ngồi"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa kiểu sơ đồ chỗ ngồi {itemSelect.Code}{" "}
            không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default DeleteDepartmentStructure;
