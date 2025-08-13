import { useState } from "react";
import { useLocation } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import AccessData from "../../../AccessData/AccessData";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input, SelectList, InputFile } from "../../Common";
import { useAppContext } from "../../../Context/AppProvider";
import moment from "moment";
import {
  strSQLCategoryCode,
  strSQLDocEnUserID,
} from "../../../SQLQueries/DMeetingDocumentEntry";

const formatDate = "yyyy-MM-DD HH:mm:ss";

const columnTableGrand = [
  "[RowID]",
  "[UserList]",
  "[All]",
  "[Modified]",
  "[Read]",
  "[LastDateModified]",
  "[LastUserModified]",
  "[LoginID]",
];

const columnTableGrandNoBracket = [
  "RowID",
  "UserList",
  "All",
  "Modified",
  "Read",
  "LastDateModified",
  "LastUserModified",
  "LoginID",
];

function AddDMeetingDocumentEntry({
  ResetValueColumn,
  GetListDef,
  Page,
  userID,
  docDMeeting,
  statusDMeeting,
  listItem,
}) {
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
  ];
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
  ];
  const initState = {
    AttachFile: [],
    Description: "",
    PostingDate: new Date(),
    UserID: userID,
    LastUserModified: "",
    CategoryCode: "",
  };

  const { setNotic, setLoading } = useAppContext();
  const location = useLocation();
  const params = location.state.params;
  const { id: idsql, pw: pwsql, UploadFile: PathUploadFile } = params.tb[0];
  const [item, setItem] = useState(initState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleSelect = (name, value) => {
    setItem((pre) => ({
      ...pre,
      [name]: value,
    }));
  };

  const handleInputChange = (fileObjs) => {
    setItem((pre) => ({
      ...pre,
      AttachFile: [...pre.AttachFile, ...fileObjs],
    }));
  };

  const handleClear = () => {
    setItem(initState);
  };

  const removeFile = (fileName) => {
    setItem((pre) => ({
      ...pre,
      AttachFile: pre.AttachFile.filter((file) => file.name !== fileName),
    }));
  };
  const handleSubmit = async () => {
    setLoading(true);

    for (let i = 0; i < item.AttachFile.length; i++) {
      if (item.AttachFile[i]) {
        try {
          await AccessData.UploadFileServer(
            idsql,
            pwsql,
            `${PathUploadFile}Files/`,
            item.AttachFile[i].name,
            item.AttachFile[i].base64URL
          );
        } catch (err) {
          setNotic({
            result: "error",
            message: "Xảy ra lỗi khi tải file",
          });
          setLoading(false);
        }
      }
    }
    if (item.AttachFile.length < 1) {
      setNotic({
        result: "error",
        message: "Tên văn bản, tài liệu không được bỏ trống!!!",
      });
      setLoading(false);
      return;
    }
    listItem.forEach((itemDef) => {
      for (let i = 0; i < item.AttachFile.length; i++) {
        if (item.AttachFile[i].name === itemDef.AttachFile) {
          setNotic({
            result: "error",
            message:
              "File ảnh " + item.AttachFile[i].name + " đã tồn tại!!!.\r\n ",
          });
          setLoading(false);
          break;
        }
      }
    });
    const initDocumentEntry = {
      EntryNo: 0,
      TableID: 0,
      TableName: "DMeetingDocumentEntry",
      DocumentType: 0,
      AttachFile: "_0Attach File0_",
      DocumentNo: docDMeeting,
      PostingDate: moment(new Date()).format(formatDate),
      UserID: item.UserID,
      Status: 0,
      LineNo: 0,
      Description: item.Description,
      RowID: 0,
      LoginID: userID,
      LastDateModified: moment(new Date()).format(formatDate),
      LastUserModified: userID,
      CategoryCode: item.CategoryCode,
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
      "" + typeof initDocumentEntry.RowID,
      "" + typeof initDocumentEntry.LoginID,
      "" + typeof initDocumentEntry.LastDateModified,
      "" + typeof initDocumentEntry.LastUserModified,
      "" + typeof initDocumentEntry.CategoryCode,
    ];
    let sqlDocumentEntry = "";
    for (let i = 0; i < item.AttachFile.length; i++) {
      sqlDocumentEntry += await AccessData.SQLInsert(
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
      sqlDocumentEntry = sqlDocumentEntry.replaceAll(
        "_0Attach File0_",
        item.AttachFile[i].name
      );
      sqlDocumentEntry += ";";
    }
    let strcolin =
      "[TableName], [AttachFile], [DocumentNo], [PostingDate], [UserID], [Status], [Description], [CategoryCode], [LastDateModified], [LastUserModified], [LoginID]";

    let H = await AccessData.GetListColumnTableDatabase(
      idsql,
      pwsql,
      "DMeetingDocumentEntry",
      strcolin
    );

    let SqlDMeetingDocumentEntry = "";
    if (H) {
      for (let i = 0; i < item.AttachFile.length; i++) {
        SqlDMeetingDocumentEntry += H.value[0];
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0TableName0_",
          "DMeeting"
        );
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0AttachFile0_",
          item.AttachFile[i].name
        );
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0DocumentNo0_",
          docDMeeting
        );
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0PostingDate0_",
          moment(item.PostingDate).format("yyyy-MM-DD")
        );
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0UserID0_",
          item.UserID
        );
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0Status0_",
          statusDMeeting
        );
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0Description0_",
          item.Description
        );
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0CategoryCode0_",
          item.CategoryCode
        );
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0LastDateModified0_",
          moment(new Date()).format("yyyy-MM-DD HH:mm")
        );
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0LastUserModified0_",
          ""
        );
        SqlDMeetingDocumentEntry = SqlDMeetingDocumentEntry.replaceAll(
          "_0LoginID0_",
          userID
        );
        SqlDMeetingDocumentEntry += ";";
      }
      let sqlDataRowID =`SELECT IDENT_CURRENT('DMeetingDocumentEntry') [Current],IDENT_INCR('DMeetingDocumentEntry') [Increment];`;
      let dataRowID = await AccessData.GetDataTable(idsql, pwsql, sqlDataRowID);
      let sqlGrand = "";
      if (dataRowID) {
        let list = dataRowID.value[0];
        let indentity = list[0].Current;
        const initGrand = {
          RowID: 0,
          UserList: item.UserID,
          All: 1,
          Modified: 1,
          Read: 1,
          LastDateModified: moment(new Date()).format(formatDate),
          LastUserModified: userID,
          LoginID: userID,
        };
        const dataGrand = Object.keys(initGrand);
        const listTypeOfGrand = [
          "" + typeof initGrand.RowID,
          "" + typeof initGrand.UserList,
          "" + typeof initGrand.All,
          "" + typeof initGrand.Modified,
          "" + typeof initGrand.Read,
          "" + typeof initGrand.LastDateModified,
          "" + typeof initGrand.LastUserModified,
          "" + typeof initGrand.LoginID,
        ];
        for (let i = 0; i < item.AttachFile.length; i++) {
          indentity += list[0].Increment;
          sqlGrand += await AccessData.SQLInsert(
            "DMeetingDocumentEntryGrand",
            columnTableGrand,
            columnTableGrandNoBracket,
            initGrand,
            dataGrand,
            listTypeOfGrand,
            idsql,
            pwsql
          );
          sqlGrand = sqlGrand.replaceAll("_0RowID0_", indentity);
          sqlGrand += ";";
        }
      }
      let sqlInsert = SqlDMeetingDocumentEntry + sqlDocumentEntry + sqlGrand;
      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlInsert);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(Page, docDMeeting);
        setNotic({
          result: "success",
          message: `Bạn đã thêm mới văn bản, tài liệu cho ${docDMeeting} thành công!!!`,
        });
        handleClear();
        setLoading(false);
        return { status: "success" };
      } else {
        if (pC.value[0].toString().includes("PK_DMeetingDocumentEntry")) {
          pC.value[0] = `File đã tồn tại trên hệ thống!`;
        }
        setNotic({
          result: "error",
          message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
    }
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-dmeeting-documententry"
        ></Modal.Open>
        <Modal.Body
          name="add-dmeeting-documententry"
          title="Thêm mới văn bản, tài liệu"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap items-center justify-start w-[800px] max-[799px]:w-full px-1">
            <InputContainer type={"file"}>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên file đính kèm" required />
              </div>
              <div className="w-3/4">
                <InputFile
                  name="AttachFile"
                  files={item.AttachFile}
                  onAddFile={handleInputChange}
                  onRemoveFile={removeFile}
                  showFiles
                  multiple
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày tạo" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  name="PostingDate"
                  type="date"
                  value={moment(item.PostingDate).format("yyyy-MM-DD")}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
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
                  strSQL={strSQLDocEnUserID(docDMeeting)}
                />
              </div>
            </InputContainer>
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

export default AddDMeetingDocumentEntry;
