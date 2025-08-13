import { useEffect, useState } from "react";
// import { debounce } from "lodash";
// import * as Icons from "react-icons/bs";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../../Common/TableAutomatic";
import { SuggestedPaymentLineAddNewRow, SuggestedPaymentLineDeleteRow, SuggestedPaymentLineUpdateRow } from "../../../../Features/ERP/FA/SuggestedPaymentLine";
function SuggestedPaymentLine({ PageRecord, docNo, MenuRoles, parentRow,setItemSelectLine,itemSelectLine,setListLine}) {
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

  const GetListItem = async (p, docNo) => {
    setLoading(true);
    let strSQL = `SELECT a.[Document Type] DocumentType
                ,a.[Document No_] DocumentNo
                ,a.[Description] Description
                ,a.[Amount] Amount
                ,a.[Amount (LCY)] AmountLCY
                ,a.[Description2]
                ,a.[RowID] RowID
                ,a.[Pay-to Address] PaytoAddress
                ,a.[Line No_] [LineNo]
                ,a.[Type] Type
                ,a.[No_] No
                -- ,a.[Buy-from Vendor No_] BuyfromVendorNo
                -- ,a.[Location Code] LocationCode
                -- ,a.[Expected Receipt Date] ExpectedReceiptDate
                -- ,a.[Unit of Measure] UnitofMeasure
                -- ,a.[Quantity] Quantity
                -- ,a.[Outstanding Quantity] OutstandingQuantity
                -- ,a.[Qty_ to Invoice] QtytoInvoice
                -- ,a.[Qty_ to Receive] QtytoReceive
                -- ,a.[Unit Cost (LCY)] UnitCostLCY
                -- ,a.[VAT %] VATPer
                -- ,a.[Line Discount %] LineDiscountPer
                -- ,a.[Line Discount Amount] LineDiscountAmount
                -- ,a.[Unit Price (LCY)] UnitPriceLCY
                -- ,a.[Gross Weight] GrossWeight
                -- ,a.[Net Weight] NetWeight
                -- ,a.[Units per Parcel] UnitsperParcel
                -- ,a.[Unit Volume] UnitVolume
                -- ,a.[Job No_] JobNo
                -- ,a.[Phase Code] PhaseCode
                -- ,a.[Task Code] TaskCode
                -- ,a.[Step Code] StepCode
                -- ,a.[Outstanding Amount] OutstandingAmount
                -- ,a.[Quantity Received] QuantityReceived
                -- ,a.[Quantity Invoiced] QuantityInvoiced
                -- ,a.[Receipt No_] ReceiptNo
                -- ,a.[Profit %] ProfitPer
                -- ,a.[Pay-to Vendor No_] PaytoVendorNo
                -- ,a.[Transaction Type] TransactionType
                -- ,a.[Transport Method] TransportMethod
                -- ,a.[Entry Point] EntryPoint
                -- ,a.[Area] Area
                -- ,a.[Transaction Specification] TransactionSpecification
                -- ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
                -- ,a.[VAT Prod_ Posting Group] VATProdPostingGroup
                -- ,a.[Currency Code] CurrencyCode
                -- ,a.[Outstanding Amount (LCY)] OutstandingAmountLCY
                -- ,a.[VAT Amount] VATAmount
                -- ,a.[Unit Cost] UnitCost
                -- ,a.[Status] Status
                -- ,a.[Line Amount] LineAmount
                -- ,a.[VAT Base Amount] VATBaseAmount
                -- ,a.[Prod_ Order No_] ProdOrderNo
                -- ,a.[Variant Code] VariantCode
                -- ,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure
                -- ,a.[Responsibility Center] ResponsibilityCenter
                -- ,a.[Cross-Reference No_] CrossReferenceNo
                -- ,a.[Purchasing Code] PurchasingCode
                -- ,a.[Requested Receipt Date] RequestedReceiptDate
                -- ,a.[Promised Receipt Date] PromisedReceiptDate
                -- ,a.[Lead Time Calculation] LeadTimeCalculation
                -- ,a.[Inbound Whse_ Handling Time] InboundWhseHandlingTime
                -- ,a.[Planned Receipt Date] PlannedReceiptDate
                -- ,a.[Order Date] OrderDate
                -- ,a.[Return Reason Code] ReturnReasonCode
                -- ,a.[Routing No_] RoutingNo
                -- ,a.[Operation No_] OperationNo
                -- ,a.[Work Center No_] WorkCenterNo
                -- ,a.[Overhead Rate] OverheadRate
                -- ,a.[MPS Order] MPSOrder
                -- ,a.[Planning Flexibility] PlanningFlexibility
                -- ,a.[Safety Lead Time] SafetyLeadTime
                -- ,a.[Routing Reference No_] RoutingReferenceNo
                -- ,a.[Original Country] OriginalCountry
                -- ,a.[Appl_-to Item Entry] AppltoItemEntry
                -- ,a.[VAT Registration No_] VATRegistrationNo
                -- ,a.[VAT Description] VATDescription
                -- ,a.[External Document No_] ExternalDocumentNo
                -- ,a.[Reason Code] ReasonCode
                -- ,a.[Certificate No_] CertificateNo
                -- ,a.[Issue Date] IssueDate
                -- ,a.[Place of Issue] PlaceofIssue
                -- ,a.[Bank Address] BankAddress
                -- ,a.[Bank Code] BankCode
                -- ,a.[Bank Name] BankName
                -- ,a.[Person Incharge] PersonIncharge
                -- ,a.[Salesperson Code] SalespersonCode
                -- ,a.[Expiration Date] ExpirationDate
                -- ,a.[Experiment No_] ExperimentNo
                -- ,a.[Usage %] UsagePer
                -- ,a.[Lot No_] LotNo
                -- ,a.[Document Date] DocumentDate
                -- ,a.[Pay-to Name] PaytoName
                -- ,a.[G_L Account No_] GLAccountNo
                -- ,a.[VAT Account No_] VATAccountNo
                -- ,a.[Posting Group Code] PostingGroupCode
                -- ,a.[Amount Including VAT] AmountIncludingVAT
                -- ,a.[Bank Account No_] BankAccountNo
                -- ,a.[G_L Internal AR] GLInternalAR
                -- ,a.[G_L Internal AP] GLInternalAP
                -- ,a.[Tax Area Code] TaxAreaCode
                -- ,a.[Tax Group Code] TaxGroupCode
                -- ,a.[Tax Liable] TaxLiable
                -- ,a.[Credit Type] CreditType
                -- ,a.[Appl_-to Entry No_] AppltoEntryNo
                -- ,a.[Currency Factor] CurrencyFactor
                -- ,a.[Applies-to Doc_ No_] AppliestoDocNo
                -- ,a.[Applies-to Doc_ Type] AppliestoDocType
                -- ,a.[Account Type] AccountType
                -- ,a.[Account No_] AccountNo
                -- ,a.[Header GL Account] HeaderGLAccount
                -- ,a.[Source Code] SourceCode
                -- ,a.[WorkShop Code] WorkShopCode
                -- ,a.[Team Code] TeamCode
                -- ,a.[Working Steps] WorkingSteps
                -- ,a.[Department Code] DepartmentCode
                -- ,a.[Dimension] Dimension
                -- ,a.[Dimension Value] DimensionValue
                FROM [Suggested Payment Line] a
                WHERE a.[Document No_] = N'${docNo}'
                ORDER BY a.[RowID];`;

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
      setListLine(list);
      setListItemFilter(list2); //the list is displayed
      setListRecord(list.length); // length of the list
      setFrRecord(parseInt(fp * PageRecord + 1)); //index of first element
      let tr = parseInt(PageRecord * p);
      
      if (tr > list.length) {
        tr = list.length;
      }
      setToRecord(tr); 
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
            {parseInt(parentRow.Status) < 2 &&(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add)=== 1) ? (
              <SuggestedPaymentLineAddNewRow
                GetListItem={GetListItem}
                Page={Page}
                parentRow={parentRow}
                docNo={docNo}
                ResetValueColumn={ResetValueColumn}
              />
            ) : null}
            {parseInt(parentRow.Status) < 2 &&parseInt(itemSelectLine.RowID) > 0 &&
            (parseInt(MenuRoles.All) === 1 ||
              parseInt(MenuRoles.Edit) === 1) ? (
              <SuggestedPaymentLineUpdateRow
                ResetValueColumn={ResetValueColumn}
                GetListItem={GetListItem}
                Page={Page}
                parentRow={parentRow}
                itemSelect={itemSelectLine}
                docNo={docNo}
              />
            ) : null}
            {parseInt(parentRow.Status) < 2 &&parseInt(itemSelectLine.RowID) > 0 &&
            (parseInt(MenuRoles.All) === 1 ||
              parseInt(MenuRoles.Delete) === 1) ? (
              <SuggestedPaymentLineDeleteRow
                ResetValueColumn={ResetValueColumn}
                GetListItem={GetListItem}
                PageF={Page}
                itemSelect={itemSelectLine}
              />
            ) : null}
            <div className="flex ml-auto">
              <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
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
                Title: ['Nội dung','Số tiền', 'Chứng từ kèm theo', 'Ghi chú'],
                Column: ['Description', 'Amount', 'PaytoAddress', 'Description2'],
                ColumnType: [ '', 'n|2', '', ''],
                ColumnClass: ['', 'bg2Light2 font-bold', '', ''],
                ColumnFormat: ['', '', '', ''],
                ReturnSumColumn: ['', 'Amount', '', ''],
                ColumnLookup: [],
                ListLookup: []
              }}
              ArrayStyleRow={{
                Column: ['>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status],
                Logic: ['=', '=', '=', '=', '=', '=', '=', '=', '=', '=', '='],
                ValueLogic: [2, 3, 4, 5, 6, 7, 8, 9, 104, 404, 100],
                Style: ['trSt2', 'trSt3', 'trSt4', 'trSt5', 'trSt6', 'trSt7', 'trSt8', 'trSt9', 'trDeleted', 'trDeleted', 'trSt100']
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

export default SuggestedPaymentLine;
