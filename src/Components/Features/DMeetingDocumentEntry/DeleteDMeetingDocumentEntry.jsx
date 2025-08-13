import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import AccessData from "../../../AccessData/AccessData";
import { useAppContext } from "../../../Context/AppProvider";

function DeleteDMeetingDocumentEntry({
  itemSelect,
  idsql,
  pwsql,
  GetListDef,
  ResetValueColumn,
  Page,
  docDMeeting,
}) {
  const { setLoading, setNotic } = useAppContext();

  const handleSubmit = async () => {
    setLoading(true);
    let strSql = `DELETE FROM [DMeetingDocumentEntry] WHERE [RowID] =${AccessData.IsDBNULL(itemSelect.RowID, 0)};
    DELETE FROM [Document Entry] where [Attach File] = N'${itemSelect.AttachFile}' and [Document No_] = N'${docDMeeting}';`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(Page, itemSelect.DocumentNo);
      setNotic({
        result: "success",
        message: "Bạn đã xóa thông tin văn bản, tài liệu thành công",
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
          opens="delete-dmeeting-documententry"
        />
        <Modal.Body
          name="delete-dmeeting-documententry"
          title="Xóa thông tin"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa văn bản, tài liệu không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default DeleteDMeetingDocumentEntry;
