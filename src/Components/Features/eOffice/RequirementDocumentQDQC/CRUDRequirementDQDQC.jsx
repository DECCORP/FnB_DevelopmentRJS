import { useEffect, useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../../AccessData/AccessData";
import InputContainer from "../../../Container/InputContainer";
import { Label, Modal, Input, InputFile } from "../../../Common";
import { useLocation } from "react-router-dom";
import { sqlUpdateRD } from "../../../../SQLQueries/eOffice/UpdateRequirementDocument";
import EOfficeDocumentEntryServices from "../../../../Services/EOfficeDocumentEntry.service";
import { strSqlDocumentEntry, strSqlEOfficeDocEntry } from "../../../../SQLQueries/DocumentEntryQueries";
import { useAppContext } from "../../../../Context/AppProvider";
import { IoIosTrash } from "react-icons/io";
import UploadFileServices from "../../../../Services/UploadFile.service";
import RequirementDocumentService from "../../../../Services/RequirementDocument.service";
import { getSQLInsertDE } from "../../../../Services/DocumentEntry.service";
import { TiCancel } from "react-icons/ti";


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
    handleRemoveFile();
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
        message: "Bạn chưa thêm tài liệu!",
      });
      setIsLoading(false);
      return;
    
    } else {
      // console.log(file);
      //upload file to server
      let fileName = "";
        try {
           fileName = await UploadFileServices.UploadSingleFile({idsql, pwsql, UploadFileLocation: `${PathUploadFile}Files/`, file: file[0] })
        } catch (e) {
            setNotic({
                result: "error",
                message: `Đã xảy ra lỗi! ${e.message}`,
            });
            setIsLoading(false);
            return;
        }
      
       //Đánh số CBR5 
      const cbr5Code = await AccessData.GenerateCBR5Code(
        idsql,
        pwsql,
        "QDQC",
        userID
      );
      if (!cbr5Code) {
        setNotic({
          result: "error",
          message: "Lỗi tạo mã tờ trình!",
        });
        setIsLoading(false);
        return;
      }
      const objDataDocument = {
        TableName: "RequirementDocument",
        AttachFile: fileName,
        DocumentNo: cbr5Code,
        DocumentType: 1, // main document
        LoginID: userID,
      };
      let strSQLQDQC = "",
        strSQLEMeetingDocEntry = "",
        strSQLDocumentEntry = "";
     
      [strSQLQDQC, strSQLDocumentEntry, strSQLEMeetingDocEntry] =
        await Promise.all([
          RequirementDocumentService.getSQLCreate({
            idsql,
            pwsql,
            objData: {...requirementDocument , cbr5Code, MainDocument: fileName},
            RequirementTypeNo,
          }),
          getSQLInsertDE({ idsql, pwsql, objData: objDataDocument }),
          EOfficeDocumentEntryServices.getSQLInsert({
            idsql,
            pwsql,
            objData: objDataDocument,
          }),
        ]);
        // console.log(`${strSQLQDQC};${strSQLDocumentEntry};${strSQLEMeetingDocEntry}`);
        // setIsLoading(false);
      
      
        let pC = await AccessData.SetDatabase(idsql, pwsql, `${strSQLQDQC};${strSQLDocumentEntry};${strSQLEMeetingDocEntry}`);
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
                  files={file}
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
    setRequirementDocument(itemSelect);
    handleRemoveFile();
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
        message: "Bạn chưa thêm quy định quy chế!",
      });
      setIsLoading(false);
      return;
    } else {
      //upload file to server
      let fileName = "";
      if(files[0].name !== itemSelect.MainDocument){
        try {
           fileName = await UploadFileServices.UploadSingleFile({idsql, pwsql, UploadFileLocation: `${PathUploadFile}Files/`, file: files[0] })
        } catch (e) {
            setNotic({
                result: "error",
                message: `Đã xảy ra lỗi! ${e.message}`,
            });
            setIsLoading(false);
            return;
        }
      }
      else fileName = itemSelect.MainDocument;
        
      let sqlRequirementDocument = sqlUpdateRD({...requirementDocument, MainDocument: fileName}, userID);        
      const strSqlDE = strSqlDocumentEntry({
        filename: fileName,
        userModify: userID,
        docNo: requirementDocument.No,
      });
      const strSqlEOfficeDE = strSqlEOfficeDocEntry({
        filename: fileName,
        userModify: userID,
        docNo: requirementDocument.No,
      });
      let sqlUpdate = strSqlDE +";"+ sqlRequirementDocument + ";" + strSqlEOfficeDE;   
      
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
                  isTimestamp={itemSelect.MainDocument === files[0]?.name}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
export function CancelQDQC({ itemSelect, GetListDef, ResetValueColumn, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let strSql = RequirementDocumentService.getSqlUpdateStatus({userID, requirement: itemSelect, status: 404});
    
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã hủy thông tin quy định quy chế ${itemSelect.No} thành công`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
      });
    }
    setLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-btnCancel"
          title={<TiCancel size={18} color="#fff" />}
          opens="cancel-qdqc"
        />
        <Modal.Body
          name="cancel-qdqc"
          title="Hủy thông tin Quy định quy chế"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn hủy thông tin quy định quy chế 
             {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
export function DeleteQDQC({ itemSelect, GetListDef, ResetValueColumn, PageF }) {
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const { id: idsql, pw: pwsql } = location.state.params.tb[0];

  const handleSubmit = async () => {
    setLoading(true);
    let strSql = `DELETE FROM [RequirementDocument] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: `Bạn đã xóa thông tin quy định quy chế ${itemSelect.No} thành công`,
      });
      setLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể xóa ${pC.value[0]}`,
      });
    }
    setLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-red-600 hover:bg-red-700" 
         title={<IoIosTrash size={18} color="#fff"  title="Xóa dữ liệu" />}
          opens="delete-qdqc"
        />
        <Modal.Body
          name="delete-qdqc"
          title="Xóa thông tin Quy định quy chế"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xóa thông tin quy định quy chế
            {itemSelect.No} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default AddQDQC;
