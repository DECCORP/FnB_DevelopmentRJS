import { useState, useEffect } from "react";
import { debounce } from 'lodash';
import { GrClose } from "react-icons/gr";
import { useLocation } from 'react-router-dom';
// import {RiEdit2Line} from "react-icons/ri";

// import { IoIosTrash } from "react-icons/io";
import {
    Body,
    Cell,
    Header,
    HeaderCell,
    HeaderRow,
    Row,
    Table,
} from '../../../../Common/Table';
import Pagination from '../../../../Views/Pagination/Pagination';
import AccessData from '../../../../../AccessData/AccessData';
// import { IoMdCheckbox } from "react-icons/io";
import InputSearchList from "../../../../Views/RowInput/InputSearchList";
// import Button from "../../../../Views/Button/Button";
import { Loading } from "../../../../Common";//, SelectList

// import { GetQtyPer } from "../../../../../SQLQueries/ERP/Common";
// import InputContainer from "../../../../Container/InputContainer";
// import { Label } from "../../../../Common";
// import RowInput from "../../../../Views/RowInput/RowInput";
// import Input from "../../../../Common/Input";
import { strTypePOI } from "../../../../../SQLQueries/PurchaseOrderLine001Queries"; //strPurCode, strUOF, strVATBus, strVATProd, , strSQLItem 
// import moment from "moment";

