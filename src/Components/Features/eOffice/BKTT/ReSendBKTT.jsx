import { BsReply } from "react-icons/bs";
//import Modal from "../../Common/Modal";
import { Modal } from "../../../Common";
import { useAppContext } from "../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
// import RequirementDocumentService from "../../../Services/RequirementDocument.service";
// import AccessData from "../../../AccessData/AccessData";
import AccessData from "../../../../AccessData/AccessData";
import RequirementDocumentService from "../../../../Services/RequirementDocument.service";

function ReSendBKTT({ ResetValueColumn, GetListDef, PageF, itemSelect }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    const strSQL = await RequirementDocumentService.getSqlUpdateStatus({
      userID: UserID,
      requirement: itemSelect,
      status: 1,
    });
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: "Trình phê duyệt lại thành công",
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể trình phê duyệt lại??? ${pC.value[0].toString()}`,
      });
      setLoading(false);
    }
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<BsReply size={18} color="#fff" />}
          opens="resend-report"
        />
        <Modal.Body
          name="resend-report"
          title="Trình phê duyệt lại"
          typeWModal="w"
          titleBtn="Trình lại"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn trình phê duyệt lại thông tin Tờ trình
            {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ReSendBKTT;
