import { useState, useEffect } from "react";
import { debounce } from 'lodash';
import { GrClose } from "react-icons/gr";
import { useLocation } from 'react-router-dom';
import Pagination from '../../../../Views/Pagination/Pagination';
import AccessData from '../../../../../AccessData/AccessData';
// import { IoMdCheckbox } from "react-icons/io";
import { strUOF, strVATBus, strVATProd } from "../../../../../SQLQueries/PurchaseOrderLine003Queries";
import { strSQLItem, strTypePOI } from "../../../../../SQLQueries/PurchaseOrderLine001Queries";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";

import { Loading, SelectList } from "../../../../Common";

// import { GetQtyPer } from "../../../../../SQLQueries/ERP/Common";
import InputContainer from "../../../../Container/InputContainer";
import { Label } from "../../../../Common";
import RowInput from "../../../../Views/RowInput/RowInput";
import Input from "../../../../Common/Input";
import moment from "moment";
import { TableAutomatic } from "../../../../Common/TableAutomatic";



function PurchaseOrderLinePosted({ initItem, PageRecord, docNo, MenuRoles, parentRow }) {
    const { id, pw } = useLocation().state.params.tb[0];
    const [Page, setPage] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState({});
    //const [notic, setNotic] = useState(null);
    //const [tbItem, setTBItem] = useState(initItem);
    // const [textSearch, setTextSearch] = useState("");

     const ClickRow = (item) => {
        if (itemSelect === item || itemSelect.Status === 13) {
            setItemSelect([]);
        } else {
            setItemSelect(item);
        }
    };

    const [loading, setLoading] = useState(true);


    const n = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
    const initPurChaseOrderLine = {
        DocumentType: 0,
        DocumentNo: parentRow.No,
        LineNo: 0,
        BuyfromVendorNo: parentRow.BuyfromVendorNo,
        Type: 0,
        No: '',
        LocationCode: parentRow.LocationCode,
        PostingGroup: '',
        ExpectedReceiptDate: n,
        Description: '',
        Description2: '',
        UnitofMeasure: '',
        Quantity: 0,
        OutstandingQuantity: 0,
        QtytoInvoice: 0,
        QtytoReceive: 0,
        DirectUnitCost: 0,
        UnitCostLCY: 0,
        VATPer: 0,
        LineDiscountPer: 0,
        LineDiscountAmount: 0,
        Amount: 0,
        AmountIncludingVAT: 0,
        UnitPriceLCY: 0,
        AllowInvoiceDisc: 0,
        GrossWeight: 0,
        NetWeight: 0,
        UnitsperParcel: 0,
        UnitVolume: 0,
        AppltoItemEntry: 0,
        JobNo: '',
        PhaseCode: '',
        TaskCode: '',
        StepCode: '',
        IndirectCostPer: 0,
        OutstandingAmount: 0,
        QtyRcdNotInvoiced: 0,
        AmtRcdNotInvoiced: 0,
        QuantityReceived: 0,
        QuantityInvoiced: 0,
        ReceiptNo: '',
        ReceiptLineNo: 0,
        ProfitPer: 0,
        PaytoVendorNo: parentRow.PaytoVendorNo,
        InvDiscountAmount: 0,
        VendorItemNo: '',
        SalesOrderNo: '',
        SalesOrderLineNo: 0,
        DropShipment: 0,
        GenBusPostingGroup: '',
        GenProdPostingGroup: '',
        VATCalculationType: 0,
        TransactionType: '',
        TransportMethod: '',
        AttachedtoLineNo: 0,
        EntryPoint: '',
        Area: '',
        TransactionSpecification: '',
        TaxAreaCode: '',
        TaxLiable: 0,
        TaxGroupCode: '',
        UseTax: 0,
        VATBusPostingGroup: parentRow.VATBusPostingGroup,
        VATProdPostingGroup: '',
        CurrencyCode: parentRow.CurrencyCode,
        OutstandingAmountLCY: 0,
        AmtRcdNotInvoicedLCY: 0,
        BlanketOrderNo: '',
        BlanketOrderLineNo: 0,
        VATAmount: 0,
        UnitCost: 0,
        Status: 0,
        LineAmount: 0,
        VATBaseAmount: 0,
        InvDiscAmounttoInvoice: 0,
        VATIdentifier: '',
        ICPartnerRefType: 0,
        ICPartnerReference: '',
        ProdOrderNo: '',
        VariantCode: '',
        BinCode: '',
        QtyperUnitofMeasure: 0,
        UnitofMeasureCode: '',
        QuantityBase: 0,
        OutstandingQtyBase: 0,
        QtytoInvoiceBase: 0,
        QtytoReceiveBase: 0,
        QtyRcdNotInvoicedBase: 0,
        QtyReceivedBase: 0,
        QtyInvoicedBase: 0,
        FAPostingDate: n,
        FAPostingType: 0,
        DepreciationBookCode: '',
        SalvageValue: 0,
        DepruntilFAPostingDate: 0,
        DeprAcquisitionCost: 0,
        MaintenanceCode: '',
        InsuranceNo: '',
        BudgetedFANo: '',
        DuplicateinDepreciationBook: '',
        UseDuplicationList: 0,
        ResponsibilityCenter: parentRow.ResponsibilityCenter,
        CrossReferenceNo: '',
        UnitofMeasureCrossRef: '',
        CrossReferenceType: 0,
        CrossReferenceTypeNo: '',
        ItemCategoryCode: '',
        Nonstock: 0,
        PurchasingCode: parentRow.BuyfromVendorNo,
        ProductGroupCode: '',
        SpecialOrder: 0,
        SpecialOrderSalesNo: '',
        SpecialOrderSalesLineNo: 0,
        CompletelyReceived: 0,
        RequestedReceiptDate: n,
        PromisedReceiptDate: n,
        LeadTimeCalculation: '',
        InboundWhseHandlingTime: '',
        PlannedReceiptDate: n,
        OrderDate: n,
        AllowItemChargeAssignment: 0,
        ReturnQtytoShip: 0,
        ReturnQtytoShipBase: 0,
        ReturnQtyShippedNotInvd: 0,
        RetQtyShpdNotInvdBase: 0,
        ReturnShpdNotInvd: 0,
        ReturnShpdNotInvdLCY: 0,
        ReturnQtyShipped: 0,
        ReturnQtyShippedBase: 0,
        ReturnShipmentNo: '',
        ReturnShipmentLineNo: 0,
        ReturnReasonCode: '',
        RoutingNo: '',
        OperationNo: '',
        WorkCenterNo: '',
        Finished: 0,
        ProdOrderLineNo: 0,
        OverheadRate: 0,
        MPSOrder: 0,
        PlanningFlexibility: 0,
        SafetyLeadTime: '',
        RoutingReferenceNo: 0,
        OriginalCountry: '',
        LotNo: '',
        ExpirationDate: moment("2200-12-31").format('yyyy-MM-DD'),
        ExperimentNo: '',
        UsagePer: 0,
        Checked: 0,
        Error: 0,
        Sold: 0,
        Temped: 0,
        Priority: 0,
        No2: '',
        PaymentNo: '',
        IFAmount: 0,
        FreeofPurchaseAccount: '',
        Print: 0,
        Description1: '',
        CategoryCode: '',
        Diameter: 0,
        Height: 0,
        SubGroupCode: '',
        Surface: 0,
        Amount2: 0,
        Width: 0,
        Length: 0,
        QuantityReceivedBase: 0,
        ItemSpecification: '',
        OriginofMaterial: '',
        ItemName: '',
        OrderLineNo: 0,
        DateofManufacture: n,
        TestResult: 0,
        QAComments: '',
        RowID: 0,
        ServiceOrderNo: '',
        UnitPrice: 0,
        UnitAverage: 0,
        SourceCode: parentRow.SourceCode,
    };


    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const GetListDef = async (p, docno) => {
        setLoading(true);
        let strSQLLine = `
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
                            -- ,a.[Variant Code] VariantCode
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
                            -- ,a.[Return Qty_ to Ship] ReturnQtytoShip
                            -- ,a.[Return Qty_ to Ship (Base)] ReturnQtytoShipBase
                            -- ,a.[Return Qty_ Shipped Not Invd_] ReturnQtyShippedNotInvd
                            -- ,a.[Ret_ Qty_ Shpd Not Invd_(Base)] RetQtyShpdNotInvdBase
                            -- ,a.[Return Shpd_ Not Invd_] ReturnShpdNotInvd
                            -- ,a.[Return Shpd_ Not Invd_ (LCY)] ReturnShpdNotInvdLCY
                            -- ,a.[Return Qty_ Shipped] ReturnQtyShipped
                            -- ,a.[Return Qty_ Shipped (Base)] ReturnQtyShippedBase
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
                            -- ,a.[Lot No_] LotNo
                            -- ,a.[Expiration Date] ExpirationDate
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
            FROM [Purchase Order Line] a
            LEFT JOIN [Vendor] v ON a.[Purchasing Code] = v.[No_]
            --LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] AND d.[YourReference] = 'POL001'
            LEFT JOIN [Item] i ON a.[No_] = i.[No_]
            LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure]=u.Code  
            WHERE a.[Document No_] = N'${docno}'
            ORDER BY a.[RowID]`;

        let h = await AccessData.GetDataTable(id, pw, strSQLLine);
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

    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    };

    const ListDocumentType = strTypePOI;
      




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

            <div className="h-[400px] overflow-auto pb-1">
                <TableAutomatic
                    List={listDef}
                    ListFilter={listDefFilter}
                    ClickRow={ClickRow}
                    RowSelect={itemSelect}
                    ColumnKey={"RowID"}
                    SumColumn={true}
                    //indexCol={true}
                    FixColumn={3}
                    ArrayColumn={{
                        Title: ['Mã hàng','Tên','Thanh toán','Số lượng','ĐVT','Đơn giá','Thành tiền','Loại','Thành tiền(Q.đổi)','Tiền tính thuế NK','Tiền tính thuế NK(Q.đổi)',
                            'Thuế nhập khẩu(%)','Tiền thuế NK','Thuế VAT(%)','Tiền tính VAT','Tiền VAT','Nhóm VAT','Loại VAT','Slg dự nhập kho','Slg đã nhập kho'],
                        Column:  ['No','ItemName','AmountIncludingVAT','Quantity','UOMName','UnitCost','Amount','DocumentType','OutstandingAmountLCY','AmtRcdNotInvoiced',
                            'AmtRcdNotInvoicedLCY','IndirectCostPer','LineAmount','VATPer','VATBaseAmount','VATAmount','VATBusPostingGroup','VATProdPostingGroup',
                            'QtytoReceive','QuantityReceived',],
                        ColumnType: ['', '', 'n|2', 'n|2', '', 'n|2', 'n|2', '', 'n|2', 'n|2', 'n|2', 'n|2', 'n|2', 'n|2', 'n|2', 'n|2', '', '', 'n|2', 'n|2'],
                        ColumnClass: ['left-0 min-w-24 max-w-24', 'left-24 min-w-48 max-w-48', 'left-72 bg2Light2 font-bold', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', ''],
                        ColumnFormat: ['', '', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', ''],
                        ReturnSumColumn: ['','','AmountIncludingVAT','Quantity','','','Amount','','OutstandingAmountLCY','AmtRcdNotInvoiced','AmtRcdNotInvoicedLCY','',
                            'LineAmount','','VATBaseAmount','VATAmount','','','QtytoReceive','QuantityReceived'],
                        ColumnLookup: ['DocumentType'],
                        ListLookup: [ListDocumentType]
                    }}
                    ArrayStyleRow={{
                        Column: ["DocumentType","DocumentType","DocumentType","Status","Status","Status","Status","Status","Status"],
                        Logic: ["=","=","=","=","=","=","=","=","="],
                        ValueLogic: [1,2,-1,2,3,4,5,104,100],
                        Style: ["bg-yellow-100","bg-orange-200","bg-rose-200","trSt2","trSt3","trSt4","trSt5","trDeleted","trSt100"]
                    }}
                />  

            </div>
            
            <div className="flex flex-wrap items-center w-screen py-1">
                <div className="flex ml-auto">
                    <Pagination type={0} HandlerPagination={HandlerPagination}
                        listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: Page, }}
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
    )

}

export default PurchaseOrderLinePosted;