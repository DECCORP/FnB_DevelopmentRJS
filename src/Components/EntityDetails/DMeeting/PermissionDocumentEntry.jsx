import { useEffect, useState } from "react";
import { debounce } from "lodash";
import * as Icons from "react-icons/bs";
import {
  Body,
  Cell,
  CellDate,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
  CellCheckBox,
} from "../../Common/Table";
import InputContainer from "../../Container/InputContainer";
import { Label, Modal, Input } from "../../Common";
import moment from "moment";
import AccessData from "../../../AccessData/AccessData";
// import TextSearch from "../../Common/TextSearch";
import { useAppContext } from "../../../Context/AppProvider";
import InputSearchList from "../../Views/RowInput/InputSearchList";

function PermissionDocumentEntry({
  idsql,
  pwsql,
  PageRecord,
  docDMeeting,
  itemSelect,
  userID,
  GetListDocumentEntry,
}) {
  const { setLoading, setNotic } = useAppContext();
  const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [item, setItem] = useState(itemSelect);

  const [itemSelectP, setItemSelectP] = useState({});
  const formatDate = "yyyy-MM-DD HH:mm:ss";
  const [listPermission, setListPermission] = useState({});
  const [loginID, setLoginID] = useState("");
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

  const initGrand = {
    RowID: 0,
    UserList: "",
    All: 0,
    Modified: 0,
    Read: 0,
    LastDateModified: moment(new Date()).format(formatDate),
    LastUserModified: userID,
    LoginID: "",
  };
  const [grand, setGrand] = useState(initGrand);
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
  const handleCheckboxAll = (item) => {
    setListPermission((pre) => {
      if(pre[item.UserID]){
        return {
         ...pre,
          [item.UserID]: {
            UserID: pre[item.UserID],
            All: pre[item.UserID].All ? 0 : 1,
            Modified: pre[item.UserID].All === 1 ? 0 : 1,
            Read: pre[item.UserID].All === 1 ? 0 : 1,
          },
        };
      }
      return {
       ...pre,
        [item.UserID]: {
          UserID: item.UserID,
          All: item.All ? 0 : 1,
          Modified: item.All === 1 ? 0 : 1,
          Read: item.All === 1 ? 0 : 1,
        },
      };
    })
  }
  const handleCheckboxModified = (item) => {
    setListPermission((pre) => {
      if(pre[item.UserID]){
        return {
         ...pre,
          [item.UserID]: {
            UserID: [item.UserID],
            All: pre[item.UserID].All,
            Modified: pre[item.UserID].Modified ? 0 : 1,
            Read: pre[item.UserID].Modified === 1 ? 0 : 1,
          },
        };
      }
      return {
       ...pre,
        [item.UserID]: {
          UserID: item.UserID,
          All: item.All,
          Modified: item.Modified ? 0 : 1,
          Read: item.Modified === 1 ? 0 : 1,
        },
      };
    })
  }
  const handleCheckboxRead = (item) => {
    setListPermission((pre) => {
      if(pre[item.UserID]){
        return {
         ...pre,
          [item.UserID]: {
            UserID: [item.UserID],
            All: pre[item.UserID].All,
            Modified: pre[item.UserID].Modified,
            Read: pre[item.UserID].Read ? 0 : 1,
          },
        };
      }
      return {
       ...pre,
        [item.UserID]: {
          UserID: item.UserID,
          All: item.All,
          Modified: item.Modified,
          Read: item.Read ? 0 : 1,
        },
      };
    });
  }
  const handleCheckbox = (item, name) => {
    setListPermission((pre) => {
      if (pre[item.UserID]) {
        return {
          ...pre,
          [item.UserID]: {
            UserID: [item.UserID],
            All: pre[item.UserID].All,
            Modified:
              name === "All" && pre[item.UserID].All === 0
                ? 1
                : pre[item.UserID].Modified,
            Read:
              (name === "All" && pre[item.UserID].All === 0) ||
              (name === "Modified" && pre[item.UserID].Modified === 0)
                ? 1
                : pre[item.UserID].Read,
            [name]: pre[item.UserID][name] ? 0 : 1,
          },
        };
      }
      return {
        ...pre,
        [item.UserID]: {
          UserID: item.UserID,
          All: item.All,
          Modified: name === "All" ? 1 : item.Modified,
          Read: name === "All" || name === "Modified" ? 1 : item.Read,
          [name]: item[name] ? 0 : 1,
        },
      };
    });
  };
  const listPermissionData = Object.keys(listPermission);

  const handleClear = () => {
    setListPermission({});
    setItem(itemSelect);
  };
  const handleSubmit = async () => {
    setLoading(true);
    let sqlUser = `select UserList from DMeetingDocumentEntryGrand where RowID = ${item.RowID}`;
    let h = await AccessData.GetDataTable(idsql, pwsql, sqlUser);
    let listUser = h.value[0];

    if (listPermission) {
      grand.LoginID = loginID;
      let sqlUpdate = "";
      let sqlInsert = "";
      for (let i = 0; i < listPermissionData.length; i++) {
        for (let j = 0; j < listUser.length; j++) {
          if (listPermissionData[i] === listUser[j].UserList) {
            grand.All = listPermission[listPermissionData[i]].All;
            grand.Modified = listPermission[listPermissionData[i]].Modified;
            grand.Read = listPermission[listPermissionData[i]].Read;
            grand.UserList =
              listPermission[listPermissionData[i]].UserID.toString();
            sqlUpdate += await AccessData.sqlUpdate(
              "[DMeetingDocumentEntryGrand]",
              columnTableGrand,
              grand,
              dataGrand,
              listTypeOfGrand
            );
            sqlUpdate = sqlUpdate.substring(0, sqlUpdate.length - 1);
            sqlUpdate +=
              item.RowID +
              ` and [UserList] = N'${
                listPermission[listPermissionData[i]].UserID
              }';`;
          }
        }
      }
      for (let i = 0; i < listPermissionData.length; i++) {
        let flag = true;
        for (let j = 0; j < listUser.length; j++) {
          if (listPermissionData[i] === listUser[j].UserList) {
            flag = false;
            break;
          }
        }
        if (flag) {
          grand.All = listPermission[listPermissionData[i]].All;
          grand.Modified = listPermission[listPermissionData[i]].Modified;
          grand.Read = listPermission[listPermissionData[i]].Read;
          grand.UserList =
            listPermission[listPermissionData[i]].UserID.toString();
          sqlInsert += await AccessData.SQLInsert(
            "DMeetingDocumentEntryGrand",
            columnTableGrand,
            columnTableGrandNoBracket,
            grand,
            dataGrand,
            listTypeOfGrand,
            idsql,
            pwsql
          );
          sqlInsert = sqlInsert.replaceAll("_0RowID0_", item.RowID);
          sqlInsert += ";";
        }
      }
      let sqlGrand = sqlInsert + sqlUpdate;

      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlGrand);
      if (pC.value[0].toString() === "success") {
        await GetListDocumentEntryGrand(1, item.DocumentNo, item.RowID);
        GetListDocumentEntry(1, docDMeeting);
        setNotic({
          result: "success",
          message: `Bạn đã phân quyền cho tài liệu ${item.DocumentNo} - ${item.AttachFile} thành công!!!`,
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

    setLoading(false);
  };

  const GetListDocumentEntryGrand = async (p, docDMeeting, RowID) => {
    setLoading(true);
    setTextSearch("");
    let strSQL = `select DL.UserID,U.[Name], DL.Position,DP.Description [DescriptionP], DL.OrganizationLevel, DO.Description [DescriptionO], DG.[All], DG.Modified, DG.[Read], DL.LastDateModified,DL.LastUserModified,DL.LoginID,DL.RowID 
    from DMeetingLine DL
    left join [User Setup] U on DL.UserID = U.[User ID]
    left join [DataIntLookup] DP on DP.Code = DL.Position and DP.Type = 73 and DP.YourReference = 'position'
    left join DataIntLookup DO on DO.Code = DL.[OrganizationLevel] and DO.[Type] = 70
    left join DMeetingDocumentEntryGrand DG on DL.UserID = DG.UserList and DG.RowID = ${RowID} 
    where DL.Code = '${docDMeeting}' and Position != 9999`;

    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      setLoginID(list[0]?.LoginID);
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

  useEffect(() => {
    //GetListDocumentEntryGrand(1, itemSelect.DocumentNo, itemSelect.RowID);
    setItem(itemSelect);
  }, []);

  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#FF1493]"
          title={<Icons.BsDiagram3 size={18} color="#fff" />}
          opens="authorization-dmeeting-documententry"
          handleOpen={() => {
            GetListDocumentEntryGrand(
              1,
              itemSelect.DocumentNo,
              itemSelect.RowID
            );
            setItem(itemSelect);
          }}
        ></Modal.Open>
        <Modal.Body
          name="authorization-dmeeting-documententry"
          title="Phân quyền văn bản, tài liệu"
          closeBtn
          titleBtn="Xác nhận"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
          width={"100%"}
        >
          <div className="items-center justify-center flex-wrap pr-2 w-full">
            <InputContainer>
              <div className="w-1/4 pl-2">
                <Label name="Cuộc họp hội nghị" />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="DocumentNo"
                  name="DocumentNo"
                  value={item.DocumentNo}
                  //onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 pl-2">
                <Label name="Tên văn bản tài liệu" />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                <Input
                  id="AttachFile"
                  name="AttachFile"
                  value={item.AttachFile}
                  //onChange={handleChange}
                  readOnly
                />
              </div>
            </InputContainer>

            {/* Title */}
            <div className="flex w-full h-4 items-center py-1 bg-[#b0dbff]">
              <Icons.BsFillPinAngleFill size={12} color="#0000db" />
              <Label
                className="font-semibold text-[#0202d1]"
                name="Danh sách người tham dự"
              />
            </div>
            {/* Features */}
            <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
              <div
                className="divbutonH bg-[#0F3ED5]"
                title="Reload dữ liệu"
                onClick={debounce(() => {
                  handleClear();
                  GetListDocumentEntryGrand(1, item.DocumentNo, item.RowID);
                }, 500)}
              >
                <Icons.BsArrowClockwise size={18} color="#fff" />
              </div>

              <div className="flex ml-auto">
                        <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                        setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
              </div>
            </div>
            <div className="h-[450px] w-screen overflow-auto pb-1">
              <Table>
                <Header>
                  <HeaderRow>
                    <HeaderCell></HeaderCell>
                    <HeaderCell className="w-[100px]">
                      Mã người tham dự
                    </HeaderCell>
                    <HeaderCell>Tên người tham dự</HeaderCell>
                    <HeaderCell>Vai trò</HeaderCell>
                    <HeaderCell>Chức vụ</HeaderCell>
                    <HeaderCell>Tất cả</HeaderCell>
                    <HeaderCell>Chỉnh sửa</HeaderCell>
                    <HeaderCell>Đọc</HeaderCell>
                    <HeaderCell>Ngày cập nhật</HeaderCell>
                    <HeaderCell>Người cập nhật</HeaderCell>
                  </HeaderRow>
                </Header>
                <Body>
                  {listItemFilter &&
                    listItemFilter.map((item, i) => {
                
                      
                      let cs = "";
                      if (item.RowID === itemSelectP.RowID) {
                        cs = "trSelect";
                      }
                      return (
                        <Row className={`${cs}`} key={i}>
                          <Cell>{i + 1}</Cell>
                          <Cell>{AccessData.IsDBNULL(item.UserID, "")}</Cell>
                          <Cell>{AccessData.IsDBNULL(item.Name, "")}</Cell>
                          <Cell>
                            {AccessData.IsDBNULL(item.DescriptionP, "")}
                          </Cell>
                          <Cell>
                            {AccessData.IsDBNULL(item.DescriptionO, "")}
                          </Cell>
                          <CellCheckBox
                            value={AccessData.IsDBNULL(
                              listPermission[item.UserID]
                                ? listPermission[item.UserID].All
                                : item.All
                            )}
                            onClick={() => {
                              handleCheckboxAll(item);
                            }}
                          ></CellCheckBox>
                          <CellCheckBox
                            value={AccessData.IsDBNULL(
                              listPermission[item.UserID]
                                ? listPermission[item.UserID].Modified
                                : item.Modified
                            )}
                            onClick={() => { 
                              listPermission[item.UserID]?.All === 1 ? handleCheckbox(item, "") :
                              handleCheckboxModified(item);
                            }}
                          ></CellCheckBox>
                          <CellCheckBox
                            value={AccessData.IsDBNULL(
                              listPermission[item.UserID]
                                ? listPermission[item.UserID].Read
                                : item.Read
                            )}
                            onClick={() => { listPermission[item.UserID]?.All === 1 || listPermission[item.UserID]?.Modified === 1 ? handleCheckbox(item, "") :
                              handleCheckboxRead(item);
                            }}
                          ></CellCheckBox>
                          <CellDate fullDate>{item.LastDateModified}</CellDate>
                          <Cell>
                            {AccessData.IsDBNULL(item.LastUserModified, "")}
                          </Cell>
                        </Row>
                      );
                    })}
                </Body>
              </Table>
            </div>
            <div className="flex flex-wrap w-screen items-center py-1">
              <div className="flex ml-auto">
                <div className="divPagination">
                  <div
                    className="divbutonPag bg-[#3590d2] cursor-pointer"
                    title="Xem thông tin"
                    onClick={() => {
                      NextPreviousList(parseInt(Page - 1));
                    }}
                  >
                    <Icons.BsFillSkipBackwardFill size={14} color="#fff" />
                  </div>
                  <p className="pPagination">
                    {"Show record " +
                      AccessData.FormatCurrency(frRecord, 0, ",") +
                      "-" +
                      AccessData.FormatCurrency(toRecord, 0, ",") +
                      "/" +
                      AccessData.FormatCurrency(ListRecord, 0, ",")}
                  </p>
                  <div
                    className="divbutonPag bg-[#3590d2] cursor-pointer"
                    title="Xem thông tin"
                    onClick={() => {
                      NextPreviousList(parseInt(Page + 1));
                    }}
                  >
                    <Icons.BsFillSkipForwardFill size={14} color="#fff" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default PermissionDocumentEntry;
