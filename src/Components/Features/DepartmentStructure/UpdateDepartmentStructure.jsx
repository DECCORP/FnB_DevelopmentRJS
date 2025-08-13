import { useEffect, useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, InputFile } from "../../Common";
import moment from "moment";
import { useAppContext } from "../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import Confirm from "../../Common/Confirm";
import {
  getSQLInsertDE,
  getSQLInsertDMeetingDE,
} from "../../../Services/DocumentEntry.service";

function UpdateDepartmentStructure({
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  FileLocation,
}) {
  const { setLoading, setNotic } = useAppContext();
  const params = useLocation().state.params;
  const { UserID, id: idsql, pw: pwsql } = params.tb[0];
  const [item, setItem] = useState(itemSelect);
  const [confirm, setConfirm] = useState(false);
  const [confirmCount, setConfirmCount] = useState(0);

  const [fileUpload, setFileUpload] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setItem(itemSelect);
    setConfirmCount(0);
    setFileUpload([{ name: itemSelect.Images }]);
  };

  const handleFileInputChange = (fileObj) => {
    setFileUpload([fileObj]);
  };

  const handleSubmit = async () => {
    setLoading(true);
    let response;
    if (!item.Name.trim()) {
      setNotic({
        result: "error",
        message: "Vui lòng nhập đầy đủ thông tin bắt buộc (*).",
      });
      setLoading(false);
      return;
    }

    if (item.Volume <= 0 || !item.Volume) {
      setNotic({
        result: "error",
        message: "Sức chứa không hợp lệ!!!",
      });
      setLoading(false);
      return;
    }

    //upload file
    if (fileUpload[0]?.name && itemSelect.Images !== fileUpload[0].name) {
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
          response = await AccessData.UploadFileServer(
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

    //update to database
    // department Structure
    let strSql = `UPDATE [DepartmentStructure] set 
      [Name] = N'${ item.Name.trim()}',
      [Description] = N'${ item.Description}',
      [Volume] =  ${item.Volume},
      ${response?.value[0][0] === "success"?`[Images] = N'${ AccessData.IsDBNULL(fileUpload[0]?.name, "")}',`:``}
      [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}',
      [LastUserModified] = '${ UserID}'
      WHERE [RowID] = ${ item.RowID};`;

    let strSqlDeleteAllSeat;
    if (item.Volume < itemSelect.SeatCount) {
      strSqlDeleteAllSeat = `DELETE FROM [DepartmentStructureLine]
       WHERE [DocumentNo] = '${item.Code}';`;
    }

    let strSqlDMeetingDocEntry;
    let strSqlDocumentEntry;
    if (itemSelect.Images) {
      // DMeeting Document Entry
      strSqlDMeetingDocEntry = `UPDATE [DMeetingDocumentEntry] set 
      [AttachFile] = N'${fileUpload[0]?.name}',
      [UserID] = N'${UserID}',
      [LastUserModified] =  '${UserID}',
      [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}'
      WHERE [DocumentNo] = '${item.Code}';`;

      // Document Entry
      strSqlDocumentEntry = `UPDATE [Document Entry] set 
      [Attach File] = N'${fileUpload[0]?.name}',
      [User ID] = N'${UserID}',
      [Last User Modified] =  '${UserID}',
      [Last Date Modified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}'
      WHERE [Document No_] = '${item.Code}';`;
    } else {
      if (fileUpload[0]?.name) {
        const objData = {
          TableName: "DepartmentStructure",
          AttachFile: fileUpload[0].name,
          DocumentNo: item.Code.trim(),
          UserID,
          LoginID: UserID,
        };
        [strSqlDocumentEntry, strSqlDMeetingDocEntry] = await Promise.all([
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
      }
    }

    const SQL =
      response?.value[0][0] === "success"
        ? `${strSql};${strSqlDMeetingDocEntry};${strSqlDocumentEntry};${strSqlDeleteAllSeat}`
        : `${strSql};${strSqlDeleteAllSeat}`;

    let pC = await AccessData.SetDatabase(idsql, pwsql, SQL);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();
      await GetListDef(PageF);
      setLoading(false);
      setNotic({
        result: "success",
        message: `Bạn đã cập nhật thông tin kiểu sơ đồ chỗ ngồi ${item.Code} thành công!!!`,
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

  useEffect(() => {
    setItem(itemSelect);
    if (itemSelect.Images) {
      setFileUpload([{ name: itemSelect.Images }]);
    } else {
      setFileUpload([]);
    }
  }, [itemSelect?.RowID]);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={
            <RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />
          }
          opens="edit-department-structure"
        ></Modal.Open>
        <Modal.Body
          name="edit-department-structure"
          title={`Chỉnh sửa kiểu sơ đồ chỗ ngồi ${itemSelect.Code}`}
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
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
                  onChange={(e) => {
                    if (
                      e.target.value < itemSelect.SeatCount &&
                      confirmCount < 3
                    ) {
                      setConfirmCount((pre) => pre + 1);
                      setConfirm(true);
                    }
                    handleChange(e);
                  }}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Hình ảnh sơ đồ" />
              </div>
              <div className="w-3/4">
                <InputFile
                  name="updateImageDepartmentStructure"
                  files={fileUpload}
                  type="image"
                  content="Chọn ảnh"
                  onAddFile={handleFileInputChange}
                  onRemoveFile={() => setFileUpload([])}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
      {confirm && (
        <>
          <Confirm
            title="Chỉnh sửa sức chứa"
            content={`Sức chứa bạn nhập bé hơn số lượng ghế hiện tại được chọn (${itemSelect.SeatCount}) trong sơ đồ. Nếu chọn "Cập nhật", toàn bộ ghế được chọn hiện tại sẽ bị xóa?`}
            clear={() => setConfirm(false)}
          />
        </>
      )}
    </>
  );
}

export default UpdateDepartmentStructure;
