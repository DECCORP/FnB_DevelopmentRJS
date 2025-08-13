import TextArea from 'antd/es/input/TextArea';
import { InputFile, Label, Modal } from '../../../Common';
import { InputContainer } from '../../../Container';
import { FaRegCheckCircle } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import { useAppContext } from '../../../../Context/AppProvider';
import { useLocation } from 'react-router-dom';
import UploadFileServices from '../../../../Services/UploadFile.service';
import EOfficeDocumentEntryServices from '../../../../Services/EOfficeDocumentEntry.service';
import ApprovalHistoryServices from '../../../../Services/RequirementApprovalHistory.service.js';
import { getSQLInsertDE } from '../../../../Services/DocumentEntry.service.js';
import AccessData from '../../../../AccessData/AccessData';
import RequirementDocumentService from '../../../../Services/RequirementDocument.service.js';
import ProcessStepApprovalDetail from '../../../../Services/ProcessStepApprovalDetail.service.js';
import EmailServices from '../../../../Services/Email.service.js';

function AddApproval({ report, setReport, setHistoryTrigger, processStep }) {
  const { setLoading, setNotic } = useAppContext();
  const {
    UploadFile,
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = useLocation().state.params.tb[0];
  const [note, setNote] = useState('');
  const [file, setFile] = useState([]);
  const [nextStep, setNextStep] = useState({}); //next step

  const handleUpFile = (fileObj) => {
    setFile([fileObj]);
  };

  const handleRemoveFile = () => {
    setFile([]);
  };

  const handleClear = () => {
    setNote('');
    setFile([]);
  };

  const handleSubmit = async () => {
    setLoading(true);
    //validate
    if (!note?.trim()) {
      setNotic({
        result: 'error',
        message: 'Ý kiến/Ghi chú không được bỏ trống',
      });
      setLoading(false);
      return;
    }

    let shareApprovers2 = new Set([]);
    for (let i = 0; i < processStep.length; i++) {
      shareApprovers2.add(processStep[i].ApproverID);
    }

    //upload file
    let filename;
    if (file.length === 1) {
      try {
        filename = await UploadFileServices.UploadSingleFile({
          idsql,
          pwsql,
          UploadFileLocation: `${UploadFile}Files/`,
          file: file[0],
        });
      } catch (err) {
        setNotic({
          result: 'error',
          message: err.message,
        });
        setLoading(false);
        return;
      }
    }

    // generate order no
    const no = await AccessData.GenerateOrderNo(idsql, pwsql, 'RAHistory', '');

    // update to db
    const objData = {
      No: no,
      ProcessStepNo: report.CurrentStep,
      DocumentNo: report.No,
      Round: report.RoundNumber,
      ApproverID: userID,
      Result: 1,
      Note: note,
      File: filename,
      LoginID: userID,
    };

    let strSQLHistory = '',
      strSQLEMeetingDocEntry = '',
      strSQLDocumentEntry = '';

    if (filename) {
      const objDataDocument = {
        TableName: 'RequirementApprovalHistory',
        AttachFile: filename,
        DocumentNo: no,
        LoginID: userID,
      };

      [strSQLHistory, strSQLDocumentEntry, strSQLEMeetingDocEntry] =
        await Promise.all([
          ApprovalHistoryServices.getSQLCreate({
            idsql,
            pwsql,
            objData,
          }),
          getSQLInsertDE({ idsql, pwsql, objData: objDataDocument }),
          EOfficeDocumentEntryServices.getSQLInsert({
            idsql,
            pwsql,
            objData: objDataDocument,
          }),
        ]);
    } else {
      strSQLHistory = await ApprovalHistoryServices.getSQLCreate({
        idsql,
        pwsql,
        objData,
      });
    }

    // update next step
    let sqlUpdateCurrentStep = '';
    // if curent step is final step
    if (!nextStep.Code) {
      sqlUpdateCurrentStep = RequirementDocumentService.getSqlUpdateStatus({
        userID,
        requirement: report,
        status: 2,
      });
    } else {
      sqlUpdateCurrentStep = await RequirementDocumentService.getSqlUpdateStep({
        requirement: report,
        userID: userID,
        processStepCode: nextStep.Code,
      });
    }

    let pC = await AccessData.SetDatabase(
      idsql,
      pwsql,
      filename
        ? `${strSQLHistory};${strSQLDocumentEntry};${strSQLEMeetingDocEntry};${sqlUpdateCurrentStep}`
        : `${strSQLHistory};${sqlUpdateCurrentStep}`
    );

    if (pC.value[0].toString() === 'success') {
      setNotic({
        result: 'success',
        message: 'Gửi thành công',
      });
      setReport((pre) => ({
        ...pre,
        Status: nextStep.Code ? 1 : 2,
        bStatus: nextStep.Code ? 'Chờ phê duyệt' : 'Đã phê duyệt',
        CurrentStep: nextStep.Code || null,
      }));
      setHistoryTrigger(new Date().getTime());
      try {
        if (nextStep.Code) {
          await EmailServices.submissionLetter({
            idsql,
            pwsql,
            DocumentNo: report.No,
          });
        } else {
          await EmailServices.approveLetter({
            idsql,
            pwsql,
            DocumentNo: report.No,
          });
          if (report.RequirementTypeNo === 'RMT00000003') {
            await EmailServices.BKTTInspectorLetter({
              idsql,
              pwsql,
              DocumentNo: report.No,
              shareApprovers2,
            });
          }
        }
      } catch (error) {
        console.error('Error handling email status:', error);
      }

      handleClear();
      setLoading(false);
      return { status: 'success' };
    } else {
      setNotic({
        result: 'error',
        message: `Lỗi không thể gửi??? ${pC.value[0].toString()}`,
      });
      setLoading(false);
    }
  };

  const getCurrentAndNextStep = async (report) => {
    setLoading(true);
    const response = await ProcessStepApprovalDetail.getNextStep({
      idsql,
      pwsql,
      requirementDocNo: report.No,
      currentStep: report.CurrentStep,
    });

    setNextStep(response);

    setLoading(false);
  };

  useEffect(() => {
    getCurrentAndNextStep(report);
  }, [report.CurrentStep, report.No]);

  return (
    <Modal>
      <Modal.Open
        className="flex items-center gap-2 font-semibold"
        title={
          <>
            <FaRegCheckCircle color="green" />
            Phê duyệt
          </>
        }
        opens="add-approval-history"
      ></Modal.Open>
      <Modal.Body
        name="add-approval-history"
        title="Phê duyệt"
        closeBtn
        titleBtn="Gửi"
        typeBtn="success"
        handleSubmit={handleSubmit}
        // handleClear={handleClearCustomer}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Ý kiến/Ghi chú:" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <TextArea
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Tài liệu đính kèm:" />
            </div>
            <div className="w-3/4 ">
              <InputFile
                name="file"
                files={file}
                onAddFile={handleUpFile}
                onRemoveFile={handleRemoveFile}
              />
            </div>
          </InputContainer>
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default AddApproval;
