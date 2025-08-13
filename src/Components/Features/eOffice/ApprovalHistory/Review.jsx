import TextArea from "antd/es/input/TextArea";
import { InputFile, Label, Modal } from "../../../Common/index.js";
import { InputContainer } from "../../../Container/index.js";
import { FaRegCommentDots } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { useAppContext } from "../../../../Context/AppProvider.js";
import { useLocation } from "react-router-dom";
import UploadFileServices from "../../../../Services/UploadFile.service.js";
import EOfficeDocumentEntryServices from "../../../../Services/EOfficeDocumentEntry.service.js";
import ApprovalHistoryServices from "../../../../Services/RequirementApprovalHistory.service.js";
import { getSQLInsertDE } from "../../../../Services/DocumentEntry.service.js";
import AccessData from "../../../../AccessData/AccessData.js";
import UserSelect from "../../../Container/UserSelect.jsx";
import UserSetupServices from "../../../../Services/UserSetup.service.js";
import { IoMdPersonAdd } from "react-icons/io";
import RalatedEmployeeServices from "../../../../Services/RelatedEmployee.service.js";

function Review({ report }) {
  const { setLoading, setNotic } = useAppContext();
  const {
    UploadFile,
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = useLocation().state.params.tb[0];

  const [note, setNote] = useState("");
  const [file, setFile] = useState([]);
  const [users, setUsers] = useState([]);
  const [userSelected, setUserSelected] = useState([]);

  const getAllUsers = async () => {
    setLoading(true);
    const users = await UserSetupServices.getAllUserActive({ idsql, pwsql });
    if (users.length > 0) {
      setUsers(users);
      // setUsersFilter(users);
    }
    setLoading(false);
  };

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

    if (userSelected.length === 0) {
      setNotic({
        result: "error",
        message: "Bạn chưa chọn người soát xét",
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
    const objDataApprovalHistory = {
      No: no,
      ProcessStepNo: report.CurrentStep,
      DocumentNo: report.No,
      Round: report.RoundNumber,
      ApproverID: userID,
      Result: 2,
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
            objData: objDataApprovalHistory,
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
        objData: objDataApprovalHistory,
      });
    }

    const sqlUpdateReviewer = RalatedEmployeeServices.getSqlCreateReviewer({
      DocumentNo: report.No,
      UserID: userSelected[0],
      LoginID: userID,
      CurrentStep: report.CurrentStep,
    });


    let pC = await AccessData.SetDatabase(
      idsql,
      pwsql,
      filename
        ? `${strSQLHistory};${strSQLDocumentEntry};${strSQLEMeetingDocEntry};${sqlUpdateReviewer}`
        : `${strSQLHistory}${sqlUpdateReviewer}`
    );

    if (pC.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: "Gửi thành công",
      });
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

  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <Modal>
      <Modal.Open
        className="flex items-center gap-2 font-semibold"
        title={
          <>
            <FaRegCommentDots color="blue" />
            Yêu cầu soát xét
          </>
        }
        opens="additional"
      ></Modal.Open>
      <Modal.Body
        name="additional"
        title="Yêu cầu soát xét phiếu yêu cầu"
        titleBtn="Yêu cầu soát xét"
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
              <Label name="Người soát xét:" required />
            </div>
            <div className="w-3/4">
              <Modal>
                <Modal.Open
                  className="flex items-center hover:text-blue-500"
                  title={
                    <>
                      <IoMdPersonAdd />
                      <span className="p-2 font-semibold">
                        {userSelected || "Chọn"}
                      </span>
                    </>
                  }
                  opens="add-reviewer"
                ></Modal.Open>
                <Modal.Body
                  name="add-reviewer"
                  title="Chọn tài khoản"
                  closeBtn
                  titleBtn="Thêm"
                  typeBtn="success"
                  handleSubmit={async () => {
                    return { status: "success" };
                  }}
                >
                  <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                    <UserSelect
                      userList={users}
                      selectedList={userSelected}
                      handleSelected={setUserSelected}
                      requirementDoc={report}
                    />
                  </div>
                </Modal.Body>
              </Modal>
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

export default Review;