function PurchaseOrderLine4Receive({ initItem, PageRecord, docNo, MenuRoles, parentRow }) {
    const { id, pw } = useLocation().state.params.tb[0];
    const [Page, setPage] = useState(1);
    //const [listItem, setListItem] = useState([]);
    // const [listItemFilter, setListItemFilter] = useState([]);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState([]);
    const [loading, setLoading] = useState(true);
    //const [notic, setNotic] = useState(null);
    //const [tbItem, setTBItem] = useState(initItem);
    //const [textSearch, setTextSearch] = useState("");
  
    //LẤY LẠI GIÁ TRỊ CỦA ROW ĐƯỢC CHỌN
    const ClickRow = (item) => {
        if (itemSelect === item || itemSelect.Status === 13) {
            setItemSelect([]);
        } else {
            setItemSelect(item);
        }
    };

    const [sumC, setSumC] = useState([]);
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
            ,d.[Description][DesStatus]
            -- ,a.[Type] [Type]
            -- ,a.[Posting Group] PostingGroup
            -- ,a.[Expected Receipt Date] ExpectedReceiptDate
            -- ,a.[Description 2] Description2
            -- ,a.[Outstanding Quantity] OutstandingQuantity
            -- ,a.[Qty_ to Invoice] QtytoInvoice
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
            -- ,a.[Quantity Invoiced] QuantityInvoiced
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
            -- ,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure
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
            -- ,a.[Promised Receipt Date] PromisedReceiptDate
            -- ,a.[Lead Time Calculation] LeadTimeCalculation
            -- ,a.[Inbound Whse_ Handling Time] InboundWhseHandlingTime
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
            FROM [Purchase Order Line Require IV] a
            LEFT JOIN [Vendor] v ON a.[Purchasing Code] = v.[No_]
            LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] AND d.[YourReference] = 'POL001'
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
            let res = ({ Quantity: [], Amount: [], AmountIncludingVAT: [], VATAmount: [], VATBaseAmount: [], QtytoReceive: [], QuantityReceive: [] });
            let s1 = 0;
            let s2 = 0;
            let s3 = 0;
            let s4 = 0;
            let s5 = 0;
            let s6 = 0;
            let s7 = 0;
            for (let i = 0; i < list.length; i++) {
                let item = list[i];
                s1 += parseFloat(AccessData.IsDBNULL(item.Quantity, 0));
                s2 += parseFloat(AccessData.IsDBNULL(item.Amount, 0));
                s3 += parseFloat(AccessData.IsDBNULL(item.AmountIncludingVAT, 0));
                s4 += parseFloat(AccessData.IsDBNULL(item.VATAmount, 0));
                s5 += parseFloat(AccessData.IsDBNULL(item.VATBaseAmount, 0));
                s6 += parseFloat(AccessData.IsDBNULL(item.QtytoReceive, 0));
                s7 += parseFloat(AccessData.IsDBNULL(item.QuantityReceive, 0));
            }
            if (s1 !== 0) { res.Quantity.push(AccessData.FormatCurrency(s1, 2, ',')); } else { res.Quantity.push(''); }
            if (s2 !== 0) { res.Amount.push(AccessData.FormatCurrency(s2, 2, ',')); } else { res.Amount.push(''); }
            if (s3 !== 0) { res.AmountIncludingVAT.push(AccessData.FormatCurrency(s3, 2, ',')); } else { res.AmountIncludingVAT.push(''); }
            if (s4 !== 0) { res.VATAmount.push(AccessData.FormatCurrency(s4, 2, ',')); } else { res.VATAmount.push(''); }
            if (s5 !== 0) { res.VATBaseAmount.push(AccessData.FormatCurrency(s5, 2, ',')); } else { res.VATBaseAmount.push(''); }
            if (s6 !== 0) { res.QtytoReceive.push(AccessData.FormatCurrency(s6, 2, ',')); } else { res.QtytoReceive.push(''); }
            if (s7 !== 0) { res.QuantityReceive.push(AccessData.FormatCurrency(s7, 2, ',')); } else { res.QuantityReceive.push(''); }
            setSumC(res);


            setToRecord(tr); // index of last element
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

    // const searchList = (e) => {
    //     const text = e.target.value;
    //     setTextSearch(text);
    //     let fp = Page - 1;
    //     if (text) {
    //         const newData = listItem.filter((item) => {
    //             let te = ";";
    //             Object.keys(item).forEach((x) => {
    //                 te += item[x] + ";";
    //             });
    //             te = te.toString().toLowerCase();
    //             let textData = text.replaceAll("%", ".*").toLowerCase();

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

    const ListDocumentType = strTypePOI;
    
    // const [showModal, setShowModal] = useState(false);
    // const [typeModal, setTypeModal] = useState('');
    // const [typeWModal, setTypeWModal] = useState('');
    // const [titleModal, setTitleModal] = useState('');
    // const [contentModal, setContentModal] = useState('');
    // const OpenModal = async (type,title,content,typeW,item) =>{
    //         setShowModal(true);
    //         setTypeModal(type);
    //         setTitleModal(title);
    //         setContentModal(content);
    //         setTypeWModal(typeW.toLowerCase());
    //         if(type===1){
    //             setTBPurchaseOrderLine001(initPurChaseOrderLine);
    //             await GetListItem2();
    //         }else if(type===2){
    //             setTBPurchaseOrderLine001(item);
    //             await GetListItem2();
    //         }

    // }
    
    // const CloseModal = () =>{
    //     setShowModal(false);
    //     setTypeModal('');
    //     setTitleModal('');
    //     setContentModal('');
    //     setTypeWModal('');
    // }
    // const ReturnModal = () =>{
    //     if(typeModal===0){
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal0">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentModal}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal0">
    //                     <button className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => CloseModal()}>
    //                         Close
    //                     </button>
    //                     {/* <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => setShowModal(false)}>
    //                         Save Changes
    //                     </button> */}
    //                 </div>
    //             </div>
    //         );
    //     } else if(typeModal===1 || typeModal===2){          
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 px-2 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap">
    //                     <RowInput valueinput={tbPurchaseOrderLine001.No} List={ListItem2} type={0} params={{
    //                         type: 0, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
    //                         title: 'Hàng hóa', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
    //                         titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
    //                     }} HandlerChange={HandlerRowInputChange} />

    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="ĐVT: " required />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full">
    //                             <SelectList
    //                                 id="UnitofMeasure"
    //                                 name="UnitofMeasure"
    //                                 value={tbPurchaseOrderLine001.UnitofMeasure}
    //                                 onChange={handleSelect}
    //                                 strSQL={strUOF(tbPurchaseOrderLine001.No)}
    //                                 trigger={tbPurchaseOrderLine001.No}
    //                             />
    //                         </div>
    //                     </InputContainer>

    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Số lượng: " required />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
    //                             <Input
    //                                 type="number"
    //                                 id="Quantity"
    //                                 name="Quantity"
    //                                 value={tbPurchaseOrderLine001.Quantity}
    //                                 onChange={handleChange}
    //                             />
    //                         </div>
    //                     </InputContainer>
    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Đơn giá: " />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
    //                             <Input
    //                                 type="number"
    //                                 id="UnitCost"
    //                                 name="UnitCost"
    //                                 value={tbPurchaseOrderLine001.UnitCost}
    //                                 onChange={handleChange}
    //                             />
    //                         </div>
    //                     </InputContainer>

    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Thanh toán: " />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
    //                             <Input
    //                                 type="number"
    //                                 id="AmountIncludingVAT"
    //                                 name="AmountIncludingVAT"
    //                                 value={tbPurchaseOrderLine001.AmountIncludingVAT}
    //                                 onChange={handleChange}
    //                                 readOnly
    //                                 highlight
    //                                 className="font-bold"
    //                                 toFixed={2}
    //                             />
    //                         </div>
    //                     </InputContainer>
    //                     <RowInput valueinput={tbPurchaseOrderLine001.DocumentType} List={ListDocumentType} type={0} params={{
    //                         type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
    //                         title: 'Loại', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
    //                         titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
    //                     }} HandlerChange={HandlerRowInputChange} />
    //                     {/* <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Chiết khấu %: " />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
    //                             <Input
    //                                 type="number"
    //                                 id="LineDiscountPer"
    //                                 name="LineDiscountPer"
    //                                 value={tbPurchaseOrderLine001.LineDiscountPer}
    //                                 onChange={handleChange}
    //                             />
    //                         </div>
    //                     </InputContainer> */}

    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Thuế VAT(%):" />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
    //                             <Input
    //                                 type="number"
    //                                 id="VAT"
    //                                 name="VAT"
    //                                 value={tbPurchaseOrderLine001.VATPer}
    //                                 onChange={handleChange}
    //                                 readOnly
    //                             />
    //                         </div>
    //                     </InputContainer>

    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Tiền tính VAT: " />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
    //                             <Input
    //                                 type="number"
    //                                 id="VATBaseAmount"
    //                                 name="VATBaseAmount"
    //                                 value={tbPurchaseOrderLine001.VATBaseAmount}
    //                                 onChange={handleChange}
    //                                 readOnly
    //                             />
    //                         </div>
    //                     </InputContainer>

    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Tiền VAT: " />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
    //                             <Input
    //                                 type="number"
    //                                 id="VATAmount"
    //                                 name="VATAmount"
    //                                 value={tbPurchaseOrderLine001.VATAmount}
    //                                 onChange={handleChange}
    //                                 readOnly
    //                             />
    //                         </div>
    //                     </InputContainer>
    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Nhóm VAT: " required />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6]">
    //                             <SelectList
    //                                 id="VATProdPostingGroup"
    //                                 name="VATProdPostingGroup"
    //                                 value={tbPurchaseOrderLine001.VATProdPostingGroup}
    //                                 onChange={handleSelect}
    //                                 strSQL={strVATProd}
    //                             />
    //                         </div>
    //                     </InputContainer>

    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Loại VAT: " required />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6]">
    //                             <SelectList
    //                                 id="VATBusPostingGroup"
    //                                 name="VATBusPostingGroup"
    //                                 value={tbPurchaseOrderLine001.VATBusPostingGroup}
    //                                 onChange={handleSelect}
    //                                 strSQL={strVATBus}
    //                             />
    //                         </div>
    //                     </InputContainer>
    //                     {/* <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="NCC chi hậu mãi: " />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6]">
    //                             <SelectList
    //                                 id="PurchasingCode"
    //                                 name="PurchasingCode"
    //                                 value={tbPurchaseOrderLine001.PurchasingCode}
    //                                 onChange={handleSelect}
    //                                 strSQL={strPurCode}
    //                             />
    //                         </div>
    //                     </InputContainer>
    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Giá bán theo NCC" />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md h-8 content-center">
    //                             <Checkbox
    //                                 value={tbPurchaseOrderLine001.UseDuplicationList}
    //                                 onChange={() => handleCheckbox("UseDuplicationList")}
    //                             />
    //                         </div>
    //                     </InputContainer>                         */}
    //                     <InputContainer>
    //                         <div className="w-1/4 max-[599px]:w-full">
    //                             <Label name="Slg quy đổi" required />
    //                         </div>
    //                         <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
    //                             <Input
    //                                 type="number"
    //                                 id="QtyperUnitofMeasure"
    //                                 name="QtyperUnitofMeasure"
    //                                 value={tbPurchaseOrderLine001.QtyperUnitofMeasure}
    //                                 readOnly
    //                                 toFixed={2}
    //                             />
    //                         </div>
    //                     </InputContainer>
    //                 </div>
    //                 <div className="footerModal">
    //                     {typeModal === 1 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { handleAdd(); }, 500)}>
    //                             Thêm mới
    //                         </button>
    //                     ) : (null)}
    //                     {tbPurchaseOrderLine001 && parseInt(tbPurchaseOrderLine001.RowID) > 0 &&  typeModal === 2 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { handleUpdate(); }, 500)}>
    //                             Cập nhật
    //                         </button>
    //                     ) : (null)}                           
    //                 </div>
    //             </div>
    //         );
    //     }
    //     else if(typeModal===104){
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentModal}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal">
    //                     <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={debounce(() => {handleDelete();},500)}>
    //                         Yes
    //                     </button>
    //                     <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
    //                         No
    //                     </button>
    //                 </div>
    //             </div>
    //         );
    //     }
    // }

    // const [showNotic, setShowNotic] = useState(false);
    // const [typeNotic, setTypeNotic] = useState(0);
    // const [typeWNotic, setTypeWNotic] = useState('');
    // const [titleNotic, setTitleNotic] = useState('');
    // const [contentNotic, setContentNotic] = useState('');
    // const OpenNotic = (type, title, content, typeW, item) => {
    //     setShowNotic(true);
    //     setTypeNotic(type);
    //     setTitleNotic(title);
    //     setContentNotic(content);
    //     setTypeWNotic(typeW.toLowerCase());
    // }
    // const CloseNotic = () => {
    //     setShowNotic(false);
    //     setTypeNotic(0);
    //     setTitleNotic('');
    //     setContentNotic('');
    //     setTypeWNotic('');
    // }
    // const ReturnNotic = () => {
    //     if (typeNotic === 0) {
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //                     <h3 className={`text-lg max-[700px]:text-sm font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentNotic}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal">
    //                     <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => CloseNotic()}>
    //                         Close
    //                     </button>
    //                 </div>
    //             </div>
    //         );
    //     }
    // }


    // const OpenModalAdd = async () =>{
    //     OpenModal(1,"Thêm mới dữ liệu","",'',initPurChaseOrderLine);
    // }
    // const OpenModalEdit = async () =>{
    //     OpenModal(2, "Chỉnh sửa dữ liệu [#" +  AccessData.IsDBNULL(itemSelect.No, '') +"]", "", '', itemSelect);
    // }
    // const OpenModalDelete = async () =>{
    //     OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, '') , 'w', null);
    // }

    // const n = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
    // const initPurChaseOrderLine = {
    //     DocumentType: 0,
    //     DocumentNo: parentRow.No,
    //     LineNo: 0,
    //     BuyfromVendorNo: parentRow.BuyfromVendorNo,
    //     Type: 0,
    //     No: '',
    //     LocationCode: parentRow.LocationCode,
    //     PostingGroup: '',
    //     ExpectedReceiptDate: n,
    //     Description: '',
    //     Description2: '',
    //     UnitofMeasure: '',
    //     Quantity: 0,
    //     OutstandingQuantity: 0,
    //     QtytoInvoice: 0,
    //     QtytoReceive: 0,
    //     DirectUnitCost: 0,
    //     UnitCostLCY: 0,
    //     VATPer: 0,
    //     LineDiscountPer: 0,
    //     LineDiscountAmount: 0,
    //     Amount: 0,
    //     AmountIncludingVAT: 0,
    //     UnitPriceLCY: 0,
    //     AllowInvoiceDisc: 0,
    //     GrossWeight: 0,
    //     NetWeight: 0,
    //     UnitsperParcel: 0,
    //     UnitVolume: 0,
    //     AppltoItemEntry: 0,
    //     JobNo: '',
    //     PhaseCode: '',
    //     TaskCode: '',
    //     StepCode: '',
    //     IndirectCostPer: 0,
    //     OutstandingAmount: 0,
    //     QtyRcdNotInvoiced: 0,
    //     AmtRcdNotInvoiced: 0,
    //     QuantityReceived: 0,
    //     QuantityInvoiced: 0,
    //     ReceiptNo: '',
    //     ReceiptLineNo: 0,
    //     ProfitPer: 0,
    //     PaytoVendorNo: parentRow.PaytoVendorNo,
    //     InvDiscountAmount: 0,
    //     VendorItemNo: '',
    //     SalesOrderNo: '',
    //     SalesOrderLineNo: 0,
    //     DropShipment: 0,
    //     GenBusPostingGroup: '',
    //     GenProdPostingGroup: '',
    //     VATCalculationType: 0,
    //     TransactionType: '',
    //     TransportMethod: '',
    //     AttachedtoLineNo: 0,
    //     EntryPoint: '',
    //     Area: '',
    //     TransactionSpecification: '',
    //     TaxAreaCode: '',
    //     TaxLiable: 0,
    //     TaxGroupCode: '',
    //     UseTax: 0,
    //     VATBusPostingGroup: parentRow.VATBusPostingGroup,
    //     VATProdPostingGroup: '',
    //     CurrencyCode: parentRow.CurrencyCode,
    //     OutstandingAmountLCY: 0,
    //     AmtRcdNotInvoicedLCY: 0,
    //     BlanketOrderNo: '',
    //     BlanketOrderLineNo: 0,
    //     VATAmount: 0,
    //     UnitCost: 0,
    //     Status: 0,
    //     LineAmount: 0,
    //     VATBaseAmount: 0,
    //     InvDiscAmounttoInvoice: 0,
    //     VATIdentifier: '',
    //     ICPartnerRefType: 0,
    //     ICPartnerReference: '',
    //     ProdOrderNo: '',
    //     VariantCode: '',
    //     BinCode: '',
    //     QtyperUnitofMeasure: 0,
    //     UnitofMeasureCode: '',
    //     QuantityBase: 0,
    //     OutstandingQtyBase: 0,
    //     QtytoInvoiceBase: 0,
    //     QtytoReceiveBase: 0,
    //     QtyRcdNotInvoicedBase: 0,
    //     QtyReceivedBase: 0,
    //     QtyInvoicedBase: 0,
    //     FAPostingDate: n,
    //     FAPostingType: 0,
    //     DepreciationBookCode: '',
    //     SalvageValue: 0,
    //     DepruntilFAPostingDate: 0,
    //     DeprAcquisitionCost: 0,
    //     MaintenanceCode: '',
    //     InsuranceNo: '',
    //     BudgetedFANo: '',
    //     DuplicateinDepreciationBook: '',
    //     UseDuplicationList: 0,
    //     ResponsibilityCenter: parentRow.ResponsibilityCenter,
    //     CrossReferenceNo: '',
    //     UnitofMeasureCrossRef: '',
    //     CrossReferenceType: 0,
    //     CrossReferenceTypeNo: '',
    //     ItemCategoryCode: '',
    //     Nonstock: 0,
    //     PurchasingCode: parentRow.BuyfromVendorNo,
    //     ProductGroupCode: '',
    //     SpecialOrder: 0,
    //     SpecialOrderSalesNo: '',
    //     SpecialOrderSalesLineNo: 0,
    //     CompletelyReceived: 0,
    //     RequestedReceiptDate: n,
    //     PromisedReceiptDate: n,
    //     LeadTimeCalculation: '',
    //     InboundWhseHandlingTime: '',
    //     PlannedReceiptDate: n,
    //     OrderDate: n,
    //     AllowItemChargeAssignment: 0,
    //     ReturnQtytoShip: 0,
    //     ReturnQtytoShipBase: 0,
    //     ReturnQtyShippedNotInvd: 0,
    //     RetQtyShpdNotInvdBase: 0,
    //     ReturnShpdNotInvd: 0,
    //     ReturnShpdNotInvdLCY: 0,
    //     ReturnQtyShipped: 0,
    //     ReturnQtyShippedBase: 0,
    //     ReturnShipmentNo: '',
    //     ReturnShipmentLineNo: 0,
    //     ReturnReasonCode: '',
    //     RoutingNo: '',
    //     OperationNo: '',
    //     WorkCenterNo: '',
    //     Finished: 0,
    //     ProdOrderLineNo: 0,
    //     OverheadRate: 0,
    //     MPSOrder: 0,
    //     PlanningFlexibility: 0,
    //     SafetyLeadTime: '',
    //     RoutingReferenceNo: 0,
    //     OriginalCountry: '',
    //     LotNo: '',
    //     ExpirationDate: moment("2200-12-31").format('yyyy-MM-DD'),
    //     ExperimentNo: '',
    //     UsagePer: 0,
    //     Checked: 0,
    //     Error: 0,
    //     Sold: 0,
    //     Temped: 0,
    //     Priority: 0,
    //     No2: '',
    //     PaymentNo: '',
    //     IFAmount: 0,
    //     FreeofPurchaseAccount: '',
    //     Print: 0,
    //     Description1: '',
    //     CategoryCode: '',
    //     Diameter: 0,
    //     Height: 0,
    //     SubGroupCode: '',
    //     Surface: 0,
    //     Amount2: 0,
    //     Width: 0,
    //     Length: 0,
    //     QuantityReceivedBase: 0,
    //     ItemSpecification: '',
    //     OriginofMaterial: '',
    //     ItemName: '',
    //     OrderLineNo: 0,
    //     DateofManufacture: n,
    //     TestResult: 0,
    //     QAComments: '',
    //     RowID: 0,
    //     ServiceOrderNo: '',
    //     UnitPrice: 0,
    //     UnitAverage: 0,
    //     SourceCode: parentRow.SourceCode,
    // };


    // const [tbPurchaseOrderLine001, setTBPurchaseOrderLine001] = useState(initPurChaseOrderLine);

    // const handleSelect = async (name, value, item) => {
    //     if(name==="No"){
    //         setTBPurchaseOrderLine001(initPurChaseOrderLine);
    //         let ino=AccessData.IsDBNULL(value,"");
    //         let VATProdPostingGroup = "";
    //         let VATBusPostingGroup = "";
    //         let VATPer = 0;
    //         let DocumentType=0;
    //         let uom = "";
    //         let qtyper = 0;
    //         let ItemName = "";
    //         let UnitCost = 0;
    //         let UnitCostLCY = 0;
    //         if(item){
    //             let t = item.item;
    //             if(AccessData.IsDBNULL(t.Nonstock,0)===1){
    //                 DocumentType = 2;
    //             }
    //             let uc = AccessData.IsDBNULL(t.UnitCost,0);
    //             let cf = parseFloat(parentRow.CurrencyFactor);
    //             if(cf===0){cf=1;}
    //             VATProdPostingGroup= AccessData.IsDBNULL(t.VATProdPostingGroup,"");
    //             VATBusPostingGroup= AccessData.IsDBNULL(t.VATBusPostingGroup,"");
    //             VATPer = AccessData.IsDBNULL(t.VATPer,0);
    //             uom = AccessData.IsDBNULL(t.PurchUnitofMeasure,"");
    //             qtyper = AccessData.IsDBNULL(t.PurQtyper,1);
    //             ItemName = AccessData.IsDBNULL(t.Description,"");
    //             UnitCost = (uc/cf) * qtyper;
    //             UnitCostLCY =uc * qtyper;
    //             setTBPurchaseOrderLine001((pre) => ({
    //                 ...pre,
    //                 [name]: ino,
    //                 ["ItemName"]: ItemName,            
    //                 ["DocumentType"]: DocumentType,            
    //                 ["UnitCost"]: UnitCost,            
    //                 ["UnitCostLCY"]: UnitCostLCY,            
    //                 ["QtyperUnitofMeasure"]: qtyper,            
    //                 ["UnitofMeasure"]: uom,           
    //                 ["VATBusPostingGroup"]: VATBusPostingGroup,            
    //                 ["VATProdPostingGroup"]: VATProdPostingGroup,          
    //                 ["VATPer"]: VATPer,
    //                 ["QtytoReceive"]:0,
    //                 ["OutstandingQuantity"]:0,
    //                 ["Amount"]: 0,
    //                 ["VATBaseAmount"]: 0,
    //                 ["VATAmount"]: 0,
    //                 ["AmountIncludingVAT"]: 0,
    //                 ["AmtRcdNotInvoiced"]: 0,
    //                 ["AmtRcdNotInvoicedLCY"]: 0,
    //                 ["OutstandingAmount"]: 0,
    //                 ["OutstandingAmountLCY"]: 0,
    //                 ["LineAmount"]: 0,
    //                 ["LineDiscountAmount"]: 0,
    //             }));
    //         }
    //     }
    //     else if(name==="DocumentType"){
    //         let v = parseInt(value);
    //         if(v===2){
    //             // setNotic({
    //             //     result: "warning",
    //             //     message: "Không thể chọn loại khác hàng mua hoặc hàng khuyến mãi\r\n",
    //             // });
    //             OpenNotic(0,"warning","Không thể chọn loại khác hàng mua hoặc hàng khuyến mãi\r\n","w",null);
    //         }else{
    //             setTBPurchaseOrderLine001((pre) => ({
    //                 ...pre,
    //                 [name]: v,
    //             }));
    //         }
    //     }
    //     else if (name === "UnitofMeasure") {
    //         let qtyper = 0; 
    //         let uom=AccessData.IsDBNULL(value,"");
    //         if(item){
    //             let t = item.item;
    //             qtyper =  parseFloat(AccessData.IsDBNULL(t.QtyperUnitofMeasure,0));
    //         }
    //         setTBPurchaseOrderLine001((pre) => ({
    //             ...pre,
    //             [name]: uom,            
    //             ["QtyperUnitofMeasure"]: qtyper,            
    //         }));
    //     }
    //     else if(name==="VATBusPostingGroup"){
    //         let v = AccessData.IsDBNULL(value,"");
    //         let p = AccessData.GetVATPostingSetup(id,pw,v,AccessData.IsDBNULL(tbPurchaseOrderLine001.VATProdPostingGroup,""));
    //         let vp = 0;
    //         if(p){
    //             let t = p.value[0];
    //             vp = parseFloat(AccessData.IsDBNULL(t.VATPer,0));
    //         }
    //         let VATBaseAmount = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.VATBaseAmount,0));
    //         let VATAmount = 0;
    //         let AmountIncludingVAT = 0;
    //         VATAmount = VATBaseAmount * vp /100;
    //         AmountIncludingVAT = VATBaseAmount + VATAmount;
    //         setTBPurchaseOrderLine001((pre) => ({
    //             ...pre,
    //             [name]:v,
    //             ["VATPer"]:vp,
    //             ["VATAmount"]: VATAmount,
    //             ["AmountIncludingVAT"]: AmountIncludingVAT,               
    //         }));

    //     }
    //     else if(name==="VATProdPostingGroup"){
    //         let v = AccessData.IsDBNULL(value, "");
    //         let p = AccessData.GetVATPostingSetup(id, pw, AccessData.IsDBNULL(tbPurchaseOrderLine001.VATBusPostingGroup, ""), v);
    //         let vp = 0;
    //         if (p) {
    //             let t = p.value[0];
    //             vp = parseFloat(AccessData.IsDBNULL(t.VATPer, 0));
    //         }            
    //         let VATBaseAmount = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.VATBaseAmount,0));
    //         let VATAmount = 0;
    //         let AmountIncludingVAT = 0;
    //         VATAmount = VATBaseAmount * vp /100;
    //         AmountIncludingVAT = VATBaseAmount + VATAmount;
    //         setTBPurchaseOrderLine001((pre) => ({
    //             ...pre,
    //             [name]:v,
    //             ["VATPer"]:vp,
    //             ["VATAmount"]: VATAmount,
    //             ["AmountIncludingVAT"]: AmountIncludingVAT,               
    //         }));
    //     }
    //     else{
    //         setTBPurchaseOrderLine001((pre) => ({
    //             ...pre,
    //             [name]: value,
    //         }));
    //     }
    // };

    // const handleChange = async (e) => {
    //     let exchRate2 =parseFloat(AccessData.IsDBNULL(parentRow.OverheadRate,0)); 
    //     let ExchRate =parseFloat(AccessData.IsDBNULL(parentRow.CurrencyFactor,0)); 
    //     const { name, value } = e.target;
    //     if(name==="Quantity"){
    //         let Amount = 0;
    //         let VATBaseAmount = 0;
    //         let VATAmount = 0;
    //         let AmountIncludingVAT = 0;
    //         let AmtRcdNotInvoiced = 0;
    //         let AmtRcdNotInvoicedLCY = 0;
    //         let OutstandingAmount = 0;
    //         let OutstandingAmountLCY = 0;
    //         let LineAmount = 0;
    //         let LineDiscountAmount = 0;
    //         let q = parseFloat(value);
    //         if(q >=0){
    //             let UseTax = parseInt(AccessData.IsDBNULL(tbPurchaseOrderLine001.UseTax,0));
    //             let AllowInvoiceDisc= parseInt(AccessData.IsDBNULL(tbPurchaseOrderLine001.AllowInvoiceDisc,0));
    //             let UnitCost = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitCost,0));
    //             let VATP = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.VATPer,0));
    //             let IndirectCostP = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.IndirectCostPer,0)); 
    //             let LineDiscountP = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.LineDiscountPer,0));           
    //             Amount = UnitCost * q;
                
    //             OutstandingAmount = Amount;
    //             OutstandingAmountLCY = Amount * ExchRate;     
    //             LineDiscountAmount = LineDiscountP*Amount / 100;
    //             if (AllowInvoiceDisc === 1) {
    //                 if(UseTax===0 || exchRate2===0){
    //                     VATBaseAmount = Amount * ExchRate;
    //                 }else{
    //                     AmtRcdNotInvoiced = Amount;
    //                     AmtRcdNotInvoicedLCY = Amount * exchRate2;
    //                     LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP/100;
    //                     VATBaseAmount = LineAmount + AmtRcdNotInvoicedLCY;
    //                 }
    //             }else{
    //                 AmtRcdNotInvoiced = Amount - LineDiscountAmount;
    //                 AmtRcdNotInvoicedLCY = AmtRcdNotInvoiced* exchRate2;
    //                 LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP/100;
    //                 if(UseTax===0 || exchRate2===0){
    //                     VATBaseAmount = (Amount - LineDiscountAmount) * ExchRate;
    //                 }else{
    //                     VATBaseAmount = AmtRcdNotInvoicedLCY + LineAmount;
    //                 }
    //             }
    //             VATAmount = VATBaseAmount * VATP /100;
    //             AmountIncludingVAT = VATBaseAmount + VATAmount;
    //         }
    //         setTBPurchaseOrderLine001((pre) => ({
    //             ...pre,
    //             [name]:q,
    //             ["QtytoReceive"]:q,
    //             ["OutstandingQuantity"]:q,
    //             ["Amount"]: Amount,
    //             ["VATBaseAmount"]: VATBaseAmount,
    //             ["VATAmount"]: VATAmount,
    //             ["AmountIncludingVAT"]: AmountIncludingVAT,
    //             ["AmtRcdNotInvoiced"]: AmtRcdNotInvoiced,
    //             ["AmtRcdNotInvoicedLCY"]: AmtRcdNotInvoicedLCY,
    //             ["OutstandingAmount"]: OutstandingAmount,
    //             ["OutstandingAmountLCY"]: OutstandingAmountLCY,
    //             ["LineAmount"]: LineAmount,
    //             ["LineDiscountAmount"]: LineDiscountAmount,
    //         }));
    //     }
    //     else if(name==="UnitCost"){
    //         let Amount = 0;
    //         let VATBaseAmount = 0;
    //         let VATAmount = 0;
    //         let AmountIncludingVAT = 0;
    //         let AmtRcdNotInvoiced = 0;
    //         let AmtRcdNotInvoicedLCY = 0;
    //         let OutstandingAmount = 0;
    //         let OutstandingAmountLCY = 0;
    //         let LineAmount = 0;
    //         let LineDiscountAmount = 0;
    //         let Quantity = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.Quantity, 0));

    //         let UseTax = parseInt(AccessData.IsDBNULL(tbPurchaseOrderLine001.UseTax, 0));
    //         let AllowInvoiceDisc = parseInt(AccessData.IsDBNULL(tbPurchaseOrderLine001.AllowInvoiceDisc, 0));
    //         let UnitCost = parseFloat(value);
    //         let UnitCostLCY = UnitCost * ExchRate;
    //         let VATP = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.VATPer, 0));
    //         let IndirectCostP = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.IndirectCostPer, 0));
    //         let LineDiscountP = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.LineDiscountPer, 0));
    //         Amount = UnitCost * Quantity;         
    //         OutstandingAmount = Amount;
    //         OutstandingAmountLCY = Amount * ExchRate;    
    //         LineDiscountAmount = LineDiscountP * Amount / 100;
    //         if (AllowInvoiceDisc === 1) {
    //             if (UseTax === 0 || exchRate2 === 0) {
    //                 VATBaseAmount = Amount * ExchRate;
    //             } else {
    //                 AmtRcdNotInvoiced = Amount;
    //                 AmtRcdNotInvoicedLCY = Amount * exchRate2;
    //                 LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP / 100;
    //                 VATBaseAmount = LineAmount + AmtRcdNotInvoicedLCY;
    //             }
    //         } else {
    //             AmtRcdNotInvoiced = Amount - LineDiscountAmount;
    //             AmtRcdNotInvoicedLCY = AmtRcdNotInvoiced * exchRate2;
    //             LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP / 100;
    //             if (UseTax === 0 || exchRate2 === 0) {
    //                 VATBaseAmount = (Amount - LineDiscountAmount) * ExchRate;
    //             } else {
    //                 VATBaseAmount = AmtRcdNotInvoicedLCY + LineAmount;
    //             }
    //         }
    //         VATAmount = VATBaseAmount * VATP / 100;
    //         AmountIncludingVAT = VATBaseAmount + VATAmount;

    //         setTBPurchaseOrderLine001((pre) => ({
    //             ...pre,
    //             [name]: value,
    //             ["UnitCostLCY"]:UnitCostLCY,
    //             ["Amount"]: Amount,
    //             ["VATBaseAmount"]: VATBaseAmount,
    //             ["VATAmount"]: VATAmount,
    //             ["AmountIncludingVAT"]: AmountIncludingVAT,
    //             ["AmtRcdNotInvoiced"]: AmtRcdNotInvoiced,
    //             ["AmtRcdNotInvoicedLCY"]: AmtRcdNotInvoicedLCY,
    //             ["OutstandingAmount"]: OutstandingAmount,
    //             ["OutstandingAmountLCY"]: OutstandingAmountLCY,
    //             ["LineAmount"]: LineAmount,
    //             ["LineDiscountAmount"]: LineDiscountAmount,
    //         }));
    //     }
    //     else if(name==="VATPer"){
    //         let VATBaseAmount = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.VATBaseAmount,0));
    //         let vp = parseFloat(AccessData.IsDBNULL(value,0));
    //         let VATAmount = 0;
    //         let AmountIncludingVAT = 0;
    //         VATAmount = VATBaseAmount * vp /100;
    //         AmountIncludingVAT = VATBaseAmount + VATAmount;
    //         setTBPurchaseOrderLine001((pre) => ({
    //             ...pre,
    //             [name]:vp,
    //             ["VATAmount"]: VATAmount,
    //             ["AmountIncludingVAT"]: AmountIncludingVAT,               
    //         }));
    //     }
    //     else if(name==="IndirectCostPer"){
    //         let IndirectCostP = parseFloat(AccessData.IsDBNULL(value,0));
    //         let Amount = 0;
    //         let VATBaseAmount = 0;
    //         let VATAmount = 0;
    //         let AmountIncludingVAT = 0;
    //         let AmtRcdNotInvoiced = 0;
    //         let AmtRcdNotInvoicedLCY = 0;
    //         let LineAmount = 0;
    //         let LineDiscountAmount = 0;

    //         let UseTax = parseInt(AccessData.IsDBNULL(tbPurchaseOrderLine001.UseTax,0));
    //         let AllowInvoiceDisc= parseInt(AccessData.IsDBNULL(tbPurchaseOrderLine001.AllowInvoiceDisc,0));
    //         let VATP = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.VATPer,0));
    //         Amount = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.Amount,0));
    //         LineDiscountAmount = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.LineDiscountAmount,0));

    //         if (AllowInvoiceDisc === 1) {
    //             if(UseTax===0 || exchRate2===0){
    //                 VATBaseAmount = Amount * ExchRate;
    //             }else{
    //                 AmtRcdNotInvoiced = Amount;
    //                 AmtRcdNotInvoicedLCY = Amount * exchRate2;
    //                 LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP/100;
    //                 VATBaseAmount = LineAmount + AmtRcdNotInvoicedLCY;
    //             }
    //         }else{
    //             AmtRcdNotInvoiced = Amount - LineDiscountAmount;
    //             AmtRcdNotInvoicedLCY = AmtRcdNotInvoiced* exchRate2;
    //             LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP/100;
    //             if(UseTax===0 || exchRate2===0){
    //                 VATBaseAmount = (Amount - LineDiscountAmount) * ExchRate;
    //             }else{
    //                 VATBaseAmount = AmtRcdNotInvoicedLCY + LineAmount;
    //             }
    //         }
    //         VATAmount = VATBaseAmount * VATP /100;
    //         AmountIncludingVAT = VATBaseAmount + VATAmount;
    //         setTBPurchaseOrderLine001((pre) => ({
    //             ...pre,
    //             [name]: value,
    //             ["VATBaseAmount"]: VATBaseAmount,
    //             ["VATAmount"]: VATAmount,
    //             ["AmountIncludingVAT"]: AmountIncludingVAT,
    //             ["AmtRcdNotInvoiced"]: AmtRcdNotInvoiced,
    //             ["AmtRcdNotInvoicedLCY"]: AmtRcdNotInvoicedLCY,
    //             ["LineAmount"]: LineAmount,
    //         }));
    //     }
    //     else if(name==="LineDiscountPer"){
    //         let LineDiscountPer = parseFloat(AccessData.IsDBNULL(value,0));
    //         let Amount = 0;
    //         let VATBaseAmount = 0;
    //         let VATAmount = 0;
    //         let AmountIncludingVAT = 0;
    //         let AmtRcdNotInvoiced = 0;
    //         let AmtRcdNotInvoicedLCY = 0;
    //         let LineAmount = 0;
    //         let LineDiscountAmount = 0;

    //         let IndirectCostP = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.IndirectCostPer,0));
    //         let UseTax = parseInt(AccessData.IsDBNULL(tbPurchaseOrderLine001.UseTax,0));
    //         let AllowInvoiceDisc= parseInt(AccessData.IsDBNULL(tbPurchaseOrderLine001.AllowInvoiceDisc,0));
    //         let VATP = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.VATPer,0));
    //         Amount = parseFloat(AccessData.IsDBNULL(tbPurchaseOrderLine001.Amount,0));            
    //         LineDiscountAmount = LineDiscountPer*Amount / 100;

    //         if (AllowInvoiceDisc !== 1) {
    //             AmtRcdNotInvoiced = Amount - LineDiscountAmount;
    //             AmtRcdNotInvoicedLCY = AmtRcdNotInvoiced* exchRate2;
    //             LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP/100;
    //             if(UseTax===0 || exchRate2===0){
    //                 VATBaseAmount = (Amount - LineDiscountAmount) * ExchRate;
    //             }else{
    //                 VATBaseAmount = AmtRcdNotInvoicedLCY + LineAmount;
    //             }
    //         }
    //         VATAmount = VATBaseAmount * VATP /100;
    //         AmountIncludingVAT = VATBaseAmount + VATAmount;
    //         setTBPurchaseOrderLine001((pre) => ({
    //             ...pre,
    //             [name]: value,
    //             ["VATBaseAmount"]: VATBaseAmount,
    //             ["VATAmount"]: VATAmount,
    //             ["AmountIncludingVAT"]: AmountIncludingVAT,
    //             ["AmtRcdNotInvoiced"]: AmtRcdNotInvoiced,
    //             ["AmtRcdNotInvoicedLCY"]: AmtRcdNotInvoicedLCY,
    //             ["LineAmount"]: LineAmount,
    //         }));
    //     }
    // };

    // const ResetValueColumn = async () => {
    //     setTBPurchaseOrderLine001([]);
    //     setItemSelect([]);
    // };
    // const nameOfTable = "Purchase Order Line";
    // const HandlerRowInputChange = async (value,type,item) => {     
    //     if(type===0){
    //         await handleSelect("No",value,item);
    //     }else if(type===2){
    //         await handleSelect("DocumentType",value,item);
    //     }
    // }

    // const [ListItem2, setListItem2] = useState([]);
    // const GetListItem2 = async () =>{
    //     setLoading(true);
    //     let strSQL = strSQLItem(" AND c.[No_]=N'" + AccessData.IsDBNULL(parentRow.BuyfromVendorNo, "") + "' ");
    //     let h = await AccessData.GetDataTable(id,pw,strSQL);      
    //     if(h){
    //         let list = h.value[0]; 
    //         if(list){
    //             let newdt2 = list.map((item) => ({
    //                 label: item.Code + " " + item.Description, 
    //                 value: item.Code,
    //                 item:item
    //             }));
    //             setListItem2(newdt2);
    //         }  
    //     }
    //     setLoading(false); 
    // }
    // const handleAdd = async () => {
    //     let message = "";
    //     if (AccessData.IsDBNULL(tbPurchaseOrderLine001.No,"") === '') {
    //         message = "Bạn chưa chọn mã hàng !!!.\r\n";
    //     }
    //     else if (AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitofMeasure,"") === '' ||AccessData.IsDBNULL(tbPurchaseOrderLine001.QtyperUnitofMeasure,0) <= 0) {
    //         message = "Bạn chưa chọn đơn vị tính hoặc chưa khai báo quy đổi đơn vị tính !!!.\r\n";
    //     }
    //     else if (AccessData.IsDBNULL(tbPurchaseOrderLine001.Quantity,0) <= 0) {
    //         message = "Bạn chưa nhập số lượng !!!.\r\n";
    //     }
    //     else if (AccessData.IsDBNULL(tbPurchaseOrderLine001.DocumentType,0) < 1) {
    //         if (AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitCost,0) <=0 || AccessData.IsDBNULL(tbPurchaseOrderLine001.Amount,0) <=0) {
    //             message = "Bạn chưa chọn đơn giá hoặc thành tiền cho mã hàng !!!.\r\n";
    //         }
    //     }

    //     if (listDef) {
    //         const newdt = listDef.filter((item)=>{
    //             return item.No ===tbPurchaseOrderLine001.No && item.DocumentType ===tbPurchaseOrderLine001.DocumentType;
    //         });
    //         if(newdt){
    //             if(newdt.length >0 && parseInt(newdt[0].RowID) > 0){
    //                 message = "Mã hàng "+tbPurchaseOrderLine001.No+" đã có trong đơn hàng, không thể thêm tiếp!!!.\r\n";
    //             }
    //         }
    //     }
    //     if (message !== "") {
    //         OpenNotic(0,"Error",message,"e",null);
    //     }
    //     else {
    //         let strcolin = `[No_], [Unit of Measure], [Quantity], [Unit Cost], [Document Type], [Line Discount %], [VAT Bus_ Posting Group], [VAT Prod_ Posting Group], [VAT %], [VAT Base Amount], [VAT Amount], [Purchasing Code], [Use Duplication List], [Line No_], [Document No_], [Amount], [Amount 2], [Amount Including VAT], [Amt_ Rcd_ Not Invoiced], [Amt_ Rcd_ Not Invoiced (LCY)], [Cross-Reference No_], [IF Amount], [Indirect Cost %], [Line Amount], [Line Discount], [Line Discount Amount], [No_ 2], [Outstanding Amount], [Outstanding Amount (LCY)], [Outstanding Quantity], [Qty_ to Invoice], [Qty_ to Receive], [Qty_ per Unit of Measure], [Quantity (Base)], [Unit Average], [Unit Cost (LCY)], [Location Code], [Responsibility Center], [FA Posting Date], [Expiration Date], [Use Tax]`;
    //         let H = await AccessData.GetListColumnTableDatabase(id, pw, nameOfTable, strcolin );
    //         let maxLine = 0;
    //         if(listDef && listDef.Length>0){
    //             for(let i=0;i<listDef.Length;i++){
    //                 let ml = parseInt(AccessData.IsDBNULL(listDef[i].LineNo,0));
    //                 if(ml>maxLine){
    //                     maxLine = ml;
    //                     break;
    //                 }
    //             }
    //         }
    //         maxLine = maxLine + 1;
    //         if (H) {
    //             let sql = H.value[0];
    //             sql = sql.replaceAll("_0Document Type0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.DocumentType, 0));
    //             sql = sql.replaceAll("_0Document No_0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.DocumentNo, ""));
    //             sql = sql.replaceAll("_0Line No_0_", maxLine);
    //             sql = sql.replaceAll("_0No_0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.No, ""));
    //             sql = sql.replaceAll("_0Location Code0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.LocationCode, ""));
    //             sql = sql.replaceAll("_0Unit of Measure0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitofMeasure, ""));
    //             sql = sql.replaceAll("_0Quantity0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.Quantity, 0));
    //             sql = sql.replaceAll("_0Outstanding Quantity0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.OutstandingQuantity, 0));
    //             sql = sql.replaceAll("_0Qty_ to Invoice0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.QtytoInvoice, 0));
    //             sql = sql.replaceAll("_0Qty_ to Receive0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.QtytoReceive, 0));
    //             sql = sql.replaceAll("_0Unit Cost (LCY)0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitCostLCY, 0));
    //             sql = sql.replaceAll("_0VAT %0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.VATPer, 0));
    //             sql = sql.replaceAll("_0Line Discount %0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.LineDiscountPer, 0));
    //             sql = sql.replaceAll("_0Line Discount Amount0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.LineDiscountAmount, 0));
    //             sql = sql.replaceAll("_0Amount0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.Amount, 0));
    //             sql = sql.replaceAll("_0Amount Including VAT0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.AmountIncludingVAT, 0));
    //             sql = sql.replaceAll("_0Indirect Cost %0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.IndirectCostPer, 0));
    //             sql = sql.replaceAll("_0Outstanding Amount0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.OutstandingAmount, 0));
    //             sql = sql.replaceAll("_0Amt_ Rcd_ Not Invoiced0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.AmtRcdNotInvoiced, 0));
    //             sql = sql.replaceAll("_0Use Tax0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.UseTax, 0));
    //             sql = sql.replaceAll("_0VAT Bus_ Posting Group0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.VATBusPostingGroup, ""));
    //             sql = sql.replaceAll("_0VAT Prod_ Posting Group0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.VATProdPostingGroup, ""));
    //             sql = sql.replaceAll("_0Outstanding Amount (LCY)0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.OutstandingAmountLCY, 0));
    //             sql = sql.replaceAll("_0Amt_ Rcd_ Not Invoiced (LCY)0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.AmtRcdNotInvoicedLCY, 0));
    //             sql = sql.replaceAll("_0VAT Amount0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.VATAmount, 0));
    //             sql = sql.replaceAll("_0Unit Cost0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitCost, 0));
    //             sql = sql.replaceAll("_0Line Amount0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.LineAmount, 0));
    //             sql = sql.replaceAll("_0VAT Base Amount0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.VATBaseAmount, 0));
    //             sql = sql.replaceAll("_0Qty_ per Unit of Measure0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.QtyperUnitofMeasure, 0));
    //             sql = sql.replaceAll("_0Quantity (Base)0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.QuantityBase, 0));
    //             sql = sql.replaceAll("_0FA Posting Date0_", moment(tbPurchaseOrderLine001.FAPostingDate).format("yyyy-MM-DD HH:mm"));
    //             sql = sql.replaceAll("_0Use Duplication List0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.UseDuplicationList, 0));
    //             sql = sql.replaceAll("_0Responsibility Center0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.ResponsibilityCenter, ""));
    //             sql = sql.replaceAll("_0Cross-Reference No_0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.CrossReferenceNo, ""));
    //             sql = sql.replaceAll("_0Purchasing Code0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.PurchasingCode, ""));
    //             sql = sql.replaceAll("_0Expiration Date0_", moment(tbPurchaseOrderLine001.ExpirationDate).format("yyyy-MM-DD"));
    //             sql = sql.replaceAll("_0No_ 20_", AccessData.IsDBNULL(tbPurchaseOrderLine001.No2, ""));
    //             sql = sql.replaceAll("_0IF Amount0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.IFAmount, 0));
    //             sql = sql.replaceAll("_0Amount 20_", AccessData.IsDBNULL(tbPurchaseOrderLine001.Amount2, 0));
    //             sql = sql.replaceAll("_0Unit Average0_", AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitAverage, 0));

    //             let pC = await AccessData.SetDatabase(id, pw, sql);
    //             if (pC.value[0].toString() === "success") {
    //                 ResetValueColumn();
    //                 await GetListDef(Page, docNo);
    //                 OpenNotic(0,"Success",`Thành công!!!`,"s",null);
    //                 setLoading(false);
    //             } else {
    //                 OpenNotic(0,"Error",`Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,"e",null);
    //                 setLoading(false);

    //             }
    //         }
    //     }

    // };
    // const handleUpdate = async () => {
    //     setLoading(true);
    //     let message = "";
    //     if (AccessData.IsDBNULL(tbPurchaseOrderLine001.No,"") === '' || AccessData.IsDBNULL(tbPurchaseOrderLine001.RowID,0) < 1) {
    //         message = "Bạn chưa chọn mã hàng !!!.\r\n";
    //     }
    //     else if (AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitofMeasure,"") === '' ||AccessData.IsDBNULL(tbPurchaseOrderLine001.QtyperUnitofMeasure,0) <= 0) {
    //         message = "Bạn chưa chọn đơn vị tính hoặc chưa khai báo quy đổi đơn vị tính !!!.\r\n";
    //     }
    //     else if (AccessData.IsDBNULL(tbPurchaseOrderLine001.Quantity,0) <= 0) {
    //         message = "Bạn chưa nhập số lượng !!!.\r\n";
    //     }
    //     else if (AccessData.IsDBNULL(tbPurchaseOrderLine001.DocumentType,0) < 1) {
    //         if (AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitCost,0) <=0 || AccessData.IsDBNULL(tbPurchaseOrderLine001.Amount,0) <=0) {
    //             message = "Bạn chưa chọn đơn giá hoặc thành tiền cho mã hàng !!!.\r\n";
    //         }
    //     }
    //     if (listDef) {
    //         const newdt = listDef.filter((item)=>{
    //             return item.No ===tbPurchaseOrderLine001.No && item.DocumentType ===tbPurchaseOrderLine001.DocumentType && item.RowID !== tbPurchaseOrderLine001.RowID;
    //         });
    //         if(newdt){
    //             if(newdt.length >0 && parseInt(newdt[0].RowID) > 0){
    //                 message = "Mã hàng "+tbPurchaseOrderLine001.No+" đã có trong đơn hàng, không thể thêm tiếp!!!.\r\n";
    //             }
    //         }
    //     }
    //     if (message !== "") {
    //         OpenNotic(0,"Error",message,"e",null);
    //     } else {
    //         let strSql = `UPDATE [Purchase Order Line] set 
    //                     [Document Type]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.DocumentType, 0)}
    //                     ,[No_]=N'${AccessData.IsDBNULL(tbPurchaseOrderLine001.No, "")}'
    //                     ,[Location Code]=N'${AccessData.IsDBNULL(tbPurchaseOrderLine001.LocationCode, "")}'
    //                     ,[Unit of Measure]=N'${AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitofMeasure, "")}'
    //                     ,[Quantity]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.Quantity, 0)}
    //                     ,[Outstanding Quantity]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.OutstandingQuantity, 0)}
    //                     ,[Qty_ to Invoice]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.QtytoInvoice, 0)}
    //                     ,[Qty_ to Receive]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.QtytoReceive, 0)}
    //                     ,[Unit Cost (LCY)]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitCostLCY, 0)}
    //                     ,[VAT %]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.VATPer, 0)}
    //                     ,[Line Discount %]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.LineDiscountPer, 0)}
    //                     ,[Line Discount Amount]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.LineDiscountAmount, 0)}
    //                     ,[Amount]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.Amount, 0)}
    //                     ,[Amount Including VAT]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.AmountIncludingVAT, 0)}
    //                     ,[Indirect Cost %]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.IndirectCostPer, 0)}
    //                     ,[Outstanding Amount]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.OutstandingAmount, 0)}
    //                     ,[Amt_ Rcd_ Not Invoiced]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.AmtRcdNotInvoiced, 0)}
    //                     ,[Use Tax]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.UseTax, 0)}
    //                     ,[VAT Bus_ Posting Group]=N'${AccessData.IsDBNULL(tbPurchaseOrderLine001.VATBusPostingGroup, "")}'
    //                     ,[VAT Prod_ Posting Group]=N'${AccessData.IsDBNULL(tbPurchaseOrderLine001.VATProdPostingGroup, "")}'
    //                     ,[Outstanding Amount (LCY)]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.OutstandingAmountLCY, 0)}
    //                     ,[Amt_ Rcd_ Not Invoiced (LCY)]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.AmtRcdNotInvoicedLCY, 0)}
    //                     ,[VAT Amount]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.VATAmount, 0)}
    //                     ,[Unit Cost]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitCost, 0)}
    //                     ,[Line Amount]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.LineAmount, 0)}
    //                     ,[VAT Base Amount]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.VATBaseAmount, 0)}
    //                     ,[Qty_ per Unit of Measure]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.QtyperUnitofMeasure, 0)}
    //                     ,[Quantity (Base)]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.QuantityBase, 0)}
    //                     ,[FA Posting Date]='${moment(tbPurchaseOrderLine001.FAPostingDate).format("yyyy-MM-DD HH:mm")}'
    //                     ,[Use Duplication List]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.UseDuplicationList, 0)}
    //                     ,[Responsibility Center]=N'${AccessData.IsDBNULL(tbPurchaseOrderLine001.ResponsibilityCenter, "")}'
    //                     ,[Cross-Reference No_]=N'${AccessData.IsDBNULL(tbPurchaseOrderLine001.CrossReferenceNo, "")}'
    //                     ,[Purchasing Code]=N'${AccessData.IsDBNULL(tbPurchaseOrderLine001.PurchasingCode, "")}'
    //                     ,[Expiration Date]='${moment(tbPurchaseOrderLine001.ExpirationDate).format("yyyy-MM-DD")}'
    //                     ,[No_ 2]=N'${AccessData.IsDBNULL(tbPurchaseOrderLine001.No2, "")}'
    //                     ,[IF Amount]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.IFAmount, 0)}
    //                     ,[Amount 2]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.Amount2, 0)}
    //                     ,[Unit Average]=${AccessData.IsDBNULL(tbPurchaseOrderLine001.UnitAverage, 0)}
    //                     WHERE [RowID]= ${tbPurchaseOrderLine001.RowID} AND [Document No_]='${AccessData.IsDBNULL(tbPurchaseOrderLine001.DocumentNo, "")}'`;
    //         let pC = await AccessData.SetDatabase(id, pw, strSql);

    //         if (pC.value[0].toString() === "success") {
    //             ResetValueColumn();
    //             await GetListDef(Page, docNo);
    //             setLoading(false);
    //             OpenNotic(0,"success", `Bạn đã cập nhật ${tbPurchaseOrderLine001.No} thành công!!!`,"s",null);
    //             //return { status: "success" };
    //             CloseModal();
    //         } else {
    //             OpenNotic(0,"Error", `Lỗi không thể cập nhật??? ${pC.value[0]}`,"e",null);
    //             setLoading(false);
    //         }
    //     }
    // };
    // const handleDelete = async () => {
    //     setLoading(true);
    //     let strSql = "";
    //     if (AccessData.IsDBNULL(tbPurchaseOrderLine001.No,"") === '' || AccessData.IsDBNULL(tbPurchaseOrderLine001.RowID,0) < 1) {
    //         OpenNotic(0,"Error", "Bạn chưa chọn mã hàng để xóa!!!.\r\n","e",null);
    //         return;
    //     }
    //     strSql = "DELETE FROM [" + nameOfTable + "] ";
    //     strSql +=
    //         " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + ";";
    //     let pC = await AccessData.SetDatabase(id, pw, strSql);
    //     if (pC.value[0].toString() === "success") {
    //         ResetValueColumn();
    //         await GetListDef(Page, docNo);
    //         OpenNotic(0,"Success",`Bạn đã xóa ${itemSelect.No.toString()} thành công!!!`,"s",null);
    //         CloseModal();
    //         setLoading(false);
    //         //return { status: "success" };

    //     } else {
    //         OpenNotic(0,"Error",`Lỗi không thể xóa ${pC.value[0]}`,"e",null);
    //         setLoading(false);
    //     }
    // };


    useEffect(() => { 
        //setTBPurchaseOrderLine001(initPurChaseOrderLine);  
        (async () => {
           await GetListDef(1, docNo);
        })();
    }, [docNo]);
    
    return (
        <>
            <div className="flex flex-wrap items-center w-screen py-1 cursor-pointer">
                {/* {parseInt(parentRow.Status) < 2 ? (
                    <Button type={4} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}} />
                ) : null} */}
{/* (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  */}
                {/* {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(parentRow.Status) < 2? (
                    // <PurchaseOrderLine001Update
                    //     // id={id}
                    //     // pw={pw}
                    //     initItem={itemSelect}
                    //     GetListDef={GetListItem}
                    //     listDef={listItem}
                    //     //setNotic={setNotic}
                    //     ResetValueColumn={ResetValueColumn}
                    //     PageF={Page}
                    //     docNo={docNo}
                    //     parentRow={parentRow}
                    //     setLoading={setLoading}
                    // />
                    <Button type={0} item={null} hide={false} title={"Chỉnh sửa dữ liệu"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "bg-orange-300 hover:bg-orange-400", wh: "" }}
                        icon={<RiEdit2Line size={18} color='#fff' />} />
                ) : null} */}
{/*(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) */}
                {/* {itemSelect && parseInt(itemSelect.RowID) > 0  && parseInt(parentRow.Status) < 2 ? (
                    // <PurchaseOrderLine001Delete
                    //     id={id}
                    //     pw={pw}
                    //     ResetValueColumn={ResetValueColumn}
                    //     GetListDef={GetListItem}
                    //     PageF={Page}
                    //     //setNotic={setNotic}
                    //     itemSelect={itemSelect}
                    //     nameOfTable={"Purchase Order Line"}
                    //     docNo={docNo}
                    //     setLoading={setLoading}
                    // />
                    <Button type={0} item={null} hide={false} title={"Xóa dữ liệu"} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "bg-red-600 hover:bg-red-700", wh: "" }}
                        icon={<IoIosTrash size={18} color='#fff' />} />
                ) : null} */}

                {/* {parseInt(itemSelect.RowID) > 0 && parseInt(initItem.Status) < 7 &&
                    (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                    <PurchaseOrderLine001Read item={itemSelect} mainNo={docNo} />
                ) : null} */}
                <div className="flex ml-auto">
                    <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={Page}
                        setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                    {/* <TextSearch1 value={textSearch} onChange={searchList} /> */}
                </div>
            </div>
            <div className="h-[400px] overflow-auto pb-1">
                <Table>
                    <Header>
                        <HeaderRow>
                            <HeaderCell></HeaderCell>
                            <HeaderCell>Mã hàng</HeaderCell>
                            <HeaderCell className={`min-[800px]:w-96 min-[800px]:max-w-96`}>Tên hàng hóa</HeaderCell>
                            {/* <HeaderCell>Thanh toán</HeaderCell> */}
                            {/* <HeaderCell>Hoạt chất</HeaderCell>
                            <HeaderCell>Hàm lượng/nồng độ</HeaderCell>
                            <HeaderCell>Quy cách</HeaderCell>
                            <HeaderCell>Nhóm kho</HeaderCell>
                            <HeaderCell>NSX</HeaderCell> */}
                            <HeaderCell>Số lượng</HeaderCell>
                            <HeaderCell>ĐVT</HeaderCell>
                            {/* <HeaderCell>Giá mua gần nhất</HeaderCell> */}
                            {/* <HeaderCell>Đơn giá</HeaderCell>
                            <HeaderCell>Thành tiền</HeaderCell> */}
                            <HeaderCell>Loại</HeaderCell>
                            {/* <HeaderCell>Chiết khấu %</HeaderCell>
                            <HeaderCell>Số tiền CK</HeaderCell> */}
                            {/* <HeaderCell>Nhóm VAT</HeaderCell>
                            <HeaderCell>Loại VAT</HeaderCell>
                            <HeaderCell>Thuế VAT(%)</HeaderCell>
                            <HeaderCell>Tiền tính VAT</HeaderCell>
                            <HeaderCell>Tiền VAT</HeaderCell> */}
                            <HeaderCell>Slg dự nhập</HeaderCell>
                            <HeaderCell>Slg đã nhập</HeaderCell>
                            {/* <HeaderCell>Ghi chú</HeaderCell> */}
                            {/* <HeaderCell>NCC chi hậu mãi</HeaderCell>
                            <HeaderCell>Giá bán theo NCC</HeaderCell> */}
                            {/* <HeaderCell>Trạng thái</HeaderCell> */}
                        </HeaderRow>
                        {listDef.length > 0 ?
                            <HeaderRow>
                                <HeaderCell colSpan={3} className={`text-right font-bold bg2Light1`}></HeaderCell>
                                {/* <HeaderCell className={`text-right font-bold bg2Light1`}>{sumC.AmountIncludingVAT}</HeaderCell> */}
                                <HeaderCell className={`text-right font-bold bg2Light1`}>{sumC.Quantity}</HeaderCell>
                                <HeaderCell colSpan={2} className={`text-right font-bold bg2Light1`}></HeaderCell>
                                {/* <HeaderCell className={`text-right font-bold bg2Light1`}>{sumC.Amount}</HeaderCell> */}
                                {/* <HeaderCell colSpan={2} className={`text-right font-bold bg2Light1`}></HeaderCell> */}
                                {/* <HeaderCell className={`text-right font-bold bg2Light1`}>{sumC.LineDiscountAmount}</HeaderCell> */}
                                {/* <HeaderCell colSpan={4} className={`text-right font-bold bg2Light1`}></HeaderCell> */}
                                {/* <HeaderCell className={`text-right font-bold bg2Light1`}>{sumC.VATBaseAmount}</HeaderCell>
                                <HeaderCell className={`text-right font-bold bg2Light1`}>{sumC.VATAmount}</HeaderCell> */}
                                <HeaderCell className={`text-right font-bold bg2Light1`}>{sumC.QtytoReceive}</HeaderCell>
                                <HeaderCell className={`text-right font-bold bg2Light1`}>{sumC.QuantityReceive}</HeaderCell>
                                {/* <HeaderCell className={`text-right font-bold bg2Light1`}></HeaderCell> */}
                                {/* <HeaderCell colSpan={2} className={`text-right font-bold bg2Light1`}></HeaderCell> */}
                            </HeaderRow>
                            : <></>}   
                    </Header>
                    <Body>
                        {listDef &&
                            listDefFilter.map((item, i) => {
                                let cs = '';
                                let DocType = AccessData.IsDBNULL(item.DocumentType, 0);
                                if (DocType === 1) {
                                    cs = "bg-yellow-100";
                                } else if (DocType === 2) {
                                    cs = "bg-orange-200";
                                } else if (DocType === -1) {
                                    cs = "bg-rose-200";
                                }

                                let st = parseInt(initItem.Status);
                                switch (st) {
                                    case 2: cs = "trSt2"; break;
                                    case 3: cs = "trSt3"; break;
                                    case 4: cs = "trSt4"; break;
                                    case 5: cs = "trSt5"; break;
                                    case 104: cs = "trDeleted"; break;
                                    case 100: cs = "trSt100"; break;
                                    default: cs = "";
                                }
                                if (item.RowID === itemSelect.RowID) {
                                    cs = 'trSelect';
                                }
                                
                                let DesType = "";
                                for(let i=0;i<ListDocumentType.length;i++){
                                    if(parseInt(ListDocumentType[i].value)===parseInt(DocType)){
                                        DesType = ListDocumentType[i].label;
                                        break;
                                    }
                                }

                                return (
                                    <Row className={`${cs} `} key={i} onClick={() => { ClickRow(item); }}>
                                        <Cell className={`w-10 min-w-10`}>{i+1}</Cell>
                                        <Cell className={`min-[800px]:w-36 min-[800px]:max-w-36`}>{AccessData.IsDBNULL(item.No, '')}</Cell>
                                        <Cell className={`min-[800px]:w-96 min-[800px]:max-w-96`}>{AccessData.IsDBNULL(item.ItemName, '')}</Cell>
                                        {/* <Cell right className={"bg2Light2 font-bold"}>{AccessData.FormatCurrency(item.AmountIncludingVAT, 2,",")}</Cell> */}
                                        {/* <Cell>{AccessData.IsDBNULL(item.ItemDescription2, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.ItemDurability, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.ItemDescription, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.ItemGroup1, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.ManufactureNSX, '')}</Cell> */}
                                        <Cell right className={`min-[800px]:w-36 min-[800px]:max-w-36 font-bold`}>{AccessData.FormatCurrency(item.Quantity, 2,",")}</Cell>
                                        <Cell className={`min-[800px]:w-36 min-[800px]:max-w-36`}>{AccessData.IsDBNULL(item.UOMName, '')}</Cell>
                                        {/* <Cell>{AccessData.FormatCurrency(item.UnitAverage, 2,",")}</Cell> */}
                                        {/* <Cell right className={"font-bold"}>{AccessData.FormatCurrency(item.UnitCost,2,",")}</Cell>
                                        <Cell right>{AccessData.FormatCurrency(item.Amount, 2,",")}</Cell> */}
                                        <Cell className={`min-[800px]:w-36 min-[800px]:max-w-36`}>{AccessData.IsDBNULL(DesType, '')}</Cell>
                                        {/* <Cell right>{AccessData.FormatCurrency(item.LineDiscountPer,2, ',')}</Cell>
                                        <Cell right>{AccessData.FormatCurrency(item.LineDiscountAmount, 2,",")}</Cell> */}
                                        {/* <Cell>{AccessData.IsDBNULL(item.VATBusPostingGroup, '')}</Cell>
                                        <Cell>{AccessData.IsDBNULL(item.VATProdPostingGroup, '')}</Cell>
                                        <Cell right>{AccessData.FormatCurrency(item.VATPer, 2,",")}</Cell>
                                        <Cell right>{AccessData.FormatCurrency(item.VATBaseAmount, 2,",")}</Cell>
                                        <Cell right>{AccessData.FormatCurrency(item.VATAmount, 2,",")}</Cell> */}
                                        <Cell right className={`min-[800px]:w-36 min-[800px]:max-w-36`}>{AccessData.FormatCurrency(item.QtytoReceive, 2,",")}</Cell>
                                        <Cell right className={`min-[800px]:w-36 min-[800px]:max-w-36`}>{AccessData.FormatCurrency(item.QuantityReceived, 2,",")}</Cell>
                                        {/* <Cell>{AccessData.IsDBNULL(item.Description, '')}</Cell> */}
                                        {/* <Cell>{AccessData.IsDBNULL(item.VendorPurCode, '') +" "+ AccessData.IsDBNULL(item.VendorName, '')}</Cell>
                                        <Cell>{parseInt(item.UseDuplicationList) === 1 ? <IoMdCheckbox className="m-auto" size={16} color='#1c00d4' /> : <></>}</Cell> */}
                                        {/* <Cell>{AccessData.IsDBNULL(item.DesStatus, '')}</Cell> */}
                                    </Row>
                                );
                            })}
                    </Body>
                </Table>
            </div>
            <div className="flex flex-wrap items-center w-screen py-1">
                <div className="flex ml-auto">
                    <Pagination type={0} HandlerPagination={HandlerPagination}
                        listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: Page, }}
                        params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }}
                    />
                </div>
            </div>
            {/* {showModal === true && showNotic === false && loading === false ? (
                <>
                    <div className="modal py-2" id="md1">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)} */}
            {/* {showNotic === true && loading === false ? (
                <>
                    <div className="modal" id="md2">
                        <div className="modaldiv2">
                            {ReturnNotic()}
                        </div>
                    </div>
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)} */}
            {loading === true ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </>
    )

}

export default PurchaseOrderLine4Receive;