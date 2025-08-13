import { useState, useEffect } from "react";
import { debounce } from 'lodash';
import { useLocation } from 'react-router-dom';
import { useAppContext } from '../../../../../Context/AppProvider';
import Pagination from '../../../../Views/Pagination/Pagination';
import AccessData from '../../../../../AccessData/AccessData';

import Delete from '../../../../Features/ERP/PM/PurchaseReturnOrderLine/Delete';
import Update from '../../../../Features/ERP/PM/PurchaseReturnOrderLine/Update';
import { TableAutomatic } from "../../../../Common/TableAutomatic";
import { BsArrowClockwise } from "react-icons/bs";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
import { strTypePOI } from "../../../../../SQLQueries/PurchaseOrderLine001Queries";
import Add from "../../../../Features/ERP/PM/PurchaseReturnOrderLine/Add";
import FShowBufferItemQuantity from "../../../../Features/ERP/IV/IVShowBufferItemQuantity/FShowBufferItemQuantity";

function PurchaseReturnOrderLine({ PageRecord, docNo, parentRow }) {
    const { id, pw } = useLocation().state.params.tb[0];
    const { setLoading } = useAppContext();
    //const [textSearch, setTextSearch] = useState('');
    const [Page, setPage] = useState(1);
    const [listItem, setListItem] = useState([]);
    const [listItemFilter, setListItemFilter] = useState([]);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState({});
    //const [notic, setNotic] = useState(null);
    //const [tbItem, setTBItem] = useState(initItem);
    // const [tbItem, setTBItem] = useState(initItem);

    const ResetValueColumn = () => {

        //setTBSetting(initSetting)
        setItemSelect([]);
    }

    const ClickRow = (item) => {
        if (itemSelect === item || itemSelect.Status === 13) {
            setItemSelect([]);
        } else {
            setItemSelect(item);
        }
    };


    // const initPurChaseReturn = {
    //     No_: '',
    //     Quantity: 0,
    //     UnitofMeasure: '',
    //     LotNo_: '',
    //     ExpirationDate: moment(new Date()).format("YYYY-MM-DD"),
    //     PurchasingCode: [],
    //     CrossReferenceNo: '',
    //     UnitCost: '',
    //     Amount: 0,
    //     LineDiscount: 0,
    //     LineDiscountAmount: '',
    //     VATBaseAmount: '',
    //     VAT: 0,
    //     //moment thay đổi cấu trúc hiển thị của ngày tháng
    //     VATAmount: '',
    //     DocumentType: '',
    //     VATProd_PostingGroup: '',
    //     VATBus_PostingGroup: '',
    //     Qty_toReceive: '',
    //     Qty_toInvoice: '',
    //     QuantityReceived: '',
    //     QuantityInvoiced: '',
    //     AmountIncludeVAT: '',
    //     JobNo: '',
    //     Status: ''
    // }

    const ListDocumentType = strTypePOI;
    const GetListItem = async (p, docNo) => {
        setLoading(true);
        //setTextSearch('');
        // let strSQL =`SELECT c.[RowID], c.[Job No_][JobNo], c.[No_] No, c.[Quantity], l.[Name] FFItemName,c.[Document No_] [DocumentNo],
        //     c.[Unit of Measure] [UnitofMeasure],u.[Description] [UOMName], c.[Lot No_] [LotNo_], c.[Expiration Date] [ExpirationDate], c.[Purchasing Code] [PurchasingCode], c.[Cross-Reference No_] [CrossReferenceNo_], c.[Unit Cost] [UnitCost], c.[Amount] [Amount], c.[Line Discount %] [LineDiscount], c.[Line Discount Amount] [LineDiscountAmount], c.[VAT Base Amount] [VATBaseAmount], c.[VAT %] [VAT], c.[VAT Amount] [VATAmount], c.[Amount Including VAT] [AmountIncludingVAT], n.[Description][DocType] ,c.[Document Type] [DocumentType], c.[VAT Prod_ Posting Group] [VATProd_PostingGroup], c.[VAT Bus_ Posting Group] [VATBus_PostingGroup], c.[Qty_ to Receive] [Qty_toReceive], c.[Qty_ to Invoice] [Qty_toInvoice], c.[Quantity Received] [QuantityReceived], c.[Quantity Invoiced] [QuantityInvoiced], c.[Status]
        //     FROM [Purchase Return Order Line] c 
        //     LEFT JOIN [Item] l ON c.[No_] = l.[No_]
        //     LEFT JOIN [DataIntLookup] n ON c.[Document Type] = n.[Code] AND n.[YourReference] = 'LMH'            
        //     LEFT JOIN [Unit of Measure] u ON c.[Unit of Measure]=u.Code  
        //     WHERE c.[Document No_] = '${docNo}'         
        //     ORDER BY c.[RowID];`;
        let strSQL = `
                        SELECT a.[Document Type] [DocumentType]
                            ,a.[Document No_] DocumentNo
                            ,a.[Line No_] [LineNo]
                            ,a.[No_] [No]
                            ,a.[Description] [Description]
                            ,a.[Unit of Measure] UnitofMeasure
                            ,a.[Quantity] Quantity
                            ,a.[Qty_ to Receive] QtytoReceive
                            ,a.[VAT %] VATPer
                            ,a.[Amount] Amount
                            ,a.[Amount Including VAT] AmountIncludingVAT
                            ,a.[Quantity Received] QuantityReceived
                            ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
                            ,a.[VAT Prod_ Posting Group] VATProdPostingGroup
                            ,a.[VAT Amount] VATAmount
                            ,a.[Unit Cost] UnitCost
                            ,a.[Status] [Status]
                            ,a.[VAT Base Amount] VATBaseAmount
                            ,a.[Use Duplication List] UseDuplicationList
                            ,a.[Purchasing Code] PurchasingCode
                            ,i.[Name] ItemName
                            ,a.[RowID] RowID
                            ,a.[Unit Average] UnitAverage
                            ,v.[Name] [VendorName]
                            ,u.[Description] [UOMName]
                            ,a.[Cross-Reference No_] CrossReferenceNo
                            ,a.[Amt_ Rcd_ Not Invoiced (LCY)] AmtRcdNotInvoicedLCY
                            ,a.[Amt_ Rcd_ Not Invoiced] AmtRcdNotInvoiced
                            ,a.[Indirect Cost %] IndirectCostPer
                            ,a.[Line Amount] LineAmount
                            ,a.[Unit Cost (LCY)] UnitCostLCY
                            ,a.[Outstanding Amount (LCY)] OutstandingAmountLCY
                            ,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure                            
                            ,a.[Qty_ to Invoice] QtytoInvoice
                            ,a.[Quantity Invoiced] QuantityInvoiced                            
                            ,a.[Return Qty_ Shipped] ReturnQtyShipped
                            ,a.[Return Qty_ Shipped (Base)] ReturnQtyShippedBase
                            ,a.[Lot No_] LotNo
                            ,a.[Expiration Date] ExpirationDate
                            ,a.[Variant Code] VariantCode
                            ,a.[Return Qty_ to Ship] ReturnQtytoShip
                            ,a.[Return Qty_ to Ship (Base)] ReturnQtytoShipBase
                            -- ,a.[Buy-from Vendor No_] BuyfromVendorNo
                            -- ,a.[Type] [Type]
                            -- ,a.[Location Code] LocationCode
                            -- ,a.[Posting Group] PostingGroup
                            -- ,a.[Expected Receipt Date] ExpectedReceiptDate
                            -- ,a.[Description 2] Description2
                            -- ,a.[Outstanding Quantity] OutstandingQuantity
                            -- ,a.[Direct Unit Cost] DirectUnitCost
                            -- ,a.[Line Discount %] LineDiscountPer
                            -- ,a.[Line Discount Amount] LineDiscountAmount
                            -- ,a.[Unit Price (LCY)] UnitPriceLCY
                            -- ,a.[Allow Invoice Disc_] AllowInvoiceDisc
                            -- ,a.[Gross Weight] GrossWeight
                            -- ,a.[Net Weight] NetWeight
                            -- ,a.[Units per Parcel] UnitsperParcel
                            -- ,a.[Unit Volume] UnitVolume
                            -- ,a.[Appl_-to Item Entry] AppltoItemEntry
                            -- ,a.[Job No_] JobNo
                            -- ,a.[Phase Code] PhaseCode
                            -- ,a.[Task Code] TaskCode
                            -- ,a.[Step Code] StepCode
                            -- ,a.[Outstanding Amount] OutstandingAmount
                            -- ,a.[Qty_ Rcd_ Not Invoiced] QtyRcdNotInvoiced
                            -- ,a.[Receipt No_] ReceiptNo
                            -- ,a.[Receipt Line No_] ReceiptLineNo
                            -- ,a.[Profit %] ProfitPer
                            -- ,a.[Pay-to Vendor No_] PaytoVendorNo
                            -- ,a.[Inv_ Discount Amount] InvDiscountAmount
                            -- ,a.[Vendor Item No_] VendorItemNo
                            -- ,a.[Sales Order No_] SalesOrderNo
                            -- ,a.[Sales Order Line No_] SalesOrderLineNo
                            -- ,a.[Drop Shipment] DropShipment
                            -- ,a.[Gen_ Bus_ Posting Group] GenBusPostingGroup
                            -- ,a.[Gen_ Prod_ Posting Group] GenProdPostingGroup
                            -- ,a.[VAT Calculation Type] VATCalculationType
                            -- ,a.[Transaction Type] TransactionType
                            -- ,a.[Transport Method] TransportMethod
                            -- ,a.[Attached to Line No_] AttachedtoLineNo
                            -- ,a.[Entry Point] EntryPoint
                            -- ,a.[Area] Area
                            -- ,a.[Transaction Specification] TransactionSpecification
                            -- ,a.[Tax Area Code] TaxAreaCode
                            -- ,a.[Tax Liable] TaxLiable
                            -- ,a.[Tax Group Code] TaxGroupCode
                            -- ,a.[Use Tax] UseTax
                            -- ,a.[Currency Code] CurrencyCode
                            -- ,a.[Blanket Order No_] BlanketOrderNo
                            -- ,a.[Blanket Order Line No_] BlanketOrderLineNo
                            -- ,a.[Inv_ Disc_ Amount to Invoice] InvDiscAmounttoInvoice
                            -- ,a.[VAT Identifier] VATIdentifier
                            -- ,a.[IC Partner Ref_ Type] ICPartnerRefType
                            -- ,a.[IC Partner Reference] ICPartnerReference
                            -- ,a.[Prod_ Order No_] ProdOrderNo
                            -- ,a.[Bin Code] BinCode
                            -- ,a.[Unit of Measure Code] UnitofMeasureCode
                            -- ,a.[Quantity (Base)] QuantityBase
                            -- ,a.[Outstanding Qty_ (Base)] OutstandingQtyBase
                            -- ,a.[Qty_ to Invoice (Base)] QtytoInvoiceBase
                            -- ,a.[Qty_ to Receive (Base)] QtytoReceiveBase
                            -- ,a.[Qty_ Rcd_ Not Invoiced (Base)] QtyRcdNotInvoicedBase
                            -- ,a.[Qty_ Received (Base)] QtyReceivedBase
                            -- ,a.[Qty_ Invoiced (Base)] QtyInvoicedBase
                            -- ,a.[FA Posting Date] FAPostingDate
                            -- ,a.[FA Posting Type] FAPostingType
                            -- ,a.[Depreciation Book Code] DepreciationBookCode
                            -- ,a.[Salvage Value] SalvageValue
                            -- ,a.[Depr_ until FA Posting Date] DepruntilFAPostingDate
                            -- ,a.[Depr_ Acquisition Cost] DeprAcquisitionCost
                            -- ,a.[Maintenance Code] MaintenanceCode
                            -- ,a.[Insurance No_] InsuranceNo
                            -- ,a.[Budgeted FA No_] BudgetedFANo
                            -- ,a.[Duplicate in Depreciation Book] DuplicateinDepreciationBook
                            -- ,a.[Responsibility Center] ResponsibilityCenter
                            -- ,a.[Unit of Measure (Cross Ref_)] UnitofMeasureCrossRef
                            -- ,a.[Cross-Reference Type] CrossReferenceType
                            -- ,a.[Cross-Reference Type No_] CrossReferenceTypeNo
                            -- ,a.[Item Category Code] ItemCategoryCode
                            -- ,a.[Nonstock] Nonstock
                            -- ,a.[Product Group Code] ProductGroupCode
                            -- ,a.[Special Order] SpecialOrder
                            -- ,a.[Special Order Sales No_] SpecialOrderSalesNo
                            -- ,a.[Special Order Sales Line No_] SpecialOrderSalesLineNo
                            -- ,a.[Completely Received] CompletelyReceived
                            -- ,a.[Requested Receipt Date] RequestedReceiptDate
                            -- ,a.[Promised Receipt Date] PromisedReceiptDate
                            -- ,a.[Lead Time Calculation] LeadTimeCalculation
                            -- ,a.[Inbound Whse_ Handling Time] InboundWhseHandlingTime
                            -- ,a.[Planned Receipt Date] PlannedReceiptDate
                            -- ,a.[Order Date] OrderDate
                            -- ,a.[Allow Item Charge Assignment] AllowItemChargeAssignment
                            -- ,a.[Return Qty_ Shipped Not Invd_] ReturnQtyShippedNotInvd
                            -- ,a.[Ret_ Qty_ Shpd Not Invd_(Base)] RetQtyShpdNotInvdBase
                            -- ,a.[Return Shpd_ Not Invd_] ReturnShpdNotInvd
                            -- ,a.[Return Shpd_ Not Invd_ (LCY)] ReturnShpdNotInvdLCY
                            -- ,a.[Return Shipment No_] ReturnShipmentNo
                            -- ,a.[Return Shipment Line No_] ReturnShipmentLineNo
                            -- ,a.[Return Reason Code] ReturnReasonCode
                            -- ,a.[Routing No_] RoutingNo
                            -- ,a.[Operation No_] OperationNo
                            -- ,a.[Work Center No_] WorkCenterNo
                            -- ,a.[Finished] Finished
                            -- ,a.[Prod_ Order Line No_] ProdOrderLineNo
                            -- ,a.[Overhead Rate] OverheadRate
                            -- ,a.[MPS Order] MPSOrder
                            -- ,a.[Planning Flexibility] PlanningFlexibility
                            -- ,a.[Safety Lead Time] SafetyLeadTime
                            -- ,a.[Routing Reference No_] RoutingReferenceNo
                            -- ,a.[Original Country] OriginalCountry
                            -- ,a.[Experiment No_] ExperimentNo
                            -- ,a.[Usage %] UsagePer
                            -- ,a.[Checked] Checked
                            -- ,a.[Error] Error
                            -- ,a.[Sold] Sold
                            -- ,a.[Temped] Temped
                            -- ,a.[Priority] Priority
                            -- ,a.[No_ 2] No2
                            -- ,a.[Payment No_] PaymentNo
                            -- ,a.[IF Amount] IFAmount
                            -- ,a.[Free of Purchase Account] FreeofPurchaseAccount
                            -- ,a.[Print] [Print]
                            -- ,a.[Description 1] Description1
                            -- ,a.[Category Code] CategoryCode
                            -- ,a.[Diameter] Diameter
                            -- ,a.[Height] Height
                            -- ,a.[Sub Group Code] SubGroupCode
                            -- ,a.[Surface] Surface
                            -- ,a.[Amount 2] Amount2
                            -- ,a.[Width] Width
                            -- ,a.[Length] [Length]
                            -- ,a.[Quantity Received (Base)] QuantityReceivedBase
                            -- ,a.[Item Specification] ItemSpecification
                            -- ,a.[Origin of Material] OriginofMaterial
                            -- ,a.[Item Name] ItemName2
                            -- ,a.[Order Line No_] OrderLineNo
                            -- ,a.[Date of Manufacture] DateofManufacture
                            -- ,a.[Test Result] TestResult
                            -- ,a.[QA Comments] QAComments
                            -- ,a.[Service Order No_] ServiceOrderNo
                            -- ,a.[Unit Price] UnitPrice
                            -- ,a.[Source Code] SourceCode
                            --,d.[Description][DesStatus]
            FROM [Purchase Return Order Line] a
            LEFT JOIN [Vendor] v ON a.[Purchasing Code] = v.[No_]
            --LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] AND d.[YourReference] = 'POL001'
            LEFT JOIN [Item] i ON a.[No_] = i.[No_]
            LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure]=u.Code  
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
    //     const text = e.target.value;
    //     setTextSearch(text);
    //     let fp = Page - 1;
    //     if (text) {
    //         const newData = listItem.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).forEach((x) => {
    //                 te += item[x] + ';';
    //             });
    //             te = te.toString().toLowerCase();
    //             let textData = text.replaceAll('%', '.*').toLowerCase();

    //             let regex = new RegExp(textData);
    //             return regex.test(te) === true;
    //         });
    //         setListItemFilter(newData);
    //         setListRecord(newData.length);
    //         setFrRecord(parseInt(fp * PageRecord + 1));
    //         let tr = parseInt(PageRecord * Page);
    //         if (tr > newData.length) {
    //             tr = newData.length;
    //         }
    //         setToRecord(tr);
    //     } else {
    //         setListItemFilter(listItem);
    //         setListRecord(listItem.length);
    //         setFrRecord(parseInt(fp * PageRecord + 1));
    //         let tr = parseInt(PageRecord * Page);
    //         if (tr > listItem.length) {
    //             tr = listItem.length;
    //         }
    //         setToRecord(tr);
    //     }
    // };
    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    };

    useEffect(() => {

        (async () => {
            await GetListItem(1, docNo);
            //setTBItem(initItem);
        })();
    }, [docNo, parentRow?.RowID]);
    return (
        <>
            <div className="flex flex-wrap items-center w-screen py-1 cursor-pointer">
                <div
                    className="divbutonH bg-[#0F3ED5]"
                    title="Reload dữ liệu"
                    onClick={debounce(async () => {
                       await GetListItem(1, docNo);
                    }, 500)}
                >
                    <BsArrowClockwise size={18} color="#fff" />
                </div>
                {parentRow && parseInt(parentRow.Status) < 2 ? (
                    <Add
                        ResetValueColumn={ResetValueColumn}
                        GetListDef={GetListItem}
                        PageF={Page}
                        listDef={listItem}
                        parentRow={parentRow}
                        DocNo={docNo} 
                    />
                ) : null}
                {parentRow && itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(parentRow.Status) < 2 ? (
                    <Update
                        ResetValueColumn={ResetValueColumn}
                        GetListDef={GetListItem}
                        PageF={Page}
                        itemSelect={itemSelect}
                        listDef={listItem}
                        parentRow={parentRow}
                    />
                ) : null}

                {parentRow && itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(parentRow.Status) < 2 ? (
                    <Delete
                        ResetValueColumn={ResetValueColumn}
                        GetListDef={GetListItem}
                        PageF={Page}
                        itemSelect={itemSelect}
                    />
                ) : null}
                <div className="flex w-5 max-[599px]:w-0"></div>
                {parentRow && itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(parentRow.Status) < 13 && parseInt(parentRow.Receive) === 0 ? (
                    <FShowBufferItemQuantity
                        itemSelect={itemSelect}
                        ItemNo={itemSelect.No}
                        ResponsibilityCenter={parentRow.ResponsibilityCenter}
                        SourceCode={parentRow.SourceCode}
                        LocationCode={parentRow.LocationCode}
                        UOMName={itemSelect.UOMName}
                        QtyperUnitofMeasure={itemSelect.QtyperUnitofMeasure}
                    />
                ) : null}

                {/* {parentRow &&  itemSelect && parseInt(itemSelect.RowID) > 0 ? (
                    <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin đơn hàng treo' onClick={() => { OpenModal(111, "Danh sách đơn hàng treo", "", "", itemSelect); }}>
                        <FaList size={14} color='#fff' />
                    </div>
                ) : (null)} */}

                <div className="flex ml-auto">
                     <InputSearchList type={0} listDef={listItem} setListDefFilter={setListItemFilter} PageF={Page}
                        setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
                </div>
            </div>
            <div className="h-[300px] overflow-auto pb-1">
                {/* <TableAutomatic
                    List={listItem}
                    ListFilter={listItemFilter}
                    ClickRow={ClickRow}
                    RowSelect={itemSelect}
                    ColumnKey={"RowID"}
                    SumColumn={true}
                    indexCol={false}
                    FixColumn={3}
                    ArrayColumn={{
                        Title: ['Mã','Tên','Tổng thanh toán','Số lượng','ĐVT','Đơn giá','Loại SP','Thành tiền','Chiết khấu(%)','Tiền chiết khấu','Tiền sau CK','Thuế VAT(%)','Tiền VAT','Loại VAT','Nhóm VAT','Số lô','Hạn dùng','Mã NCC','SLG dự xuất','SLG dự chuyển','Slg đã xuất kho','Slg đã chuyển HĐ'],
                        Column: ['No','FFItemName','AmountIncludingVAT','Quantity','UOMName','UnitCost','DocType','Amount','LineDiscount','LineDiscountAmount','VATBaseAmount','VAT','VATAmount','VATProd_PostingGroup','VATBus_PostingGroup','LotNo_','ExpirationDate','PurchasingCode','Qty_toReceive','Qty_toInvoice','QuantityReceived','QuantityInvoiced'],
                        ColumnType: ['','','n|2','n|2','','n|2','','n|2','n|2','n|2','n|2','n|2','n|2','','','','d','','n|2','n|2','n|2','n|2'],
                        ColumnClass: ['left-0 min-w-24 max-w-24','left-24 min-w-48 max-w-48','left-72 font-bold bg2Light2','font-bold','','','','','','','','','','','','','','','','','',''],
                        ColumnFormat: ['','','','','','','','','','','','','','','','','','','','','',''],
                        ReturnSumColumn: ['','','AmountIncludingVAT','Quantity','','','','Amount','','LineDiscountAmount','VATBaseAmount','','VATAmount','','','','','','Qty_toReceive','Qty_toInvoice','QuantityReceived','QuantityInvoiced'],
                        ColumnLookup: ['','','','','','','','','','','','','','','','','','','','','',''],
                        ListLookup: ['','','','','','','','','','','','','','','','','','','','','','']
                    }}
                    ArrayStyleRow={{
                        Column: ['>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status,'>'+parentRow.Status],
                        Logic: ['=', '=', '=', '=', '=', '=', '=', '=', '=', '=', '='],
                        ValueLogic: [2, 3, 4, 5, 6, 7, 8, 9, 10, 104, 100],
                        Style: ['trSt2', 'trSt4', 'trSt3', 'trSt5', 'trSt5', 'trSt5', 'trSt5', 'trSt5', 'trSt5', 'trDeleted', 'trSt100']
                    }}
                />  */}
                <TableAutomatic
                    List={listItem}
                    ListFilter={listItemFilter}
                    ClickRow={ClickRow}
                    RowSelect={itemSelect}
                    ColumnKey={"RowID"}
                    SumColumn={true}
                    FixColumn={3}
                    ArrayColumn={{
                        Title: ['Mã hàng','Tên','Thanh toán','Số lượng','ĐVT','Đơn giá','Thành tiền','Loại','Thành tiền(Q.đổi)','Tiền tính thuế NK','Tiền tính thuế NK(Q.đổi)',
                            'Thuế nhập khẩu(%)','Tiền thuế NK','Thuế VAT(%)','Tiền tính VAT','Tiền VAT','Nhóm VAT','Loại VAT','Số lô','HSD','NCC','Slg xuất kho','Slg đã xuất kho','Slg thực nhập'],
                        Column:  ['No','ItemName','AmountIncludingVAT','Quantity','UOMName','UnitCost','Amount','DocumentType','OutstandingAmountLCY','AmtRcdNotInvoiced',
                            'AmtRcdNotInvoicedLCY','IndirectCostPer','LineAmount','VATPer','VATBaseAmount','VATAmount','VATBusPostingGroup','VATProdPostingGroup',
                            'LotNo','ExpirationDate','VariantCode','QtytoReceive','QuantityReceived','ReturnQtytoShip'],
                        ColumnType: ['', '', 'n|2', 'n|2', '', 'n|2', 'n|2', '', 'n|2', 'n|2', 'n|2', 'n|2', 'n|2', 'n|2', 'n|2', 'n|2', '', '', '', 'd', '', 'n|2', 'n|2', 'n|2'],
                        ColumnClass: ['left-0 min-w-24 max-w-24', 'left-24 min-w-48 max-w-48', 'left-72 bg2Light2 font-bold', '', '', '', '', '', '', '','', '', '','', '', '', '', '', '', '', '', '', '', ''],
                        ColumnFormat: ['', '', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', '', '','', '', ''],
                        ReturnSumColumn: ['','','AmountIncludingVAT','Quantity','','','Amount','','OutstandingAmountLCY','AmtRcdNotInvoiced','AmtRcdNotInvoicedLCY','',
                            'LineAmount','','VATBaseAmount','VATAmount','','', '', '','','QtytoReceive','QuantityReceived', 'ReturnQtytoShip'],
                        ColumnLookup: ['DocumentType'],
                        ListLookup: [ListDocumentType]
                    }}
                    ArrayStyleRow={{
                        Column: ["DocumentType", "DocumentType", "DocumentType", '>'+parentRow.Status, '>'+parentRow.Status, '>'+parentRow.Status, '>'+parentRow.Status,'>'+parentRow.Status, '>'+parentRow.Status, '>'+parentRow.Status, '>'+parentRow.Status, '>'+parentRow.Status, '>'+parentRow.Status, '>'+parentRow.Status],
                        Logic: ["=", "=", "=", '=', '=', '=', '=', '=', '=', '=', '=', '=', '=', '='],
                        ValueLogic: [1, 2, -1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 104, 100],
                        Style: ["bg-yellow-100", "bg-orange-200", "bg-rose-200", 'trSt2', 'trSt4', 'trSt3', 'trSt5', 'trSt5', 'trSt5', 'trSt5', 'trSt5', 'trSt5', 'trDeleted', 'trSt100']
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
                        params={{ bgstyle1: '', bgstyle2: '', bgstyle3: '', bgstyle4: '' }}
                    />
                </div>
            </div>
        </>
    );
}

export default PurchaseReturnOrderLine;
