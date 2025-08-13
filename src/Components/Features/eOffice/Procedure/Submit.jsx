import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../../../Context/AppProvider';
import ProcessStepApprovalDetail from '../../../../Services/ProcessStepApprovalDetail.service';
import RequirementDocumentService from '../../../../Services/RequirementDocument.service';
import AccessData from '../../../../AccessData/AccessData';
import { Modal } from '../../../Common';
import EmailServices from '../../../../Services/Email.service';
import RelatedEmployeeServices from '../../../../Services/RelatedEmployee.service';

export default function Submit({ processStep, requirement, setRequirement }) {
  const { setLoading, setNotic } = useAppContext();
  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = useLocation().state.params.tb[0];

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
            result: 'error',
            message: `Vui lòng điền đầy đủ thông tin cho bước thứ ${i + 1}`,
          });
          break;
        }
      }
      if (checkErrors) {
        setLoading(false);
        return;
      }

      let [{ strSQLSave, firstCode }, strSQLShareApprover, strSQLUpdateStatus] =
        await Promise.all([
          ProcessStepApprovalDetail.getSqlSaveApprovalProcess({
            idsql,
            pwsql,
            processStep,
            RequirementDocumentNo: requirement.No,
            userID,
          }),
          RelatedEmployeeServices.getSqlShareApprovers({
            shareApprovers,
            RequirementDocumentNo: requirement.No,
            LoginID: userID,
          }),
          RequirementDocumentService.getSqlUpdateStatus({
            userID,
            requirement,
            status: 1,
            roundNumber: 1,
          }),
        ]);
      let strSQLUpdateStep = await RequirementDocumentService.getSqlUpdateStep({
        requirement,
        userID,
        processStepCode: firstCode,
      });
      let sqlSave =
        strSQLSave +
        strSQLShareApprover +
        strSQLUpdateStatus +
        strSQLUpdateStep;

      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlSave);

      if (pC.value[0].toString() === 'success') {
        // ResetValueColumn();
        // await GetListDef();
        setRequirement((pre) => ({
          ...pre,
          Status: 1,
          RoundNumber: 1,
          CurrentStep: firstCode,
          StatusDesc: 'Chờ phê duyệt',
          RequesterID: userID,
        }));
        setNotic({
          result: 'success',
          message: `Bạn đã trình phê duyệt quy trình thành công`,
        });
        try {
          await EmailServices.submissionLetter({
            idsql,
            pwsql,
            DocumentNo: requirement.No,
          });
          console.log('Email status handled successfully');
        } catch (error) {
          console.error('Error handling email status:', error);
        }
        setLoading(false);
        return { status: 'success' };
      } else {
        setNotic({
          result: 'error',
          message: `Lỗi không thể lưu ${pC.value[0]}`,
        });
      }
      setLoading(false);
    }
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="p-2 rounded-lg bg-blue-600 text-[#fff]"
          title={<p color="">Trình phê duyệt</p>}
          opens="save-report-process"
        />
        <Modal.Body
          name="save-report-process"
          title="Trình phê duyệt quy trình"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn có chắc chắn muốn trình phê duyệt quy trình không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
