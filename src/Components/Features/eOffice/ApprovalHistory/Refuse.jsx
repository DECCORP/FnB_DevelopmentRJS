import TextArea from "antd/es/input/TextArea";
import { InputFile, Label, Modal } from "../../../Common/index.js";
import { InputContainer } from "../../../Container/index.js";
import { BsBoxArrowInLeft } from "react-icons/bs";
import { useState } from "react";
import { useAppContext } from "../../../../Context/AppProvider.js";
import { useLocation } from "react-router-dom";
import UploadFileServices from "../../../../Services/UploadFile.service.js";
import EOfficeDocumentEntryServices from "../../../../Services/EOfficeDocumentEntry.service.js";
import ApprovalHistoryServices from "../../../../Services/RequirementApprovalHistory.service.js";
import { getSQLInsertDE } from "../../../../Services/DocumentEntry.service.js";
import AccessData from "../../../../AccessData/AccessData.js";
import RequirementDocumentService from "../../../../Services/RequirementDocument.service.js";
import EmailServices from "../../../../Services/Email.service.js";
function Refuse({ report, setReport }) {
  const { setLoading, setNotic } = useAppContext();
  const {
    UploadFile,
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = useLocation().state.params.tb[0];
  const [note, setNote] = useState("");
  const [file, setFile] = useState([]);

  const handleUpFile = (fileObj) => {
    setFile([fileObj]);
  };

  const handleRemoveFile = () => {
    setFile([]);
  };

  const handleClear = () => {
    setNote("");
    setFile([]);
  };

  const handleSubmit = async () => {
    setLoading(true);
    //validate
    if (!note?.trim()) {
      setNotic({
        result: "error",
        message: "Ý kiến/Ghi chú không được bỏ trống",
      });
      setLoading(false);
      return;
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
          result: "error",
          message: `Xảy ra lỗi khi tải tệp lên! ${err.message}`,
        });
        setLoading(false);
        return;
      }
    }

    // generate order no
    const no = await AccessData.GenerateOrderNo(idsql, pwsql, "RAHistory", "");

    // update to db
    const objData = {
      No: no,
      ProcessStepNo: report.CurrentStep,
      DocumentNo: report.No,
      Round: report.RoundNumber,
      ApproverID: userID,
      Result: 4,
      Note: note,
      File: filename,
      LoginID: userID,
    };

    let strSQLHistory = "",
      strSQLEMeetingDocEntry = "",
      strSQLDocumentEntry = "";

    if (filename) {
      const objDataDocument = {
        TableName: "RequirementApprovalHistory",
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

    const sqlUpdateStatus = await RequirementDocumentService.getSqlUpdateStatus(
      {
        userID,
        requirement: report,
        status: 6,
      }
    );

    let pC = await AccessData.SetDatabase(
      idsql,
      pwsql,
      filename
        ? `${strSQLHistory};${strSQLDocumentEntry};${strSQLEMeetingDocEntry};${sqlUpdateStatus}`
        : `${strSQLHistory};${sqlUpdateStatus}`
    );

    if (pC.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: "Đã xác nhận từ chối",
      });
      try {
        await EmailServices.rejectedLetter({idsql,pwsql,DocumentNo:report.No});
      } catch (error) {
        console.error("Error handling email status:", error);
      }
      setReport((pre) => ({ ...pre, Status: 6 ,bStatus:'Bị từ chối'}));
      //GetListDef(1)
      handleClear();
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể gửi??? ${pC.value[0].toString()}`,
      });
      setLoading(false);
    }
  };

  return (
    <Modal>
      <Modal.Open
        className="flex items-center gap-2 font-semibold"
        title={
          <>
            <BsBoxArrowInLeft color="red" />
            Từ chối
          </>
        }
        opens="Refuse"
      ></Modal.Open>
      <Modal.Body
        name="Refuse"
        title="Từ chối tờ trình"
        closeBtn
        titleBtn="Xác nhận"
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

export default Refuse;
