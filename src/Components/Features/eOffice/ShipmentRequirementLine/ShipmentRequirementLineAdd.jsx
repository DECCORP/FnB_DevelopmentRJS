import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../../AccessData/AccessData";
import InputContainer from "../../../Container/InputContainer";
import { Label, Modal, Input, InputFile } from "../../../Common";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../Context/AppProvider";
//import RequirementDocumentService from "../../../../Services/RequirementDocument.service";
//import { getSQLInsertDE } from "../../../../Services/DocumentEntry.service";
//import UploadFileServices from "../../../Services/UploadFile.service";
//import EOfficeDocumentEntryServices from "../../../../Services/EOfficeDocumentEntry.service";
import UploadFileServices from "../../../../Services/UploadFile.service";
import {
  strSQLUser,
  strDepartment,
} from "../../../../SQLQueries/eOffice/ShipmentRequirementLineQueries";
import { SelectList } from "../../../Common";

function ShipmentRequirementLineAdd({
  ResetValueColumn,
  GetListDef,
  PageF,
  RequirementTypeNo,
}) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const {
    UploadFile: PathUploadFile,
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = location.state.params.tb[0];

  const initRequirementDocument = {
    AttachFiles: "",
    No: "",
    DocumentName: "",
    Approver: "",
    Signer: "",
    Destination: "",
    Abstract: "",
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
  const handleSelect = (name, value) => {
    setRequirementDocument((pre) => ({
      ...pre,
      [name]: value,
    }));
  };
  const handleUpFile = (fileObj) => {
    setRequirementDocument((pre) => ({
      ...pre,
      AttachFiles: fileObj.name,
    }));
    setFile([fileObj]);
  };

  const handleRemoveFile = () => {
    setRequirementDocument((pre) => ({
      ...pre,
      AttachFiles: "",
    }));
    setFile([]);
  };

  const handleClear = () => {
    setRequirementDocument(initRequirementDocument);
    setFile([]);
  };
  let title = "";
    if (RequirementTypeNo === "RMT00000001") {
      title = "cấp sở - Công văn đi khác";
    } else if (RequirementTypeNo === "RMT00000006") {
      title = "cấp Bộ - Ngang Bộ";
    }
  const handleSubmit = async () => {
    /*
      1. Check validate
      2. Upload file to server
      3. Create CBR5 code
      4. Save data
    */
  
    //validate
    if (!requirementDocument.DocumentName?.trim()) {
      setNotic({
        result: "error",
        message: "Tên văn bản không được bỏ trống",
      });
      setLoading(false);
      return;
    }
    if (requirementDocument.DocumentName.length > 255) {
      setNotic({
        result: "error",
        message: "Tên văn bản có độ dài tối đa không được quá 255 ký tự!",
      });
      setLoading(false);
      return;
    }
    if (!requirementDocument.Approver?.trim()) {
      setNotic({
        result: "error",
        message: "CBLĐ phê duyệt không được bỏ trống!",
      });
      setLoading(false);
      return;
    }
    if (!requirementDocument.Approver?.trim()) {
      setNotic({
        result: "error",
        message: "CBLĐ phê duyệt không được bỏ trống!",
      });
      setLoading(false);
      return;
    }
    if (!requirementDocument.Signer?.trim()) {
      setNotic({
        result: "error",
        message: "CBLĐ ký văn bản không được bỏ trống!",
      });
      setLoading(false);
      return;
    }
    if (!requirementDocument.Destination?.trim()) {
      setNotic({
        result: "error",
        message: "Cơ quan/Nơi nhận VB không được bỏ trống!",
      });
      setLoading(false);
      return;
    }
    if (requirementDocument.AttachFiles.length < 1) {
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
        "CVDi",
        userID
      );

      if (!cbr5Code) {
        setNotic({
          result: "error",
          message: "Lỗi tạo mã công văn đi " + title + "!",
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

      const objDataRequirementDocument = {
        // TableName: "RequirementDocument",
        No: cbr5Code,
        Title: "",
        RequirementTypeNo: RequirementTypeNo,
        Description: "",
        LoginID: userID,
        MainDocument: fileName,
      };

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
      let strcolinShipment =
        "[No],[DocumentName],[Abstract],[Destination],[Approver],[Signer]";
      let strcolin =
        "[No],[RequirementTypeNo],[LoginID],[Title],[Description],[MainDocument],[DocumentDate],[ApprovedDate]";
      let strcolinDocumentEntry =
        "[Table Name],[Document Type],[Attach File],[Document No_],[Login ID],[Last Date Modified],[Category Code]";
      let strcolinDMeetingDE =
        "[TableName],[DocumentType],[AttachFile],[DocumentNo],[LoginID],[CategoryCode],[LastDateModified]";
      let strSQL = await AccessData.GetListColumnTableMultiDatabase(
        idsql,
        pwsql,
        [
          "ShipmentRequirementLine",
          "RequirementDocument",
          "Document Entry",
          "EOfficeDocumentEntry",
        ],
        [strcolinShipment, strcolin, strcolinDocumentEntry, strcolinDMeetingDE],
        [
          requirementDocument,
          objDataRequirementDocument,
          objDataDocument,
          objDataDocument,
        ],
        [
          ["[No]"],
          ["[DocumentDate]", "[ApprovedDate]"],
          ["[Last Date Modified]"],
          ["[LastDateModified]"],
        ]
      );
      strSQL = strSQL.replaceAll("0_0[No]0_", cbr5Code);
      // strSQL = strSQL.replaceAll("0_0[AttachFiles]0_", fileName);
      strSQL = strSQL.replaceAll(
        "CONVERT(datetime,'1_0[DocumentDate]0_')",
        null
      );
      strSQL = strSQL.replaceAll(
        "CONVERT(datetime,'1_0[ApprovedDate]0_')",
        null
      );
      strSQL = strSQL.replaceAll(
        "CONVERT(datetime,'2_0[Last Date Modified]0_')",
        null
      );
      strSQL = strSQL.replaceAll(
        "CONVERT(datetime,'3_0[LastDateModified]0_')",
        null
      );

      // let pC = await AccessData.SetDatabase(
      //   idsql,
      //   pwsql,
      //   `${strSQLReport};${strSQLDocumentEntry};${strSQLEMeetingDocEntry}`
      // );
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: "Thêm mới thành công công văn đi " + title,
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
        title={`Công văn đi ${title}`}
        closeBtn
        titleBtn="Tạo mới"
        typeBtn="success"
        handleSubmit={handleSubmit}
        handleClear={handleClear}
      >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Tên văn bản" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="DocumentName"
                name="DocumentName"
                value={requirementDocument.DocumentName}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Trích yếu" />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <Input
                id="Abstract"
                name="Abstract"
                value={requirementDocument.Abstract}
                onChange={handleChange}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="CBLĐ phê duyệt:" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <SelectList
                name="Approver"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                strSQL={strSQLUser}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="CBLĐ ký văn bản:" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <SelectList
                name="Signer"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                strSQL={strSQLUser}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Cơ quan/Nơi nhận VB:" required />
            </div>
            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
              <SelectList
                name="Destination"
                onChange={handleSelect}
                loading={setLoading}
                idsql={idsql}
                pwsql={pwsql}
                strSQL={strDepartment}
              />
            </div>
          </InputContainer>
          <InputContainer>
            <div className="w-1/4 max-[599px]:w-full">
              <Label name="Tài liệu chính" required />
            </div>
            <div className="w-3/4 border-[#d6d6d6]">
              <InputFile
                name="AttachFiles"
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

export default ShipmentRequirementLineAdd;
