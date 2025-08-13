import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import Pagination from "../../../../Views/Pagination/Pagination";
import AccessData from "../../../../../AccessData/AccessData";

import LineAddNewRow from "../../../../Features/ERP/SM/SalesReturnOrderLine001/LineAddNewRow";
import LineUpdateRow from "../../../../Features/ERP/SM/SalesReturnOrderLine001/LineUpdateRow";
import LineDeleteRow from "../../../../Features/ERP/SM/SalesReturnOrderLine001/LineDeleteRow";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../../Common/TableAutomatic";

function SalesReturnOrderLine001({ PageRecord, docNo, MenuRoles, parentRow }) {
    const { id, pw } = useLocation().state.params.tb[0];
    const { setLoading } = useAppContext();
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

    const GetListItem = async (p, docNo) => {
        setLoading(true);
        let strSQL =`SELECT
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
        ,a.[Job No_] [JobNo]   
        ,a.[Variant Code] VariantCode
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
        --,a.[Service Item No_] ServiceItemNo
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
        FROM [Sales Return Order Line] a
        LEFT JOIN [Item] i ON a.[No_]=i.[No_]
        LEFT JOIN [Vendor] v ON a.[Purchasing Code]=v.[No_]
        LEFT JOIN [DataIntLookup] c ON a.[Document Type] = c.[Code] and c.[Type] = 80 AND c.[YourReference] = 'Sales Quote'
        LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] and d.[Type] = 82 AND d.[YourReference] = 'SOHstatus'
        LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure] = u.[Code]
        WHERE a.[Document No_] = N'${docNo}' 
        ORDER BY a.[Service Item Line No_],a.[RowID]`;
        
        let h = await AccessData.GetDataTable(id, pw, strSQL);
        if (!h || !h.value || !Array.isArray(h.value) || h.value.length === 0) {
            console.error("Invalid data structure returned:", h);
            return; // Ngừng xử lý nếu dữ liệu không hợp lệ
        }

        if (h) {
            let list = h.value[0];
            //console.log("Dữ liệu lấy từ cơ sở dữ liệu: ", list);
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

    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    };
    const ResetValueColumn = () => {
        setItemSelect([]);
    }
    useEffect(() => {
        (async () => {
            await GetListItem(1, docNo);
        })();
        
    }, [docNo, parentRow?.RowID]);
    return (
        <>
            <div className="flex flex-wrap items-center w-screen py-1 cursor-pointer">
                {parentRow && parentRow.Status < 2 ? (
                    <LineAddNewRow
                        ResetValueColumn={ResetValueColumn}
                        GetListItem={GetListItem}
                        Page={Page}
                        parentRow={parentRow}
                        docNo={docNo}
                        ListItem={listItem}
                    />
                ) : null}
                {parentRow && parentRow.Status < 2 && itemSelect && parseInt(itemSelect.RowID) > 0 ? (
                    <LineUpdateRow
                        ResetValueColumn={ResetValueColumn}
                        GetListItem={GetListItem}
                        Page={Page}
                        parentRow={parentRow}
                        itemSelect={itemSelect}
                    />
                ) : null}
                {parentRow && parentRow.Status < 2 && itemSelect && parseInt(itemSelect.RowID) > 0 ? (
                    <LineDeleteRow
                        ResetValueColumn={ResetValueColumn}
                        GetListItem={GetListItem}
                        PageF={Page}
                        itemSelect={itemSelect}
                        docNo={docNo}
                        parentRow={parentRow}
                    />
                ) : null}


                <div className="flex ml-auto">
                    <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                        setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                </div>
            </div>
            <div className="h-[300px] w-screen overflow-auto pb-1">
                <TableAutomatic
                    List={listItem}
                    ListFilter={listItemFilter}
                    ClickRow={ClickRow}
                    RowSelect={itemSelect}
                    ColumnKey={"RowID"}
                    SumColumn={true}
                    indexCol={false}
                    FixColumn={3}
                    ArrayColumn={{
                        Title: ['Mã', 'Tên, quy cách', 'Tổng thanh toán', 'Số lượng', 'ĐVT', 'Giá bán', 'Loại bán', 'Thành tiền', 'Chiết khấu (%)', 'Số tiền CK', 'Số tiền tính VAT', 'VAT (%)', 'Số tiền VAT', 'Nhóm VAT', 'Loại VAT', 'Số lô', 'Hạn dùng', 'Mã NCC', 'Mã kênh bán', 'Ghi chú', 'SLG chưa xuất', 'SLG đã xuất', 'Mã kho'],
                        Column: ['No', 'ItemName', 'AmountIncludingVAT', 'Quantity', 'UOMName', 'UnitPrice', 'cDocumentType', 'Amount', 'LineDiscountPer', 'LineDiscountAmount', 'VATBaseAmount', 'VATPer', 'VATAmount', 'VATBusPostingGroup', 'VATProdPostingGroup', 'LotNo', 'ExpirationDate', 'VariantCode', 'WorkTypeCode', 'Description3', 'QtytoShip', 'QuantityShipped', 'LocationCode'],
                        ColumnType: ['', '', 'n|2', 'n|2', '', 'n|2', '', 'n|2', 'n|2', 'n|2', 'n|2', 'n|2', 'n|2', '', '', '', 'd',  '', '', '', 'n|2', 'n|2', ''],
                        ColumnClass: ['left-0', 'left-20 min-w-60 max-w-60', 'left-80 bg2Light2 font-bold', 'font-bold', '', '', '', '',  '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                        ColumnFormat: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                        ReturnSumColumn: ['', '', 'AmountIncludingVAT', 'Quantity', '', '', '', 'Amount', '', 'LineDiscountAmount', 'VATBaseAmount', '', 'VATAmount', '', '', '', '', '', '', '', 'QtytoShip', 'QuantityShipped', ''],
                        ColumnLookup: [],
                        ListLookup: []
                    }}
                    ArrayStyleRow={{
                        Column: ['DocumentType', 'DocumentType', 'DocumentType', '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status, '>' + parentRow.Status],
                        Logic: ['=', '=', '=', '=', '=', '=', '=', '=', '=', '='],
                        ValueLogic: [1, 2, 3, 2, 3, 4, 7, 8, 104, 100],
                        Style: ['bg-yellow-100', 'bg-yellow-100', 'bg-orange-200', 'trSt2', 'trSt3', 'trSt100', 'trSt100', 'trSt100', 'trDeleted', 'trSt100']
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
        </>
    );
}

export default SalesReturnOrderLine001;
