import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, SelectList } from "../../Common";
import moment from "moment";
import { strSQLCategoryCode } from "../../../SQLQueries/DMeetingDocumentEntry";
import InputFile from "../../Common/InputFile";
import { checkFileExisted } from "../../../Services/DocumentEntry.service";
import { useAppContext } from "../../../Context/AppProvider";

const formatDate = "yyyy-MM-DD HH:mm:ss";

function UpdateDMeetingDocumentEntry({
  ResetValueColumn,
  GetListDef,
  Page,
  itemSelect,
  docDMeeting,
}) {
  const { setNotic, setLoading } = useAppContext();
  const [item, setItem] = useState(itemSelect);
  const [file, setFile] = useState([{ name: itemSelect.AttachFile }]);

  const location = useLocation();
  const {
    UploadFile: PathUploadFile,
    id: idsql,
    pw: pwsql,
    UserID: userID,
  } = location.state.params.tb[0];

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
    //"[RowID]",
    "[Login ID]",
    "[Last Date Modified]",
    "[Last User Modified]",
    "[Category Code]",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleInputChange = (fileObjs) => {
    setFile([fileObjs]);
  };

  const handleSelect = (name, value) => {
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setItem(itemSelect);
    setFile([{ name: itemSelect.AttachFile }]);
  };

  const handleSubmit = async () => {
    const fileUpload = file[0];

    const fileExisted = await checkFileExisted(idsql, pwsql, fileUpload.name);

    if (
      fileExisted.value[0][0].fileCount > 0 &&
      fileUpload.name !== itemSelect.AttachFile
    ) {
      setNotic({
        result: "error",
        message: "File " + fileUpload.name + " đã tồn tại!!!",
      });
      setLoading(false);
    } else {
      setLoading(true);
      let strSql = `UPDATE [DMeetingDocumentEntry] SET 
            [AttachFile] = N'${fileUpload.name}',
            [PostingDate] = '${item.PostingDate}',
            [UserID] = N'${item.UserID}',
            [Description] = N'${item.Description}',
            [CategoryCode] = N'${item.CategoryCode}',
            [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}',
            [LastUserModified] = '${userID}'
            WHERE [RowID] = ${item.RowID};`;

      const initDocumentEntry = {
        EntryNo: 0,
        TableID: 0,
        TableName: "DMeetingDocumentEntry",
        DocumentType: 0,
        AttachFile: fileUpload.name,
        DocumentNo: docDMeeting,
        PostingDate: moment(new Date()).format(formatDate),
        UserID: item.UserID,
        Status: 0,
        LineNo: 0,
        Description: item.Description,
        LoginID: userID,
        LastDateModified: moment(new Date()).format(formatDate),
        LastUserModified: userID,
        CategoryCode: item.CategoryCode,
        RowID: 0,
      };
      const data = Object.keys(initDocumentEntry);
      const listTypeOf = [
        "" + typeof initDocumentEntry.EntryNo,
        "" + typeof initDocumentEntry.TableID,
        "" + typeof initDocumentEntry.TableName,
        "" + typeof initDocumentEntry.DocumentType,
        "" + typeof initDocumentEntry.AttachFile,
        "" + typeof initDocumentEntry.DocumentNo,
        "" + typeof initDocumentEntry.PostingDate,
        "" + typeof initDocumentEntry.UserID,
        "" + typeof initDocumentEntry.Status,
        "" + typeof initDocumentEntry.LineNo,
        "" + typeof initDocumentEntry.Description,
        //""+ typeof initDocumentEntry.RowID,
        "" + typeof initDocumentEntry.LoginID,
        "" + typeof initDocumentEntry.LastDateModified,
        "" + typeof initDocumentEntry.LastUserModified,
        "" + typeof initDocumentEntry.CategoryCode,
      ];
      let sqlDocumentEntry = await AccessData.sqlUpdate(
        "[Document Entry]",
        columnTable,
        initDocumentEntry,
        data,
        listTypeOf
      );
      sqlDocumentEntry = sqlDocumentEntry.substring(
        0,
        sqlDocumentEntry.length - 11
      );
      sqlDocumentEntry += `[Attach File] = N'${fileUpload.name}' and [Document No_] = N'${docDMeeting}'`;
      let sqlInsert = sqlDocumentEntry + ";" + strSql;

      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlInsert);
      if (pC.value[0].toString() === "success") {
        if (fileUpload.name) {
          try {
            await AccessData.UploadFileServer(
              idsql,
              pwsql,
              `${PathUploadFile}Files/`,
              fileUpload.name,
              fileUpload.base64URL
            );
          } catch (err) {
            setNotic({
              result: "error",
              message: "Xảy ra lỗi khi tải file",
            });
            setLoading(false);
          }
        }
        ResetValueColumn();
        await GetListDef(Page, item.DocumentNo);
        setLoading(false);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật thông tin văn bản, tài liệu ${item.RowID} thành công!!!`,
        });
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    setItem(itemSelect);
    setFile([{ name: itemSelect.AttachFile }]);
  }, [itemSelect?.RowID]);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="edit-dmeeting-documententry"
        ></Modal.Open>
        <Modal.Body
          name="edit-dmeeting-documententry"
          title="Cập nhật văn bản, tài liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            <InputContainer type={"file"}>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên file đính kèm" required />
              </div>
              <div className="w-3/4 border-[#d6d6d6] flex items-center">
                <InputFile
                  name="AttachFile"
                  files={file}
                  onAddFile={handleInputChange}
                />
              </div>
            </InputContainer>

            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người tạo" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.UserID}
                  name={"UserID"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLDocEnUserID(item.DocumentNo)}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ghi chú nội dung" />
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
                <Label name="Mã loại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  value={item.CategoryCode}
                  name={"CategoryCode"}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSQLCategoryCode}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default UpdateDMeetingDocumentEntry;
