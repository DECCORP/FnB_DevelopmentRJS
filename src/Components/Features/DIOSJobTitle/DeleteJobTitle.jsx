import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import AccessData from "../../../AccessData/AccessData";
import { useAppContext } from "../../../Context/AppProvider";

function DeleteJobTitle({
  itemSelect,
  idsql,
  pwsql,
  GetListDef,
  ResetValueColumn,
  PageF,
}) {
  const { setNotic, setLoading } = useAppContext();

  const handleSubmit = async () => {
    setLoading(true);
    let strSql = `DELETE FROM [Job Title] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Xóa thông tin chức vụ ${itemSelect.Code} thành công`,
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
          opens="delete-dios-jobtitle"
        />
        <Modal.Body
          name="delete-dios-jobtitle"
          title="Xóa thông tin chức vụ"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa chức vụ {itemSelect.Code} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default DeleteJobTitle;
