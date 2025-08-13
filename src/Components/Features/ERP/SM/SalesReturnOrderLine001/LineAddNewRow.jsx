import InputContainer from "../../../../Container/InputContainer";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import {
    strSQLWorkTypeCode,
    strSQLUnitofMeasure,
    strSQLDocumentType,
} from "../../../../../SQLQueries/ERP/SM/SalesReturnOrderLine001Queries";

import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import RowInput from "../../../../Views/RowInput/RowInput";
import { FaPlus } from "react-icons/fa";



function LineAddNewRow({ ResetValueColumn, GetListItem,ListItem, Page, docNo, parentRow, }) {
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();

    const {
        id: idsql,
        pw: pwsql,
        UserID: userID,
        ResponsibilityCenter: resOrder,
        SourceCode: srcOrder,
        Location: locaOrder,

    } = location.state.params.tb[0];

    const initSalesReturnOrderLine001 = {
        DocumentType: 0,
        DocumentNo: parentRow.No,
        LineNo: 0,
        No: '', //lk
        PurchasingCode: "",
        UnitofMeasure: '', //lk
        Quantity: 0,
        AmountIncludingVAT: 0,
        ItemName: '',
        QuantityBase: 0,
        UnitPrice: 0,
        UnitPriceLCY: 0,
        UnitCost: 0,
        UnitCostLCY: 0,
        ServiceOrderNo: '',
        Description2: '',
        LotNo: '', //lk
        ExpirationDate: moment(new Date()).format("YYYY-MM-DD"),
        TransactionType: '',
        Amount: 0,
        AmountLCY: 0,
        LineDiscountPer: 0,
        LineDiscountAmount: 0,
        VATBusPostingGroup: '', //lk 
        VATProdPostingGroup: '', //lk
        VATBaseAmount: 0,
        VATAmount: 0,
        VATPer: 0,
        WorkTypeCode: '',
        Description3: '',
        QuantityShipped: 0,
        ShipmentDate: moment(new Date()).format("yyyy-MM-DD"),
        LocationCode: '',
        QtyperUnitofMeasure: 1,
        QtytoShip: 0,
        Status: 0 //lk
    }

    const [SalesReturnOrderLine001, setSalesReturnOrderLine001] = useState(initSalesReturnOrderLine001);
    const HandlerRowInputChange = async (value, type, item) => {
        if (type === 2) {
            await handleSelect("No", value, item);
        }
    }


    const handleChange = (e) => {
        const { name, value } = e.target;
        // let pd = moment(parentRow.PostingDate).format('yyyy-MM-DD');
        // let scno = AccessData.IsDBNULL(parentRow.SelltoCustomerNo,"");
        // let scp = AccessData.IsDBNULL(parentRow.SourceCode,"");
        // let rpp = AccessData.IsDBNULL(parentRow.ResponsibilityCenter,"");
        // let cpg = AccessData.IsDBNULL(parentRow.CustomerPriceGroup,"");
        let currencyFactor = parseFloat(AccessData.IsDBNULL(parentRow.CurrencyFactor, 0));
        if (name === "Quantity") {
            let q = parseFloat(value);
            // let qb = parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.QuantityBase, 0));
            // if (q > qb || qb < 0) {
            //     setNotic({
            //         result: "error",
            //         message: `Số lượng nhập vào đã vượt số lượng tồn kho khả dụng ${q} > ${qb}!\r\n`
            //     });
            //     setLoading(false);
            //     return;
            // }
            let Amount = 0;
            let AmountLCY = 0;
            let LineDiscountAmount = 0;
            let VATBaseAmount = 0;
            let VATAmount = 0;
            let UnitPrice = parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.UnitPrice, 0));
            let UnitPriceLCY = parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.UnitPriceLCY, 0));
            let AmountIncludingVAT = 0;
            Amount = q * UnitPrice;
            AmountLCY = q * UnitPriceLCY;
            LineDiscountAmount = Amount * (parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.LineDiscountPer, 0)) / 100);
            VATBaseAmount = (Amount - LineDiscountAmount) * currencyFactor;
            VATAmount = VATBaseAmount * (parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.VATPer, 0)) / 100);
            AmountIncludingVAT = VATBaseAmount + VATAmount;
            setSalesReturnOrderLine001((pre) => ({
                ...pre,
                [name]: q,
                ["QtytoShip"]: q,
                ["Amount"]: Amount,
                ["AmountLCY"]: AmountLCY,
                ["LineDiscountAmount"]: LineDiscountAmount,
                ["VATBaseAmount"]: VATBaseAmount,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT
            }));
        }
        else if (name === "VATPer") {
            let vp = parseFloat(value);
            let VATBaseAmount = 0;
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            VATBaseAmount = parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.VATBaseAmount, 0));
            VATAmount = VATBaseAmount * (vp / 100);
            AmountIncludingVAT = VATBaseAmount + VATAmount;
            setSalesReturnOrderLine001((pre) => ({
                ...pre,
                [name]: vp,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT
            }));
        }
        else {
            setSalesReturnOrderLine001((pre) => ({
                ...pre,
                [name]: value,
            }));
        }
    };
    const handleSelect = async (name, value, item) => {
        // let pd = moment(parentRow.PostingDate).format('yyyy-MM-DD');
        // let scno = AccessData.IsDBNULL(parentRow.SelltoCustomerNo, "");
        // let scp = AccessData.IsDBNULL(parentRow.SourceCode, "");
        // let rpp = AccessData.IsDBNULL(parentRow.ResponsibilityCenter, "");
        // let cpg = AccessData.IsDBNULL(parentRow.CustomerPriceGroup, "");
        let currencyFactor = parseFloat(AccessData.IsDBNULL(parentRow.CurrencyFactor, 0));
        if (name === "No") {
            //setSalesReturnOrderLine001(initSalesReturnOrderLine001);
            // let UnitPrice = 0;
            // let UnitCost = 0;
            // let UnitPriceLCY = 0;
            // let UnitCostLCY = 0;
            // let DocumentType = 0;
            // let uom = "";
            // let qtyper = 0;
            // let ItemName = "";
            // let ServiceOrderNo = "";
            // let QuantityBase = 0;
            // let ino = AccessData.IsDBNULL(value, "");
            // let VATProdPostingGroup = "";
            // let VATBusPostingGroup = "";//VATPer
            // let VATPer = 0;
            if (item) {
                let t = item.item;
                setSalesReturnOrderLine001(t);
                // if (AccessData.IsDBNULL(t.Nonstock, 0) === 1) {
                //     DocumentType = 2;
                // }
                // else {
                //     let g = await AccessData.ReturnSQLTableQuantityInOrder(idsql, pwsql, 0, "", "", ino, "", rpp, scp, "-1", "-1", "", 0, 0, "", 0);
                //     if (g) {
                //         let list = g.value[0];
                //         if (list && list.length > 0) {
                //             let stock = parseFloat(AccessData.IsDBNULL(list[0].Stock, 0));
                //             let OrderQuantity = parseFloat(AccessData.IsDBNULL(list[0].OrderQuantity, 0));
                //             QuantityBase = stock - OrderQuantity;
                //         }
                //     }
                // }
                // VATProdPostingGroup = AccessData.IsDBNULL(t.VATProdPostingGroup, "");
                // VATBusPostingGroup = AccessData.IsDBNULL(t.VATBusPostingGroup, "");
                // VATPer = AccessData.IsDBNULL(t.VATPer, 0);
                // UnitPrice = AccessData.IsDBNULL(t.UnitPrice, 0);
                // UnitCost = AccessData.IsDBNULL(t.UnitCost, 0);
                // UnitPriceLCY = UnitPrice * currencyFactor;
                // UnitCostLCY = UnitCost;
                // uom = AccessData.IsDBNULL(t.SalesUnitofMeasure, "");
                // qtyper = AccessData.IsDBNULL(t.SalesQtyper, 1);
                // QuantityBase = QuantityBase / qtyper;
                // ItemName = AccessData.IsDBNULL(t.Description, "");
                // if (DocumentType === 0) {
                //     let h = await AccessData.GetListCampaign(idsql, pwsql, scp, rpp, scno, pd, ino, 1);
                //     if (h) {
                //         ServiceOrderNo = AccessData.IsDBNULL(h.value[0], "");
                //     }
                //     let osp = ` AND s.[Item No_]=N'${ino}' `;
                //     let k = await AccessData.GetListSalesPriceItem(idsql, pwsql, osp, 1, pd, cpg, scno, scp, rpp, uom, "");
                //     if (k) {
                //         UnitPrice = parseFloat(AccessData.IsDBNULL(k.value[0], 0));
                //         UnitPriceLCY = UnitPrice * currencyFactor;
                //     } else {
                //         UnitPrice = 0;
                //         UnitPriceLCY = UnitPrice * currencyFactor;
                //     }
                // }
            }
            // if (UnitPrice <= 0) {
            //     setNotic({
            //         result: "warning",
            //         message: `Chưa cài đặt giá bán cho mã hàng hóa ${ino}\r\n`
            //     });
            // }
            // setSalesReturnOrderLine001((prev) => ({
            //     ...prev,
            //     [name]: value,
            //     ["ItemName"]: ItemName,
            //     ["QuantityBase"]: QuantityBase,
            //     ["ServiceOrderNo"]: ServiceOrderNo,
            //     ["DocumentType"]: DocumentType,
            //     ["UnitPrice"]: UnitPrice,
            //     ["UnitPriceLCY"]: UnitPriceLCY,
            //     ["UnitCost"]: UnitCost,
            //     ["UnitCostLCY"]: UnitCostLCY,
            //     ["QtyperUnitofMeasure"]: qtyper,
            //     ["UnitofMeasure"]: uom,
            //     ["VATBusPostingGroup"]: VATBusPostingGroup,
            //     ["VATProdPostingGroup"]: VATProdPostingGroup,
            //     ["VATPer"]: VATPer,
            // }));
        }
        else if (name === "UnitofMeasure") {
            let qtyper = 0;
            let uom = AccessData.IsDBNULL(value, "");
            let dt = SalesReturnOrderLine001.DocumentType;
            let UnitPrice = 0;
            let UnitPriceLCY = 0;
            let Amount = 0;
            let AmountLCY = 0;
            let LineDiscountAmount = 0;
            let VATBaseAmount = 0;
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            let ino = AccessData.IsDBNULL(SalesReturnOrderLine001.No, "");
            let QuantityBase = 0;
            if (item) {
                let t = item.item;
                qtyper = parseFloat(AccessData.IsDBNULL(t.QtyperUnitofMeasure, 0));
            }
            if (dt === 0) {
                // if (uom !== SalesReturnOrderLine001.UnitofMeasure) {
                //     let osp = ` AND s.[Item No_]=N'${ino}' `;
                //     let k = await AccessData.GetListSalesPriceItem(idsql, pwsql, osp, 1, pd, cpg, scno, scp, rpp, uom, "");
                //     if (k) {
                //         UnitPrice = parseFloat(AccessData.IsDBNULL(k.value[0], 0));
                //         UnitPriceLCY = UnitPrice * currencyFactor;
                //     } else {
                //         UnitPrice = 0;
                //         UnitPriceLCY = UnitPrice * currencyFactor;
                //     }
                // }
                // if (UnitPrice <= 0) {
                //     setNotic({
                //     result: "warning",
                //     message: `Chưa cài đặt giá bán cho mã hàng hóa ${ino}\r\n`
                // });
                // }
                Amount = parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.Quantity, 0)) * UnitPrice;
                AmountLCY = parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.Quantity, 0)) * UnitPriceLCY;
                LineDiscountAmount = Amount * (parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.LineDiscountPer, 0)) / 100);
                VATBaseAmount = (Amount - LineDiscountAmount) * currencyFactor;
                VATAmount = VATBaseAmount * (parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.VATPer, 0)) / 100);
                AmountIncludingVAT = VATBaseAmount + VATAmount;
                QuantityBase = (parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.QuantityBase, 0)) * parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.QtyperUnitofMeasure, 0))) / qtyper;;
            }
            setSalesReturnOrderLine001((prev) => ({
                ...prev,
                [name]: uom,
                ["UnitPrice"]: UnitPrice,
                ["QuantityBase"]: QuantityBase,
                ["UnitPriceLCY"]: UnitPriceLCY,
                ["QtyperUnitofMeasure"]: qtyper,
                ["Amount"]: Amount,
                ["AmountLCY"]: AmountLCY,
                ["LineDiscountAmount"]: LineDiscountAmount,
                ["VATBaseAmount"]: VATBaseAmount,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT
            }));
        }
        else if (name === "DocumentType") {
            let dt = parseInt(AccessData.IsDBNULL(value, 0));
            let Amount = 0;
            let AmountLCY = 0;
            let LineDiscount = 0;
            let LineDiscountAmount = 0;
            let VATBaseAmount = 0;
            let VATAmount = 0;
            let UnitPrice = 0;
            let UnitPriceLCY = 0;
            let AmountIncludingVAT = 0;
            let ServiceOrderNo = "";
            // if(dt===0){//Bán
            //     UnitPrice = 0;
            //     UnitPriceLCY = 0;
            //     Amount = parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.Quantity,0)) * UnitPrice;
            //     AmountLCY = parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.Quantity,0)) * UnitPriceLCY;
            //     LineDiscountAmount = Amount * (parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.LineDiscountPer,0))/100);
            //     VATBaseAmount = (Amount - LineDiscountAmount) * currencyFactor;
            //     VATAmount = VATBaseAmount * (parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.VATPer,0))/100);
            //     AmountIncludingVAT = VATBaseAmount + VATAmount;
            // }else 
            if (dt === 3) {//Cho tặng
                Amount = 0;
                AmountLCY = 0;
                LineDiscount = 0;
                LineDiscountAmount = 0;
                VATBaseAmount = 0;
                VATAmount = 0;
                UnitPrice = 0;
                UnitPriceLCY = 0;
                AmountIncludingVAT = 0;
                ServiceOrderNo = "";
            } else if (dt !== 0) {
                dt = parseInt(AccessData.IsDBNULL(SalesReturnOrderLine001.DocumentType, 0));
                setNotic({
                    result: "error",
                    message: `Không thể thay đổi loại bán khác ngoài: SP bán và SP cho tặng!`
                });
            }
            setSalesReturnOrderLine001((prev) => ({
                ...prev,
                ["ServiceOrderNo"]: ServiceOrderNo,
                ["DocumentType"]: dt,
                ["UnitPrice"]: UnitPrice,
                ["UnitPriceLCY"]: UnitPriceLCY,
                ["Amount"]: Amount,
                ["AmountLCY"]: AmountLCY,
                ["LineDiscountPer"]: LineDiscount,
                ["LineDiscountAmount"]: LineDiscountAmount,
                ["VATBaseAmount"]: VATBaseAmount,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT
            }));
        }
        else if (name === "ServiceOrderNo") {
            if (SalesReturnOrderLine001.DocumentType === 0) {
                setSalesReturnOrderLine001((prev) => ({
                    ...prev,
                    [name]: value,
                    ["Description2"]: value,
                }));
            }
        }
        else if (name === "VATBusPostingGroup") {
            let v = AccessData.IsDBNULL(value, "");
            let p = await AccessData.GetVATPostingSetup(idsql, pwsql, v, AccessData.IsDBNULL(SalesReturnOrderLine001.VATProdPostingGroup, ""));
            let vp = 0;
            if (p) {
                let t = p.value[0];
                vp = parseFloat(AccessData.IsDBNULL(t[0].VATPer, 0));
            }
            let VATBaseAmount = parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.VATBaseAmount, 0));
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            VATAmount = VATBaseAmount * vp / 100;
            AmountIncludingVAT = VATBaseAmount + VATAmount;
            setSalesReturnOrderLine001((pre) => ({
                ...pre,
                [name]: v,
                ["VATPer"]: vp,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT,
            }));
        }
        else if (name === "VATProdPostingGroup") {
            let v = AccessData.IsDBNULL(value, "");
            let p = await AccessData.GetVATPostingSetup(idsql, pwsql, AccessData.IsDBNULL(SalesReturnOrderLine001.VATBusPostingGroup, ""), v);
            let vp = 0;
            if (p) {
                let t = p.value[0];
                vp = parseFloat(AccessData.IsDBNULL(t[0].VATPer, 0));
            }
            let VATBaseAmount = parseFloat(AccessData.IsDBNULL(SalesReturnOrderLine001.VATBaseAmount, 0));
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            VATAmount = VATBaseAmount * vp / 100;
            AmountIncludingVAT = VATBaseAmount + VATAmount;
            setSalesReturnOrderLine001((pre) => ({
                ...pre,
                [name]: v,
                ["VATPer"]: vp,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT,
            }));
        }
        else {
            setSalesReturnOrderLine001((prev) => ({
                ...prev,
                [name]: value,
            }));
        }




    };

    const handleClear = async () => {
        setSalesReturnOrderLine001(initSalesReturnOrderLine001);
    };

    const [ListItem2, setListItem2] = useState([]);
    const GetListItem2 = async () => {
        setLoading(true);
        let strSQL ='';
        if (parseInt(parentRow.AppliestoDocType) === 0) {
            strSQL = `SELECT a.[No_] No,
            a.[Amount Including VAT] AmountIncludingVAT,
            a.[Quantity] Quantity,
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
            ,a.[Qty_ to Invoice] QtytoInvoice    
            ,a.[Job No_] [JobNo]   
            ,a.[Variant Code] VariantCode
            ,a.[Responsibility Center] ResponsibilityCenter
            ,a.[Sell-to Customer No_] SelltoCustomerNo
            ,a.[Type] Type
            ,a.[Posting Group] PostingGroup
            ,a.[Shipment Date] ShipmentDate
            ,a.[Description] Description
            ,a.[Outstanding Quantity] OutstandingQuantity
            ,a.[Allow Invoice Disc_] AllowInvoiceDisc
            ,a.[Gross Weight] GrossWeight
            ,a.[Net Weight] NetWeight
            ,a.[Units per Parcel] UnitsperParcel
            ,a.[Unit Volume] UnitVolume
            ,a.[Appl_-to Item Entry] AppltoItemEntry
            ,a.[Customer Price Group] CustomerPriceGroup
            ,a.[Appl_-to Job Entry] AppltoJobEntry
            ,a.[Phase Code] PhaseCode
            ,a.[Task Code] TaskCode
            ,a.[Step Code] StepCode
            ,a.[Job Applies-to ID] JobAppliestoID
            ,a.[Apply and Close (Job)] ApplyandCloseJob
            ,a.[Outstanding Amount] OutstandingAmount
            ,a.[Qty_ Shipped Not Invoiced] QtyShippedNotInvoiced
            ,a.[Shipped Not Invoiced] ShippedNotInvoiced
            ,a.[Quantity Invoiced] QuantityInvoiced
            ,a.[Shipment No_] ShipmentNo
            ,a.[Shipment Line No_] ShipmentLineNo
            ,a.[Profit %] ProfitPer
            ,a.[Bill-to Customer No_] BilltoCustomerNo
            ,a.[Inv_ Discount Amount] InvDiscountAmount
            ,a.[Purchase Order No_] PurchaseOrderNo
            ,a.[Purch_ Order Line No_] PurchOrderLineNo
            ,a.[Drop Shipment] DropShipment
            ,a.[Gen_ Bus_ Posting Group] GenBusPostingGroup
            ,a.[Gen_ Prod_ Posting Group] GenProdPostingGroup
            ,a.[VAT Calculation Type] VATCalculationType
            ,a.[Transport Method] TransportMethod
            ,a.[Attached to Line No_] AttachedtoLineNo
            ,a.[Exit Point] ExitPoint
            ,a.[Area] Area
            ,a.[Transaction Specification] TransactionSpecification
            ,a.[Tax Area Code] TaxAreaCode
            ,a.[Tax Liable] TaxLiable
            ,a.[Tax Group Code] TaxGroupCode
            ,a.[Currency Code] CurrencyCode
            ,a.[Outstanding Amount (LCY)] OutstandingAmountLCY
            ,a.[Shipped Not Invoiced (LCY)] ShippedNotInvoicedLCY
            ,a.[Reserve] Reserve
            ,a.[Blanket Order No_] BlanketOrderNo
            ,a.[Blanket Order Line No_] BlanketOrderLineNo
            ,a.[Line Amount] LineAmount
            ,a.[Inv_ Disc_ Amount to Invoice] InvDiscAmounttoInvoice
            ,a.[VAT Identifier] VATIdentifier
            ,a.[IC Partner Ref_ Type] ICPartnerRefType
            ,a.[IC Partner Reference] ICPartnerReference
            ,a.[Amount (LCY)] AmountLCY
            ,a.[Quantity 1] Quantity1
            ,a.[Quantity 2] Quantity2
            ,a.[Quantity 3] Quantity3 
            ,a.[Planned] Planned
            ,a.[Unit of Measure Code] UnitofMeasureCode
            ,a.[Outstanding Qty_ (Base)] OutstandingQtyBase
            ,a.[Qty_ to Invoice (Base)] QtytoInvoiceBase
            ,a.[Qty_ to Ship (Base)] QtytoShipBase
            ,a.[Qty_ Shipped Not Invd_ (Base)] QtyShippedNotInvdBase
            ,a.[Qty_ Shipped (Base)] QtyShippedBase
            ,a.[Qty_ Invoiced (Base)] QtyInvoicedBase
            ,a.[FA Posting Date] FAPostingDate
            ,a.[Depreciation Book Code] DepreciationBookCode
            ,a.[Depr_ until FA Posting Date] DepruntilFAPostingDate
            ,a.[Duplicate in Depreciation Book] DuplicateinDepreciationBook
            ,a.[Use Duplication List] UseDuplicationList
            ,a.[Out-of-Stock Substitution] OutofStockSubstitution
            ,a.[Originally Ordered No_] OriginallyOrderedNo
            ,a.[Originally Ordered Var_ Code] OriginallyOrderedVarCode
            ,a.[Cross-Reference No_] CrossReferenceNo
            ,a.[Unit of Measure (Cross Ref_)] UnitofMeasureCrossRef
            ,a.[Cross-Reference Type] CrossReferenceType
            ,a.[Cross-Reference Type No_] CrossReferenceTypeNo
            ,a.[Item Category Code] ItemCategoryCode
            ,a.[Nonstock] Nonstock
            ,a.[Product Group Code] ProductGroupCode
            ,a.[Special Order] SpecialOrder
            ,a.[Special Order Purchase No_] SpecialOrderPurchaseNo
            ,a.[Special Order Purch_ Line No_] SpecialOrderPurchLineNo
            ,a.[Completely Shipped] CompletelyShipped
            ,a.[Requested Delivery Date] RequestedDeliveryDate
            ,a.[Promised Delivery Date] PromisedDeliveryDate
            ,a.[Shipping Time] ShippingTime
            ,a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime
            ,a.[Planned Delivery Date] PlannedDeliveryDate
            ,a.[Planned Shipment Date] PlannedShipmentDate
            ,a.[Shipping Agent Code] ShippingAgentCode
            ,a.[Shipping Agent Service Code] ShippingAgentServiceCode
            ,a.[Allow Item Charge Assignment] AllowItemChargeAssignment
            ,a.[Return Qty_ to Receive] ReturnQtytoReceive
            ,a.[Return Qty_ to Receive (Base)] ReturnQtytoReceiveBase
            ,a.[Return Qty_ Rcd_ Not Invd_] ReturnQtyRcdNotInvd
            ,a.[Ret_ Qty_ Rcd_ Not Invd_(Base)] RetQtyRcdNotInvdBase
            ,a.[Return Rcd_ Not Invd_] ReturnRcdNotInvd
            ,a.[Return Rcd_ Not Invd_ (LCY)] ReturnRcdNotInvdLCY
            ,a.[Return Qty_ Received] ReturnQtyReceived
            ,a.[Return Qty_ Received (Base)] ReturnQtyReceivedBase
            ,a.[Appl_-from Item Entry] ApplfromItemEntry
            ,a.[Service Contract No_] ServiceContractNo
            ,a.[Service Item No_] ServiceItemNo
            ,a.[Appl_-to Service Entry] AppltoServiceEntry
            ,a.[Service Item Line No_] ServiceItemLineNo
            ,a.[Serv_ Price Adjmt_ Gr_ Code] ServPriceAdjmtGrCode
            ,a.[BOM Item No_] BOMItemNo
            ,a.[Return Receipt No_] ReturnReceiptNo
            ,a.[Return Receipt Line No_] ReturnReceiptLineNo
            ,a.[Return Reason Code] ReturnReasonCode
            ,a.[Allow Line Disc_] AllowLineDisc
            ,a.[Customer Disc_ Group] CustomerDiscGroup
            ,a.[SalesPerson Code] SalesPersonCode
            ,a.[Bin Code] BinCode
            ,a.[Experiment No_] ExperimentNo
            ,a.[Usage %] UsagePer
            ,a.[Campaign No_] CampaignNo
            ,a.[Customer Quote No_] CustomerQuoteNo
            ,a.[Sale off hold] Saleoffhold
            ,a.[Sale off percent] Saleoffpercent
            ,a.[Unit Price (Base)] UnitPriceBase
            ,a.[No_ 2] No2
            ,a.[ABC] ABC
            ,a.[Commission %] CommissionPer
            ,a.[Payment No_] PaymentNo
            ,a.[Duration] Duration
            ,a.[Attachment No_] AttachmentNo
            ,a.[Difficulty Level] DifficultyLevel
            ,a.[Score] Score
            ,a.[Reason Code] ReasonCode
            ,a.[Custom No_] CustomNo
            ,a.[Custom Date] CustomDate
            ,a.[Free of Purchase Account] FreeofPurchaseAccount
            ,a.[No_ 3] No3
            ,a.[Recipient No_] RecipientNo
            ,a.[Scrap Percent] ScrapPercent
            ,a.[Stock Calculation Type] StockCalculationType
            ,a.[Tolerance %] TolerancePer
            ,a.[Customer Destination] CustomerDestination
            ,a.[Date of Manuf_ Finish] DateofManufFinish
            ,a.[Item Specification] ItemSpecification
            ,a.[Item Type] ItemType
            ,a.[Design No_] DesignNo
            ,a.[Indirect Cost %] IndirectCostPer
            ,a.[Batch No_] BatchNo
            ,a.[Roll Length] RollLength
            ,a.[Item Name] ItemName2
            ,a.[Order Line No_] OrderLineNo
            ,a.[Date of Manufacture] DateofManufacture
            ,i.[Name] FFItemName
            FROM [Sales Invoice Line] a 
            LEFT JOIN [Item] i ON a.[No_]=i.[No_]
            WHERE a.[Document No_]=N'${parentRow.AppliestoDocNo}'
            ORDER BY a.[RowID];`;
        }
        else if (parseInt(parentRow.AppliestoDocType) === 1) {
            strSQL = `SELECT a.[No_] No,
                        a.[Amount Including VAT] AmountIncludingVAT,
                        a.[Quantity] Quantity,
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
                        ,a.[Qty_ to Invoice] QtytoInvoice    
                        ,a.[Job No_] [JobNo]   
                        ,a.[Variant Code] VariantCode
                        ,a.[Responsibility Center] ResponsibilityCenter
                        ,a.[Sell-to Customer No_] SelltoCustomerNo
                        ,a.[Type] Type
                        ,a.[Posting Group] PostingGroup
                        ,a.[Shipment Date] ShipmentDate
                        ,a.[Description] Description
                        ,a.[Outstanding Quantity] OutstandingQuantity
                        ,a.[Allow Invoice Disc_] AllowInvoiceDisc
                        ,a.[Gross Weight] GrossWeight
                        ,a.[Net Weight] NetWeight
                        ,a.[Units per Parcel] UnitsperParcel
                        ,a.[Unit Volume] UnitVolume
                        ,a.[Appl_-to Item Entry] AppltoItemEntry
                        ,a.[Customer Price Group] CustomerPriceGroup
                        ,a.[Appl_-to Job Entry] AppltoJobEntry
                        ,a.[Phase Code] PhaseCode
                        ,a.[Task Code] TaskCode
                        ,a.[Step Code] StepCode
                        ,a.[Job Applies-to ID] JobAppliestoID
                        ,a.[Apply and Close (Job)] ApplyandCloseJob
                        ,a.[Outstanding Amount] OutstandingAmount
                        ,a.[Qty_ Shipped Not Invoiced] QtyShippedNotInvoiced
                        ,a.[Shipped Not Invoiced] ShippedNotInvoiced
                        ,a.[Quantity Invoiced] QuantityInvoiced
                        ,a.[Shipment No_] ShipmentNo
                        ,a.[Shipment Line No_] ShipmentLineNo
                        ,a.[Profit %] ProfitPer
                        ,a.[Bill-to Customer No_] BilltoCustomerNo
                        ,a.[Inv_ Discount Amount] InvDiscountAmount
                        ,a.[Purchase Order No_] PurchaseOrderNo
                        ,a.[Purch_ Order Line No_] PurchOrderLineNo
                        ,a.[Drop Shipment] DropShipment
                        ,a.[Gen_ Bus_ Posting Group] GenBusPostingGroup
                        ,a.[Gen_ Prod_ Posting Group] GenProdPostingGroup
                        ,a.[VAT Calculation Type] VATCalculationType
                        ,a.[Transport Method] TransportMethod
                        ,a.[Attached to Line No_] AttachedtoLineNo
                        ,a.[Exit Point] ExitPoint
                        ,a.[Area] Area
                        ,a.[Transaction Specification] TransactionSpecification
                        ,a.[Tax Area Code] TaxAreaCode
                        ,a.[Tax Liable] TaxLiable
                        ,a.[Tax Group Code] TaxGroupCode
                        ,a.[Currency Code] CurrencyCode
                        ,a.[Outstanding Amount (LCY)] OutstandingAmountLCY
                        ,a.[Shipped Not Invoiced (LCY)] ShippedNotInvoicedLCY
                        ,a.[Reserve] Reserve
                        ,a.[Blanket Order No_] BlanketOrderNo
                        ,a.[Blanket Order Line No_] BlanketOrderLineNo
                        ,a.[Line Amount] LineAmount
                        ,a.[Inv_ Disc_ Amount to Invoice] InvDiscAmounttoInvoice
                        ,a.[VAT Identifier] VATIdentifier
                        ,a.[IC Partner Ref_ Type] ICPartnerRefType
                        ,a.[IC Partner Reference] ICPartnerReference
                        ,a.[Amount (LCY)] AmountLCY
                        ,a.[Quantity 1] Quantity1
                        ,a.[Quantity 2] Quantity2
                        ,a.[Quantity 3] Quantity3 
                        ,a.[Planned] Planned
                        ,a.[Unit of Measure Code] UnitofMeasureCode
                        ,a.[Outstanding Qty_ (Base)] OutstandingQtyBase
                        ,a.[Qty_ to Invoice (Base)] QtytoInvoiceBase
                        ,a.[Qty_ to Ship (Base)] QtytoShipBase
                        ,a.[Qty_ Shipped Not Invd_ (Base)] QtyShippedNotInvdBase
                        ,a.[Qty_ Shipped (Base)] QtyShippedBase
                        ,a.[Qty_ Invoiced (Base)] QtyInvoicedBase
                        ,a.[FA Posting Date] FAPostingDate
                        ,a.[Depreciation Book Code] DepreciationBookCode
                        ,a.[Depr_ until FA Posting Date] DepruntilFAPostingDate
                        ,a.[Duplicate in Depreciation Book] DuplicateinDepreciationBook
                        ,a.[Use Duplication List] UseDuplicationList
                        ,a.[Out-of-Stock Substitution] OutofStockSubstitution
                        ,a.[Originally Ordered No_] OriginallyOrderedNo
                        ,a.[Originally Ordered Var_ Code] OriginallyOrderedVarCode
                        ,a.[Cross-Reference No_] CrossReferenceNo
                        ,a.[Unit of Measure (Cross Ref_)] UnitofMeasureCrossRef
                        ,a.[Cross-Reference Type] CrossReferenceType
                        ,a.[Cross-Reference Type No_] CrossReferenceTypeNo
                        ,a.[Item Category Code] ItemCategoryCode
                        ,a.[Nonstock] Nonstock
                        ,a.[Product Group Code] ProductGroupCode
                        ,a.[Special Order] SpecialOrder
                        ,a.[Special Order Purchase No_] SpecialOrderPurchaseNo
                        ,a.[Special Order Purch_ Line No_] SpecialOrderPurchLineNo
                        ,a.[Completely Shipped] CompletelyShipped
                        ,a.[Requested Delivery Date] RequestedDeliveryDate
                        ,a.[Promised Delivery Date] PromisedDeliveryDate
                        ,a.[Shipping Time] ShippingTime
                        ,a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime
                        ,a.[Planned Delivery Date] PlannedDeliveryDate
                        ,a.[Planned Shipment Date] PlannedShipmentDate
                        ,a.[Shipping Agent Code] ShippingAgentCode
                        ,a.[Shipping Agent Service Code] ShippingAgentServiceCode
                        ,a.[Allow Item Charge Assignment] AllowItemChargeAssignment
                        ,a.[Return Qty_ to Receive] ReturnQtytoReceive
                        ,a.[Return Qty_ to Receive (Base)] ReturnQtytoReceiveBase
                        ,a.[Return Qty_ Rcd_ Not Invd_] ReturnQtyRcdNotInvd
                        ,a.[Ret_ Qty_ Rcd_ Not Invd_(Base)] RetQtyRcdNotInvdBase
                        ,a.[Return Rcd_ Not Invd_] ReturnRcdNotInvd
                        ,a.[Return Rcd_ Not Invd_ (LCY)] ReturnRcdNotInvdLCY
                        ,a.[Return Qty_ Received] ReturnQtyReceived
                        ,a.[Return Qty_ Received (Base)] ReturnQtyReceivedBase
                        ,a.[Appl_-from Item Entry] ApplfromItemEntry
                        ,a.[Service Contract No_] ServiceContractNo
                        ,a.[Service Item No_] ServiceItemNo
                        ,a.[Appl_-to Service Entry] AppltoServiceEntry
                        ,a.[Service Item Line No_] ServiceItemLineNo
                        ,a.[Serv_ Price Adjmt_ Gr_ Code] ServPriceAdjmtGrCode
                        ,a.[BOM Item No_] BOMItemNo
                        ,a.[Return Receipt No_] ReturnReceiptNo
                        ,a.[Return Receipt Line No_] ReturnReceiptLineNo
                        ,a.[Return Reason Code] ReturnReasonCode
                        ,a.[Allow Line Disc_] AllowLineDisc
                        ,a.[Customer Disc_ Group] CustomerDiscGroup
                        ,a.[SalesPerson Code] SalesPersonCode
                        ,a.[Bin Code] BinCode
                        ,a.[Experiment No_] ExperimentNo
                        ,a.[Usage %] UsagePer
                        ,a.[Campaign No_] CampaignNo
                        ,a.[Customer Quote No_] CustomerQuoteNo
                        ,a.[Sale off hold] Saleoffhold
                        ,a.[Sale off percent] Saleoffpercent
                        ,a.[Unit Price (Base)] UnitPriceBase
                        ,a.[No_ 2] No2
                        ,a.[ABC] ABC
                        ,a.[Commission %] CommissionPer
                        ,a.[Payment No_] PaymentNo
                        ,a.[Duration] Duration
                        ,a.[Attachment No_] AttachmentNo
                        ,a.[Difficulty Level] DifficultyLevel
                        ,a.[Score] Score
                        ,a.[Reason Code] ReasonCode
                        ,a.[Custom No_] CustomNo
                        ,a.[Custom Date] CustomDate
                        ,a.[Free of Purchase Account] FreeofPurchaseAccount
                        ,a.[No_ 3] No3
                        ,a.[Recipient No_] RecipientNo
                        ,a.[Scrap Percent] ScrapPercent
                        ,a.[Stock Calculation Type] StockCalculationType
                        ,a.[Tolerance %] TolerancePer
                        ,a.[Customer Destination] CustomerDestination
                        ,a.[Date of Manuf_ Finish] DateofManufFinish
                        ,a.[Item Specification] ItemSpecification
                        ,a.[Item Type] ItemType
                        ,a.[Design No_] DesignNo
                        ,a.[Indirect Cost %] IndirectCostPer
                        ,a.[Batch No_] BatchNo
                        ,a.[Roll Length] RollLength
                        ,a.[Item Name] ItemName2
                        ,a.[Order Line No_] OrderLineNo
                        ,a.[Date of Manufacture] DateofManufacture
                        ,i.[Name] FFItemName
                        FROM [Sales Retail Line Posted] a 
                        LEFT JOIN [Item] i ON a.[No_]=i.[No_]
                        WHERE a.[Document No_]=N'${parentRow.AppliestoDocNo}'
                        ORDER BY a.[RowID];`;
        }
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let newdt2 = list.map((item) => ({
                    label: item.No + " " + item.FFItemName,
                    value: item.No,
                    item: item
                }));
                setListItem2(newdt2);
            }
        }
        setLoading(false);
    }
    const LoadData = async () => {
        setSalesReturnOrderLine001(initSalesReturnOrderLine001);
        await GetListItem2();
    }

    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if(SalesReturnOrderLine001.RowID < 1 || SalesReturnOrderLine001.No==="" || SalesReturnOrderLine001.DocumentNo===""){
            result = 'error';
            message = 'Chưa chọn hàng hóa cần thêm';
        }
        else if (AccessData.IsDBNULL(SalesReturnOrderLine001.Quantity,0) <= 0 && AccessData.IsDBNULL(SalesReturnOrderLine001.DocumentType,0) !==2) {
            result = 'error';
            message = "Bạn chưa chọn số lượng !!!.\r\n";
        }
        else if (AccessData.IsDBNULL(SalesReturnOrderLine001.UnitofMeasure,"") === '' ||AccessData.IsDBNULL(SalesReturnOrderLine001.QtyperUnitofMeasure,0) <= 0) {
            result = 'error';
            message = "Bạn chưa chọn đơn vị tính hoặc chưa khai báo quy đổi đơn vị tính !!!.\r\n";
        }
        else if (AccessData.IsDBNULL(SalesReturnOrderLine001.DocumentType,0) ===0) {
            if (AccessData.IsDBNULL(SalesReturnOrderLine001.UnitPrice,0) <=0 || AccessData.IsDBNULL(SalesReturnOrderLine001.Amount,0) <=0) {
                result = 'error';
                message = "Bạn chưa chọn đơn giá hoặc thành tiền cho mã hàng !!!.\r\n";
            }
        }
        if(SalesReturnOrderLine001.No!==""){
            if (ListItem) {
                let newData = ListItem.filter((e)=>{
                    return AccessData.IsDBNULL(e.No, "")===SalesReturnOrderLine001.No && AccessData.IsDBNULL(e.LineNo, 0)===SalesReturnOrderLine001.LineNo
                });
                if(newData.length >0){
                    result = 'error';
                    message = 'Mã hàng hóa ' +SalesReturnOrderLine001.No+ ' đã có, không thể thêm tiếp';
                }
            }
        }
        if (parseFloat(SalesReturnOrderLine001.Quantity) > 0) {
            let str = "";
            if (parseInt(parentRow.AppliestoDocType) === 0) {
                str = `SELECT [Quantity],[Return Qty_ Received (Base)] [ReturnQtyReceivedBase],[Return Qty_ Received] [ReturnQtyReceived]
                        FROM [Sales Invoice Line]
                        WHERE [Document No_]=N'${AccessData.IsDBNULL(parentRow.AppliestoDocNo, "")}' AND [RowID]=${AccessData.IsDBNULL(SalesReturnOrderLine001.RowID, 0)}
                        AND [Line No_]=${AccessData.IsDBNULL(SalesReturnOrderLine001.LineNo, 0)} AND [No_]=N'${AccessData.IsDBNULL(SalesReturnOrderLine001.No, "")}';`;
            } else if (parseInt(parentRow.AppliestoDocType) === 1) {
                str = `SELECT [Quantity],[Return Qty_ Received (Base)] [ReturnQtyReceivedBase],[Return Qty_ Received] [ReturnQtyReceived]
                        FROM [Sales Retail Line Posted]
                        WHERE [Document No_]=N'${AccessData.IsDBNULL(parentRow.AppliestoDocNo, "")}' AND [RowID]=${AccessData.IsDBNULL(SalesReturnOrderLine001.RowID, 0)}
                        AND [Line No_]=${AccessData.IsDBNULL(SalesReturnOrderLine001.LineNo, 0)} AND [No_]=N'${AccessData.IsDBNULL(SalesReturnOrderLine001.No, "")}';`;
            }
            let h = await AccessData.GetDataTable(idsql, pwsql, str);
            if (h) {
                let list = h.value[0];
                if (list) {
                    let q = parseFloat(AccessData.IsDBNULL(list[0].Quantity, 0));
                    let qS = parseFloat(AccessData.IsDBNULL(list[0].ReturnQtyReceived, 0));
                    let rm = q - qS;
                    if (SalesReturnOrderLine001.Quantity > rm) {
                        result = 'error';
                        message = "Bạn đã nhập vượt số lượng hóa đơn cho phép > " + AccessData.FormatCurrency(rm, 2, ",");
                    }
                } else {
                    result = 'error';
                    message = "Không tìm thấy số lượng hóa đơn của hàng hóa " + AccessData.IsDBNULL(SalesReturnOrderLine001.No, "");
                }
            } else {
                result = 'error';
                message = "Lỗi truy vấn số lượng hóa đơn của hàng hóa " + AccessData.IsDBNULL(SalesReturnOrderLine001.No, "");
            }
        }
        if (result) {
            setLoading(false);
            setNotic({
                result: result,
                message: message
            });
            return;
        } else {
            let n = moment(new Date()).format('yyyy-MM-DD');
            let strSql = `INSERT INTO [Sales Return Order Line]([Document Type],[Document No_],[Line No_],[Sell-to Customer No_],[Type],[No_],[Location Code],[Posting Group],[Shipment Date],[Description],[Description 2],[Unit of Measure],[Quantity],[Outstanding Quantity],[Qty_ to Invoice],[Qty_ to Ship],[Unit Price],[Unit Cost (LCY)],[VAT %],[Line Discount %],[Line Discount Amount],[Amount],[Amount Including VAT],[Allow Invoice Disc_],[Gross Weight],[Net Weight],[Units per Parcel],[Unit Volume],[Appl_-to Item Entry],[Customer Price Group]
                        ,[Job No_],[Appl_-to Job Entry],[Phase Code],[Task Code],[Step Code],[Job Applies-to ID],[Apply and Close (Job)],[Work Type Code],[Outstanding Amount],[Qty_ Shipped Not Invoiced],[Shipped Not Invoiced],[Quantity Shipped],[Quantity Invoiced],[Shipment No_],[Shipment Line No_],[Profit %],[Bill-to Customer No_],[Inv_ Discount Amount],[Purchase Order No_],[Purch_ Order Line No_],[Drop Shipment],[Gen_ Bus_ Posting Group],[Gen_ Prod_ Posting Group],[VAT Calculation Type],
                        [Transaction Type],[Transport Method],[Attached to Line No_],[Exit Point],[Area],[Transaction Specification],[Tax Area Code],[Tax Liable],[Tax Group Code],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Currency Code],[Outstanding Amount (LCY)],[Shipped Not Invoiced (LCY)],[Reserve],[Blanket Order No_],[Blanket Order Line No_],[VAT Amount],[Unit Cost],[Status],[Line Amount],[VAT Base Amount],[Inv_ Disc_ Amount to Invoice],[VAT Identifier],[IC Partner Ref_ Type],
                        [IC Partner Reference],[Variant Code],[Lot No_],[Qty_ per Unit of Measure],[Planned],[Unit of Measure Code],[Quantity (Base)],[Outstanding Qty_ (Base)],[Qty_ to Invoice (Base)],[Qty_ to Ship (Base)],[Qty_ Shipped Not Invd_ (Base)],[Qty_ Shipped (Base)],[Qty_ Invoiced (Base)],[FA Posting Date],[Depreciation Book Code],[Depr_ until FA Posting Date],[Duplicate in Depreciation Book],[Use Duplication List],[Responsibility Center],[Out-of-Stock Substitution],[Originally Ordered No_],
                        [Originally Ordered Var_ Code],[Cross-Reference No_],[Unit of Measure (Cross Ref_)],[Cross-Reference Type],[Cross-Reference Type No_],[Item Category Code],[Nonstock],[Purchasing Code],[Product Group Code],[Special Order],[Special Order Purchase No_],[Special Order Purch_ Line No_],[Completely Shipped],[Requested Delivery Date],[Promised Delivery Date],[Shipping Time],[Outbound Whse_ Handling Time],[Planned Delivery Date],[Planned Shipment Date],[Shipping Agent Code],
                        [Shipping Agent Service Code],[Allow Item Charge Assignment],[Return Qty_ to Receive],[Return Qty_ to Receive (Base)],[Return Qty_ Rcd_ Not Invd_],[Ret_ Qty_ Rcd_ Not Invd_(Base)],[Return Rcd_ Not Invd_],[Return Rcd_ Not Invd_ (LCY)],[Return Qty_ Received],[Return Qty_ Received (Base)],[Appl_-from Item Entry],[Service Contract No_],[Service Order No_],[Service Item No_],[Appl_-to Service Entry],[Service Item Line No_],[Serv_ Price Adjmt_ Gr_ Code],[BOM Item No_],[Return Receipt No_],[Return Receipt Line No_]
                        ,[Return Reason Code],[Allow Line Disc_],[Customer Disc_ Group],[Bin Code],[SalesPerson Code],[Expiration Date],[Experiment No_],[Usage %],[Unit Price (Base)],[Campaign No_],[Commission %],[Difficulty Level],[Score],[Reason Code],[No_ 2],[Custom No_],[Custom Date],[Free of Purchase Account],[Customer Quote No_],[Stock Calculation Type],[Recipient No_],[No_ 3],[Scrap Percent],[Tolerance %],[Description 3],[Payment No_],[Item Specification],[Item Type],[Date of Manuf_ Finish]
                        ,[Indirect Cost %],[Roll Length],[Item Name],[Order Line No_],[Date of Manufacture],[Unit Price (LCY)],[Amount (LCY)],[Quantity 1],[Quantity 2],[Quantity 3],[Sale off percent],[Customer Destination],[Duration],[Attachment No_],[Batch No_],[Flag1],[Flag2],[Account Type],[Account No_],[GL Account],[Bal_ Account Type],[Bal_ Account No_],[Balance GL Account],[VAT Amount (Base)])`;    
            if (parseInt(parentRow.AppliestoDocType) === 0) {
                strSql += `SELECT [Document Type],N'${parentRow.No}' [Document No_],[Line No_],N'${parentRow.SelltoCustomerNo}' [Sell-to Customer No_],[Type],[No_],[Location Code],[Posting Group],'${n}' [Shipment Date],[Description],[Description 2],[Unit of Measure],${SalesReturnOrderLine001.Quantity} [Quantity],${SalesReturnOrderLine001.Quantity}[Outstanding Quantity],0 [Qty_ to Invoice],${SalesReturnOrderLine001.Quantity} [Qty_ to Ship]
                        ,[Unit Price],[Unit Cost (LCY)],[VAT %],[Line Discount %],${SalesReturnOrderLine001.LineDiscountAmount} [Line Discount Amount],${SalesReturnOrderLine001.Amount} [Amount],${SalesReturnOrderLine001.AmountIncludingVAT} [Amount Including VAT],[Allow Invoice Disc_],[Gross Weight],[Net Weight],[Units per Parcel],[Unit Volume],[Appl_-to Item Entry],[Customer Price Group]
                        ,[Job No_],[Appl_-to Job Entry],[Phase Code],[Task Code],[Step Code],[Job Applies-to ID],[Apply and Close (Job)],[Work Type Code],[Outstanding Amount],0 [Qty_ Shipped Not Invoiced],[Shipped Not Invoiced],0 [Quantity Shipped],0 [Quantity Invoiced]
                        ,[Shipment No_],[Shipment Line No_],[Profit %],N'${parentRow.SelltoCustomerNo}'[Bill-to Customer No_],[Inv_ Discount Amount],[Purchase Order No_],[Purch_ Order Line No_],[Drop Shipment],[Gen_ Bus_ Posting Group],[Gen_ Prod_ Posting Group],[VAT Calculation Type],
                        [Transaction Type],[Transport Method],[Attached to Line No_],[Exit Point],[Area],[Transaction Specification],[Tax Area Code],[Tax Liable],[Tax Group Code],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Currency Code],[Outstanding Amount (LCY)]
                        ,[Shipped Not Invoiced (LCY)],[Reserve],[Blanket Order No_],[Blanket Order Line No_],${SalesReturnOrderLine001.VATAmount} [VAT Amount],[Unit Cost],[Status],[Line Amount],${SalesReturnOrderLine001.VATBaseAmount} [VAT Base Amount],[Inv_ Disc_ Amount to Invoice],[VAT Identifier],[IC Partner Ref_ Type],
                        [IC Partner Reference],[Variant Code],[Lot No_],[Qty_ per Unit of Measure],[Planned],[Unit of Measure Code],0 [Quantity (Base)],0 [Outstanding Qty_ (Base)],0 [Qty_ to Invoice (Base)],0 [Qty_ to Ship (Base)],[Qty_ Shipped Not Invd_ (Base)],[Qty_ Shipped (Base)]
                        ,0 [Qty_ Invoiced (Base)],'${n}' [FA Posting Date],[Depreciation Book Code],0 [Depr_ until FA Posting Date],[Duplicate in Depreciation Book],[Use Duplication List],[Responsibility Center],[Out-of-Stock Substitution],[Originally Ordered No_],
                        [Originally Ordered Var_ Code],[Cross-Reference No_],[Unit of Measure (Cross Ref_)],[Cross-Reference Type],[Cross-Reference Type No_],[Item Category Code],[Nonstock],[Purchasing Code],[Product Group Code],[Special Order],[Special Order Purchase No_]
                        ,[Special Order Purch_ Line No_],[Completely Shipped],'${n}' [Requested Delivery Date],'${n}' [Promised Delivery Date],[Shipping Time],[Outbound Whse_ Handling Time],'${n}' [Planned Delivery Date],'${n}' [Planned Shipment Date],[Shipping Agent Code],
                        [Shipping Agent Service Code],[Allow Item Charge Assignment],([Quantity] - [Return Qty_ Received]) [Return Qty_ to Receive],([Quantity] - [Return Qty_ Received (Base)]) [Return Qty_ to Receive (Base)],[Return Qty_ Rcd_ Not Invd_],[Ret_ Qty_ Rcd_ Not Invd_(Base)],[Return Rcd_ Not Invd_],[Return Rcd_ Not Invd_ (LCY)],[Return Qty_ Received],
                        [Return Qty_ Received (Base)],[Appl_-from Item Entry],[Service Contract No_],[Service Order No_],[Service Item No_],[Appl_-to Service Entry],[Service Item Line No_],[Serv_ Price Adjmt_ Gr_ Code],[BOM Item No_],[Return Receipt No_],[Return Receipt Line No_]
                        ,[Return Reason Code],[Allow Line Disc_],[Customer Disc_ Group],[Bin Code],[SalesPerson Code],[Expiration Date],[Experiment No_],[Usage %],[Unit Price (Base)],[Campaign No_],[Commission %],[Difficulty Level],[Score],[Reason Code],[No_ 2]
                        ,[Custom No_],'${n}' [Custom Date],[Free of Purchase Account],[Customer Quote No_],[Stock Calculation Type],[Recipient No_],[No_ 3],[Scrap Percent],[Tolerance %],[Description 3],[Payment No_],[Item Specification],[Item Type],'${n}' [Date of Manuf_ Finish]
                        ,[Indirect Cost %],[Roll Length],[Item Name],[Order Line No_],'${n}' [Date of Manufacture],[Unit Price (LCY)],${SalesReturnOrderLine001.AmountLCY} [Amount (LCY)],[Quantity 1],[Quantity 2],[Quantity 3],[Sale off percent],[Customer Destination],[Duration],[Attachment No_],[Batch No_]
                        ,'' [Flag1],'' [Flag2],[Account Type],[Account No_],[GL Account],[Bal_ Account Type],[Bal_ Account No_],[Balance GL Account],'' [VAT Amount (Base)]
                        FROM [Sales Invoice Line] WHERE [Document No_]=N'${parentRow.AppliestoDocNo}' AND [RowID]=${SalesReturnOrderLine001.RowID};`;
            }
            else if (parseInt(parentRow.AppliestoDocType) === 1) {
                strSql += `SELECT [Document Type],N'${parentRow.No}' [Document No_],[Line No_],N'${parentRow.SelltoCustomerNo}' [Sell-to Customer No_],[Type],[No_],[Location Code],[Posting Group],'${n}' [Shipment Date],[Description],[Description 2],[Unit of Measure],${SalesReturnOrderLine001.Quantity} [Quantity],${SalesReturnOrderLine001.Quantity}[Outstanding Quantity],0 [Qty_ to Invoice],${SalesReturnOrderLine001.Quantity} [Qty_ to Ship]
                        ,[Unit Price],[Unit Cost (LCY)],[VAT %],[Line Discount %],${SalesReturnOrderLine001.LineDiscountAmount} [Line Discount Amount],${SalesReturnOrderLine001.Amount} [Amount],${SalesReturnOrderLine001.AmountIncludingVAT} [Amount Including VAT],[Allow Invoice Disc_],[Gross Weight],[Net Weight],[Units per Parcel],[Unit Volume],[Appl_-to Item Entry],[Customer Price Group]
                        ,[Job No_],[Appl_-to Job Entry],[Phase Code],[Task Code],[Step Code],[Job Applies-to ID],[Apply and Close (Job)],[Work Type Code],[Outstanding Amount],0 [Qty_ Shipped Not Invoiced],[Shipped Not Invoiced],0 [Quantity Shipped],0 [Quantity Invoiced]
                        ,[Shipment No_],[Shipment Line No_],[Profit %],N'${parentRow.SelltoCustomerNo}'[Bill-to Customer No_],[Inv_ Discount Amount],[Purchase Order No_],[Purch_ Order Line No_],[Drop Shipment],[Gen_ Bus_ Posting Group],[Gen_ Prod_ Posting Group],[VAT Calculation Type],
                        [Transaction Type],[Transport Method],[Attached to Line No_],[Exit Point],[Area],[Transaction Specification],[Tax Area Code],[Tax Liable],[Tax Group Code],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Currency Code],[Outstanding Amount (LCY)]
                        ,[Shipped Not Invoiced (LCY)],[Reserve],[Blanket Order No_],[Blanket Order Line No_],${SalesReturnOrderLine001.VATAmount} [VAT Amount],[Unit Cost],[Status],[Line Amount],${SalesReturnOrderLine001.VATBaseAmount} [VAT Base Amount],[Inv_ Disc_ Amount to Invoice],[VAT Identifier],[IC Partner Ref_ Type],
                        [IC Partner Reference],[Variant Code],[Lot No_],[Qty_ per Unit of Measure],[Planned],[Unit of Measure Code],0 [Quantity (Base)],0 [Outstanding Qty_ (Base)],0 [Qty_ to Invoice (Base)],0 [Qty_ to Ship (Base)],[Qty_ Shipped Not Invd_ (Base)],[Qty_ Shipped (Base)]
                        ,0 [Qty_ Invoiced (Base)],'${n}' [FA Posting Date],[Depreciation Book Code],0 [Depr_ until FA Posting Date],[Duplicate in Depreciation Book],[Use Duplication List],[Responsibility Center],[Out-of-Stock Substitution],[Originally Ordered No_],
                        [Originally Ordered Var_ Code],[Cross-Reference No_],[Unit of Measure (Cross Ref_)],[Cross-Reference Type],[Cross-Reference Type No_],[Item Category Code],[Nonstock],[Purchasing Code],[Product Group Code],[Special Order],[Special Order Purchase No_]
                        ,[Special Order Purch_ Line No_],[Completely Shipped],'${n}' [Requested Delivery Date],'${n}' [Promised Delivery Date],[Shipping Time],[Outbound Whse_ Handling Time],'${n}' [Planned Delivery Date],'${n}' [Planned Shipment Date],[Shipping Agent Code],
                        [Shipping Agent Service Code],[Allow Item Charge Assignment],([Quantity] - [Return Qty_ Received]) [Return Qty_ to Receive],([Quantity] - [Return Qty_ Received (Base)]) [Return Qty_ to Receive (Base)],[Return Qty_ Rcd_ Not Invd_],[Ret_ Qty_ Rcd_ Not Invd_(Base)],[Return Rcd_ Not Invd_],[Return Rcd_ Not Invd_ (LCY)],[Return Qty_ Received],
                        [Return Qty_ Received (Base)],[Appl_-from Item Entry],[Service Contract No_],[Service Order No_],[Service Item No_],[Appl_-to Service Entry],[Service Item Line No_],[Serv_ Price Adjmt_ Gr_ Code],[BOM Item No_],[Return Receipt No_],[Return Receipt Line No_]
                        ,[Return Reason Code],[Allow Line Disc_],[Customer Disc_ Group],[Bin Code],[SalesPerson Code],[Expiration Date],[Experiment No_],[Usage %],[Unit Price (Base)],[Campaign No_],[Commission %],[Difficulty Level],[Score],[Reason Code],[No_ 2]
                        ,[Custom No_],'${n}' [Custom Date],[Free of Purchase Account],[Customer Quote No_],[Stock Calculation Type],[Recipient No_],[No_ 3],[Scrap Percent],[Tolerance %],[Description 3],[Payment No_],[Item Specification],[Item Type],'${n}' [Date of Manuf_ Finish]
                        ,[Indirect Cost %],[Roll Length],[Item Name],[Order Line No_],'${n}' [Date of Manufacture],[Unit Price (LCY)],${SalesReturnOrderLine001.AmountLCY} [Amount (LCY)],[Quantity 1],[Quantity 2],[Quantity 3],[Sale off percent],[Customer Destination],[Duration],[Attachment No_],[Batch No_]
                        ,'' [Flag1],'' [Flag2],[Account Type],[Account No_],[GL Account],[Bal_ Account Type],[Bal_ Account No_],[Balance GL Account],'' [VAT Amount (Base)]
                        FROM [Sales Retail Line Posted] WHERE [Document No_]=N'${parentRow.AppliestoDocNo}' AND [RowID]=${SalesReturnOrderLine001.RowID};`;
            }   
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListItem(Page, AccessData.IsDBNULL(parentRow.No, ""));
                await handleClear();
                setLoading(false);
                //OpenNotic(0,"success", `Bạn đã cập nhật ${SalesReturnOrderLine001.No} thành công!!!`,"s",null);
                //return { status: "success" };
                //CloseModal();
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể thêm hàng hóa??? ${pC.value[0]}`
                });
                setLoading(false);
            }
        }
    };



    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm mới hàng hóa" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title={"Thêm mới hàng hóa đơn hàng bán trả lại #" + parentRow.No}
                    //closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <RowInput valueinput={SalesReturnOrderLine001.No} List={ListItem2} type={0} params={{
                            type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
                            title: 'Mã', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="ĐVT:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesReturnOrderLine001.UnitofMeasure}
                                    name="UnitofMeasure"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={idsql}
                                    pw={pwsql}
                                    value={SalesReturnOrderLine001.UnitofMeasure}
                                    strSQL={strSQLUnitofMeasure(SalesReturnOrderLine001.No)}
                                    trigger={SalesReturnOrderLine001.No}
                                    disabled={true}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lượng:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Quantity"
                                    name="Quantity"
                                    value={SalesReturnOrderLine001.Quantity}
                                    onChange={handleChange}
                                    type="number"
                                    className="font-bold"
                                    toFixed={2}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tổng thanh toán:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="AmountIncludingVAT"
                                    name="AmountIncludingVAT"
                                    value={SalesReturnOrderLine001.AmountIncludingVAT}
                                    onChange={handleChange}
                                    type="number"
                                    highlight
                                    className="font-bold"
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Giá bán:" required={SalesReturnOrderLine001.DocumentType === 0 ? true : false} />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="UnitPrice"
                                    name="UnitPrice"
                                    value={SalesReturnOrderLine001.UnitPrice}
                                    onChange={handleChange}
                                    type="number"
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại bán:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesReturnOrderLine001.DocumentType}
                                    name="DocumentType"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={idsql}
                                    pw={pwsql}
                                    value={SalesReturnOrderLine001.DocumentType}
                                    strSQL={strSQLDocumentType}
                                    disabled={true}
                                />
                            </div>
                        </InputContainer>
                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Hóa đơn VAT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Checkbox
                                    value={SalesReturnOrderLine001.TransactionType}
                                    onChange={() => handleCheckbox("TransactionType")}
                                />
                            </div>
                        </InputContainer> */}
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số tiền:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Amount"
                                    name="Amount"
                                    value={SalesReturnOrderLine001.Amount}
                                    type="number"
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Chiết khấu (%):" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="LineDiscountPer"
                                    name="LineDiscountPer"
                                    value={SalesReturnOrderLine001.LineDiscountPer}
                                    type="number"
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tiền chiết khấu:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="LineDiscountAmount"
                                    name="LineDiscountAmount"
                                    value={SalesReturnOrderLine001.LineDiscountAmount}
                                    type="number"
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tiền tính VAT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="VATBaseAmount"
                                    name="VATBaseAmount"
                                    value={SalesReturnOrderLine001.VATBaseAmount}
                                    onChange={handleChange}
                                    type="number"
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tiền VAT:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="VATAmount"
                                    name="VATAmount"
                                    value={SalesReturnOrderLine001.VATAmount}
                                    onChange={handleChange}
                                    type="number"
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Thuế VAT(%):" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="VATPer"
                                    name="VATPer"
                                    value={SalesReturnOrderLine001.VATPer}
                                    onChange={handleChange}
                                    type="number"
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Nhóm VAT:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="VATBusPostingGroup"
                                    name="VATBusPostingGroup"
                                    value={SalesReturnOrderLine001.VATBusPostingGroup}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>



                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại VAT:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="VATProdPostingGroup"
                                    name="VATProdPostingGroup"
                                    value={SalesReturnOrderLine001.VATProdPostingGroup}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lô:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="LotNo"
                                    name="LotNo"
                                    value={SalesReturnOrderLine001.LotNo}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Hạn dùng:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ExpirationDate"
                                    type="date"
                                    name="ExpirationDate"
                                    value={moment(SalesReturnOrderLine001.ExpirationDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Nhà cung cấp:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="VariantCode"
                                    name="VariantCode"
                                    value={SalesReturnOrderLine001.VariantCode}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã kênh bán:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full">
                                <SelectList
                                    defaultValue={SalesReturnOrderLine001.WorkTypeCode}
                                    name="WorkTypeCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    id={idsql}
                                    pw={pwsql}
                                    value={SalesReturnOrderLine001.WorkTypeCode}
                                    strSQL={strSQLWorkTypeCode}
                                    disabled={true}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Slg quy đổi:" required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QtyperUnitofMeasure"
                                    name="QtyperUnitofMeasure"
                                    value={SalesReturnOrderLine001.QtyperUnitofMeasure}
                                    onChange={handleChange}
                                    type="number"
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã kho:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="LocationCode"
                                    name="LocationCode"
                                    value={SalesReturnOrderLine001.LocationCode}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default LineAddNewRow;
