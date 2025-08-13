import { useEffect, useState } from "react";
import { Label, Modal, Input, SelectList } from "../../../../Common";
import InputContainer from "../../../../Container/InputContainer";
import AccessData from "../../../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { RiEdit2Line } from "react-icons/ri";
import { useAppContext } from "../../../../../Context/AppProvider";
import RowInput from "../../../../Views/RowInput/RowInput";
import moment from "moment";
import { strUOF, strVATBus, strVATProd } from "../../../../../SQLQueries/PurchaseOrderLine003Queries";
import { strSQLItem, strTypePOI } from "../../../../../SQLQueries/PurchaseOrderLine001Queries";

function Update({
    listDef,
    GetListDef,
    ResetValueColumn,
    itemSelect,
    parentRow,
    PageF
}) {
    const { id, pw } = useLocation().state.params.tb[0];
    const { setLoading,setNotic } = useAppContext();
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




    const ListDocumentType = strTypePOI;

    const HandlerRowInputChange = async (value,type,item) => {     
        if(type===0){
            await handleSelect("No",value,item);
        }else if(type===2){
            await handleSelect("DocumentType",value,item);
        }
    }
    const handleSelect = async (name, value, item) => {
        if (name === "No") {
            settbPurchaseReturnOrderLine(initPurChaseOrderLine);
            let ino = AccessData.IsDBNULL(value, "");
            let VATProdPostingGroup = "";
            let VATBusPostingGroup = "";
            let VATPer = 0;
            let DocumentType = 0;
            let uom = "";
            let qtyper = 0;
            let ItemName = "";
            let UnitCost = 0;
            let UnitCostLCY = 0;
            if (item) {
                let t = item.item;
                if (AccessData.IsDBNULL(t.Nonstock, 0) === 1) {
                    DocumentType = 2;
                }
                let uc = AccessData.IsDBNULL(t.UnitCost, 0);
                let cf = parseFloat(parentRow.CurrencyFactor);
                if (cf === 0) { cf = 1; }
                VATProdPostingGroup = AccessData.IsDBNULL(t.VATProdPostingGroup, "");
                VATBusPostingGroup = AccessData.IsDBNULL(t.VATBusPostingGroup, "");
                VATPer = AccessData.IsDBNULL(t.VATPer, 0);
                uom = AccessData.IsDBNULL(t.PurchUnitofMeasure, "");
                qtyper = AccessData.IsDBNULL(t.PurQtyper, 1);
                ItemName = AccessData.IsDBNULL(t.Description, "");
                UnitCost = (uc / cf) * qtyper;
                UnitCostLCY = uc * qtyper;
                settbPurchaseReturnOrderLine((pre) => ({
                    ...pre,
                    [name]: ino,
                    ["ItemName"]: ItemName,
                    ["DocumentType"]: DocumentType,
                    ["UnitCost"]: UnitCost,
                    ["UnitCostLCY"]: UnitCostLCY,
                    ["QtyperUnitofMeasure"]: qtyper,
                    ["UnitofMeasure"]: uom,
                    ["VATBusPostingGroup"]: VATBusPostingGroup,
                    ["VATProdPostingGroup"]: VATProdPostingGroup,
                    ["VATPer"]: VATPer,
                    ["QtytoReceive"]: 0,
                    ["OutstandingQuantity"]: 0,
                    ["Amount"]: 0,
                    ["VATBaseAmount"]: 0,
                    ["VATAmount"]: 0,
                    ["AmountIncludingVAT"]: 0,
                    ["AmtRcdNotInvoiced"]: 0,
                    ["AmtRcdNotInvoicedLCY"]: 0,
                    ["OutstandingAmount"]: 0,
                    ["OutstandingAmountLCY"]: 0,
                    ["LineAmount"]: 0,
                    ["LineDiscountAmount"]: 0,
                }));
            }
        }
        else if (name === "DocumentType") {
            let v = parseInt(value);
            if (v === 2) {
                setLoading(false);
                setNotic({
                    result: "warning",
                    message: "Không thể chọn loại khác hàng mua hoặc hàng khuyến mãi\r\n"
                });
                return;
            } else {
                settbPurchaseReturnOrderLine((pre) => ({
                    ...pre,
                    [name]: v,
                }));
            }
        }
        else if (name === "UnitofMeasure") {
            let qtyper = 0;
            let uom = AccessData.IsDBNULL(value, "");
            if (item) {
                let t = item.item;
                qtyper = parseFloat(AccessData.IsDBNULL(t.QtyperUnitofMeasure, 0));
            }
            settbPurchaseReturnOrderLine((pre) => ({
                ...pre,
                [name]: uom,
                ["QtyperUnitofMeasure"]: qtyper,
            }));
        }
        else if (name === "VATBusPostingGroup") {
            let v = AccessData.IsDBNULL(value, "");
            let p = AccessData.GetVATPostingSetup(id, pw, v, AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATProdPostingGroup, ""));
            let vp = 0;
            if (p) {
                let t = p.value[0];
                vp = parseFloat(AccessData.IsDBNULL(t.VATPer, 0));
            }
            let VATBaseAmount = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATBaseAmount, 0));
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            VATAmount = VATBaseAmount * vp / 100;
            AmountIncludingVAT = VATBaseAmount + VATAmount;
            settbPurchaseReturnOrderLine((pre) => ({
                ...pre,
                [name]: vp,
                ["VATPer"]: vp,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT,
            }));

        }
        else if (name === "VATProdPostingGroup") {
            let v = AccessData.IsDBNULL(value, "");
            let p = AccessData.GetVATPostingSetup(id, pw, AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATBusPostingGroup, ""), v);
            let vp = 0;
            if (p) {
                let t = p.value[0];
                vp = parseFloat(AccessData.IsDBNULL(t.VATPer, 0));
            }
            let VATBaseAmount = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATBaseAmount, 0));
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            VATAmount = VATBaseAmount * vp / 100;
            AmountIncludingVAT = VATBaseAmount + VATAmount;
            settbPurchaseReturnOrderLine((pre) => ({
                ...pre,
                [name]: v,
                ["VATPer"]: vp,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT,
            }));
        }
        else {
            settbPurchaseReturnOrderLine((pre) => ({
                ...pre,
                [name]: value,
            }));
        }
    };

    const handleChange = async (e) => {
        let exchRate2 =parseFloat(AccessData.IsDBNULL(parentRow.OverheadRate,0)); 
        let ExchRate =parseFloat(AccessData.IsDBNULL(parentRow.CurrencyFactor,0));
        if(ExchRate<=0){
            ExchRate=1;
        }
        if(exchRate2<=0){
            exchRate2 = ExchRate;
        } 
        const { name, value } = e.target;
        if (name === "Quantity") {
            let Amount = 0;
            let VATBaseAmount = 0;
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            let AmtRcdNotInvoiced = 0;
            let AmtRcdNotInvoicedLCY = 0;
            let OutstandingAmount = 0;
            let OutstandingAmountLCY = 0;
            let LineAmount = 0;
            let LineDiscountAmount = 0;
            let q = parseFloat(value);
            if (q >= 0) {
                let UseTax = parseInt(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UseTax, 0));
                let AllowInvoiceDisc = parseInt(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.AllowInvoiceDisc, 0));
                let UnitCost = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UnitCost, 0));
                let VATP = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATPer, 0));
                let IndirectCostP = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.IndirectCostPer, 0));
                let LineDiscountP = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.LineDiscountPer, 0));
                Amount = UnitCost * q;
                OutstandingAmount = Amount;
                OutstandingAmountLCY = Amount * ExchRate;
                LineDiscountAmount = LineDiscountP * Amount / 100;
                if (AllowInvoiceDisc === 1) {
                    if (UseTax === 0 || exchRate2 === 0) {
                        VATBaseAmount = Amount * ExchRate;
                    } else {
                        AmtRcdNotInvoiced = Amount;
                        AmtRcdNotInvoicedLCY = Amount * exchRate2;
                        LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP / 100;
                        VATBaseAmount = LineAmount + AmtRcdNotInvoicedLCY;
                    }
                } else {
                    AmtRcdNotInvoiced = Amount - LineDiscountAmount;
                    AmtRcdNotInvoicedLCY = AmtRcdNotInvoiced * exchRate2;
                    LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP / 100;
                    if (UseTax === 0 || exchRate2 === 0) {
                        VATBaseAmount = (Amount - LineDiscountAmount) * ExchRate;
                    } else {
                        VATBaseAmount = AmtRcdNotInvoicedLCY + LineAmount;
                    }
                }
                VATAmount = VATBaseAmount * VATP / 100;
                AmountIncludingVAT = VATBaseAmount + VATAmount;
            }
            settbPurchaseReturnOrderLine((pre) => ({
                ...pre,
                [name]: q,
                ["QtytoReceive"]: q,
                ["OutstandingQuantity"]: q,
                ["Amount"]: Amount,
                ["VATBaseAmount"]: VATBaseAmount,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT,
                ["AmtRcdNotInvoiced"]: AmtRcdNotInvoiced,
                ["AmtRcdNotInvoicedLCY"]: AmtRcdNotInvoicedLCY,
                ["OutstandingAmount"]: OutstandingAmount,
                ["OutstandingAmountLCY"]: OutstandingAmountLCY,
                ["LineAmount"]: LineAmount,
                ["LineDiscountAmount"]: LineDiscountAmount,
            }));
        }
        else if (name === "UnitCost") {
            let Amount = 0;
            let VATBaseAmount = 0;
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            let AmtRcdNotInvoiced = 0;
            let AmtRcdNotInvoicedLCY = 0;
            let OutstandingAmount = 0;
            let OutstandingAmountLCY = 0;
            let LineAmount = 0;
            let LineDiscountAmount = 0;
            let Quantity = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.Quantity, 0));

            let UseTax = parseInt(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UseTax, 0));
            let AllowInvoiceDisc = parseInt(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.AllowInvoiceDisc, 0));
            let UnitCost = parseFloat(value);
            let UnitCostLCY = UnitCost * ExchRate;
            let VATP = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATPer, 0));
            let IndirectCostP = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.IndirectCostPer, 0));
            let LineDiscountP = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.LineDiscountPer, 0));
            Amount = UnitCost * Quantity;
            OutstandingAmount = Amount;
            OutstandingAmountLCY = Amount * ExchRate;
            LineDiscountAmount = LineDiscountP * Amount / 100;
            if (AllowInvoiceDisc === 1) {
                if (UseTax === 0 || exchRate2 === 0) {
                    VATBaseAmount = Amount * ExchRate;
                } else {
                    AmtRcdNotInvoiced = Amount;
                    AmtRcdNotInvoicedLCY = Amount * exchRate2;
                    LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP / 100;
                    VATBaseAmount = LineAmount + AmtRcdNotInvoicedLCY;
                }
            } else {
                AmtRcdNotInvoiced = Amount - LineDiscountAmount;
                AmtRcdNotInvoicedLCY = AmtRcdNotInvoiced * exchRate2;
                LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP / 100;
                if (UseTax === 0 || exchRate2 === 0) {
                    VATBaseAmount = (Amount - LineDiscountAmount) * ExchRate;
                } else {
                    VATBaseAmount = AmtRcdNotInvoicedLCY + LineAmount;
                }
            }
            VATAmount = VATBaseAmount * VATP / 100;
            AmountIncludingVAT = VATBaseAmount + VATAmount;

            settbPurchaseReturnOrderLine((pre) => ({
                ...pre,
                [name]: value,
                ["UnitCostLCY"]: UnitCostLCY,
                ["Amount"]: Amount,
                ["VATBaseAmount"]: VATBaseAmount,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT,
                ["AmtRcdNotInvoiced"]: AmtRcdNotInvoiced,
                ["AmtRcdNotInvoicedLCY"]: AmtRcdNotInvoicedLCY,
                ["OutstandingAmount"]: OutstandingAmount,
                ["OutstandingAmountLCY"]: OutstandingAmountLCY,
                ["LineAmount"]: LineAmount,
                ["LineDiscountAmount"]: LineDiscountAmount,
            }));
        }
        else if (name === "VATPer") {
            let VATBaseAmount = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATBaseAmount, 0));
            let vp = parseFloat(AccessData.IsDBNULL(value, 0));
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            VATAmount = VATBaseAmount * vp / 100;
            AmountIncludingVAT = VATBaseAmount + VATAmount;
            settbPurchaseReturnOrderLine((pre) => ({
                ...pre,
                [name]: vp,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT,
            }));
        }
        else if (name === "IndirectCostPer") {
            let IndirectCostP = parseFloat(AccessData.IsDBNULL(value, 0));
            let Amount = 0;
            let VATBaseAmount = 0;
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            let AmtRcdNotInvoiced = 0;
            let AmtRcdNotInvoicedLCY = 0;
            let LineAmount = 0;
            let LineDiscountAmount = 0;

            let UseTax = parseInt(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UseTax, 0));
            let AllowInvoiceDisc = parseInt(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.AllowInvoiceDisc, 0));
            let VATP = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATPer, 0));
            Amount = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.Amount, 0));
            LineDiscountAmount = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.LineDiscountAmount, 0));

            if (AllowInvoiceDisc === 1) {
                if (UseTax === 0 || exchRate2 === 0) {
                    VATBaseAmount = Amount * ExchRate;
                } else {
                    AmtRcdNotInvoiced = Amount;
                    AmtRcdNotInvoicedLCY = Amount * exchRate2;
                    LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP / 100;
                    VATBaseAmount = LineAmount + AmtRcdNotInvoicedLCY;
                }
            } else {
                AmtRcdNotInvoiced = Amount - LineDiscountAmount;
                AmtRcdNotInvoicedLCY = AmtRcdNotInvoiced * exchRate2;
                LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP / 100;
                if (UseTax === 0 || exchRate2 === 0) {
                    VATBaseAmount = (Amount - LineDiscountAmount) * ExchRate;
                } else {
                    VATBaseAmount = AmtRcdNotInvoicedLCY + LineAmount;
                }
            }
            VATAmount = VATBaseAmount * VATP / 100;
            AmountIncludingVAT = VATBaseAmount + VATAmount;
            settbPurchaseReturnOrderLine((pre) => ({
                ...pre,
                [name]: value,
                ["VATBaseAmount"]: VATBaseAmount,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT,
                ["AmtRcdNotInvoiced"]: AmtRcdNotInvoiced,
                ["AmtRcdNotInvoicedLCY"]: AmtRcdNotInvoicedLCY,
                ["LineAmount"]: LineAmount,
            }));
        }
        else if (name === "LineDiscountPer") {
            let LineDiscountPer = parseFloat(AccessData.IsDBNULL(value, 0));
            let Amount = 0;
            let VATBaseAmount = 0;
            let VATAmount = 0;
            let AmountIncludingVAT = 0;
            let AmtRcdNotInvoiced = 0;
            let AmtRcdNotInvoicedLCY = 0;
            let LineAmount = 0;
            let LineDiscountAmount = 0;

            let IndirectCostP = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.IndirectCostPer, 0));
            let UseTax = parseInt(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UseTax, 0));
            let AllowInvoiceDisc = parseInt(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.AllowInvoiceDisc, 0));
            let VATP = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATPer, 0));
            Amount = parseFloat(AccessData.IsDBNULL(tbPurchaseReturnOrderLine.Amount, 0));
            LineDiscountAmount = LineDiscountPer * Amount / 100;

            if (AllowInvoiceDisc !== 1) {
                AmtRcdNotInvoiced = Amount - LineDiscountAmount;
                AmtRcdNotInvoicedLCY = AmtRcdNotInvoiced * exchRate2;
                LineAmount = AmtRcdNotInvoicedLCY * IndirectCostP / 100;
                if (UseTax === 0 || exchRate2 === 0) {
                    VATBaseAmount = (Amount - LineDiscountAmount) * ExchRate;
                } else {
                    VATBaseAmount = AmtRcdNotInvoicedLCY + LineAmount;
                }
            }
            VATAmount = VATBaseAmount * VATP / 100;
            AmountIncludingVAT = VATBaseAmount + VATAmount;
            settbPurchaseReturnOrderLine((pre) => ({
                ...pre,
                [name]: value,
                ["VATBaseAmount"]: VATBaseAmount,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT,
                ["AmtRcdNotInvoiced"]: AmtRcdNotInvoiced,
                ["AmtRcdNotInvoicedLCY"]: AmtRcdNotInvoicedLCY,
                ["LineAmount"]: LineAmount,
            }));
        }
    };
    const handleClear = () => {
        settbPurchaseReturnOrderLine(itemSelect);
    };



    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if(tbPurchaseReturnOrderLine.RowID < 1 || tbPurchaseReturnOrderLine.No==="" || tbPurchaseReturnOrderLine.DocumentNo===""){
            result = 'error';
            message = 'Chưa chọn dòng hàng hóa cần chỉnh';
        }
        // else if(tbPurchaseReturnOrderLine.Quantity > tbPurchaseReturnOrderLine.ReturnQtyShipped){
        //     result = 'error';
        //     message = "Bạn đã nhập vượt số lượng hóa đơn cho phép > " + AccessData.FormatCurrency(tbPurchaseReturnOrderLine.ReturnQtyShipped,2,",");
        // }
        else if (AccessData.IsDBNULL(tbPurchaseReturnOrderLine.Quantity,0) <= 0) {
            result = 'error';
            message = "Bạn chưa chọn số lượng !!!.\r\n";
        }
        else if (AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UnitofMeasure,"") === '' ||AccessData.IsDBNULL(tbPurchaseReturnOrderLine.QtyperUnitofMeasure,0) <= 0) {
            result = 'error';
            message = "Bạn chưa chọn đơn vị tính hoặc chưa khai báo quy đổi đơn vị tính !!!.\r\n";
        }
        else if (AccessData.IsDBNULL(tbPurchaseReturnOrderLine.DocumentType,0) < 1) {
            if (AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UnitCost,0) <=0 || AccessData.IsDBNULL(tbPurchaseReturnOrderLine.Amount,0) <=0) {
                result = 'error';
                message = "Bạn chưa chọn đơn giá hoặc thành tiền cho mã hàng !!!.\r\n";
            }
        }
        else{
            if(tbPurchaseReturnOrderLine.Quantity>0){
                let str = `SELECT [Quantity],[Return Qty_ Shipped (Base)] [ReturnQtyShippedBase],[Return Qty_ Shipped] [ReturnQtyShipped]
                        FROM [Purchase Invoice Line]
                        WHERE [Document No_]=N'${AccessData.IsDBNULL(parentRow.AppliestoDoc_No_,"")}'
                        AND [Line No_]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.LineNo,0)} AND [No_]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.No,"")}';`;
                let h = await AccessData.GetDataTable(id, pw, str);
                if (h) {
                    let list = h.value[0];
                    if (list) {
                        let q = parseFloat(AccessData.IsDBNULL(list[0].Quantity,0));
                        let qS = parseFloat(AccessData.IsDBNULL(list[0].ReturnQtyShipped,0));
                        let rm = q - qS;
                        if(tbPurchaseReturnOrderLine.Quantity > rm){
                            result = 'error';
                            message = "Bạn đã nhập vượt số lượng hóa đơn cho phép > " + AccessData.FormatCurrency(rm, 2, ",");
                        }
                    }else{
                        result = 'error';
                        message = "Không tìm thấy số lượng hóa đơn của hàng hóa " + AccessData.IsDBNULL(tbPurchaseReturnOrderLine.No,"");
                    }
                }else{
                    result = 'error';
                    message = "Lỗi truy vấn số lượng hóa đơn của hàng hóa " + AccessData.IsDBNULL(tbPurchaseReturnOrderLine.No, "");
                }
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
            let strSql = `UPDATE [Purchase Return Order Line] set 
                        [Document Type]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.DocumentType, 0)}
                        ,[No_]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.No, "")}'
                        ,[Location Code]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.LocationCode, "")}'
                        ,[Unit of Measure]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UnitofMeasure, "")}'
                        ,[Quantity]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.Quantity, 0)}
                        ,[Outstanding Quantity]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.OutstandingQuantity, 0)}
                        ,[Qty_ to Invoice]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.QtytoInvoice, 0)}
                        ,[Qty_ to Receive]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.QtytoReceive, 0)}
                        ,[Unit Cost (LCY)]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UnitCostLCY, 0)}
                        ,[VAT %]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATPer, 0)}
                        ,[Line Discount %]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.LineDiscountPer, 0)}
                        ,[Line Discount Amount]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.LineDiscountAmount, 0)}
                        ,[Amount]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.Amount, 0)}
                        ,[Amount Including VAT]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.AmountIncludingVAT, 0)}
                        ,[Indirect Cost %]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.IndirectCostPer, 0)}
                        ,[Outstanding Amount]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.OutstandingAmount, 0)}
                        ,[Amt_ Rcd_ Not Invoiced]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.AmtRcdNotInvoiced, 0)}
                        ,[Use Tax]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UseTax, 0)}
                        ,[VAT Bus_ Posting Group]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATBusPostingGroup, "")}'
                        ,[VAT Prod_ Posting Group]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATProdPostingGroup, "")}'
                        ,[Outstanding Amount (LCY)]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.OutstandingAmountLCY, 0)}
                        ,[Amt_ Rcd_ Not Invoiced (LCY)]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.AmtRcdNotInvoicedLCY, 0)}
                        ,[VAT Amount]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATAmount, 0)}
                        ,[Unit Cost]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UnitCost, 0)}
                        ,[Line Amount]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.LineAmount, 0)}
                        ,[VAT Base Amount]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.VATBaseAmount, 0)}
                        ,[Qty_ per Unit of Measure]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.QtyperUnitofMeasure, 0)}
                        ,[Quantity (Base)]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.QuantityBase, 0)}
                        ,[FA Posting Date]='${moment(tbPurchaseReturnOrderLine.FAPostingDate).format("yyyy-MM-DD HH:mm")}'
                        ,[Use Duplication List]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UseDuplicationList, 0)}
                        ,[Responsibility Center]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.ResponsibilityCenter, "")}'
                        ,[Cross-Reference No_]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.CrossReferenceNo, "")}'
                        ,[Purchasing Code]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.PurchasingCode, "")}'
                        ,[Expiration Date]='${moment(tbPurchaseReturnOrderLine.ExpirationDate).format("yyyy-MM-DD")}'
                        ,[No_ 2]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.No2, "")}'
                        ,[IF Amount]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.IFAmount, 0)}
                        ,[Amount 2]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.Amount2, 0)}
                        ,[Unit Average]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.UnitAverage, 0)}
                        WHERE [RowID]= ${tbPurchaseReturnOrderLine.RowID} AND [Document No_]='${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.DocumentNo, "")}'`;
            let pC = await AccessData.SetDatabase(id, pw, strSql);

            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListDef(PageF, AccessData.IsDBNULL(tbPurchaseReturnOrderLine.DocumentNo, ""));
                setLoading(false);
                //OpenNotic(0,"success", `Bạn đã cập nhật ${tbPurchaseReturnOrderLine.No} thành công!!!`,"s",null);
                return { status: "success" };
                //CloseModal();
            } else {
                //OpenNotic(0, "Error", `Lỗi không thể cập nhật??? ${pC.value[0]}`, "e", null);
                setNotic({
                    result: "error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0]}`
                });
                setLoading(false);
            }
        }
    };

    const [ListItem2, setListItem2] = useState([]);
    const GetListItem2 = async () =>{
        setLoading(true);
        let sOpt = ` AND a.[No_]=N'${itemSelect.No}'
                    AND c.[No_] = N'${parentRow.BuyfromVendorNo_}'`;
        let strSQL = strSQLItem(sOpt);
        let h = await AccessData.GetDataTable(id,pw,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Code + " " + item.Description, 
                    value: item.Code,
                    item:item
                }));
                setListItem2(newdt2);
            }  
        }
        setLoading(false); 
    }
    
    const [tbPurchaseReturnOrderLine, settbPurchaseReturnOrderLine] = useState(itemSelect);


    const LoadData = async () => {
        settbPurchaseReturnOrderLine(itemSelect);
        await GetListItem2();
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
                    opens="edit-row"
                />
                <Modal.Body
                    name="edit-row"
                    title={"Cập nhật dữ liệu #" + itemSelect.No}
                    //closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="update"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] py-3 px-2 items-center justify-start w-[700px] max-[699px]:w-screen flex-wrap">
                        <RowInput valueinput={tbPurchaseReturnOrderLine.No} List={ListItem2} type={0} params={{
                            type: 0, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,readOnly:true,
                            title: 'Mã hàng hóa', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/3 px-1 max-[599px]:w-full content-center',
                            titlestyle: '', bgstyle3: 'w-2/3 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="ĐVT: " required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6]">
                                <SelectList
                                    id="UnitofMeasure"
                                    name="UnitofMeasure"
                                    value={tbPurchaseReturnOrderLine.UnitofMeasure}
                                    onChange={handleSelect}
                                    strSQL={strUOF(tbPurchaseReturnOrderLine.No)}
                                    disabled={true}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Số lượng: " required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="Quantity"
                                    name="Quantity"
                                    value={tbPurchaseReturnOrderLine.Quantity}
                                    onChange={handleChange}
                                    toFixed={2}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Đơn giá: " />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="UnitCost"
                                    name="UnitCost"
                                    value={tbPurchaseReturnOrderLine.UnitCost}
                                    onChange={handleChange}
                                    toFixed={2}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Thanh toán: " />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="AmountIncludingVAT"
                                    name="AmountIncludingVAT"
                                    value={tbPurchaseReturnOrderLine.AmountIncludingVAT}
                                    onChange={handleChange}
                                    readOnly
                                    highlight
                                    className="font-bold"
                                    toFixed={2}
                                />
                            </div>
                        </InputContainer>
                        <RowInput valueinput={tbPurchaseReturnOrderLine.DocumentType} List={ListDocumentType} type={0} params={{
                            type: 2, kind: 'select', id: 'RowI2', mode: '', showSearch: true,readOnly:true,
                            title: 'Loại', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/3 px-1 max-[599px]:w-full px-1 content-end',
                            titlestyle: '', bgstyle3: 'w-2/3 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />

                        {/* <InputContainer>
                                <div className="w-1/4 max-[599px]:w-full">
                                    <Label name="Số tiền IF(THC): " />
                                </div>
                                <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                    <Input
                                        type="number"
                                        id="IFAmount"
                                        name="IFAmount"
                                        value={tbPurchaseReturnOrderLine.IFAmount}
                                        onChange={handleChange}
                                        toFixed={2}
                                    />
                                </div>
                            </InputContainer>
                            <InputContainer>
                                <div className="w-1/4 max-[599px]:w-full">
                                    <Label name="Chiết khấu %: " />
                                </div>
                                <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                    <Input
                                        type="number"
                                        id="LineDiscount"
                                        name="LineDiscount"
                                        value={tbPurchaseReturnOrderLine.LineDiscount}
                                        onChange={handleChange}
                                        toFixed={2}
                                    />
                                </div>
                            </InputContainer> */}

                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Tiền tính thuế NK:" />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="AmtRcdNotInvoiced"
                                    name="AmtRcdNotInvoiced"
                                    value={tbPurchaseReturnOrderLine.AmtRcdNotInvoiced}
                                    onChange={handleChange}
                                    toFixed={2}
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full whitespace-normal">
                                <Label className="whitespace-normal" name={`Tiền tính thuế NK(Quy đổi):`} />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="AmtRcdNotInvoicedLCY"
                                    name="AmtRcdNotInvoicedLCY"
                                    value={tbPurchaseReturnOrderLine.AmtRcdNotInvoicedLCY}
                                    onChange={handleChange}
                                    toFixed={2}
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Thuế nhập khẩu(%): " />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="IndirectCostPer"
                                    name="IndirectCostPer"
                                    value={tbPurchaseReturnOrderLine.IndirectCostPer}
                                    onChange={handleChange}
                                    toFixed={2}
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Tiền thuế NK: " />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="LineAmount"
                                    name="LineAmount"
                                    value={tbPurchaseReturnOrderLine.LineAmount}
                                    onChange={handleChange}
                                    toFixed={2}
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Thuế VAT(%)" />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="VAT"
                                    name="VAT"
                                    value={tbPurchaseReturnOrderLine.VATPer}
                                    onChange={handleChange}
                                    toFixed={2}
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Số tiền tính VAT: " />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="VATBaseAmount"
                                    name="VATBaseAmount"
                                    value={tbPurchaseReturnOrderLine.VATBaseAmount}
                                    onChange={handleChange}
                                    toFixed={2}
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Số tiền VAT: " />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="VATAmount"
                                    name="VATAmount"
                                    value={tbPurchaseReturnOrderLine.VATAmount}
                                    onChange={handleChange}
                                    toFixed={2}
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Loại VAT: " required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6]">
                                <SelectList
                                    id="VATProdPostingGroup"
                                    name="VATProdPostingGroup"
                                    value={tbPurchaseReturnOrderLine.VATProdPostingGroup}
                                    onChange={handleSelect}
                                    strSQL={strVATProd}
                                    disabled={true}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Nhóm VAT: " required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6]">
                                <SelectList
                                    id="VATBusPostingGroup"
                                    name="VATBusPostingGroup"
                                    value={tbPurchaseReturnOrderLine.VATBusPostingGroup}
                                    onChange={handleSelect}
                                    strSQL={strVATBus}
                                    disabled={true}
                                />
                            </div>
                        </InputContainer>

                        {/* <InputContainer>
                                <div className="w-1/4 max-[599px]:w-full">
                                    <Label name="NCC chi hậu mãi: " />
                                </div>
                                <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6]">
                                    <SelectList
                                        id="PurchasingCode"
                                        name="PurchasingCode"
                                        value={tbPurchaseReturnOrderLine.PurchasingCode}
                                        onChange={handleSelect}
                                        strSQL={strPurCode}
                                    />
                                </div>
                            </InputContainer>

                            <InputContainer>
                                <div className="w-1/4 max-[599px]:w-full">
                                    <Label name="Giá bán theo NCC" />
                                </div>
                                <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md h-8 content-center">
                                    <Checkbox
                                        value={tbPurchaseReturnOrderLine.UseDuplicationList}
                                        onChange={() => handleCheckbox("UseDuplicationList")}
                                    />
                                </div>
                            </InputContainer> */}
                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Slg quy đổi:" required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="QtyperUnitofMeasure"
                                    name="QtyperUnitofMeasure"
                                    value={tbPurchaseReturnOrderLine.QtyperUnitofMeasure}
                                    readOnly
                                    toFixed={2}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Tiền tệ:" required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="CurrencyCode"
                                    name="CurrencyCode"
                                    value={parentRow.CurrencyCode}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Tỷ giá:" required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="CurrencyFactor"
                                    name="CurrencyFactor"
                                    value={parentRow.CurrencyFactor}
                                    readOnly
                                    toFixed={2}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer type="detail3">
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Slg thực nhập:" />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="ReturnQtyShipped"
                                    name="ReturnQtyShipped"
                                    className="font-bold"
                                    value={tbPurchaseReturnOrderLine.ReturnQtyShipped}
                                    readOnly
                                    toFixed={2}
                                />
                            </div>
                        </InputContainer>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default Update;
