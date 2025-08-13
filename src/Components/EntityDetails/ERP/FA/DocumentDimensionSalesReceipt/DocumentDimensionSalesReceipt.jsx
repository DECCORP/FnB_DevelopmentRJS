import { useEffect, useState } from "react";
//import { debounce } from "lodash";
//import * as Icons from "react-icons/bs";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
// import { TextSearch } from "../../../../Common";
// import {
//   Body,
//   Cell,
//   Header,
//   HeaderCell,
//   HeaderRow,
//   Row,
//   Table,
// } from "../../../../Common/Table";
import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../../Common/TableAutomatic";
// import {
//   AddNewRow,
//   UpdateRow,
//   DeleteRow,
//   ReadRow,
// } from "../../../../Features/ERP/FA/DocumentDimensionSalesReceipt";

function DocumentDimensionSalesReceipt({
  PageRecord,
  docNo,
  //MenuRoles,
  parentRow,
  pStatus,
  lineNo,
  //amount
}) {
  const { id, pw } = useLocation().state.params.tb[0];
  const { setLoading } = useAppContext();
  //const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState({});

  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  //const [sumC, setSumC] = useState([]);
  const GetListItem = async (p, docNo, lineNo) => {
    setLoading(true);
    //setTextSearch("");
    let strSQL = `SELECT a.[Table ID] TableID
      ,a.[Document Type] DocumentType
      ,a.[Document No_] DocumentNo
      ,a.[Line No_] [LineNo]
      ,a.[Dimension Code] DimensionCode
      ,a.[Dimension Value Code] DimensionValueCode
      ,a.[Account No_] AccountNo
      ,a.[Value Posting] ValuePosting
      ,a.[Posting Site] PostingSite
      ,a.[Amount] Amount
      ,a.[Plannning Loan Date] PlannningLoanDate
      ,a.[Planning Payment Date] PlanningPaymentDate
      ,a.[Planning Payment Amount] PlanningPaymentAmount
      ,a.[Planning Interest Date] PlanningInterestDate
      ,a.[Planning Interest AMount] PlanningInterestAMount
      ,a.[Test Result] TestResult
      ,a.[Test Description] TestDescription
      ,a.[QA Name] QAName
      ,a.[Quality] Quality
      ,a.[Other] Other
      ,a.[Weight Net] WeightNet
      ,a.[Gross Weight] GrossWeight
      ,a.[Volumn] Volumn
      ,a.[Duration] Duration
      ,a.[Status] Status
      ,a.[Description] Description
      ,a.[RowID] RowID
      FROM [Document Dimension] a
      WHERE a.[Document No_] = N'${docNo}' and a.[Line No_]=${AccessData.IsDBNULL(lineNo,0)}
      `;
    let h = await AccessData.GetDataTable(id, pw, strSQL);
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
      // let res = ({ Sum1: [],Sum2:[] }); 
      // let s1 = 0;
      // let s2 = 0;
      // for (let i = 0; i < list.length; i++) {
      //   let item = list[i];
      //   s1 += parseFloat(AccessData.IsDBNULL(item.Amount, 0));
      //   //s2 += parseFloat(AccessData.IsDBNULL(item.AmountLCY, 0));
      // }
      // console.log(s1);
      // if (s1 !== 0) { res.Sum1.push(AccessData.FormatCurrency(s1, 2, ',')); } else { res.Sum1.push(''); }
      // if (s2 !== 0) { res.Sum2.push(AccessData.FormatCurrency(s2, 2, ',')); } else { res.Sum2.push(''); }
      // setSumC(res);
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
  // const ResetValueColumn = () => {
  //   setItemSelect([]);
  // };
   const [listDimension, setListDimension] = useState([]);
    const [listDimensionValue, setListDimensionValue] = useState([]);
  useEffect(() => {
    (async () => {
            await GetListItem(1, docNo, lineNo);
            let OSc = "";
            let h = await AccessData.GetListDimensionValue(id, pw, OSc);
            if (h) {
                let l = h.value[0];
                setListDimensionValue(l);
            }
            OSc = "";
            h = await AccessData.GetListDimension(id, pw, OSc);
            if (h) {
                let l = h.value[0];
                setListDimension(l);
            }
        })();
  }, [docNo, lineNo, pStatus]);

  return (
    <>
      <div className={`flex flex-wrap w-full py-1 px-1`}>
        <div className="flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1">
          <div className="flex flex-wrap w-full items-center">
            {/* <div
              className="divbutonH bg-[#0F3ED5]"
              title="Reload dữ liệu"
              onClick={debounce(() => {
                GetListItem(1, docNo, lineNo);
              }, 500)}
            >
              <Icons.BsArrowClockwise size={18} color="#fff" />
            </div>

            {parseInt(lineNo)>0&&parseInt(pStatus)!==2&&(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
              <AddNewRow
                GetListItem={GetListItem}
                PageF={Page}
                parentRow={parentRow}
                docNo={docNo}
                lineNo={lineNo}
                amount={amount}
                ResetValueColumn={ResetValueColumn}
              />
            ) : null}
            {parseInt(pStatus)!==2&&parseInt(itemSelect.RowID) > 0 &&
            (parseInt(MenuRoles.All) === 1 ||
              parseInt(MenuRoles.Edit) === 1) ? (
              <UpdateRow
                ResetValueColumn={ResetValueColumn}
                GetListItem={GetListItem}
                PageF={Page}
                parentRow={parentRow}
                itemSelect={itemSelect}
                docNo={docNo}
                amount={amount}
                lineNo={lineNo}
              />
            ) : null}

            {parseInt(pStatus)!==2&&parseInt(itemSelect.RowID) > 0 &&
            (parseInt(MenuRoles.All) === 1 ||
              parseInt(MenuRoles.Delete) === 1) ? (
              <DeleteRow
                ResetValueColumn={ResetValueColumn}
                GetListItem={GetListItem}
                PageF={Page}
                itemSelect={itemSelect}
                docNo={docNo}
                lineNo={lineNo}
              />
            ) : null}

            {parseInt(itemSelect.RowID) > 0 &&
            (parseInt(MenuRoles.All) === 1 ||
              parseInt(MenuRoles.Read) === 1) ? (
              <ReadRow itemSelect={itemSelect} />
            ) : null} */}

            <div className="flex ml-auto">
                  <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                  setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
              {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
            </div>
          </div>
          <div className="h-[200px] w-screen overflow-auto my-1">
            <TableAutomatic
              List={listItem}
              ListFilter={listItemFilter}
              ClickRow={ClickRow}
              RowSelect={itemSelect}
              ColumnKey={"RowID"}
              SumColumn={true}
              indexCol={true}
              FixColumn={0}
              ArrayColumn={{
                Title: ['Mã phân tích','Giá trị','Tên giá trị','Số tiền'],
                Column: ['DimensionCode','DimensionValueCode','Description','Amount'],
                ColumnType: ['','','','n|2'],
                ColumnClass: ['','','',''],
                ColumnFormat: ['','','',''],
                ReturnSumColumn: ['','','','Amount'],
                ColumnLookup: ['DimensionCode', 'DimensionValueCode'],
                ListLookup: [listDimension, listDimensionValue]
              }}
              ArrayStyleRow={{
                Column: ['>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status],
                Logic: ['=', '=', '=', '=', '=', '=', '=', '=', '=', '=', '='],
                ValueLogic: [2, 3, 4, 5, 6, 7, 8, 9, 104, 404, 100],
                Style: ['trSt2', 'trSt2', 'trSt2', 'trSt100', 'trSt2', 'trSt2', 'trSt2', 'trSt2', 'trDeleted', 'trDeleted', 'trSt100']
              }}
            />   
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
                params={{
                  bgstyle1: "",
                  bgstyle2: "",
                  bgstyle3: "",
                  bgstyle4: "",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DocumentDimensionSalesReceipt;
