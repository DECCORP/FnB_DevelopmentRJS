import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";

import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { Loading } from "../../../../Common";

import { TableAutomatic } from "../../../../Common/TableAutomatic";

function SalesOrderLinePosted({ PageRecord, docNo, MenuRoles, parentRow,data }) {
  const { id, pw } = useLocation().state.params.tb[0];
  //const [textSearch, setTextSearch] = useState("");
  const [Page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [listDef, setListDef] = useState([]);
  const [listDefFilter, setListDefFilter] = useState([]);
  const [frRecord, setFrRecord] = useState(0);
  const [toRecord, setToRecord] = useState(0);
  const [ListRecord, setListRecord] = useState(0);
  const [itemSelect, setItemSelect] = useState([]);

  const ClickRow = (item) => {
    if (itemSelect === item) {
      setItemSelect([]);
    } else {
      setItemSelect(item);
    }
  };

  const GetListDef = async (p, docNo) => {
    setLoading(true);
      let strSQL = `SELECT
        a.[No_] No,
        i.[Name] ItemName,
        a.[Amount Including VAT] AmountIncludingVAT,
        a.[Quantity] Quantity,
        u.[Description] UOMName,
        a.[Quantity (Base)] QuantityBase,
        a.[Unit Price] UnitPrice,
        a.[Document Type] DocumentType,
        a.[Amount] Amount,
        a.[Line Discount %] LineDiscountPer,
        a.[Line Discount Amount] LineDiscountAmount,
        a.[VAT Base Amount] VATBaseAmount,
        a.[VAT %] VATPer,
        a.[VAT Amount] VATAmount,
        a.[VAT Bus_ Posting Group] VATBusPostingGroup,
        a.[VAT Prod_ Posting Group] VATProdPostingGroup,
        a.[Service Order No_] ServiceOrderNo,
        a.[Lot No_] LotNo,
        a.[Expiration Date] ExpirationDate,
        v.[Name] VendorName,
        a.[Purchasing Code] PurchasingCode,
        a.[Work Type Code] WorkTypeCode,
        a.[Description 3] Description3,
        a.[Qty_ to Ship] QtytoShip,
        a.[Quantity Shipped] QuantityShipped,
        a.[Location Code] LocationCode,
        a.[Status],
        a.[RowID] RowID,
        a.[Document No_] DocumentNo,
        a.[Line No_] [LineNo]
        ,a.[Description 2] Description2
        ,a.[Unit of Measure] UnitofMeasure
        ,a.[Unit Cost (LCY)] UnitCostLCY
        ,a.[Transaction Type] TransactionType
        ,a.[Unit Cost] UnitCost
        ,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure   
        ,a.[Unit Price (LCY)] UnitPriceLCY
        ,c.[Description] AS [cDocumentType]
        , d.[Description] AS [dStatus]
        ,a.[Qty_ to Invoice] QtytoInvoice        
        ,a.[Service Item No_] ServiceItemNo
        --,a.[Responsibility Center] ResponsibilityCenter
        --,a.[Sell-to Customer No_] SelltoCustomerNo
        --,a.[Type] Type
        --,a.[Posting Group] PostingGroup
        --,a.[Shipment Date] ShipmentDate
        --,a.[Description] Description
        --,a.[Outstanding Quantity] OutstandingQuantity
        --,a.[Allow Invoice Disc_] AllowInvoiceDisc
        --,a.[Gross Weight] GrossWeight
        --,a.[Net Weight] NetWeight
        --,a.[Units per Parcel] UnitsperParcel
        --,a.[Unit Volume] UnitVolume
        --,a.[Appl_-to Item Entry] AppltoItemEntry
        --,a.[Customer Price Group] CustomerPriceGroup
        --,a.[Job No_] JobNo
        --,a.[Appl_-to Job Entry] AppltoJobEntry
        --,a.[Phase Code] PhaseCode
        --,a.[Task Code] TaskCode
        --,a.[Step Code] StepCode
        --,a.[Job Applies-to ID] JobAppliestoID
        --,a.[Apply and Close (Job)] ApplyandCloseJob
        --,a.[Outstanding Amount] OutstandingAmount
        --,a.[Qty_ Shipped Not Invoiced] QtyShippedNotInvoiced
        --,a.[Shipped Not Invoiced] ShippedNotInvoiced
        --,a.[Quantity Invoiced] QuantityInvoiced
        --,a.[Shipment No_] ShipmentNo
        --,a.[Shipment Line No_] ShipmentLineNo
        --,a.[Profit %] ProfitPer
        --,a.[Bill-to Customer No_] BilltoCustomerNo
        --,a.[Inv_ Discount Amount] InvDiscountAmount
        --,a.[Purchase Order No_] PurchaseOrderNo
        --,a.[Purch_ Order Line No_] PurchOrderLineNo
        --,a.[Drop Shipment] DropShipment
        --,a.[Gen_ Bus_ Posting Group] GenBusPostingGroup
        --,a.[Gen_ Prod_ Posting Group] GenProdPostingGroup
        --,a.[VAT Calculation Type] VATCalculationType
        --,a.[Transport Method] TransportMethod
        --,a.[Attached to Line No_] AttachedtoLineNo
        --,a.[Exit Point] ExitPoint
        --,a.[Area] Area
        --,a.[Transaction Specification] TransactionSpecification
        --,a.[Tax Area Code] TaxAreaCode
        --,a.[Tax Liable] TaxLiable
        --,a.[Tax Group Code] TaxGroupCode
        --,a.[Currency Code] CurrencyCode
        --,a.[Outstanding Amount (LCY)] OutstandingAmountLCY
        --,a.[Shipped Not Invoiced (LCY)] ShippedNotInvoicedLCY
        --,a.[Reserve] Reserve
        --,a.[Blanket Order No_] BlanketOrderNo
        --,a.[Blanket Order Line No_] BlanketOrderLineNo
        --,a.[Line Amount] LineAmount
        --,a.[Inv_ Disc_ Amount to Invoice] InvDiscAmounttoInvoice
        --,a.[VAT Identifier] VATIdentifier
        --,a.[IC Partner Ref_ Type] ICPartnerRefType
        --,a.[IC Partner Reference] ICPartnerReference
        --,a.[Variant Code] VariantCode
        --,a.[Amount (LCY)] AmountLCY
        --,a.[Quantity 1] Quantity1
        --,a.[Quantity 2] Quantity2
        --,a.[Quantity 3] Quantity3 
        --,a.[Planned] Planned
        --,a.[Unit of Measure Code] UnitofMeasureCode
        --,a.[Outstanding Qty_ (Base)] OutstandingQtyBase
        --,a.[Qty_ to Invoice (Base)] QtytoInvoiceBase
        --,a.[Qty_ to Ship (Base)] QtytoShipBase
        --,a.[Qty_ Shipped Not Invd_ (Base)] QtyShippedNotInvdBase
        --,a.[Qty_ Shipped (Base)] QtyShippedBase
        --,a.[Qty_ Invoiced (Base)] QtyInvoicedBase
        --,a.[FA Posting Date] FAPostingDate
        --,a.[Depreciation Book Code] DepreciationBookCode
        --,a.[Depr_ until FA Posting Date] DepruntilFAPostingDate
        --,a.[Duplicate in Depreciation Book] DuplicateinDepreciationBook
        --,a.[Use Duplication List] UseDuplicationList
        --,a.[Out-of-Stock Substitution] OutofStockSubstitution
        --,a.[Originally Ordered No_] OriginallyOrderedNo
        --,a.[Originally Ordered Var_ Code] OriginallyOrderedVarCode
        --,a.[Cross-Reference No_] CrossReferenceNo
        --,a.[Unit of Measure (Cross Ref_)] UnitofMeasureCrossRef
        --,a.[Cross-Reference Type] CrossReferenceType
        --,a.[Cross-Reference Type No_] CrossReferenceTypeNo
        --,a.[Item Category Code] ItemCategoryCode
        --,a.[Nonstock] Nonstock
        --,a.[Product Group Code] ProductGroupCode
        --,a.[Special Order] SpecialOrder
        --,a.[Special Order Purchase No_] SpecialOrderPurchaseNo
        --,a.[Special Order Purch_ Line No_] SpecialOrderPurchLineNo
        --,a.[Completely Shipped] CompletelyShipped
        --,a.[Requested Delivery Date] RequestedDeliveryDate
        --,a.[Promised Delivery Date] PromisedDeliveryDate
        --,a.[Shipping Time] ShippingTime
        --,a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime
        --,a.[Planned Delivery Date] PlannedDeliveryDate
        --,a.[Planned Shipment Date] PlannedShipmentDate
        --,a.[Shipping Agent Code] ShippingAgentCode
        --,a.[Shipping Agent Service Code] ShippingAgentServiceCode
        --,a.[Allow Item Charge Assignment] AllowItemChargeAssignment
        --,a.[Return Qty_ to Receive] ReturnQtytoReceive
        --,a.[Return Qty_ to Receive (Base)] ReturnQtytoReceiveBase
        --,a.[Return Qty_ Rcd_ Not Invd_] ReturnQtyRcdNotInvd
        --,a.[Ret_ Qty_ Rcd_ Not Invd_(Base)] RetQtyRcdNotInvdBase
        --,a.[Return Rcd_ Not Invd_] ReturnRcdNotInvd
        --,a.[Return Rcd_ Not Invd_ (LCY)] ReturnRcdNotInvdLCY
        --,a.[Return Qty_ Received] ReturnQtyReceived
        --,a.[Return Qty_ Received (Base)] ReturnQtyReceivedBase
        --,a.[Appl_-from Item Entry] ApplfromItemEntry
        --,a.[Service Contract No_] ServiceContractNo
        --,a.[Appl_-to Service Entry] AppltoServiceEntry
        --,a.[Service Item Line No_] ServiceItemLineNo
        --,a.[Serv_ Price Adjmt_ Gr_ Code] ServPriceAdjmtGrCode
        --,a.[BOM Item No_] BOMItemNo
        --,a.[Return Receipt No_] ReturnReceiptNo
        --,a.[Return Receipt Line No_] ReturnReceiptLineNo
        --,a.[Return Reason Code] ReturnReasonCode
        --,a.[Allow Line Disc_] AllowLineDisc
        --,a.[Customer Disc_ Group] CustomerDiscGroup
        --,a.[SalesPerson Code] SalesPersonCode
        --,a.[Bin Code] BinCode
        --,a.[Experiment No_] ExperimentNo
        --,a.[Usage %] UsagePer
        --,a.[Campaign No_] CampaignNo
        --,a.[Customer Quote No_] CustomerQuoteNo
        --,a.[Sale off hold] Saleoffhold
        --,a.[Sale off percent] Saleoffpercent
        --,a.[Unit Price (Base)] UnitPriceBase
        --,a.[No_ 2] No2
        --,a.[ABC] ABC
        --,a.[Commission %] CommissionPer
        --,a.[Payment No_] PaymentNo
        --,a.[Duration] Duration
        --,a.[Attachment No_] AttachmentNo
        --,a.[Difficulty Level] DifficultyLevel
        --,a.[Score] Score
        --,a.[Reason Code] ReasonCode
        --,a.[Custom No_] CustomNo
        --,a.[Custom Date] CustomDate
        --,a.[Free of Purchase Account] FreeofPurchaseAccount
        --,a.[No_ 3] No3
        --,a.[Recipient No_] RecipientNo
        --,a.[Scrap Percent] ScrapPercent
        --,a.[Stock Calculation Type] StockCalculationType
        --,a.[Tolerance %] TolerancePer
        --,a.[Customer Destination] CustomerDestination
        --,a.[Date of Manuf_ Finish] DateofManufFinish
        --,a.[Item Specification] ItemSpecification
        --,a.[Item Type] ItemType
        --,a.[Design No_] DesignNo
        --,a.[Indirect Cost %] IndirectCostPer
        --,a.[Batch No_] BatchNo
        --,a.[Roll Length] RollLength
        --,a.[Item Name] ItemName2
        --,a.[Order Line No_] OrderLineNo
        --,a.[Date of Manufacture] DateofManufacture
        FROM [${tb}] a
        LEFT JOIN [Item] i ON a.[No_]=i.[No_]
        LEFT JOIN [Vendor] v ON a.[Purchasing Code]=v.[No_]
        LEFT JOIN [DataIntLookup] c ON a.[Document Type] = c.[Code] and c.[Type] = 80 AND c.[YourReference] = 'Sales Quote'
        LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] and d.[Type] = 82 AND d.[YourReference] = 'SOHstatus'
        LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure] = u.[Code]
        WHERE a.[Document No_] = N'${docNo}' 
        ORDER BY a.[Service Order No_],a.[Document Type]`;
    let h = await AccessData.GetDataTable(id, pw, strSQL);
    if (h) {
      let list = h.value[0];
      //console.log("Dữ liệu lấy từ cơ sở dữ liệu: ", list);
      let fp = 0;
      if (p <= 1) { fp = 0; setPage(1); } else { fp = p - 1;  setPage(p); }

      let list2 = list.filter(
        (item, i) => i >= fp * PageRecord && i < PageRecord * p
      );
      setListDef(list); //full list
      setListDefFilter(list2); //the list is displayed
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
    if (PageRecord * p > listDef.length) {
      fp = Math.ceil(listDef.length / PageRecord) - 1;
      p = listDef.length / PageRecord;
    }
    if (fp < 0) {
      fp = 0;
      p = 1;
    }
    setPage(p);
    let list2 = listDef.filter(
      (item, i) => i >= fp * PageRecord && i < PageRecord * p
    );
    setListDefFilter(list2);
    setFrRecord(parseInt(fp * PageRecord + 1));
    let tr = parseInt(PageRecord * p);
    if (tr > listDef.length) {
      tr = listDef.length;
    }
    setToRecord(tr);
    setLoading(false);
  };

  const tb = "Sales Order Line Posted";


  // const searchList = (e) => {
  //   const text = e.target.value;
  //   setTextSearch(text);
  //   let fp = Page - 1;
  //   if (text) {
  //     const newData = listDef.filter((item) => {
  //       let te = ";";
  //       Object.keys(item).forEach((x) => {
  //         te += item[x] + ";";
  //       });
  //       te = te.toString().toLowerCase();
  //       let textData = text.replaceAll("%", ".*").toLowerCase();

  //       let regex = new RegExp(textData);
  //       return regex.test(te) === true;
  //     });
  //     setListDefFilter(newData);
  //     setListRecord(newData.length);
  //     setFrRecord(parseInt(fp * PageRecord + 1));
  //     let tr = parseInt(PageRecord * Page);
  //     if (tr > newData.length) {
  //       tr = newData.length;
  //     }
  //     setToRecord(tr);
  //   } else {
  //     setListDefFilter(listItem);
  //     setListRecord(listDef.length);
  //     setFrRecord(parseInt(fp * PageRecord + 1));
  //     let tr = parseInt(PageRecord * Page);
  //     if (tr > listDef.length) {
  //       tr = listDef.length;
  //     }
  //     setToRecord(tr);
  //   }
  // };
  const HandlerPagination = (p, itemlist, type) => {
    if (type === 0) {
      NextPreviousList(p);
    }
  };

  

  useEffect(() => {
    (async () => {
      await GetListDef(1, docNo);
    })();
  }, []);
  return (
    <>
      <div className="flex flex-wrap items-center w-screen py-1 cursor-pointer">
        <div className="flex ml-auto">
                  <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={Page}
                                  setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
        </div>
      </div>
      <div className="h-[400px] w-screen overflow-auto pb-1">
        <TableAutomatic
          List={listDef}
          ListFilter={listDefFilter}
          ClickRow={ClickRow}
          RowSelect={itemSelect}
          ColumnKey={"RowID"}
          SumColumn={true}
          indexCol={false}
          FixColumn={3}
          ArrayColumn={{
            Title: ['Mã','Tên, quy cách','Tổng thanh toán','Số lượng','ĐVT','Slg khả dụng','Giá bán','Loại bán','Thành tiền','Chiết khấu (%)','Số tiền CK','Số tiền tính VAT','VAT (%)','Số tiền VAT','Nhóm VAT','Loại VAT','CT KM','Số lô','Hạn dùng','Mã NCC','Tên NCC','Mã kênh bán','Ghi chú','SLG chưa xuất','SLG đã xuất','Mã kho','Trạng thái'],
            Column: ['No','ItemName','AmountIncludingVAT','Quantity','UOMName','QuantityBase','UnitPrice','cDocumentType','Amount','LineDiscountPer','LineDiscountAmount','VATBaseAmount','VATPer','VATAmount','VATBusPostingGroup','VATProdPostingGroup','ServiceOrderNo','LotNo','ExpirationDate','PurchasingCode','VendorName','WorkTypeCode','Description3','QtytoShip','QuantityShipped','LocationCode','dStatus'],
            ColumnType: ['','','n|2','n|2','','n|2','n|2','','n|2','n|2','n|2','n|2','n|2','n|2','','','','','d','','','','','n|2','n|2','',''],
            ColumnClass: ['left-0','left-20 min-w-60 max-w-60','left-80 bg2Light2 font-bold','font-bold','','','','','','','','','','','','','','','','','','','','','','max-w-20',''],
            ColumnFormat: ['','','','','','','','','','','','','','','','','','','','','','','','','','',''],
            ReturnSumColumn: ['','','AmountIncludingVAT','Quantity','','','','','Amount','','LineDiscountAmount','VATBaseAmount','','VATAmount','','','','','','','','','','QtytoShip','QuantityShipped','',''],
            ColumnLookup: [],
            ListLookup: []
          }}
          ArrayStyleRow={{
            Column: ['DocumentType','DocumentType','DocumentType','>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status],
            Logic: ['=','=','=','=','=','=','=','=','=','='],
            ValueLogic: [1,2,3,2,3,4,5,7,104,100],
            Style: ['bg-yellow-100','bg-yellow-100','bg-orange-200','trSt2','trSt3','trSt100','trSt5','trSt6','trDeleted','trSt100']
          }}
        /> 

      </div>
      <div className="flex flex-wrap items-center w-screen py-1">
        <div className="flex ml-auto">
          <Pagination
            type={0}
            HandlerPagination={HandlerPagination}
            listpage={{
              Listtype: 0,
              List: listDef,
              ListRecord: ListRecord,
              frRecord: frRecord,
              toRecord: toRecord,
              PageF: Page,
            }}
            params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }}
          />
        </div>
      </div>
      {loading === true ? (
        <>
          <Loading />
        </>
      ) : (null)}
    </>
  );
}

export default SalesOrderLinePosted;
