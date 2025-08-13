import { useEffect, useState } from "react";
import moment from "moment";
import { debounce } from "lodash";
import * as Icons from "react-icons/bs";
import {
  Body,
  Cell,
  Header,
  HeaderCell,
  HeaderRow,
  Row,
  Table,
} from "../../Common/Table";
import AccessData from "../../../AccessData/AccessData";
import { Notic } from "../../Common";

//import {AddDMeetingVotingDetail,ReadDMeetingVotingDetail,DeleteDMeetingVotingDetail,UpdateDMeetingVotingDetail,DMeetingVotingDetail } from "../../Features/DMeetingVotingDetail";
import {
  AddDMeetingVoteOption,
  ReadDMeetingVoteOption,
  DeleteDMeetingVoteOption,
  UpdateDMeetingVoteOption,
} from "../../Features/DMeetingVoteOption";
import {
  strSQLUserCheckIn,
  strSQLCheckStatusDMeeting,
  //strSQLSum,
} from "../../../SQLQueries/DMeetingVotingDetailQueries";
import DMeetingVotingDetail from "../../Features/DMeetingVoteOption/DMeetingVotingDetail";
import InputSearchList from "../../Views/RowInput/InputSearchList";
//import { ImRocket } from "react-icons/im";
function DMeetingVoteOption({
  idsql,
  pwsql,
  PageRecord,
  MenuRoles,
  setLoading,
  docNo,
  Code,
  Multiple,
  UserID,
  LoginID,
  Complete,
  FinishDate,
  //item,
  setSum,
  //setCheckTime
  //mainResponsibilityCenter,
}) {
  // docNo is Sales Order Header No
  // mainResponsibilityCenter is Sales Order Header Responsibility Center
  const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState({});
  const [notic, setNotic] = useState(null);
  //const [structurelist2, setStructurelist2] = useState([]);
  const [UserCheckIn, setUserCheckIn] = useState();
  const [UserCheckStatus, setUserCheckStatus] = useState();
  //const [trigger, setTrigger] = useState("");    

//console.log(trigger)
  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListItem = async (p, docno, Code) => {
    //setLoading(true);

    setTextSearch("");
    let strSQL = `select f.[Count],g.[Sum],f.[voters],f.[RowID],f.[DocumentNo],f.[Code],f.[OptionCode],f.[OptionName],f.[PostingDate],f.[LastDateModified],f.[LastUserModified],f.[LoginID] from (SELECT ISNULL(d.[Count],0) AS [Count],d.[voters],c.[RowID],c.[DocumentNo],c.[Code],c.[OptionCode],c.[OptionName],c.[PostingDate],c.[LastDateModified],c.[LastUserModified],c.[LoginID]
    FROM [DMeetingVoteOption] c WITH(Nolock) LEFT JOIN (select count(*) AS  [Count],STRING_AGG([UserID], ',') [voters],[DocumentNo],[Code],[VotingCode] from [DMeetingVotingDetail]  GROUP BY [DocumentNo],[Code],[VotingCode]) d
    on c.[DocumentNo]=d.[DocumentNo] and c.[Code]=d.[Code] and c.[OptionCode]=d.[VotingCode]
    WHERE c.[DocumentNo] = N'${docno}' and  c.[Code]=N'${Code}') f left join (select count(*) [Sum], [DocumentNo],[Code] from [DMeetingVotingDetail]  GROUP by [DocumentNo],[Code]) g on
    f.[DocumentNo]=g.[DocumentNo] and f.[Code]=g.[Code];`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);

    if (h) {
      let list = h.value[0];
      if(list.length>0)
      {
        setSum(h.value[0][0].Sum)
      }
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
      );
      setListItem(list); //full list
      // let fp = Page - 1;
      setListItemFilter(list2); //the list is displayed

      setListRecord(list.length); // length of the list
      setFrRecord(parseInt(fp * PageRecord + 1)); //index of first element
      let tr = parseInt(PageRecord * p);
      if (tr > list.length) {
        tr = list.length;
      }
      setToRecord(tr); // index of last element
    }
    //setLoading(false);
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

  const ResetValueColumn = () => {
    setItemSelect({});
  };

  const fetchData = async () => {
    //setIsLoading(true);
    try {
      const h = await AccessData.GetDataTable(
        idsql,
        pwsql,
        strSQLUserCheckIn(UserID, docNo)
      );
      setUserCheckIn(AccessData.IsDBNULL(h.value[0][0].CheckedIn, 0));
    } catch (err) {
      console.error(err);
    } finally {
      //setIsLoading(false);
    }
  };
  const fetchData2 = async () => {
    //setIsLoading(true);
    try {
      const h = await AccessData.GetDataTable(
        idsql,
        pwsql,
        strSQLCheckStatusDMeeting(docNo)
      );
      setUserCheckStatus(h.value[0][0].Status);
    } catch (err) {
      console.error(err);
    } finally {
      //setIsLoading(false);
    }
  };

  useEffect(() => {
    const updateTime = () => {
      GetListItem(1, docNo, Code);
      fetchData();
      fetchData2();
      //setTrigger(Date.now());
      setSum(0);


    };
    updateTime();
    // Đặt setInterval để cập nhật thời gian mỗi phút (60000ms)
    const intervalId = setInterval(updateTime, 60000);
    return () => clearInterval(intervalId);
  }, [docNo, Code]);

  // useEffect(() => {
  //   console.log("A"+trigger)
  //   searchList({ target: { value: textSearch } });
  // }, [trigger]);
  return (
    <>
      {/* Title */}
      {/* <div className="flex w-full h-4 items-center py-1 bg-[#b0dbff]">
        <Icons.BsFillPinAngleFill size={12} color="#0000db" />
        <Label
          className="font-semibold text-[#0202d1]"
          name="Phương án biểu quyết"
        />
      </div> */}
      {/* Features */}
      <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
        <div
          className="divbutonH bg-[#0F3ED5]"
          title="Reload dữ liệu"
          onClick={debounce(async () => {
            setLoading(true);
            try {
              await GetListItem(1, docNo, Code);
            } finally {
              setLoading(false);
            }
          }, 500)}
        >
          <Icons.BsArrowClockwise size={18} color="#fff" />
        </div>

        {
        LoginID === UserID &&
        parseInt(Complete) === 0 &&
        FinishDate > moment(new Date()).format("DD-MM-yyyy HH:mm") &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
          <AddDMeetingVoteOption
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            //mainResponsibilityCenter={mainResponsibilityCenter}
            mainNo={docNo}
            mainCode={Code}
            UserID={UserID}
            setNotic={setNotic}
            listDef={listItem}
          />
        ) : null}

        {parseInt(itemSelect.RowID) > 0 &&
        itemSelect.LoginID === UserID &&
        parseInt(Complete) === 0 &&
        FinishDate > moment(new Date()).format("DD-MM-yyyy HH:mm") &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
          <UpdateDMeetingVoteOption
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            // mainResponsibilityCenter={mainResponsibilityCenter}
            mainNo={docNo}
            setNotic={setNotic}
            listDef={listItem}
            mainCode={Code}
            UserID={UserID}
            itemSelect={itemSelect}
          />
        ) : null}

        {LoginID === UserID &&
        parseInt(itemSelect.RowID) > 0 &&
        parseInt(Complete) === 0 &&
        FinishDate > moment(new Date()).format("DD-MM-yyyy HH:mm") &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
          <DeleteDMeetingVoteOption
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            mainNo={docNo}
            mainCode={Code}
            setNotic={setNotic}
            itemSelect={itemSelect}
            UserID={UserID}
          />
        ) : null}

        {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <ReadDMeetingVoteOption
            item={itemSelect}
            idsql={idsql}
            pwsql={pwsql}
            UserCheckIn={UserCheckIn}
          />
        ) : null}

        {parseInt(UserCheckIn) === 1 &&
        parseInt(itemSelect.RowID) > 0 &&
        parseInt(Complete) === 0 &&
        FinishDate > moment(new Date()).format("DD-MM-yyyy HH:mm") &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <DMeetingVotingDetail
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            mainNo={docNo}
            mainCode={Code}
            mainVote={itemSelect.OptionCode}
            UserID={UserID}
            setNotic={setNotic}
            itemSelect={itemSelect}
            Multiple={Multiple}
          />
        ) : null}

        <div className="flex ml-auto">
                  <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                  setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
          {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
        </div>
      </div>
      <div className="h-[200px] w-screen overflow-auto pb-1">
        <Table>
          <Header>
            <HeaderRow>
              <HeaderCell>STT</HeaderCell>
              {/* <HeaderCell>Mã cuộc họp/hội nghị</HeaderCell> */}
              <HeaderCell>Mã biểu quyết</HeaderCell>
              <HeaderCell>Mã phương án</HeaderCell>
              <HeaderCell>Nội dung</HeaderCell>
              <HeaderCell>Số lượng bình chọn</HeaderCell>
              {/* <HeaderCell>Danh sách người đã bình chọn</HeaderCell> */}
              <HeaderCell>Ngày tạo</HeaderCell>
              <HeaderCell>Ngày cập nhật</HeaderCell>
              <HeaderCell>Người cập nhật</HeaderCell>
              <HeaderCell>Người tạo</HeaderCell>
            </HeaderRow>
          </Header>
          <Body>
            {listItemFilter &&
              listItemFilter.map((item, i) => {
                let cs = "";
                // bg row
                //(parseInt(item.Sum));
                let arrayVoting;
                if (item.voters) {
                  arrayVoting = item.voters.split(",");
                  if (arrayVoting.indexOf(UserID) > -1) {
                    cs = "bg-[#99FF66]";

                    //setcheckChoices(1)
                  }
                }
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
                    {/* <Cell>{AccessData.IsDBNULL(item.DocumentNo, "")}</Cell> */}
                    <Cell>{AccessData.IsDBNULL(item.Code, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.OptionCode, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.OptionName, "")}</Cell>
                    <td className="tdYellowRed text-[#de0012] text-right font-semibold text-xs w-20 max-w-20">
                      {AccessData.FormatCurrency(item.Count, 0, ",")}
                    </td>
                    {/* <Cell>{AccessData.IsDBNULL(item.voters, "")}</Cell> */}

                    <Cell>
                      {AccessData.IsDBNULL(
                        moment(item.PostingDate).format("DD/MM/yyyy HH:mm"),
                        ""
                      )}
                    </Cell>
                    <Cell>
                      {AccessData.IsDBNULL(
                        moment(item.LastDateModified).format(
                          "DD/MM/yyyy HH:mm"
                        ),
                        // moment(tbitem.LastDateModified).format("yyyy-MM-DD HH:mm")
                        ""
                      )}
                    </Cell>
                    <Cell>
                      {AccessData.IsDBNULL(item.LastUserModified, "")}
                    </Cell>
                    {/* <CellCheckBox value={item.LoginID}></CellCheckBox> */}
                    <Cell>{AccessData.IsDBNULL(item.LoginID, "")}</Cell>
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
      {notic?.result ? (
        <>
          <div className="modal" id="md1">
            <div className="modaldiv2">
              <Notic
                type={0}
                title={notic.result === "success" ? "Thành công" : "Lỗi"}
                content={notic.message}
                typeW={notic.result === "success" ? "s" : "e"}
                clear={() => setNotic(null)}
              />
            </div>
          </div>
          <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
        </>
      ) : null}
    </>
  );
}

export default DMeetingVoteOption;
