import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, InputFile } from "../../Common";
import { useAppContext } from "../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import {
  getSQLInsertDE,
  getSQLInsertDMeetingDE,
} from "../../../Services/DocumentEntry.service";
import { getSQLInsertDepartmentStructure } from "../../../SQLQueries/DMeetingDepartmentStructureQueries";
import validateCode from "../../Helpers/validateCode";

function AddDepartmentStructure({
  ResetValueColumn,
  GetListDef,
  PageF,
  FileLocation,
}) {
  const params = useLocation().state.params;
  const { UserID, id: idsql, pw: pwsql } = params.tb[0];

  const initState = {
    Code: "",
    Name: "",
    Description: "",
    Volume: 0,
    Images: "",
  };
  const { setLoading, setNotic } = useAppContext();
  const [item, setItem] = useState(initState);
  const [fileUpload, setFileUpload] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleFileInputChange = (fileObj) => {
    setFileUpload([fileObj]);
  };

  const handleClear = () => {
    setItem(initState);
    setFileUpload([]);
  };

  const handleSubmit = async () => {
    setLoading(true);
    //begin validate
    if (!item.Code.trim() || !item.Name.trim()) {
      setNotic({
        result: "error",
        message: "Vui lòng nhập đầy đủ thông tin bắt buộc (*).",
      });
      setLoading(false);
      return;
    }

    if (!validateCode(item.Code.trim())) {
      setNotic({
        result: "error",
        message: "Tên mã sơ đồ chỉ bao gồm chữ cái và chữ số.",
      });
      setLoading(false);
      return;
    }

    if (item.Volume <= 0) {
      setNotic({
        result: "error",
        message: "Sức chứa không hợp lệ!!!",
      });
      setLoading(false);
      return;
    }
    // end validate

    //upload file to server
    if (fileUpload[0]?.name) {
      const checkFileExisted = await AccessData.GetDataTable(
        idsql,
        pwsql,
        `SELECT COUNT(*) fileCount FROM [Document Entry]
          WHERE [Attach File] = '${fileUpload[0].name}'`
      );

      if (checkFileExisted.value[0][0].fileCount > 0) {
        setNotic({
          result: "error",
          message: "File " + fileUpload[0].name + " đã tồn tại!!!",
        });
        setLoading(false);
        return;
      } else {
        try {
          await AccessData.UploadFileServer(
            idsql,
            pwsql,
            `${FileLocation}DDIOS/DMeetingDepStructures/`,
            fileUpload[0].name,
            fileUpload[0].base64URL
          );
        } catch (err) {
          setNotic({
            result: "error",
            message: "Đã xảy ra lỗi khi tải ảnh",
          });
          setLoading(false);
          return;
        }
      }
    }

    //insert to database
    let strSQLDepartmentStructure = "",
      strSQLDMeetingDocEntry = "",
      strSQLDocumentEntry = "";

    if (fileUpload[0]?.name) {
      const objData = {
        TableName: "DepartmentStructure",
        AttachFile: fileUpload[0].name,
        DocumentNo: item.Code.trim(),
        UserID,
        LoginID: UserID,
      };

      [strSQLDepartmentStructure, strSQLDocumentEntry, strSQLDMeetingDocEntry] =
        await Promise.all([
          getSQLInsertDepartmentStructure(
            idsql,
            pwsql,
            item,
            fileUpload[0].name,
            UserID
          ),
          getSQLInsertDE({ idsql, pwsql, objData }),
          getSQLInsertDMeetingDE(
            idsql,
            pwsql,
            "DepartmentStructure",
            fileUpload[0].name,
            item.Code.trim(),
            UserID,
            UserID
          ),
        ]);
    } else {
      strSQLDepartmentStructure = await getSQLInsertDepartmentStructure(
        idsql,
        pwsql,
        item,
        "",
        UserID
      );
    }

    let pC = await AccessData.SetDatabase(
      idsql,
      pwsql,
      fileUpload[0]?.name
        ? `${strSQLDepartmentStructure};${strSQLDocumentEntry};${strSQLDMeetingDocEntry}`
        : strSQLDepartmentStructure
    );

    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setNotic({
        result: "success",
        message: "Bạn đã thêm mới kiểu sơ đồ chỗ ngồi thành công!!!",
      });
      handleClear();
      setLoading(false);
      return { status: "success" };
    } else {
      if (pC.value[0].toString().includes("Violation of PRIMARY KEY")) {
        pC.value[0] = "Mã sơ đồ đã tồn tại!";
      }
      setNotic({
        result: "error",
        message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
      });
      setLoading(false);
    }
  };

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới" />}
          opens="add-department-structure"
        ></Modal.Open>
        <Modal.Body
          name="add-department-structure"
          title="Thêm mới kiểu sơ đồ chỗ ngồi"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Code"
                  name="Code"
                  value={item.Code}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Name"
                  name="Name"
                  value={item.Name}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mô tả sơ đồ" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Description"
                  name="Description"
                  value={item.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Sức chứa tối đa" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Volume"
                  name="Volume"
                  type="number"
                  value={item.Volume}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hình ảnh sơ đồ" />
              </div>
              <div className="w-3/4">
                <InputFile
                  name="uploadImageDepartmentStructure"
                  files={fileUpload}
                  content="Chọn ảnh"
                  onAddFile={handleFileInputChange}
                  onRemoveFile={() => setFileUpload([])}
                  type="image"
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default AddDepartmentStructure;
