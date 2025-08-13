import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../../AccessData/AccessData";
import InputContainer from "../../../Container/InputContainer";
import { Label, Modal, Input, InputFile } from "../../../Common";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../Context/AppProvider";
import UploadFileServices from "../../../../Services/UploadFile.service";

function AddBKTT({ ResetValueColumn, GetListDef, PageF, RequirementTypeNo }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const {
    UploadFile: PathUploadFile,
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = location.state.params.tb[0];

  const initRequirementDocument = {
    Title: "",
    Description: "",
    LoginID: userID,
    MainDocument: "",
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
        message: "Tài liệu chính chưa được tải lên!",
      });
      setLoading(false);
      return;
    } else {
      //upload file to server
      // const count = await UploadFileServices.getCountFile({
      //   idsql,
      //   pwsql,
      //   filename: file[0].name,
      // });

      // if (count > 0) {
      //   setNotic({
      //     result: "error",
      //     message: "File " + file[0].name + " đã tồn tại!!!",
      //   });
      //   setLoading(false);
      //   return;
      // }

      let fileName = "";
      try {
        fileName = await UploadFileServices.UploadSingleFile({
          idsql,
          pwsql,
          UploadFileLocation: `${PathUploadFile}Files/`,
          file: file[0],
        });
      } catch (e) {
        setNotic({
          result: "error",
          message: `Đã xảy ra lỗi! ${e.message}`,
        });
        setLoading(false);
        return;
      }

      //Đánh số CBR5
      const cbr5Code = await AccessData.GenerateCBR5Code(
        idsql,
        pwsql,
        "BKTT",
        userID
      );

      if (!cbr5Code) {
        setNotic({
          result: "error",
          message: "Lỗi tạo mã BKTT!",
        });
        setLoading(false);
      }

      //requirementDocument.No = cbr5Code;
      //requirementDocument.RequirementTypeNo = RequirementTypeNo;

      // let strSQLReport = "",
      //   strSQLEMeetingDocEntry = "",
      //   strSQLDocumentEntry = "";

      const objDataDocument = {
        TableName: "RequirementDocument",
        AttachFile: fileName,
        DocumentNo: cbr5Code,
        DocumentType: 1, // main document
        LoginID: userID,
        CategoryCode: RequirementTypeNo,
      };
      // const objDataDocument2 = {
      //   TableName: "RequirementDocument",
      //   AttachFile: fileName,
      //   DocumentNo: "cbr5Code",
      //   DocumentType: 1, // main document
      //   LoginID: userID,
      //   CategoryCode: RequirementTypeNo,
      // };
     // let ABCCHECJ = [objDataDocument, objDataDocument2];
      // [strSQLReport, strSQLDocumentEntry, strSQLEMeetingDocEntry] =
      //   await Promise.all([
      //     RequirementDocumentService.getSQLCreate({
      //       idsql,
      //       pwsql,
      //       objData: requirementDocument,
      //       RequirementTypeNo,
      //     }),
      //     getSQLInsertDE({ idsql, pwsql, objData: objDataDocument }),
      //     EOfficeDocumentEntryServices.getSQLInsert({
      //       idsql,
      //       pwsql,
      //       objData: objDataDocument,
      //     }),
      //   ]);
      let strcolin =
        "[No],[RequirementTypeNo],[LoginID],[Title],[Description],[MainDocument],[DocumentDate],[ApprovedDate]";
      let strcolinDocumentEntry =
        "[Table Name],[Document Type],[Attach File],[Document No_],[Login ID],[Last Date Modified],[Category Code]";
      let strcolinDMeetingDE =
        "[TableName],[DocumentType],[AttachFile],[DocumentNo],[LoginID],[CategoryCode],[LastDateModified]";
      let strSQL = await AccessData.GetListColumnTableMultiDatabase(
        idsql,
        pwsql,
        ["RequirementDocument", "Document Entry", "EOfficeDocumentEntry"],
        [strcolin, strcolinDocumentEntry, strcolinDMeetingDE],
        [requirementDocument, objDataDocument, objDataDocument],
        [["[DocumentDate]","[ApprovedDate]","[No]","[RequirementTypeNo]","[MainDocument]"],["[Last Date Modified]"],["[LastDateModified]"]]
        
      );
      strSQL = strSQL.replaceAll("0_0[No]0_", cbr5Code);
      strSQL = strSQL.replaceAll("0_0[RequirementTypeNo]0_", RequirementTypeNo);
      strSQL = strSQL.replaceAll("0_0[MainDocument]0_", fileName);
      strSQL = strSQL.replaceAll(
        "CONVERT(datetime,'0_0[DocumentDate]0_')",
        null
      );
      strSQL = strSQL.replaceAll(
        "CONVERT(datetime,'0_0[ApprovedDate]0_')",
        null
      );
      strSQL = strSQL.replaceAll(
        "CONVERT(datetime,'1_0[Last Date Modified]0_')",
        null
      );
      strSQL = strSQL.replaceAll("CONVERT(datetime,'2_0[LastDateModified]0_')", null);
      let pC = await AccessData.SetDatabase(
        idsql,
        pwsql,
        strSQL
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
        title="Bảng kiểm tuân thủ BKTT"
        closeBtn
        titleBtn="Tạo mới"
        typeBtn="success"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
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
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default AddBKTT;

