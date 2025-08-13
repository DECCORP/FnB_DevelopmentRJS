import { useEffect, useState } from "react";
//import { debounce } from "lodash";
//import * as Icons from "react-icons/bs";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
//import { TextSearch } from "../../../../Common";
// import {
//   Body,
//   Cell,
//   Header,
//   HeaderCell,
//   HeaderRow,
//   Row,
//   Table,
// } from "../../../../Common/Table";
//import * as IconsMd from "react-icons/md";

import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";
import { TableAutomatic } from "../../../../Common/TableAutomatic";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
//import DocumentDimensionSalesReceipt from "./DocumentDimensionSalesReceipt";
// import DocumentDimensionSalesReceipt from "../DocumentDimensionSalesReceipt/DocumentDimensionSalesReceipt";
// import {
//   Tab2,
//   TabHeader2,
//   TabDetail,
//   TabSection,
// } from "../../../../Container/TabView";
// import TabContent from "../../../../Views/TabContent/TabContent";

// import {
//   SalesReceiptLineAddNewRow,
//   SalesReceiptLineUpdateRow,
//   SalesReceiptLineDeleteRow,
//   SalesReceiptLineReadRow,
// } from "../../../../Features/ERP/FA/SalesReceiptLine";
function SalesReceiptLinePosted({
  PageRecord,
  docNo,
  MenuRoles,
  parentRow,
  setItemSelectLine,
  itemSelectLine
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
  //const [itemSelect, setItemSelect] = useState({});
  const [Tabview] = useState("g");

  const ClickRow = (item) => {
    if (itemSelectLine === item) {
      setItemSelectLine([]);
    } else {
      setItemSelectLine(item);
    }
  };
  // const OpenDetail = async () => {
  //   if (itemSelect) {
  //     // setItem(itemSelect);
  //     setTabview("d");
  //   }
  // };
  const [sumC, setSumC] = useState([]);
  const GetListItem = async (p, docNo) => {
    setLoading(true);
    //setTextSearch("");
    let strSQL = "";
    strSQL =`SELECT a.[Document Type] DocumentType ,a.[Document No_] DocumentNo ,a.[Line No_] [LineNo] ,a.[Sell-to Customer No_] SelltoCustomerNo
        ,a.[Type] [Type],a.[No_] [No],a.[Location Code] LocationCode,a.[Shipment Date] ShipmentDate,a.[Description] [Description],a.[Unit of Measure] UnitofMeasure
        ,a.[Quantity] Quantity,a.[Outstanding Quantity] OutstandingQuantity,a.[Qty_ to Invoice] QtytoInvoice,a.[Qty_ to Ship] QtytoShip,a.[Unit Price] UnitPrice
        ,a.[Unit Cost (LCY)] UnitCostLCY,a.[VAT %] VATPer,a.[Line Discount %] LineDiscountPer,a.[Line Discount Amount] LineDiscountAmount,a.[Amount] Amount
        ,a.[Gross Weight] GrossWeight,a.[Net Weight] NetWeight,a.[Units per Parcel] UnitsperParcel,a.[Unit Volume] UnitVolume,a.[Job No_] JobNo,a.[Phase Code] PhaseCode
        ,a.[Task Code] TaskCode,a.[Step Code] StepCode,a.[Outstanding Amount] OutstandingAmount,a.[Quantity Shipped] QuantityShipped,a.[Quantity Invoiced] QuantityInvoiced
        ,a.[Shipment No_] ShipmentNo,a.[Profit %] ProfitPer,a.[Bill-to Customer No_] BilltoCustomerNo,a.[Transaction Type] TransactionType,a.[Transport Method] TransportMethod
        ,a.[Exit Point] ExitPoint,a.[Area] Area,a.[Transaction Specification] TransactionSpecification,a.[VAT Bus_ Posting Group] VATBusPostingGroup,a.[VAT Prod_ Posting Group] VATProdPostingGroup
        ,a.[Currency Code] CurrencyCode,a.[Outstanding Amount (LCY)] OutstandingAmountLCY,a.[VAT Amount] VATAmount,a.[Unit Cost] UnitCost,a.[Status] Status,a.[Line Amount] LineAmount
        ,a.[VAT Base Amount] VATBaseAmount,a.[Variant Code] VariantCode,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,a.[Responsibility Center] ResponsibilityCenter,a.[Originally Ordered No_] OriginallyOrderedNo
        ,a.[Cross-Reference No_] CrossReferenceNo,a.[Requested Delivery Date] RequestedDeliveryDate,a.[Promised Delivery Date] PromisedDeliveryDate,a.[Shipping Time] ShippingTime,a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime
        ,a.[Planned Delivery Date] PlannedDeliveryDate,a.[Planned Shipment Date] PlannedShipmentDate,a.[Shipping Agent Code] ShippingAgentCode,a.[Shipping Agent Service Code] ShippingAgentServiceCode
        ,a.[Appl_-to Item Entry] AppltoItemEntry,a.[VAT Registration No_] VATRegistrationNo,a.[External Document No_] ExternalDocumentNo,a.[Salesperson Code] SalespersonCode,a.[Lot No_] LotNo
        ,a.[Bin Code] BinCode,a.[Expiration Date] ExpirationDate,a.[Experiment No_] ExperimentNo,a.[Usage %] UsagePer,a.[Unit Price 2] UnitPrice2,a.[Amount 2] Amount2,a.[Document Date] DocumentDate
        ,a.[G_L Account No_] GLAccountNo,a.[VAT Account No_] VATAccountNo,a.[Amount (LCY)] AmountLCY,a.[Posting Group Code] PostingGroupCode,a.[Bank Account No_] BankAccountNo,a.[G_L Internal AR] GLInternalAR
        ,a.[G_L Internal AP] GLInternalAP,a.[Campaign No_] CampaignNo,a.[Credit Type] CreditType,a.[Reason Code] ReasonCode,a.[Bill-to Name] BilltoName,a.[Bill-to Address] BilltoAddress,a.[Account Type] AccountType
        ,a.[Account No_] AccountNo,a.[Header GL Account] HeaderGLAccount,a.[Source Type] SourceType,a.[Source No_] SourceNo,b.[Description] [bStatus],c.[Description] [cDocumentType],d.[Description] [dType]
        ,a.[Appl_-to Entry No_] AppltoEntryNo,a.[Currency Factor] CurrencyFactor,a.[Custom No_] CustomNo,a.[Custom Date] CustomDate,a.[Applies-to Doc_ Type] AppliestoDocType,
        a.[Source Code] SourceCode,a.[Applies-to Doc_ No_] AppliestoDocNo,a.[Dimension] Dimension,a.[Dimension Value] DimensionValue,a.[RowID] RowID 
        FROM [Sales Receipt Line Posted] a
    LEFT JOIN [DataIntLookup] b ON a.[Status] = b.[Code] and b.[Type] =0 AND b.[YourReference] = 'SalesReceiptHeader'
    LEFT JOIN [DataIntLookup] c ON a.[Document Type] = c.[Code] and c.[Type] =25 AND c.[YourReference] = 'docType'
    LEFT JOIN [DataIntLookup] d ON a.[Type] = d.[Code] and d.[Type] =66 AND d.[YourReference] = 'type'
    WHERE a.[Document No_] = N'${docNo}'  
    ORDER BY a.[RowID]`;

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
      let res = ({ Sum1: [],Sum2:[] }); 
      let s1 = 0;
      let s2 = 0;
      for (let i = 0; i < list.length; i++) {
        let item = list[i];
        s1 += parseFloat(AccessData.IsDBNULL(item.Amount, 0));
        s2 += parseFloat(AccessData.IsDBNULL(item.AmountLCY, 0));
      }
      if (s1 !== 0) { res.Sum1.push(AccessData.FormatCurrency(s1, 2, ',')); } else { res.Sum1.push(''); }
      if (s2 !== 0) { res.Sum2.push(AccessData.FormatCurrency(s2, 2, ',')); } else { res.Sum2.push(''); }
      setSumC(res);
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
  //   setItemSelectLine([]);
  // };
  useEffect(() => {
    (async () => {
      await GetListItem(1, docNo);
       ClickRow([]);
    })();
    
   
  }, [docNo, parentRow.Status]);

  return (
    <>
      {Tabview === "g" &&
      (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
        <div className={`flex flex-wrap w-full py-1 px-1`}>
          <div className="flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1">
            <div className="flex flex-wrap w-full items-center">
              {/* <div
                className="divbutonH bg-[#0F3ED5]"
                title="Reload dữ liệu"
                onClick={debounce(() => {
                  GetListItem(1, docNo);
                }, 500)}
              >
                <Icons.BsArrowClockwise size={18} color="#fff" />
              </div>
              {parseInt(parentRow.Status)!==2&&(parseInt(MenuRoles.All) === 1 ||
              parseInt(MenuRoles.Add) === 1) ? (
                <SalesReceiptLineAddNewRow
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
                <SalesReceiptLineUpdateRow
                  ResetValueColumn={ResetValueColumn}
                  GetListItem={GetListItem}
                  PageF={Page}
                  parentRow={parentRow}
                  itemSelect={itemSelectLine}
                  />
              ) : null}

              {parseInt(parentRow.Status)!==2&&parseInt(itemSelectLine.RowID) > 0 &&
              (parseInt(MenuRoles.All) === 1 ||
                parseInt(MenuRoles.Delete) === 1) ? (
                <SalesReceiptLineDeleteRow
                  ResetValueColumn={ResetValueColumn}
                  GetListItem={GetListItem}
                  PageF={Page}
                  itemSelect={itemSelectLine}
                  />
              ) : null}
              {parseInt(itemSelectLine.RowID) > 0 &&
              (parseInt(MenuRoles.All) === 1 ||
                parseInt(MenuRoles.Read) === 1) ? (
                  <SalesReceiptLineReadRow
                  ResetValueColumn={ResetValueColumn}
                  GetListItem={GetListItem}
                  PageF={Page}
                  itemSelect={itemSelectLine}/>
              ) : null} */}
              <div className="flex ml-auto">
                <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                {/* <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div> */}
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
                    Title: ['Diễn giải','Loại chứng từ','Loại đối tượng','Mã đối tượng','Tên đối tượng','TK Có','Số tiền','Số tiền('+AccessData.IsDBNULL(parentRow.CurrencyCode,'')+')'],
                    Column: ['Description','cDocumentType','dType','No','BilltoName','GLAccountNo','Amount','AmountLCY'],
                    ColumnType: ['','','','','','','n|2','n|2'],
                    ColumnClass: ['','','','','','','',''],
                    ColumnFormat: ['','','','','','','',''],
                    ReturnSumColumn: ['','','','','','','Amount','AmountLCY'],
                    ColumnLookup: [],
                    ListLookup: []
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
      ) : null}
      
    </>
  );
}

export default SalesReceiptLinePosted;
