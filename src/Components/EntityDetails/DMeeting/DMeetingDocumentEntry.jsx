import { useEffect, useState } from "react";
import { debounce } from "lodash";
import * as Icons from "react-icons/bs";
import {
  MdOutlineFileDownload,
  MdOutlineFileDownloadOff,
} from "react-icons/md";
import {
  Body,
  Cell,
  CellDate,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
} from "../../Common/Table";
import AccessData from "../../../AccessData/AccessData";
//import TextSearch from "../../Common/TextSearch";
import {
  AddDMeetingDocumentEntry,
  DeleteDMeetingDocumentEntry,
  ReadDMeetingDocumentEntry,
  UpdateDMeetingDocumentEntry,
} from "../../Features/DMeetingDocumentEntry";
import PermissionDocumentEntry from "./PermissionDocumentEntry";
import Pagination from "../../Views/Pagination/Pagination";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../Context/AppProvider";
import DownloadLink from "../../Common/DownloadLink";
import { ModalImage } from "../../Common";
import InputSearchList from "../../Views/RowInput/InputSearchList";

function DMeetingDocumentEntry({
  idsql,
  pwsql,
  PageRecord,
  MenuRoles,
  docDMeeting,
  statusDMeeting,
  userID,
  Blocked,
  QRTrigger,
  ListTrigger,
}) {
  const { setLoading } = useAppContext();
  const { URLDownload, URLUploadFile } = useLocation().state.params.tb[0];

  const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState({});
  const [permissionAll, setPermissionAll] = useState({});
  const [openModalImage, setOpenModalImage] = useState("");
  const [isSecretary, setIsSecretary] = useState(false);
  const ResetValueColumn = () => {
    setItemSelect({});
  };

  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListDocumentEntry = async (p, docDMeeting) => {
    setLoading(true);
    setIsSecretary(false);
    checkSecretary();
    setTextSearch("");
    let strSQL = `SELECT a.RowID, a.[AttachFile], a.[DocumentNo], a.[PostingDate], a.[UserID], a.[Description], a.[CategoryCode], DC.[Name] [DescriptionDC], a.[LastDateModified], a.[LastUserModified], a.[LoginID],
      DEG.[All], DEG.Modified, DEG.[Read],(SELECT DIL.[Description] FROM DMeeting DM LEFT JOIN DataIntLookup DIL ON DM.[Status] = DIL.[Code] and DIL.[Type] = 72 AND DIL.[YourReference] = 'meeting' WHERE DM.Code = '${docDMeeting}') StatusDesc
      FROM [DMeetingDocumentEntry] a WITH(Nolock)
      LEFT JOIN [DMeetingDocumentEntryGrand] DEG ON DEG.RowID = a.RowID AND DEG.UserList = '${userID}'
      LEFT JOIN [Document Category] DC ON DC.Code = a.CategoryCode
      WHERE a.[DocumentNo] = '${docDMeeting}';
    `;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      //handle User permission
      const permissionObj = {};
      list.forEach((item) => {
        permissionObj[item.RowID] = {
          all: item.All,
          modified: item.Modified,
          read: item.Read,
        };
      });
      setPermissionAll(permissionObj);
      //end
      let fp = 0;
      if (p <= 1) {
        fp = 0;
        setPage(1);
      } else {
        fp = p - 1;
        setPage(p);
      }

      let list2 = list.filter(
        (item, i) => i >= fp * PageRecord && i < PageRecord * p
      ); //The list is displayed
      setListItem(list); //full list
      setListItemFilter(list2); //the list is displayed
      setListRecord(list.length); // length of the list
      setFrRecord(parseInt(fp * PageRecord + 1)); //index of first element
      let tr = parseInt(PageRecord * p);
      if (tr > list.length) {
        tr = list.length;
      }
      setToRecord(tr); // index of last element
    }
    setLoading(false);
  };

  const NextPreviousList = (p) => {
    setLoading(true);
    let fp = p - 1;
    if (PageRecord * p > listItem.length) {
      fp = Math.ceil(listItem.length / PageRecord) - 1;
      p = listItem.length / PageRecord;
    }
    if (fp < 0) {
      fp = 0;
      p = 1;
    }
    setPage(p);
    let list2 = listItem.filter(
      (item, i) => i >= fp * PageRecord && i < PageRecord * p
    );
    setListItemFilter(list2);
    setFrRecord(parseInt(fp * PageRecord + 1));
    let tr = parseInt(PageRecord * p);
    if (tr > listItem.length) {
      tr = listItem.length;
    }
    setToRecord(tr);
    setLoading(false);
  };

  // const searchList = (e) => {
  //   const text = e.target.value;
  //   setTextSearch(text);
  //   let fp = Page - 1;
  //   if (text) {
  //     const newData = listItem.filter((item) => {
  //       let te = ";";
  //       Object.keys(item).forEach((x) => {
  //         te += item[x] + ";";
  //       });
  //       te = te.toString().toLowerCase();
  //       let textData = text.replaceAll("%", ".*").toLowerCase();

  //       let regex = new RegExp(textData);
  //       return regex.test(te) === true;
  //     });
  //     setListItemFilter(newData);
  //     setListRecord(newData.length);
  //     setFrRecord(parseInt(fp * PageRecord + 1));
  //     let tr = parseInt(PageRecord * Page);
  //     if (tr > newData.length) {
  //       tr = newData.length;
  //     }
  //     setToRecord(tr);
  //   } else {
  //     setListItemFilter(listItem);
  //     setListRecord(listItem.length);
  //     setFrRecord(parseInt(fp * PageRecord + 1));
  //     let tr = parseInt(PageRecord * Page);
  //     if (tr > listItem.length) {
  //       tr = listItem.length;
  //     }
  //     setToRecord(tr);
  //   }
  // };

  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  };
  const checkSecretary = async () => {
    let strSql = `select UserID from [DMeetingLine] where Code = '${docDMeeting}' and Position = 9999`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSql);
    if (h) {
      let list = h.value[0];
      let check = list.filter((item) => {
        return item.UserID === userID;
      });
      if (check.length > 0) {
        setIsSecretary(true);
      }
    }
  };
  const handleOpenFile = (e, item) => {
    if (permissionAll[item.RowID].read === 1) {
      e.stopPropagation();
      setOpenModalImage(item.AttachFile);
    }
  };

  useEffect(() => {
    GetListDocumentEntry(1, docDMeeting);
    checkSecretary();
  }, [docDMeeting, QRTrigger, ListTrigger]);
  return (
    <>
      <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
        <div
          className="divbutonH bg-[#0F3ED5]"
          title="Reload dữ liệu"
          onClick={debounce(() => {
            GetListDocumentEntry(1, docDMeeting);
          }, 500)}
        >
          <Icons.BsArrowClockwise size={18} color="#fff" />
        </div>
        <div title="Thêm mới dữ liệu">
          {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) &&
          (parseInt(statusDMeeting) === 0 ||
            parseInt(statusDMeeting) === 1 ||
            parseInt(statusDMeeting) === 4) &&
          parseInt(Blocked) === 0 ? (
            <AddDMeetingDocumentEntry
              Page={Page}
              ResetValueColumn={ResetValueColumn}
              GetListDef={GetListDocumentEntry}
              userID={userID}
              docDMeeting={docDMeeting}
              statusDMeeting={statusDMeeting}
              listItem={listItem}
            />
          ) : null}
        </div>
        <div title="Chỉnh sửa dữ liệu">
          {parseInt(itemSelect.RowID) > 0 &&
          (parseInt(statusDMeeting) === 0 ||
            parseInt(statusDMeeting) === 1 ||
            parseInt(statusDMeeting) === 4) &&
          (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) &&
          permissionAll[itemSelect.RowID]?.modified === 1 &&
          parseInt(Blocked) === 0 ? (
            <UpdateDMeetingDocumentEntry
              Page={Page}
              ResetValueColumn={ResetValueColumn}
              GetListDef={GetListDocumentEntry}
              docDMeeting={docDMeeting}
              itemSelect={itemSelect}
            />
          ) : null}
        </div>
        <div title="Xóa dữ liệu">
          {parseInt(itemSelect.RowID) > 0 &&
          (parseInt(statusDMeeting) === 0 ||
            parseInt(statusDMeeting) === 1 ||
            parseInt(statusDMeeting) === 4) &&
          (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) &&
          permissionAll[itemSelect.RowID]?.modified === 1 &&
          parseInt(Blocked) === 0 ? (
            <DeleteDMeetingDocumentEntry
              idsql={idsql}
              pwsql={pwsql}
              Page={Page}
              ResetValueColumn={ResetValueColumn}
              GetListDef={GetListDocumentEntry}
              docDMeeting={docDMeeting}
              itemSelect={itemSelect}
            />
          ) : null}
        </div>
        {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <ReadDMeetingDocumentEntry
            item={itemSelect}
            statusDMeeting={statusDMeeting}
          />
        ) : null}
        <div title="Phân quyền tài liệu">
          {parseInt(itemSelect.RowID) > 0 &&
          (parseInt(statusDMeeting) === 0 || parseInt(statusDMeeting) === 1) &&
          (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) &&
          isSecretary ? (
            <PermissionDocumentEntry
              itemSelect={itemSelect}
              statusDMeeting={statusDMeeting}
              idsql={idsql}
              pwsql={pwsql}
              PageRecord={PageRecord}
              docDMeeting={docDMeeting}
              userID={userID}
              GetListDocumentEntry={GetListDocumentEntry}
            />
          ) : null}
        </div>
        <div className="flex ml-auto">
          <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                    setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
          {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
        </div>
      </div>
      <div className="h-[200px] w-screen overflow-auto my-1">
        <Table>
          <Header>
            <HeaderRow>
              <HeaderCell></HeaderCell>
              <HeaderCell>Số chứng từ/cuộc họp/hội nghị</HeaderCell>
              <HeaderCell>Tên văn bản, tài liệu</HeaderCell>
              <HeaderCell>Mã loại</HeaderCell>
              <HeaderCell>Ghi chú nội dung</HeaderCell>
              <HeaderCell>Ngày tạo</HeaderCell>
              <HeaderCell>Người tạo</HeaderCell>
              <HeaderCell>Trạng thái</HeaderCell>
              <HeaderCell>Ngày cập nhật</HeaderCell>
              <HeaderCell>Người cập nhật</HeaderCell>
              <HeaderCell>Tải xuống</HeaderCell>
            </HeaderRow>
          </Header>
          <Body>
            {listItemFilter &&
              listItemFilter.map((item, i) => {
                let cs = "";
                if (item.RowID === itemSelect.RowID) {
                  cs = "trSelect";
                }
                return (
                  <Row
                    className={`${cs}`}
                    key={i}
                    onClick={() => {
                      ClickRow(item);
                    }}
                  >
                    <Cell>{i + 1}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.DocumentNo, "")}</Cell>
                    <Cell>
                      <span
                        className={`${
                          permissionAll[item.RowID].read === 1
                            ? "hover:text-blue-400 cursor-pointer"
                            : "cursor-default"
                        }`}
                        onClick={(e) => handleOpenFile(e, item)}
                      >
                        {AccessData.IsDBNULL(item.AttachFile, "")}
                      </span>
                    </Cell>
                    <Cell>{AccessData.IsDBNULL(item.DescriptionDC, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.Description, "")}</Cell>
                    <CellDate>{item.PostingDate}</CellDate>
                    <Cell>{AccessData.IsDBNULL(item.UserID, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.StatusDesc, "")}</Cell>
                    <CellDate fullDate>{item.LastDateModified}</CellDate>
                    <Cell>
                      {AccessData.IsDBNULL(item.LastUserModified, "")}
                    </Cell>
                    <Cell>
                      {permissionAll[item.RowID].read === 1 ? (
                        <DownloadLink
                          url={`${URLDownload}Uploads/Files/${item.AttachFile}`}
                          fileName={item.AttachFile}
                        >
                          <MdOutlineFileDownload
                            className="mx-auto"
                            size={20}
                            color="blue"
                          />
                        </DownloadLink>
                      ) : (
                        <MdOutlineFileDownloadOff
                          className="mx-auto"
                          size={20}
                          color="gray"
                        />
                      )}
                    </Cell>
                  </Row>
                );
              })}
          </Body>
        </Table>
      </div>
      <div className="flex flex-wrap w-screen items-center py-1">
        <div className="flex ml-auto">
          <Pagination
            type={0}
            HandlerPagination={HandlerPagination}
            listpage={{
              Listtype: 0,
              List: listItem,
              ListRecord: ListRecord,
              frRecord: frRecord,
              toRecord: toRecord,
              PageF: Page,
            }}
            params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }}
          />
        </div>
      </div>
      {openModalImage && (
        <ModalImage
          close={() => setOpenModalImage("")}
          title="Thông tin văn bản, tài liệu"
        >
          <iframe
            src={`${URLUploadFile}/Files/${openModalImage}`}
            title="document"
            className="w-full h-full"
            sandbox=""
          />
        </ModalImage>
      )}
    </>
  );
}

export default DMeetingDocumentEntry;
