import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, InputFile } from "../../Common";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../Context/AppProvider";
import RequirementDocumentService from "../../../Services/RequirementDocument.service";
import { getSQLInsertDE } from "../../../Services/DocumentEntry.service";
import UploadFileServices from "../../../Services/UploadFile.service";
import EOfficeDocumentEntryServices from "../../../Services/EOfficeDocumentEntry.service";
import { Checkbox } from "antd";

function AddReport({ ResetValueColumn, GetListDef, PageF, RequirementTypeNo }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const {
    UploadFile,
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = location.state.params.tb[0];

  const initRequirementDocument = {
    Title: "",
    Description: "",
    LoginID: userID,
    MainDocument: "",
    SendToLeader: false,
  };

  const [file, setFile] = useState([]);
  const [requirementDocument, setRequirementDocument] = useState(
    initRequirementDocument
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRequirementDocument((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleUpFile = (fileObj) => {
    setRequirementDocument((pre) => ({
      ...pre,
      MainDocument: fileObj.name,
    }));
    setFile([fileObj]);
  };

  const handleRemoveFile = () => {
    setRequirementDocument((pre) => ({
      ...pre,
      MainDocument: "",
    }));
    setFile([]);
  };

  const handleClear = () => {
    setRequirementDocument(initRequirementDocument);
    setFile([]);
  };

  const handleSubmit = async () => {
    /*
      1. Check validate
      2. Upload file to server
      3. Create CBR5 code
      4. Save data
    */

    setLoading(true);
    //validate
    if (!requirementDocument.Title?.trim()) {
      setNotic({
        result: "error",
        message: "Tiêu đề không được bỏ trống",
      });
      setLoading(false);
      return;
    }
    if (requirementDocument.Title.length > 255) {
      setNotic({
        result: "error",
        message: "Tiêu đề có độ dài tối đa không được quá 255 ký tự!",
      });
      setLoading(false);
      return;
    }

    if (requirementDocument.MainDocument.length < 1) {
      setNotic({
        result: "error",
        message: "Bạn chưa thêm tờ trình!",
      });
      setLoading(false);
      return;
    } else {
      let filename;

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

      //Đánh số CBR5
      const cbr5Code = await AccessData.GenerateCBR5Code(
        idsql,
        pwsql,
        "TTR",
        userID
      );

      if (!cbr5Code) {
        setNotic({
          result: "error",
          message: "Lỗi tạo mã tờ trình!",
        });
        setLoading(false);
      }

      let strSQLReport = "",
        strSQLEMeetingDocEntry = "",
        strSQLDocumentEntry = "";

      const objDataDocument = {
        TableName: "RequirementDocument",
        AttachFile: filename,
        DocumentNo: cbr5Code,
        DocumentType: 1, // main document
        LoginID: userID,
      };

      [strSQLReport, strSQLDocumentEntry, strSQLEMeetingDocEntry] =
        await Promise.all([
          RequirementDocumentService.getSQLCreate({
            idsql,
            pwsql,
            objData: {
              ...requirementDocument,
              cbr5Code,
              MainDocument: filename,
            },
            RequirementTypeNo,
          }),
          getSQLInsertDE({ idsql, pwsql, objData: objDataDocument }),
          EOfficeDocumentEntryServices.getSQLInsert({
            idsql,
            pwsql,
            objData: objDataDocument,
          }),
        ]);

      let pC = await AccessData.SetDatabase(
        idsql,
        pwsql,
        `${strSQLReport};${strSQLDocumentEntry};${strSQLEMeetingDocEntry}`
      );

      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: "Thêm mới thành công",
        });
        handleClear();
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
    }
  };

  return (
    <Modal>
      <Modal.Open
        className="divbutonH bg-[#02c41c] hover:bg-green-600"
        title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
        opens="add-report"
      ></Modal.Open>
      <Modal.Body
        name="add-report"
        title="Tờ trình xin phê duyệt chủ trương, chi phí"
        closeBtn
        titleBtn="Tạo mới"
        typeBtn="success"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      >
        <div className="items-center justify-center max-w-screen-sm md:w-screen flex-wrap pr-2 max-[899px]:w-full">
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Tiêu đề" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="Title"
                name="Title"
                value={requirementDocument.Title}
                onChange={handleChange}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Mô tả" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="Description"
                name="Description"
                value={requirementDocument.Description}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Tài liệu chính" required />
            </div>
            <div className="w-3/4 border-[#d6d6d6]">
              <InputFile
                name="MainDocument"
                files={file}
                onAddFile={handleUpFile}
                onRemoveFile={handleRemoveFile}
              />
            </div>
          </InputContainer>

          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label
                name="Gửi email đến Lãnh đạo cao hơn"
                className="text-wrap"
              />
            </div>
            <div className="w-3/4 border-[#d6d6d6]">
              <Checkbox
                onChange={(e) => {
                  setRequirementDocument((pre) => ({
                    ...pre,
                    SendToLeader: e.target.checked,
                  }));
                }}
              ></Checkbox>
            </div>
          </InputContainer>
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default AddReport;
