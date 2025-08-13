import React, { useEffect, useState } from "react";
// import * as Icons from "react-icons/bs";
// import * as IconsMd from "react-icons/md";
import AccessData from "../../../../AccessData/AccessData";
import moment from "moment";
import { debounce } from "lodash";
import Pagination from "../../../Views/Pagination/Pagination";
import HeaderPage from "../../../Views/Menu/HeaderPage";
import Filter from "../../../Container/Filter";
import InputContainer from "../../../Container/InputContainer";
import { Input, Label, Loading, Notic } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { strTypePOI } from "../../../../SQLQueries/PurchaseOrderLine001Queries";
import RowInput from "../../../Views/RowInput/RowInput";
// import { IoPaperPlaneOutline } from "react-icons/io5";

// import { useNavigate} from "react-router-dom";
import { BsArrowClockwise } from "react-icons/bs";
import CopyPO2IJ from "../../../Features/ERP/PM/PurchaseOrderHeader001/CopyPO2IJ";
import { TableAutomatic } from "../../../Common/TableAutomatic";

export default function PurchaseOrder4Receive(props) {
    //Các biến cơ bản
    //const ResponsibilityCenter = props.data.tb[0].ResponsibilityCenter;
    
    // const nagative = useNavigate();
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([])
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    // const [ffLocation, setFFLocation] = useState(props.data.tb[0].LocationCode);
    // const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);
    const [loading, setLoading] = useState(true);

    const [Tabview] = useState('g');

    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});
    const fd = moment(new Date()).format('2000-01-01');
    const n = moment(new Date()).format('YYYY-MM-DD');

    const [filters, setFilters] = useState({
        FFFromDate:fd,
        FFToDate: n,
        FLocationCode:props.data.tb[0].LocationCode,
        FVendorNo:"",
        FDocumentNo:"",
        FItemNo:"",
        FFStatus: 4,
    });

    const handleChangeFilter = (e) => {
        const { name, value } = e.target; //html gồm thuộc tính name và value
        //...pre === {...pre, begin: x} ghi đè giá trị thay đổi vào filters
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }

    const ClickRow = async (item) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect([]);
            } else {
                setItemSelect(item);
            }
        }
    }
    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    }

    const NextPreviousList = (p) => {
        setLoading(true);
        let fp = p - 1;
        if (PageRecord * p > listDef.length) {
            fp = Math.ceil((listDef.length / PageRecord)) - 1;
            p = listDef.length / PageRecord;
        }
        if (fp < 0) {
            fp = 0;
            p = 1;
        }
        setPageF(p);
        let list2 = listDef.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
        setListDefFilter(list2);
        setFrRecord(parseInt((fp * PageRecord) + 1));
        let tr = parseInt(PageRecord * p);
        if (tr > listDef.length) { tr = listDef.length; }
        setToRecord(tr);
        setLoading(false);
    }

    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }
    const ReloadDataSelected = async () => {
        setLoading(true);
        setItemSelect([]);
        await GetListDef(1);
        setLoading(false);
    }
    
  
    const [sumC, setSumC] = useState([]);
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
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
                    ,a.[Amt_ Rcd_ Not Invoiced (LCY)] AmtRcdNotInvoicedLCY
                    ,a.[Amt_ Rcd_ Not Invoiced] AmtRcdNotInvoiced
                    ,a.[Indirect Cost %] IndirectCostPer
                    ,a.[Line Amount] LineAmount
                    ,a.[Unit Cost (LCY)] UnitCostLCY
                    ,a.[Outstanding Amount (LCY)] OutstandingAmountLCY                            
                    ,a.[Cross-Reference No_] CrossReferenceNo--Số lần nhập kho
                    ,a.[Buy-from Vendor No_] BuyfromVendorNo
                    ,a.[Location Code] LocationCode
                    ,a.[Planned Receipt Date] PlannedReceiptDate --Ngày giao hàng
                    ,a.[Order Date] OrderDate--Ngày chứng từ
                    ,a.[Requested Receipt Date] RequestedReceiptDate--Ngày Yc nhập kho
                    ,d.[Description][DesStatus],l.[Name] [LocationName]
                    FROM [Purchase Order Line Require IV] a
                    LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] AND d.[YourReference] = 'POL001'
                    LEFT JOIN [Item] i ON a.[No_] = i.[No_]
                    LEFT JOIN [Location] l ON a.[Location Code] = l.[Code]
                    LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure]=u.Code  
                    LEFT JOIN [Vendor] v ON a.[Buy-from Vendor No_]=v.[No_]
                    WHERE a.[Requested Receipt Date] BETWEEN '${moment(filters.FFFromDate).format("yyyy-MM-DD 0:0:0")}' AND '${moment(filters.FFToDate).format("yyyy-MM-DD 23:59:59")}'
                    ${filters.FLocationCode!==""?AccessData.CheckRangeLike("AND","a.[Location Code]",filters.FLocationCode,0):``}
                    ${filters.FVendorNo!==""?AccessData.CheckRangeLike("AND","a.[Buy-from Vendor No_]",filters.FVendorNo,0):``}
                    ${filters.FDocumentNo!==""?AccessData.CheckRangeLike("AND","a.[Document No_]",filters.FDocumentNo,0):``}
                    ${filters.FItemNo!==""?AccessData.CheckRangeLike("AND","a.[No_]",filters.FItemNo,0):``}
                    ${filters.FFStatus!==-1?`AND a.[Status] = ${filters.FFStatus}`:``}
                    ORDER BY a.[RowID]`;        
                    // -- ,a.[Type] [Type]
                    // -- ,a.[Posting Group] PostingGroup
                    // -- ,a.[Expected Receipt Date] ExpectedReceiptDate
                    // -- ,a.[Description 2] Description2
                    // -- ,a.[Outstanding Quantity] OutstandingQuantity
                    // -- ,a.[Qty_ to Invoice] QtytoInvoice
                    // -- ,a.[Direct Unit Cost] DirectUnitCost
                    // -- ,a.[Line Discount %] LineDiscountPer
                    // -- ,a.[Line Discount Amount] LineDiscountAmount
                    // -- ,a.[Unit Price (LCY)] UnitPriceLCY
                    // -- ,a.[Allow Invoice Disc_] AllowInvoiceDisc
                    // -- ,a.[Gross Weight] GrossWeight
                    // -- ,a.[Net Weight] NetWeight
                    // -- ,a.[Units per Parcel] UnitsperParcel
                    // -- ,a.[Unit Volume] UnitVolume
                    // -- ,a.[Appl_-to Item Entry] AppltoItemEntry
                    // -- ,a.[Job No_] JobNo
                    // -- ,a.[Phase Code] PhaseCode
                    // -- ,a.[Task Code] TaskCode
                    // -- ,a.[Step Code] StepCode
                    // -- ,a.[Outstanding Amount] OutstandingAmount
                    // -- ,a.[Qty_ Rcd_ Not Invoiced] QtyRcdNotInvoiced
                    // -- ,a.[Quantity Invoiced] QuantityInvoiced
                    // -- ,a.[Receipt No_] ReceiptNo
                    // -- ,a.[Receipt Line No_] ReceiptLineNo
                    // -- ,a.[Profit %] ProfitPer
                    // -- ,a.[Pay-to Vendor No_] PaytoVendorNo
                    // -- ,a.[Inv_ Discount Amount] InvDiscountAmount
                    // -- ,a.[Vendor Item No_] VendorItemNo
                    // -- ,a.[Sales Order No_] SalesOrderNo
                    // -- ,a.[Sales Order Line No_] SalesOrderLineNo
                    // -- ,a.[Drop Shipment] DropShipment
                    // -- ,a.[Gen_ Bus_ Posting Group] GenBusPostingGroup
                    // -- ,a.[Gen_ Prod_ Posting Group] GenProdPostingGroup
                    // -- ,a.[VAT Calculation Type] VATCalculationType
                    // -- ,a.[Transaction Type] TransactionType
                    // -- ,a.[Transport Method] TransportMethod
                    // -- ,a.[Attached to Line No_] AttachedtoLineNo
                    // -- ,a.[Entry Point] EntryPoint
                    // -- ,a.[Area] Area
                    // -- ,a.[Transaction Specification] TransactionSpecification
                    // -- ,a.[Tax Area Code] TaxAreaCode
                    // -- ,a.[Tax Liable] TaxLiable
                    // -- ,a.[Tax Group Code] TaxGroupCode
                    // -- ,a.[Use Tax] UseTax
                    // -- ,a.[Currency Code] CurrencyCode
                    // -- ,a.[Blanket Order No_] BlanketOrderNo
                    // -- ,a.[Blanket Order Line No_] BlanketOrderLineNo
                    // -- ,a.[Inv_ Disc_ Amount to Invoice] InvDiscAmounttoInvoice
                    // -- ,a.[VAT Identifier] VATIdentifier
                    // -- ,a.[IC Partner Ref_ Type] ICPartnerRefType
                    // -- ,a.[IC Partner Reference] ICPartnerReference
                    // -- ,a.[Prod_ Order No_] ProdOrderNo
                    // -- ,a.[Variant Code] VariantCode
                    // -- ,a.[Bin Code] BinCode
                    // -- ,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure
                    // -- ,a.[Unit of Measure Code] UnitofMeasureCode
                    // -- ,a.[Quantity (Base)] QuantityBase
                    // -- ,a.[Outstanding Qty_ (Base)] OutstandingQtyBase
                    // -- ,a.[Qty_ to Invoice (Base)] QtytoInvoiceBase
                    // -- ,a.[Qty_ to Receive (Base)] QtytoReceiveBase
                    // -- ,a.[Qty_ Rcd_ Not Invoiced (Base)] QtyRcdNotInvoicedBase
                    // -- ,a.[Qty_ Received (Base)] QtyReceivedBase
                    // -- ,a.[Qty_ Invoiced (Base)] QtyInvoicedBase
                    // -- ,a.[FA Posting Date] FAPostingDate
                    // -- ,a.[FA Posting Type] FAPostingType
                    // -- ,a.[Depreciation Book Code] DepreciationBookCode
                    // -- ,a.[Salvage Value] SalvageValue
                    // -- ,a.[Depr_ until FA Posting Date] DepruntilFAPostingDate
                    // -- ,a.[Depr_ Acquisition Cost] DeprAcquisitionCost
                    // -- ,a.[Maintenance Code] MaintenanceCode
                    // -- ,a.[Insurance No_] InsuranceNo
                    // -- ,a.[Budgeted FA No_] BudgetedFANo
                    // -- ,a.[Duplicate in Depreciation Book] DuplicateinDepreciationBook
                    // -- ,a.[Responsibility Center] ResponsibilityCenter
                    // -- ,a.[Unit of Measure (Cross Ref_)] UnitofMeasureCrossRef
                    // -- ,a.[Cross-Reference Type] CrossReferenceType
                    // -- ,a.[Cross-Reference Type No_] CrossReferenceTypeNo
                    // -- ,a.[Item Category Code] ItemCategoryCode
                    // -- ,a.[Nonstock] Nonstock
                    // -- ,a.[Product Group Code] ProductGroupCode
                    // -- ,a.[Special Order] SpecialOrder
                    // -- ,a.[Special Order Sales No_] SpecialOrderSalesNo
                    // -- ,a.[Special Order Sales Line No_] SpecialOrderSalesLineNo
                    // -- ,a.[Completely Received] CompletelyReceived
                    // -- ,a.[Promised Receipt Date] PromisedReceiptDate
                    // -- ,a.[Lead Time Calculation] LeadTimeCalculation
                    // -- ,a.[Inbound Whse_ Handling Time] InboundWhseHandlingTime
                    // -- ,a.[Allow Item Charge Assignment] AllowItemChargeAssignment
                    // -- ,a.[Return Qty_ to Ship] ReturnQtytoShip
                    // -- ,a.[Return Qty_ to Ship (Base)] ReturnQtytoShipBase
                    // -- ,a.[Return Qty_ Shipped Not Invd_] ReturnQtyShippedNotInvd
                    // -- ,a.[Ret_ Qty_ Shpd Not Invd_(Base)] RetQtyShpdNotInvdBase
                    // -- ,a.[Return Shpd_ Not Invd_] ReturnShpdNotInvd
                    // -- ,a.[Return Shpd_ Not Invd_ (LCY)] ReturnShpdNotInvdLCY
                    // -- ,a.[Return Qty_ Shipped] ReturnQtyShipped
                    // -- ,a.[Return Qty_ Shipped (Base)] ReturnQtyShippedBase
                    // -- ,a.[Return Shipment No_] ReturnShipmentNo
                    // -- ,a.[Return Shipment Line No_] ReturnShipmentLineNo
                    // -- ,a.[Return Reason Code] ReturnReasonCode
                    // -- ,a.[Routing No_] RoutingNo
                    // -- ,a.[Operation No_] OperationNo
                    // -- ,a.[Work Center No_] WorkCenterNo
                    // -- ,a.[Finished] Finished
                    // -- ,a.[Prod_ Order Line No_] ProdOrderLineNo
                    // -- ,a.[Overhead Rate] OverheadRate
                    // -- ,a.[MPS Order] MPSOrder
                    // -- ,a.[Planning Flexibility] PlanningFlexibility
                    // -- ,a.[Safety Lead Time] SafetyLeadTime
                    // -- ,a.[Routing Reference No_] RoutingReferenceNo
                    // -- ,a.[Original Country] OriginalCountry
                    // -- ,a.[Lot No_] LotNo
                    // -- ,a.[Expiration Date] ExpirationDate
                    // -- ,a.[Experiment No_] ExperimentNo
                    // -- ,a.[Usage %] UsagePer
                    // -- ,a.[Checked] Checked
                    // -- ,a.[Error] Error
                    // -- ,a.[Sold] Sold
                    // -- ,a.[Temped] Temped
                    // -- ,a.[Priority] Priority
                    // -- ,a.[No_ 2] No2
                    // -- ,a.[Payment No_] PaymentNo
                    // -- ,a.[IF Amount] IFAmount
                    // -- ,a.[Free of Purchase Account] FreeofPurchaseAccount
                    // -- ,a.[Print] [Print]
                    // -- ,a.[Description 1] Description1
                    // -- ,a.[Category Code] CategoryCode
                    // -- ,a.[Diameter] Diameter
                    // -- ,a.[Height] Height
                    // -- ,a.[Sub Group Code] SubGroupCode
                    // -- ,a.[Surface] Surface
                    // -- ,a.[Amount 2] Amount2
                    // -- ,a.[Width] Width
                    // -- ,a.[Length] [Length]
                    // -- ,a.[Quantity Received (Base)] QuantityReceivedBase
                    // -- ,a.[Item Specification] ItemSpecification
                    // -- ,a.[Origin of Material] OriginofMaterial
                    // -- ,a.[Item Name] ItemName2
                    // -- ,a.[Order Line No_] OrderLineNo
                    // -- ,a.[Date of Manufacture] DateofManufacture
                    // -- ,a.[Test Result] TestResult
                    // -- ,a.[QA Comments] QAComments
                    // -- ,a.[Service Order No_] ServiceOrderNo
                    // -- ,a.[Unit Price] UnitPrice
                    // -- ,a.[Source Code] SourceCode
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            let fp = 0;
            if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
            let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
            setListDef(list);
            setListDefFilter(list2);
            setListRecord(list.length);
            setFrRecord(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * p);
            if (tr > list.length) { tr = list.length; }
            setToRecord(tr);
            let res = ({ Quantity: [], QtytoReceive: [], QuantityReceive: [] });
            let s1 = 0;
            let s6 = 0;
            let s7 = 0;
            for (let i = 0; i < list.length; i++) {
                let item = list[i];
                s1 += parseFloat(AccessData.IsDBNULL(item.Quantity, 0));
                s6 += parseFloat(AccessData.IsDBNULL(item.QtytoReceive, 0));
                s7 += parseFloat(AccessData.IsDBNULL(item.QuantityReceived, 0));
            }
            if (s1 !== 0) { res.Quantity.push(AccessData.FormatCurrency(s1, 2, ',')); } else { res.Quantity.push(''); }
            if (s6 !== 0) { res.QtytoReceive.push(AccessData.FormatCurrency(s6, 2, ',')); } else { res.QtytoReceive.push(''); }
            if (s7 !== 0) { res.QuantityReceive.push(AccessData.FormatCurrency(s7, 2, ',')); } else { res.QuantityReceive.push(''); }
            setSumC(res);

        }
        setLoading(false);
    }
    const HandlerRowInputChange = (value,type) => {
        if(type === 503){
            setFilters(pre => ({
                ...pre,
                ["FLocationCode"]: AccessData.IsDBNULL(value,""),
            }))
        } else if(type === 504){
            setFilters(pre => ({
                ...pre,
                ["FVendorNo"]: AccessData.IsDBNULL(value,""),
            }))
        } else if(type === 505){
            setFilters(pre => ({
                ...pre,
                ["FDocumentNo"]: AccessData.IsDBNULL(value,""),
            }))
        } else if(type === 506){
            setFilters(pre => ({
                ...pre,
                ["FItemNo"]: AccessData.IsDBNULL(value,""),
            }))
        } else if(type === 507){
            setFilters(pre => ({
                ...pre,
                ["FFStatus"]: AccessData.IsDBNULL(value,4),
            }))
        }
        
       
    }
    const ListDocumentType = strTypePOI;
    const [ListItem, setListItem] = useState([]);
    const GetListItem = async () =>{
        setLoading(true);
        let strSQL = `SELECT e.[No_] No, e.[Name] 
        FROM [Item] e 
        WHERE e.Blocked = 0
        ORDER BY e.[No_]`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Name + " " + item.No, 
                    value: item.No,
                    item:item
                }));
                setListItem(newdt2);
            }  
        }
        setLoading(false); 
    }
    let strStatus =[{value:-1,label:"Tất cả"},{value:4,label:"Yc nhập kho"},{value:5,label:"Đã nhập kho"}];
    
    const [listVendor, setListVendor] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    useEffect(() => {      
        (async () => {
            await GetListDef(1);
            let h = null;
            h = await AccessData.GetListVendor(idsql, pwsql, "");
            if (h) {
                setListVendor(h.value[0]);
            }
            h = null;
            let OSc = "";
            if (props.data.tb[0].LocationCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "r.Code", props.data.tb[0].LocationCode.toString(), 0); }
            h =await AccessData.GetListLocation(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListLocation(l);
            }
            await GetListItem();
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
        })();
    }, []);

    return (
        <div className='flex flex-wrap w-full h-full px-1 py-1 bg-transparent bg-cover'>
            <div className='w-[100%] h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                <div className="flex w-full h-7">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap items-center w-screen cursor-pointer">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <BsArrowClockwise size={18} color='#fff' />
                        </div>
                        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 4 ? (
                            // <div className="divbutonH bg-[#0F3ED5] hover:bg-blue-800" title="Tạo phiếu nhập kho" onClick={() => {}} >
                            //     <IoPaperPlaneOutline size={20} color='#fff' />
                            // </div>
                            <CopyPO2IJ 
                                itemSelect={itemSelect}
                                listParent={listDef} 
                                GetListParent={GetListDef} 
                                ReloadDataSelected={ReloadDataSelected} 
                                PageP={PageF} 
                                Type={0}/>

                        ) : null}

                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
                            <Filter
                                handleFilter={async () => {
                                    try {
                                        await GetListDef(1);
                                        ResetValueColumn();
                                        return { status: "success" };
                                    } catch (err) {
                                        console.log(err);
                                    }
                                }}
                            >
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Từ ngày' />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Đến ngày' />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <RowInput valueinput={filters.FLocationCode} List={ListLocation} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: false, type: 503, kind: "select", id: "FFRowInput505", mode: "multiple",
                                    title: "Kho", bgstyle1: "flex md:items-center w-80 mb-4", bgstyle2: "md:w-1/3 pl-1", titlestyle: "", bgstyle3: "md:w-2/3", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} />
                                <RowInput valueinput={filters.FVendorNo} List={listVendor} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 504, kind: "select", id: "FFRowInput506", mode: "",
                                    title: "Nhà cung cấp", bgstyle1: "flex md:items-center w-80 mb-4", bgstyle2: "md:w-1/3 pl-1", titlestyle: "", bgstyle3: "md:w-2/3", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} />
                                <RowInput valueinput={filters.FDocumentNo} List={null} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 505, kind: "input", id: "FFRowInput507", mode: "",
                                    title: "Số đơn hàng", bgstyle1: "flex md:items-center w-80 mb-4", bgstyle2: "md:w-1/3 pl-1", titlestyle: "", bgstyle3: "md:w-2/3", borderfull: "border-[#d6d6d6] border rounded-md", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} />
                                <RowInput valueinput={filters.FItemNo} List={ListItem} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 506, kind: "select", id: "FFRowInput508", mode: "",
                                    title: "Hàng hóa", bgstyle1: "flex md:items-center w-80 mb-4", bgstyle2: "md:w-1/3 pl-1", titlestyle: "", bgstyle3: "md:w-2/3", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} />
                                <RowInput valueinput={filters.FFStatus} List={strStatus} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 507, kind: "select", id: "FFRowInput506", mode: "",
                                    title: "Trạng thái", bgstyle1: "flex md:items-center w-80 mb-4", bgstyle2: "md:w-1/3 pl-1", titlestyle: "", bgstyle3: "md:w-2/3", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} />
                            </Filter>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-1 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={true}
                            indexCol={true}
                            ArrayColumn={{
                                Title: ['Số đơn hàng','Mã NCC(Mua)','Tên NCC(Mua)','Số yc nhập','Mã hàng','Tên hàng hóa','ĐVT','Loại','Số lượng yêu cầu','Số lượng tạo phiếu','Slg đã tạo phiếu nhập','Kho nhập','Ngày yc nhập','Trạng thái'],
                                Column: ['DocumentNo','BuyfromVendorNo','VendorName','CrossReferenceNo','No','ItemName','UOMName','DocumentType','Quantity','QtytoReceive','QuantityReceived','LocationCode','RequestedReceiptDate','DesStatus'],
                                ColumnType: ['','','','','','','','','n|2','n|2','n|2','','d',''],
                                ColumnClass: ['','','','','','','','','bg2Light2 font-bold','bg2Light2 font-bold','bg2Light2 font-bold','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','Quantity','QtytoReceive','QuantityReceived','','',''],
                                ColumnLookup: ['DocumentType'],
                                ListLookup: [ListDocumentType]
                            }}
                            ArrayStyleRow={{
                                Column: [''],
                                Logic: [''],
                                ValueLogic: [0],
                                Style: ['']
                            }}
                        />
                        
                    </div>
                    <div className="flex flex-wrap items-center w-screen">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
            ) : (null)}
            {
                loading === true ? (
                    <Loading />
                ) : (null)
            }
            {
                notic?.result ? (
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
                        <div className="opacity-70 fixed inset-0 z-40"></div>
                    </>
                ) : null
            }
        </div>
    )
}