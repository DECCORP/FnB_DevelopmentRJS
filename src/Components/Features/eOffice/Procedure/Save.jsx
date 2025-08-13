import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../Context/AppProvider";
import AccessData from "../../../../AccessData/AccessData";
import { Modal } from "../../../Common";
import { IoSaveOutline } from "react-icons/io5";
import ProcessStepApprovalDetail from "../../../../Services/ProcessStepApprovalDetail.service";
import RelatedEmployeeServices from "../../../../Services/RelatedEmployee.service";

function Save({ processStep, RequirementDocumentNo, setUserTrigger }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let checkErrors = false;
    if (processStep) {
      let shareApprovers = new Set([]);
      for (let i = 0; i < processStep.length; i++) {
        shareApprovers.add(processStep[i].ApproverID);
        if (
          !processStep[i].ProcessStepTypeNo ||
          processStep[i].ProcessStepTypeNo.length === 0 ||
          !processStep[i].ApproverID ||
          !processStep[i].ExpirationDate
        ) {
          checkErrors = true;
          setNotic({
            result: "error",
            message: `Vui lòng điền đầy đủ thông tin cho bước thứ ${i + 1}`,
          });
          break;
        }
      }
      if (checkErrors) {
        setLoading(false);
        return;
      }
      let [{ strSQLSave }, strSQLShareApprover] = await Promise.all([
        ProcessStepApprovalDetail.getSqlSaveApprovalProcess({
          idsql,
          pwsql,
          processStep,
          RequirementDocumentNo,
          userID,
        }),
        RelatedEmployeeServices.getSqlShareApprovers({
          shareApprovers,
          RequirementDocumentNo,
          LoginID: userID,
        }),
      ]);

      let sqlSave = strSQLSave + strSQLShareApprover;
      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlSave);

      if (pC.value[0].toString() === "success") {
        setNotic({
          result: "success",
          message: "Bạn đã lưu quy trình thành công",
        });
        setUserTrigger(new Date().getTime());
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể lưu ${pC.value[0]}`,
        });
      }
      setLoading(false);
    }
  };
  return (
    <Modal>
      <Modal.Open
        className="flex items-center gap-1 p-2 rounded-lg border border-stone-500 hover:border-blue-500 hover:text-blue-500"
        title={
          <>
            <IoSaveOutline size={18} />
            <p color="">Lưu</p>
          </>
        }
        opens="save-report-process"
      />
      <Modal.Body
        name="save-report-process"
        title="Lưu quy trình"
        typeWModal="w"
        closeBtn="d"
        titleBtn="Yes"
        typeBtn="warning"
        handleSubmit={handleSubmit}
      >
        <span className="leading-relaxed">
          Bạn có chắc chắn muốn lưu quy trình không???
        </span>
      </Modal.Body>
    </Modal>
  );
}

export default Save;
