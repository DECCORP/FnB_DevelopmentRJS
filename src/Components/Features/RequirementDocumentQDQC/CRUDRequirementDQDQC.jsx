import { useEffect, useState } from "react";
import * as IconsFa from "react-icons/fa6";
import * as IconsRi from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, InputFile } from "../../Common";
import moment from "moment";
import { useLocation } from "react-router-dom";
import { sqlUpdateRD } from "../../../SQLQueries/eOffice/UpdateRequirementDocument";

const formatDate = 'yyyy-MM-DD HH:mm:ss';

function AddQDQC({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  userID,
  RequirementTypeNo,
  setIsLoading,
  setNotic,
}) {
  const location = useLocation();
  const PathUploadFile = location.state.params.tb[0].UploadFile;

  const initRequirementDocument = {
    Title: "",
    Description: "",
    LoginID: "",
    MainDocument: [],
  };

  const [requirementDocument, setRequirementDocument] = useState(
    initRequirementDocument
  );
  const columnTable = [
    "[Entry No_]",
    "[Table ID]",
    "[Table Name]",
    "[Document Type]",
    "[Attach File]",
    "[Document No_]",
    "[Posting Date]",
    "[User ID]",
    "[Status]",
    "[Line No_]",
    "[Description]",
    "[RowID]",
    "[Login ID]",
    "[Last Date Modified]",
    "[Last User Modified]",
    "[Category Code]",
  ]
  const columnTableNoBracket = [
    "Entry No_",
    "Table ID",
    "Table Name",
    "Document Type",
    "Attach File",
    "Document No_",
    "Posting Date",
    "User ID",
    "Status",
    "Line No_",
    "Description",
    "RowID",
    "Login ID",
    "Last Date Modified",
    "Last User Modified",
    "Category Code",
  ]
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
      MainDocument: [fileObj],
    }));
  };

  const handleRemoveFile = () => {
    setRequirementDocument((pre) => ({
      ...pre,
      MainDocument: [],
    }));
  };

  const handleClear = () => {
    setRequirementDocument(initRequirementDocument);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //validate
    if (!requirementDocument.Title) {
      setNotic({
        result: "error",
        message: "Bạn chưa nhập tiêu đề",
      });
      setIsLoading(false);
      return;
    }
    if (requirementDocument.Title.length > 255) {
      setNotic({
        result: "error",
        message: "Tiêu đề có độ dài tối đa không được quá 255 ký tự!",
      });
      setIsLoading(false);
      return;
    }

    if (requirementDocument.MainDocument.length < 1) {
      setNotic({
        result: "error",
        message: "Bạn chưa thêm tờ trình!",
      });
      setIsLoading(false);
      return;
    } else {
      //upload file to server
      try {
        await AccessData.UploadFileServer(
          idsql,
          pwsql,
          `${PathUploadFile}Files/`,
          requirementDocument.MainDocument[0].name,
          requirementDocument.MainDocument[0].base64URL
        );
      } catch (err) {
        setNotic({
          result: "error",
          message: "Xảy ra lỗi khi tải file",
        });
        setIsLoading(false);
        return;
      }

      let strcolin =
        "[No], [RequirementTypeNo], [Status], [LoginID], [PostingDate], [Title], [Description], [MainDocument], [DocumentDate], [ApprovedDate]";

      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "RequirementDocument",
        strcolin
      );

      if (H) {
        let strSql = H.value[0];
        //Đánh số CBR5
        const no = await AccessData.GenerateCBR5Code(
          idsql,
          pwsql,
          "QDQC",
          userID
        );

        strSql = strSql.replaceAll("_0No0_", no);
        strSql = strSql.replaceAll("_0RequirementTypeNo0_", RequirementTypeNo);
        strSql = strSql.replaceAll("_0Status0_", 0);
        strSql = strSql.replaceAll("_0LoginID0_", userID);
        strSql = strSql.replaceAll(
          "_0PostingDate0_",
          moment().format("yyyy-MM-DD HH:mm:ss")
        );
        strSql = strSql.replaceAll("_0Title0_", requirementDocument.Title);
        strSql = strSql.replaceAll(
          "_0Description0_",
          requirementDocument.Description
        );
        strSql = strSql.replaceAll(
          "_0MainDocument0_",
          requirementDocument.MainDocument[0].name
        );
        strSql = strSql.replaceAll(
          "CONVERT(datetime,'_0DocumentDate0_')",
          null
        );
        strSql = strSql.replaceAll(
          "CONVERT(datetime,'_0ApprovedDate0_')",
          null
        );
        const initDocumentEntry = {
          EntryNo: 0,
          TableID: 0,
          TableName: "RequirementDocument",
          DocumentType: 0,
          AttachFile: "_0Attach File0_",
          DocumentNo: no,
          PostingDate: moment(new Date()).format(formatDate),
          UserID: userID,
          Status: 0,
          LineNo: 0,
          Description: requirementDocument.Description,
          RowID: 0,
          LoginID: userID,
          LastDateModified: moment(new Date()).format(formatDate),
          LastUserModified: userID,
          CategoryCode: RequirementTypeNo,
        }
        const data = Object.keys(initDocumentEntry);
        const listTypeOf = [
          ""+ typeof initDocumentEntry.EntryNo,
          ""+ typeof initDocumentEntry.TableID,
          ""+ typeof initDocumentEntry.TableName,
          ""+ typeof initDocumentEntry.DocumentType,
          ""+ typeof initDocumentEntry.AttachFile,
          ""+ typeof initDocumentEntry.DocumentNo,
          ""+ typeof initDocumentEntry.PostingDate,
          ""+ typeof initDocumentEntry.UserID,
          ""+ typeof initDocumentEntry.Status,
          ""+ typeof initDocumentEntry.LineNo,
          ""+ typeof initDocumentEntry.Description,
          ""+ typeof initDocumentEntry.RowID,
          ""+ typeof initDocumentEntry.LoginID,
          ""+ typeof initDocumentEntry.LastDateModified,
          ""+ typeof initDocumentEntry.LastUserModified,
          ""+ typeof initDocumentEntry.CategoryCode,
        ];
      let sqlDocumentEntry = await AccessData.SQLInsert(
        "Document Entry",
        columnTable,
        columnTableNoBracket,
        initDocumentEntry,
        data,
        listTypeOf,
        idsql,
        pwsql
      );
      sqlDocumentEntry = sqlDocumentEntry.replaceAll("_0Entry No_0_", 0);
      sqlDocumentEntry = sqlDocumentEntry.replaceAll("_0Attach File0_", requirementDocument.MainDocument[0].name);  
      let sqlInsert = sqlDocumentEntry +";"+ strSql;

        let pC = await AccessData.SetDatabase(idsql, pwsql, sqlInsert);
        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: "Tạo mới thành công",
          });
          handleClear();
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "error",
            message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
          });
          setIsLoading(false);
        }
      }
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-QDQC"
        ></Modal.Open>
        <Modal.Body
          name="add-QDQC"
          title="Thêm văn bản Quy định quy chế"
          closeBtn
          titleBtn="Tạo mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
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
                  files={requirementDocument.MainDocument || []}
                  onAddFile={handleUpFile}
                  onRemoveFile={handleRemoveFile}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export function UpdateQDQC({
  idsql,
  pwsql,
  ResetValueColumn,
  GetListDef,
  PageF,
  userID,
  itemSelect,
  setIsLoading,
  setNotic,
}) {
  const location = useLocation();
  const PathUploadFile = location.state.params.tb[0].UploadFile;
  const [files, setFiles] = useState([])

  // const initRequirementDocument = {
  //   Title: "",
  //   Description: "",
  //   LoginID: "",
  //   MainDocument: [],
  // };

  const [requirementDocument, setRequirementDocument] = useState(
    itemSelect
  );

  useEffect(() => {
    setFiles([{name: requirementDocument.MainDocument}])
  }, [requirementDocument.RowID])
  const columnTable = [
    "[Entry No_]",
    "[Table ID]",
    "[Table Name]",
    "[Document Type]",
    "[Attach File]",
    "[Document No_]",
    "[Posting Date]",
    "[User ID]",
    "[Status]",
    "[Line No_]",
    "[Description]",
    "[RowID]",
    "[Login ID]",
    "[Last Date Modified]",
    "[Last User Modified]",
    "[Category Code]",
  ]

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
    setFiles([fileObj]);
  };

  const handleRemoveFile = () => {
    setRequirementDocument((pre) => ({
      ...pre,
      MainDocument: "",
    }));
    setFiles([]);
  };

  const handleClear = () => {
    setRequirementDocument({});
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    //validate
    if (!requirementDocument.Title) {
      setNotic({
        result: "error",
        message: "Bạn chưa nhập tiêu đề",
      });
      setIsLoading(false);
      return;
    }
    if (requirementDocument.Title.length > 255) {
      setNotic({
        result: "error",
        message: "Tiêu đề có độ dài tối đa không được quá 255 ký tự!",
      });
      setIsLoading(false);
      return;
    }

    if (requirementDocument.MainDocument.length < 1) {
      setNotic({
        result: "error",
        message: "Bạn chưa thêm tờ trình!",
      });
      setIsLoading(false);
      return;
    } else {
      //upload file to server
      try {
        await AccessData.UploadFileServer(
          idsql,
          pwsql,
          `${PathUploadFile}Files/`,
          files[0].name,
          files[0].base64URL
        );
      } catch (err) {
        setNotic({
          result: "error",
          message: "Xảy ra lỗi khi tải file",
        });
        setIsLoading(false);
        return;
      }          
      let sqlRequirementDocument = sqlUpdateRD({...requirementDocument, MainDocument: files[0].name}, userID);        
        const initDocumentEntry = {
          EntryNo: 0,
          TableID: 0,
          TableName: "RequirementDocument",
          DocumentType: 0,
          AttachFile: files[0].name,
          DocumentNo: requirementDocument.No,
          PostingDate: moment(new Date()).format(formatDate),
          UserID: userID,
          Status: 0,
          LineNo: 0,
          Description: requirementDocument.Description,
          RowID: 0,
          LoginID: userID,
          LastDateModified: moment(new Date()).format(formatDate),
          LastUserModified: userID,
          CategoryCode: "",
        }
        const data = Object.keys(initDocumentEntry);
        const listTypeOf = [
          ""+ typeof initDocumentEntry.EntryNo,
          ""+ typeof initDocumentEntry.TableID,
          ""+ typeof initDocumentEntry.TableName,
          ""+ typeof initDocumentEntry.DocumentType,
          ""+ typeof initDocumentEntry.AttachFile,
          ""+ typeof initDocumentEntry.DocumentNo,
          ""+ typeof initDocumentEntry.PostingDate,
          ""+ typeof initDocumentEntry.UserID,
          ""+ typeof initDocumentEntry.Status,
          ""+ typeof initDocumentEntry.LineNo,
          ""+ typeof initDocumentEntry.Description,
          ""+ typeof initDocumentEntry.RowID,
          ""+ typeof initDocumentEntry.LoginID,
          ""+ typeof initDocumentEntry.LastDateModified,
          ""+ typeof initDocumentEntry.LastUserModified,
          ""+ typeof initDocumentEntry.CategoryCode,
        ];
        let sqlDocumentEntry = await AccessData.sqlUpdate(
          "[Document Entry]",
          columnTable,
          initDocumentEntry,
          data,
          listTypeOf
        );
      sqlDocumentEntry = sqlDocumentEntry.substring(0, sqlDocumentEntry.length -11);
      sqlDocumentEntry += `[Attach File] = N'${files[0].name}' and [Document No_] = N'${requirementDocument.No}'`; 
      let sqlUpdate = sqlDocumentEntry +";"+ sqlRequirementDocument;

        let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListDef(PageF);
          setNotic({
            result: "success",
            message: "Cập nhật thành công",
          });
          handleClear();
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "error",
            message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
          });
          setIsLoading(false);
        }
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="update-QDQC"
        ></Modal.Open>
        <Modal.Body
          name="update-QDQC"
          title="Chỉnh sửa văn bản Quy định quy chế"
          closeBtn
          titleBtn="Chỉnh sửa"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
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
                  name="update-MainDocument"
                  files={files} //[{name: }. {name: , base64}]
                  onAddFile={handleUpFile}
                  onRemoveFile={handleRemoveFile}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default AddQDQC;
