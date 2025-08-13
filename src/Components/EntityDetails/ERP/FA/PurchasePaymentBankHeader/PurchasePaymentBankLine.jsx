import { useEffect, useState } from "react";
// import { debounce } from "lodash";
// import * as Icons from "react-icons/bs";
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

import { PurchasePaymentLineAddNewRow,PurchasePaymentLineUpdateRow,PurchasePaymentLineDeleteRow} from "../../../../Features/ERP/FA/PurchasePaymentLine";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../../Common/TableAutomatic";
function PurchasePaymentBankLine({ PageRecord, docNo, MenuRoles, parentRow,setItemSelectLine,itemSelectLine}) {
  const { id, pw } = useLocation().state.params.tb[0];
  const { setLoading } = useAppContext();
  //const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  //const [itemSelectLine, setItemSelectLine] = useState({});

  const ClickRow = (item) => {
    if (itemSelectLine === item) {
      setItemSelectLine([]);
    } else {
      setItemSelectLine(item);
    }
  };
  //const [sumC, setSumC] = useState([]);
  const GetListItem = async (p, docNo) => {
    setLoading(true);
    //setTextSearch("");
    let strSQL = `SELECT a.*,b.[Description] [bStatus],c.[Description] [cDocumentType],d.[Description] [dType],e.[Name] [eDepartmentCode],f.[Name] [fDimensionValue]
      FROM [ViewPurchasePaymentLine] a
      LEFT JOIN [DataIntLookup] b ON a.[Status] = b.[Code] and b.[Type] =0 AND b.[YourReference] = 'SalesReceiptHeader'
      LEFT JOIN [DataIntLookup] c ON a.[DocumentType] = c.[Code] and c.[Type] =25 AND c.[YourReference] = 'PurDocType'
      LEFT JOIN [DataIntLookup] d ON a.[Type] = d.[Code] and d.[Type] =25 AND d.[YourReference] = 'PurDocType'
      LEFT JOIN [Department] e ON a.[DepartmentCode] = e.[Code]
      LEFT JOIN [Dimension Value] f ON a.[DimensionValue] = f.[Code]
      WHERE a.[DocumentNo] = N'${docNo}'
      order by a.[RowID] Desc;`;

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
      //   s2 += parseFloat(AccessData.IsDBNULL(item.AmountLCY, 0));
      // }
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
  const ResetValueColumn = () => {
    setItemSelectLine([]);
  };
  useEffect(() => {
    (async () => {
      await GetListItem(1, docNo);
      ClickRow([]);
    })();
  }, [docNo,parentRow.Status]);
  return (
    <>
      <div className={`flex flex-wrap w-full py-1 px-1`}>
        <div className="flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1">
          <div className="flex flex-wrap w-full items-center">
            {" "}
            {/* <div
              className="divbutonH bg-[#0F3ED5]"
              title="Reload dữ liệu"
              onClick={debounce(() => {
                GetListItem(1, docNo);
              }, 500)}
            >
              <Icons.BsArrowClockwise size={18} color="#fff" />
            </div> */}
            {parseInt(parentRow.Status)!==2&&(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add)=== 1) ? (
              <PurchasePaymentLineAddNewRow
                GetListItem={GetListItem}
                Page={Page}
                parentRow={parentRow}
                docNo={docNo}
                ResetValueColumn={ResetValueColumn}
              />
            ) : null}
            {parseInt(parentRow.Status)!==2&&parseInt(itemSelectLine.RowID) > 0 &&
            (parseInt(MenuRoles.All) === 1 ||
              parseInt(MenuRoles.Edit) === 1) ? (
              <PurchasePaymentLineUpdateRow
                ResetValueColumn={ResetValueColumn}
                GetListItem={GetListItem}
                Page={Page}
                parentRow={parentRow}
                itemSelect={itemSelectLine}
                docNo={docNo}
              />
            ) : null}
            {parseInt(parentRow.Status)!==2&&parseInt(itemSelectLine.RowID) > 0 &&
            (parseInt(MenuRoles.All) === 1 ||
              parseInt(MenuRoles.Delete) === 1) ? (
              <PurchasePaymentLineDeleteRow
                ResetValueColumn={ResetValueColumn}
                GetListItem={GetListItem}
                PageF={Page}
                itemSelect={itemSelectLine}
              />
            ) : null}
            {/* {parseInt(itemSelectLine.RowID) > 0 &&
            (parseInt(MenuRoles.All) === 1 ||
              parseInt(MenuRoles.Read) === 1) ? (
              <PurchasePaymentLineReadRow itemSelect={itemSelectLine} />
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
              RowSelect={itemSelectLine}
              ColumnKey={"RowID"}
              SumColumn={true}
              indexCol={true}
              FixColumn={0}
              ArrayColumn={{
                Title: ['Nội dung', 'Loại chứng từ', 'Loại ĐT(Nợ)', 'Mã ĐT(Nợ)', 'Tên ĐT(Nợ)', 'Tài khoản(Nợ)', 'Số tiền', 'Số tiền(' + parentRow.CurrencyCode + ')', 'Phòng ban', 'Mã phân tích'],
                Column: ['Description', 'cDocumentType', 'dType', 'No', 'Description2', 'GLAccountNo', 'Amount', 'AmountLCY', 'eDepartmentCode', 'fDimensionValue'],
                ColumnType: ['', '', '', '', '', '', 'n|2', 'n|2', '', ''],
                ColumnClass: ['', '', '', '', '', '', '', '', '', ''],
                ColumnFormat: ['', '', '', '', '', '', '', '', '', ''],
                ReturnSumColumn: ['', '', '', '', '', '', 'Amount', 'AmountLCY', '', ''],
                ColumnLookup: [],
                ListLookup: []
              }}
              ArrayStyleRow={{
                Column: ['>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status],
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

export default PurchasePaymentBankLine;
