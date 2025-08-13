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
import { Notic, Label } from "../../Common";

//import {AddDMeetingVotingDetail,ReadDMeetingVotingDetail,DeleteDMeetingVotingDetail,UpdateDMeetingVotingDetail,DMeetingVotingDetail } from "../../Features/DMeetingVotingDetail";


import {AddProcessStep,DeleteProcessStep,UpdateProcessStep,ReadProcessStep} from "../../Features/ProcessStep";

// import DMeetingVotingDetail from "../../Features/DMeetingVoteOption/DMeetingVotingDetail";
// import { ImRocket } from "react-icons/im";
import InputSearchList from "../../Views/RowInput/InputSearchList";
function ProcessStep({
  idsql,
  pwsql,
  PageRecord,
  MenuRoles,
  setLoading,
  docNo,
  Version,
  Multiple,
  UserID,
  item,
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
  // const [structurelist2, setStructurelist2] = useState([]);
  // console.log(item);
  // function findElement(array, condition) {
  //   return array.find(condition);
  // }
  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListItem = async (p, docno, Version) => {
    setLoading(true);
    setTextSearch("");
    let strSQL = `SELECT [RowID],[No],[ProcessNo],[Description],[Version],[OrderNumber],[PostingDate],[LastDateModified],[LastUserModified],[LoginID]
    FROM [ProcessStep]
    WHERE [ProcessNo] = N'${docno}' and [Version]='${Version}';`;

    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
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

  const ResetValueColumn = () => {
    setItemSelect({});
  };

  useEffect(() => {
    GetListItem(1, docNo,Version);
  }, [docNo,Version]);

  return (
    <>
      {/* Title */}
      <div className="flex w-full h-4 items-center py-1 bg-[#b0dbff]">
        <Icons.BsFillPinAngleFill size={12} color="#0000db" />
        <Label className="font-semibold text-[#0202d1]" name="Bước quy trình" />
      </div>
      {/* Features */}
      <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
        <div
          className="divbutonH bg-[#0F3ED5]"
          title="Reload dữ liệu"
          onClick={debounce(() => {
            GetListItem(1, docNo,Version);
          }, 500)}
        >
          <Icons.BsArrowClockwise size={18} color="#fff" />
        </div>

        {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
          <AddProcessStep
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            //mainResponsibilityCenter={mainResponsibilityCenter}
            mainNo={docNo}
            mainVersion={Version}
            UserID={UserID}
            setNotic={setNotic}
            listDef={listItem}
          />
        ) : null}

        {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
          <UpdateProcessStep
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            // mainResponsibilityCenter={mainResponsibilityCenter}
            mainNo={docNo}
            setNotic={setNotic}
            listDef={listItem}
            mainVersion={Version}
            UserID={UserID}
            itemSelect={itemSelect}
          />
        ) : null}

        {itemSelect.LoginID === UserID &&
        parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
          <DeleteProcessStep
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            setNotic={setNotic}
            itemSelect={itemSelect}
            UserID={UserID}
            mainNo={docNo}
            mainVersion={Version}
          />
        ) : null}

        {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <ReadProcessStep
            item={itemSelect}
            idsql={idsql}
            pwsql={pwsql}
          />
        ) : null}

        {/* {parseInt(itemSelect.RowID) > 0 &&
        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
          <DMeetingVotingDetail
            idsql={idsql}
            pwsql={pwsql}
            ResetValueColumn={ResetValueColumn}
            GetListItem={GetListItem}
            Page={Page}
            mainNo={docNo}
            //mainCode={Code}
            mainVote={itemSelect.OptionCode}
            UserID={UserID}
            setNotic={setNotic}
            itemSelect={itemSelect}
            Multiple={Multiple}
          />
        ) : null} */}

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
              <HeaderCell>STT</HeaderCell>
              <HeaderCell>Bước</HeaderCell>
              <HeaderCell>Mô tả</HeaderCell>
              <HeaderCell>Người tạo</HeaderCell>
              <HeaderCell>Ngày tạo</HeaderCell>
              <HeaderCell>Người cập nhật</HeaderCell>
              <HeaderCell>Ngày cập nhật</HeaderCell>
            </HeaderRow>
          </Header>
          <Body>
            {listItemFilter &&
              listItemFilter.map((item, i) => {
                let cs = "";
                // bg row
                // const docType = parseInt(item.DocumentType);
                // let arrayVoting;
                // if (item.voters) {
                //   arrayVoting = item.voters.split(",");
                //   if (arrayVoting.indexOf(UserID) > -1) {
                //     cs = "bg-[#99FF66]";

                //     //setcheckChoices(1)
                //   }
                // }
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
                    <Cell>{AccessData.IsDBNULL(item.OrderNumber, "")}</Cell>
                    <Cell>{AccessData.IsDBNULL(item.Description, "")}</Cell>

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

export default ProcessStep;
