import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../Context/AppProvider";
import RequirementDocumentService from "../../../Services/RequirementDocument.service";
import AccessData from "../../../AccessData/AccessData";
import { Modal } from "../../Common";
import { TiCancel } from "react-icons/ti";

function CancelReport({ itemSelect, GetListDef, ResetValueColumn, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let strSql = RequirementDocumentService.getSqlUpdateStatus({
      userID,
      requirement: itemSelect,
      status: 404,
    });

    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Hủy tờ trình ${itemSelect.No} thành công`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể hủy! ${pC.value[0]}`,
      });
    }
    setLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-btnCancel"
          title={<TiCancel size={18} color="#fff" />}
          opens="cancel-report"
        />
        <Modal.Body
          name="cancel-report"
          title="Hủy thông tin Tờ trình"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn hủy thông tin tờ trình {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default CancelReport;
