import { useEffect, useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, InputFile } from "../../Common";
import { useAppContext } from "../../../Context/AppProvider";
import RequirementDocumentService from "../../../Services/RequirementDocument.service";
import { useLocation } from "react-router-dom";
import UploadFileServices from "../../../Services/UploadFile.service";
import AccessData from "../../../AccessData/AccessData";
import {
  strSqlDocumentEntry,
  strSqlEOfficeDocEntry,
} from "../../../SQLQueries/DocumentEntryQueries";

function UpdateReport({ ResetValueColumn, GetListDef, PageF, itemSelect }) {
  const [report, setReport] = useState({});
  const [fileUpload, setFileUpload] = useState([]);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();
  const {
    UploadFile,
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = location.state.params.tb[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReport((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setReport(itemSelect);
  };

  const handleSubmit = async () => {
    /*
      1. Check validate
      2. Upload file to server (if changed)
      3. Save data
    */
    setLoading(true);

    //validate
    if (!report.Title?.trim()) {
      setNotic({
        result: "error",
        message: "Tiêu đề không được để trống",
      });
      setLoading(false);
      return;
    }
    if (report.Title.length > 255) {
      setNotic({
        result: "error",
        message: "Tiêu đề có độ dài tối đa không được quá 255 ký tự!",
      });
      setLoading(false);
      return;
    }
    if (!fileUpload[0]?.name) {
      setNotic({
        result: "error",
        message: "Tài liệu chính chưa được tải lên!",
      });
      setLoading(false);
      return;
    }

    //upload files
    // check file exists
    // if (itemSelect.MainDocument !== fileUpload[0].name) {
    //   const count = await UploadFileServices.getCountFile({
    //     idsql,
    //     pwsql,
    //     filename: fileUpload[0].name,
    //   });

    //   if (count > 0) {
    //     setNotic({
    //       result: "error",
    //       message: "File " + fileUpload[0].name + " đã tồn tại!!!",
    //     });
    //     setLoading(false);
    //     return;
    //   }
    // }

    // upload to Files/<filename>
    let filename = "",
      pC;

    if (itemSelect.MainDocument !== fileUpload[0].name) {
      try {
        // filename = await AccessData.UploadFileServer(
        //   idsql,
        //   pwsql,
        //   `${PathUploadFile}Files/`,
        //   fileUpload[0].name,
        //   fileUpload[0].base64URL
        // );
        filename = await UploadFileServices.UploadSingleFile({
          idsql,
          pwsql,
          UploadFileLocation: `${UploadFile}Files/`,
          file: fileUpload[0],
        });
      } catch (err) {
        setNotic({
          result: "error",
          message: `Xảy ra lỗi khi tải tệp lên! ${err.message}`,
        });
        setLoading(false);
        return;
      }

      const strSqlEOfficeDE = strSqlEOfficeDocEntry({
        filename,
        userModify: userID,
        docNo: report.No,
      });

      const strSqlDE = strSqlDocumentEntry({
        filename,
        userModify: userID,
        docNo: report.No,
      });

      const strSQLReport = RequirementDocumentService.getSQLUpdate({
        userID,
        report: { ...report, MainDocument: filename },
      });

      pC = await AccessData.SetDatabase(
        idsql,
        pwsql,
        `${strSQLReport};${strSqlEOfficeDE};${strSqlDE}`
      );
    } else {
      const strSQLReport = RequirementDocumentService.getSQLUpdate({
        userID,
        report,
      });

      pC = await AccessData.SetDatabase(idsql, pwsql, strSQLReport);
    }

    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setLoading(false);
      setNotic({
        result: "success",
        message: `Cập nhật thông tin tờ trình ${report.No} thành công!!!`,
      });
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
      setLoading(false);
    }
  };

  const handleUpFile = (fileObj) => {
    setReport((pre) => ({
      ...pre,
      MainDocument: fileObj.name,
    }));
    setFileUpload([fileObj]);
  };

  useEffect(() => {
    setReport(itemSelect);
    setFileUpload([{ name: itemSelect.MainDocument }]);
  }, [itemSelect?.RowID]);

  return (
    <Modal>
      <Modal.Open
        className="divbutonH bg-orange-300 hover:bg-orange-400"
        title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
        opens="update-report"
      ></Modal.Open>
      <Modal.Body
        name="update-report"
        title="Tờ trình xin phê duyệt chủ trương, chi phí"
        closeBtn
        titleBtn="Cập nhật"
        typeBtn="update"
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
                value={report.Title}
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
                value={report.Description}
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
                files={fileUpload}
                onAddFile={handleUpFile}
                onRemoveFile={() => {}}
                isTimestamp={itemSelect.MainDocument === fileUpload[0]?.name}
              />
            </div>
          </InputContainer>
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default UpdateReport;
