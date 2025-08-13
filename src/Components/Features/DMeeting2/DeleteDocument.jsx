import { IoIosTrash } from "react-icons/io";
import Modal from "../../Common/Modal";
import AccessData from "../../../AccessData/AccessData";
import { useAppContext } from "../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function DeleteDocument({ document, reloadData, docDMeeting }) {
  const { id, pw } = useLocation().state.params.tb[0];
  const { setLoading, setNotic } = useAppContext();

  const handleSubmit = async () => {
    setLoading(true);
    let strSql = `DELETE FROM [DMeetingDocumentEntry] WHERE [RowID] = ${AccessData.IsDBNULL(document.key, 0)};
    DELETE FROM [Document Entry] where [Attach File] = N'${document.name.file}' and [Document No_] = N'${docDMeeting}';`;
    let pC = await AccessData.SetDatabase(id, pw, strSql);
    if (pC.value[0].toString() === "success") {
      await reloadData(docDMeeting);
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
          title={
            <IoIosTrash size={18} className="hover:bg-stone-100 text-red-500" />
          }
          opens="delete-document-dm2"
        />
        <Modal.Body
          name="delete-document-dm2"
          title="Xóa văn bản, tài liệu"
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

export default DeleteDocument;
