import { useState } from "react";
import { Label, Modal, Input, SelectList } from "../../../../Common";
import InputContainer from "../../../../Container/InputContainer";
import AccessData from "../../../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import RowInput from "../../../../Views/RowInput/RowInput";
import moment from "moment";
import { strUOF, strVATBus, strVATProd } from "../../../../../SQLQueries/PurchaseOrderLine003Queries";
import { strTypePOI } from "../../../../../SQLQueries/PurchaseOrderLine001Queries";
import { FaPlus } from "react-icons/fa";

function Add({
    listDef,
    GetListDef,
    ResetValueColumn,
    DocNo,
    parentRow,
    PageF
}) {
    const { id, pw } = useLocation().state.params.tb[0];
    const { setLoading,setNotic } = useAppContext();
    const n = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
    const initPurChaseOrderLine = {
        DocumentType: 0,
        DocumentNo: parentRow.No_,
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
            // let ino = AccessData.IsDBNULL(value, "");
            // let VATProdPostingGroup = "";
            // let VATBusPostingGroup = "";
            // let VATPer = 0;
            // let DocumentType = 0;
            // let uom = "";
            // let qtyper = 0;
            // let ItemName = "";
            // let UnitCost = 0;
            // let UnitCostLCY = 0;
            if (item) {
                let t = item.item;
                settbPurchaseReturnOrderLine(t);

                // if (AccessData.IsDBNULL(t.Nonstock, 0) === 1) {
                //     DocumentType = 2;
                // }
                // let uc = AccessData.IsDBNULL(t.UnitCost, 0);
                // let cf = parseFloat(parentRow.CurrencyFactor);
                // if (cf === 0) { cf = 1; }
                // VATProdPostingGroup = AccessData.IsDBNULL(t.VATProdPostingGroup, "");
                // VATBusPostingGroup = AccessData.IsDBNULL(t.VATBusPostingGroup, "");
                // VATPer = AccessData.IsDBNULL(t.VATPer, 0);
                // uom = AccessData.IsDBNULL(t.PurchUnitofMeasure, "");
                // qtyper = AccessData.IsDBNULL(t.PurQtyper, 1);
                // ItemName = AccessData.IsDBNULL(t.Description, "");
                // UnitCost = (uc / cf) * qtyper;
                // UnitCostLCY = uc * qtyper;
                // settbPurchaseReturnOrderLine((pre) => ({
                //     ...pre,
                //     [name]: ino,
                //     ["ItemName"]: ItemName,
                //     ["DocumentType"]: DocumentType,
                //     ["UnitCost"]: UnitCost,
                //     ["UnitCostLCY"]: UnitCostLCY,
                //     ["QtyperUnitofMeasure"]: qtyper,
                //     ["UnitofMeasure"]: uom,
                //     ["VATBusPostingGroup"]: VATBusPostingGroup,
                //     ["VATProdPostingGroup"]: VATProdPostingGroup,
                //     ["VATPer"]: VATPer,
                //     ["QtytoReceive"]: 0,
                //     ["OutstandingQuantity"]: 0,
                //     ["Amount"]: 0,
                //     ["VATBaseAmount"]: 0,
                //     ["VATAmount"]: 0,
                //     ["AmountIncludingVAT"]: 0,
                //     ["AmtRcdNotInvoiced"]: 0,
                //     ["AmtRcdNotInvoicedLCY"]: 0,
                //     ["OutstandingAmount"]: 0,
                //     ["OutstandingAmountLCY"]: 0,
                //     ["LineAmount"]: 0,
                //     ["LineDiscountAmount"]: 0,
                // }));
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
    const handleClear = async () => {
        settbPurchaseReturnOrderLine(initPurChaseOrderLine);
    };



    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if(tbPurchaseReturnOrderLine.RowID < 1 || tbPurchaseReturnOrderLine.No==="" || tbPurchaseReturnOrderLine.DocumentNo===""){
            result = 'error';
            message = 'Chưa chọn hàng hóa cần thêm';
        }
        // else if(tbPurchaseReturnOrderLine.Quantity > tbPurchaseReturnOrderLine.ReturnQtytoShip){
        //     result = 'error';
        //     message = "Bạn đã nhập vượt số lượng hóa đơn cho phép > " + AccessData.FormatCurrency(tbPurchaseReturnOrderLine.ReturnQtytoShip,2,",");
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
        
        
        if(tbPurchaseReturnOrderLine.No!==""){
            if (listDef) {
                let newData = listDef.filter((e)=>{
                    return AccessData.IsDBNULL(e.No, "")===tbPurchaseReturnOrderLine.No && AccessData.IsDBNULL(e.LineNo, 0)===tbPurchaseReturnOrderLine.LineNo
                });
                if(newData.length >0){
                    result = 'error';
                    message = 'Mã hàng hóa ' +tbPurchaseReturnOrderLine.No+ ' đã có, không thể thêm tiếp';
                }
            }
        }else{
            if(tbPurchaseReturnOrderLine.Quantity>0){
                let str = `SELECT [Quantity],[Return Qty_ Shipped (Base)] [ReturnQtyShippedBase],[Return Qty_ Shipped] [ReturnQtyShipped]
                        FROM [Purchase Invoice Line]
                        WHERE [Document No_]=N'${AccessData.IsDBNULL(parentRow.AppliestoDoc_No_,"")}' AND [RowID]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.RowID, 0)}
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
            let strSql = `INSERT INTO [Purchase Return Order Line]([Document Type],[Document No_],[Line No_],[Buy-from Vendor No_],[Type],[No_],[Location Code],[Posting Group],[Expected Receipt Date],[Description],[Description 2],[Unit of Measure],[Quantity],[Outstanding Quantity],[Qty_ to Invoice],[Qty_ to Receive],[Direct Unit Cost],[Unit Cost (LCY)],[VAT %],[Line Discount %],[Line Discount Amount],[Amount],[Amount Including VAT],[Unit Price (LCY)],[Allow Invoice Disc_],[Gross Weight],[Net Weight],[Units per Parcel],[Unit Volume],[Appl_-to Item Entry],[Job No_],[Phase Code],[Task Code],[Step Code],[Indirect Cost %],[Outstanding Amount],[Qty_ Rcd_ Not Invoiced],[Amt_ Rcd_ Not Invoiced],[Quantity Received],[Quantity Invoiced],[Receipt No_],[Receipt Line No_],[Profit %],[Pay-to Vendor No_],[Inv_ Discount Amount],[Vendor Item No_],[Sales Order No_],[Sales Order Line No_],[Drop Shipment],[Gen_ Bus_ Posting Group],[Gen_ Prod_ Posting Group],[VAT Calculation Type],[Transaction Type],[Transport Method],[Attached to Line No_],[Entry Point],[Area],[Transaction Specification],[Tax Area Code],[Tax Liable],[Tax Group Code],[Use Tax],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Currency Code],[Outstanding Amount (LCY)],[Amt_ Rcd_ Not Invoiced (LCY)],[Blanket Order No_],[Blanket Order Line No_],[VAT Amount],[Unit Cost],[Status],[Line Amount],[VAT Base Amount],[Inv_ Disc_ Amount to Invoice],[VAT Identifier],[IC Partner Ref_ Type],[IC Partner Reference],[Prod_ Order No_],[Variant Code],[Bin Code],[Qty_ per Unit of Measure],[Unit of Measure Code],[Quantity (Base)],[Outstanding Qty_ (Base)],[Qty_ to Invoice (Base)],[Qty_ to Receive (Base)],[Qty_ Rcd_ Not Invoiced (Base)],[Qty_ Received (Base)],[Qty_ Invoiced (Base)],[FA Posting Date],[FA Posting Type],[Depreciation Book Code],[Salvage Value],[Depr_ until FA Posting Date],[Depr_ Acquisition Cost],[Maintenance Code],[Insurance No_],[Budgeted FA No_],[Duplicate in Depreciation Book],[Use Duplication List],[Responsibility Center],[Cross-Reference No_],[Unit of Measure (Cross Ref_)],[Cross-Reference Type],[Cross-Reference Type No_],[Item Category Code],[Nonstock],[Purchasing Code],[Product Group Code],[Special Order],[Special Order Sales No_],[Special Order Sales Line No_],[Completely Received],[Requested Receipt Date],[Promised Receipt Date],[Lead Time Calculation],[Inbound Whse_ Handling Time],[Planned Receipt Date],[Order Date],[Allow Item Charge Assignment],([Quantity]-[Return Qty_ Shipped]) [Return Qty_ to Ship],([Quantity]-[Return Qty_ Shipped (Base)]) [Return Qty_ to Ship (Base)],[Return Qty_ Shipped Not Invd_],[Ret_ Qty_ Shpd Not Invd_(Base)],[Return Shpd_ Not Invd_],[Return Shpd_ Not Invd_ (LCY)],[Return Qty_ Shipped],[Return Qty_ Shipped (Base)],[Return Shipment No_],[Return Shipment Line No_],[Return Reason Code],[Routing No_],[Operation No_],[Work Center No_],[Finished],[Prod_ Order Line No_],[Overhead Rate],[MPS Order],[Planning Flexibility],[Safety Lead Time],[Routing Reference No_],[Original Country],[Lot No_],[Expiration Date],[Experiment No_],[Usage %],[Checked],[Error],[Sold],[Temped],[Priority],[No_ 2],[IF Amount],[Free of Purchase Account],[Amount 2],[Print],[Description 1],[Category Code],[Diameter],[Sub Group Code],[Surface],[Height],[Payment No_],[Width],[Length],[Quantity Received (Base)],[Item Specification],[Item Name],[Order Line No_],[Date of Manufacture],[Test Result],[QA Comments],[Unit Price],[Unit Average])
                        SELECT [Document Type],N'${AccessData.IsDBNULL(parentRow.No_, "")}' [Document No_],[Line No_],N'${AccessData.IsDBNULL(parentRow.BuyfromVendorNo_, "")}' [Buy-from Vendor No_],[Type],[No_],N'${AccessData.IsDBNULL(parentRow.LocationCode, "")}' [Location Code],[Posting Group],[Expected Receipt Date],[Description],[Description 2],[Unit of Measure],${tbPurchaseReturnOrderLine.Quantity} [Quantity],${tbPurchaseReturnOrderLine.Quantity} [Outstanding Quantity],0 [Qty_ to Invoice],
                        ${tbPurchaseReturnOrderLine.Quantity} [Qty_ to Receive],[Direct Unit Cost],[Unit Cost (LCY)],[VAT %],[Line Discount %],${tbPurchaseReturnOrderLine.LineDiscountAmount} [Line Discount Amount],${tbPurchaseReturnOrderLine.Amount} [Amount],${tbPurchaseReturnOrderLine.AmountIncludingVAT} [Amount Including VAT],[Unit Price (LCY)],[Allow Invoice Disc_],[Gross Weight],[Net Weight],[Units per Parcel],[Unit Volume],
                        [Appl_-to Item Entry],[Job No_],[Phase Code],[Task Code],[Step Code],[Indirect Cost %],${tbPurchaseReturnOrderLine.OutstandingAmount} [Outstanding Amount],0 [Qty_ Rcd_ Not Invoiced],${tbPurchaseReturnOrderLine.AmtRcdNotInvoiced} [Amt_ Rcd_ Not Invoiced],0 [Quantity Received],0 [Quantity Invoiced],'' [Receipt No_],0 [Receipt Line No_],[Profit %],
                        N'${AccessData.IsDBNULL(parentRow.BuyfromVendorNo_, "")}' [Pay-to Vendor No_],[Inv_ Discount Amount],[Vendor Item No_],[Sales Order No_],[Sales Order Line No_],[Drop Shipment],[Gen_ Bus_ Posting Group],[Gen_ Prod_ Posting Group],[VAT Calculation Type],[Transaction Type],[Transport Method],
                        [Attached to Line No_],[Entry Point],[Area],[Transaction Specification],[Tax Area Code],[Tax Liable],[Tax Group Code],[Use Tax],[VAT Bus_ Posting Group],[VAT Prod_ Posting Group],[Currency Code],${tbPurchaseReturnOrderLine.OutstandingAmountLCY} [Outstanding Amount (LCY)],${tbPurchaseReturnOrderLine.AmtRcdNotInvoicedLCY} [Amt_ Rcd_ Not Invoiced (LCY)]
                        ,[Blanket Order No_],[Blanket Order Line No_],${tbPurchaseReturnOrderLine.VATAmount} [VAT Amount],[Unit Cost],0 [Status],${tbPurchaseReturnOrderLine.LineAmount} [Line Amount],${tbPurchaseReturnOrderLine.VATBaseAmount} [VAT Base Amount],[Inv_ Disc_ Amount to Invoice],[VAT Identifier],[IC Partner Ref_ Type],[IC Partner Reference],[Prod_ Order No_],[Variant Code]
                        ,[Bin Code],[Qty_ per Unit of Measure],[Unit of Measure Code],0 [Quantity (Base)],0 [Outstanding Qty_ (Base)],0 [Qty_ to Invoice (Base)],0 [Qty_ to Receive (Base)],0 [Qty_ Rcd_ Not Invoiced (Base)],0 [Qty_ Received (Base)],0 [Qty_ Invoiced (Base)],
                        [FA Posting Date],[FA Posting Type],[Depreciation Book Code],[Salvage Value],[Depr_ until FA Posting Date],[Depr_ Acquisition Cost],[Maintenance Code],[Insurance No_],[Budgeted FA No_],[Duplicate in Depreciation Book],[Use Duplication List],
                        N'${AccessData.IsDBNULL(parentRow.ResponsibilityCenter, "")}' [Responsibility Center],[Cross-Reference No_],[Unit of Measure (Cross Ref_)],[Cross-Reference Type],[Cross-Reference Type No_],[Item Category Code],[Nonstock],[Purchasing Code],[Product Group Code],[Special Order],[Special Order Sales No_],
                        [Special Order Sales Line No_],[Completely Received],[Requested Receipt Date],[Promised Receipt Date],[Lead Time Calculation],[Inbound Whse_ Handling Time],[Planned Receipt Date],[Order Date],[Allow Item Charge Assignment],([Quantity]-[Return Qty_ Shipped]) [Return Qty_ to Ship],
                        ([Quantity]-[Return Qty_ Shipped (Base)]) [Return Qty_ to Ship (Base)],0 [Return Qty_ Shipped Not Invd_],0 [Ret_ Qty_ Shpd Not Invd_(Base)],[Return Shpd_ Not Invd_],[Return Shpd_ Not Invd_ (LCY)],[Return Qty_ Shipped],[Return Qty_ Shipped (Base)],'' [Return Shipment No_],0 [Return Shipment Line No_],
                        [Return Reason Code],[Routing No_],[Operation No_],[Work Center No_],[Finished],[Prod_ Order Line No_],[Overhead Rate],[MPS Order],[Planning Flexibility],[Safety Lead Time],[Routing Reference No_],[Original Country],[Lot No_],[Expiration Date],
                        [Experiment No_],[Usage %],[Checked],[Error],[Sold],[Temped],[Priority],[No_ 2],[IF Amount],[Free of Purchase Account],[Amount 2],0 [Print],[Description 1],[Category Code],[Diameter],[Sub Group Code],[Surface],[Height],[Payment No_],[Width],[Length]
                        ,([Quantity]-[Return Qty_ Shipped (Base)]) [Quantity Received (Base)],[Item Specification],[Item Name],[Order Line No_],[Date of Manufacture],[Test Result],[QA Comments],[Unit Price],[Unit Average]
                        FROM [Purchase Invoice Line]
                        WHERE [Document No_]=N'${AccessData.IsDBNULL(parentRow.AppliestoDoc_No_,"")}' AND [RowID]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.RowID,0)}
                        AND [Line No_]=${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.LineNo,0)} AND [No_]=N'${AccessData.IsDBNULL(tbPurchaseReturnOrderLine.No,"")}';`;           
            let pC = await AccessData.SetDatabase(id, pw, strSql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListDef(PageF, AccessData.IsDBNULL(parentRow.No_, ""));
                await handleClear();
                setLoading(false);
                //OpenNotic(0,"success", `Bạn đã cập nhật ${tbPurchaseReturnOrderLine.No} thành công!!!`,"s",null);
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

    const [ListItem2, setListItem2] = useState([]);
    const GetListItem2 = async () =>{
        setLoading(true);
        let strSQL = `SELECT a.[RowID],i.[Name] [FFItemName],a.[Document Type] DocumentType,a.[Document No_] DocumentNo,a.[Line No_] [LineNo],a.[Buy-from Vendor No_] BuyfromVendorNo,a.[Type] Type,a.[No_] No,a.[Location Code] LocationCode,a.[Posting Group] PostingGroup,a.[Expected Receipt Date] ExpectedReceiptDate,a.[Description] Description,a.[Description 2] Description2,a.[Unit of Measure] UnitofMeasure,a.[Quantity] Quantity,a.[Outstanding Quantity] OutstandingQuantity,a.[Qty_ to Invoice] QtytoInvoice,a.[Qty_ to Receive] QtytoReceive,a.[Direct Unit Cost] DirectUnitCost,a.[Unit Cost (LCY)] UnitCostLCY,a.[VAT %] VATPer,a.[Line Discount %] LineDiscountPer,a.[Line Discount Amount] LineDiscountAmount,a.[Amount] Amount,a.[Amount Including VAT] AmountIncludingVAT,a.[Unit Price (LCY)] UnitPriceLCY,a.[Allow Invoice Disc_] AllowInvoiceDisc,a.[Gross Weight] GrossWeight,a.[Net Weight] NetWeight,a.[Units per Parcel] UnitsperParcel,a.[Unit Volume] UnitVolume,a.[Appl_-to Item Entry] AppltoItemEntry,a.[Job No_] JobNo,a.[Phase Code] PhaseCode,a.[Task Code] TaskCode,a.[Step Code] StepCode,a.[Indirect Cost %] IndirectCostPer,a.[Outstanding Amount] OutstandingAmount,a.[Qty_ Rcd_ Not Invoiced] QtyRcdNotInvoiced,a.[Amt_ Rcd_ Not Invoiced] AmtRcdNotInvoiced,a.[Quantity Received] QuantityReceived,a.[Quantity Invoiced] QuantityInvoiced,a.[Receipt No_] ReceiptNo,a.[Receipt Line No_] ReceiptLineNo,a.[Profit %] ProfitPer,a.[Pay-to Vendor No_] PaytoVendorNo,a.[Inv_ Discount Amount] InvDiscountAmount,a.[Vendor Item No_] VendorItemNo,a.[Sales Order No_] SalesOrderNo,a.[Sales Order Line No_] SalesOrderLineNo,a.[Drop Shipment] DropShipment,a.[Gen_ Bus_ Posting Group] GenBusPostingGroup,a.[Gen_ Prod_ Posting Group] GenProdPostingGroup,a.[VAT Calculation Type] VATCalculationType,a.[Transaction Type] TransactionType,a.[Transport Method] TransportMethod,a.[Attached to Line No_] AttachedtoLineNo,a.[Entry Point] EntryPoint,a.[Area] Area,a.[Transaction Specification] TransactionSpecification,a.[Tax Area Code] TaxAreaCode,a.[Tax Liable] TaxLiable,a.[Tax Group Code] TaxGroupCode,a.[Use Tax] UseTax,a.[VAT Bus_ Posting Group] VATBusPostingGroup,a.[VAT Prod_ Posting Group] VATProdPostingGroup,a.[Currency Code] CurrencyCode,a.[Outstanding Amount (LCY)] OutstandingAmountLCY,a.[Amt_ Rcd_ Not Invoiced (LCY)] AmtRcdNotInvoicedLCY,a.[Blanket Order No_] BlanketOrderNo,a.[Blanket Order Line No_] BlanketOrderLineNo,a.[VAT Amount] VATAmount,a.[Unit Cost] UnitCost,a.[Status] Status,a.[Line Amount] LineAmount,a.[VAT Base Amount] VATBaseAmount,a.[Inv_ Disc_ Amount to Invoice] InvDiscAmounttoInvoice,a.[VAT Identifier] VATIdentifier,a.[IC Partner Ref_ Type] ICPartnerRefType,a.[IC Partner Reference] ICPartnerReference,a.[Prod_ Order No_] ProdOrderNo,a.[Variant Code] VariantCode,a.[Bin Code] BinCode,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,a.[Unit of Measure Code] UnitofMeasureCode,a.[Quantity (Base)] QuantityBase,a.[Outstanding Qty_ (Base)] OutstandingQtyBase,a.[Qty_ to Invoice (Base)] QtytoInvoiceBase,a.[Qty_ to Receive (Base)] QtytoReceiveBase,a.[Qty_ Rcd_ Not Invoiced (Base)] QtyRcdNotInvoicedBase,a.[Qty_ Received (Base)] QtyReceivedBase,a.[Qty_ Invoiced (Base)] QtyInvoicedBase,a.[FA Posting Date] FAPostingDate,a.[FA Posting Type] FAPostingType,a.[Depreciation Book Code] DepreciationBookCode,a.[Salvage Value] SalvageValue,a.[Depr_ until FA Posting Date] DepruntilFAPostingDate,a.[Depr_ Acquisition Cost] DeprAcquisitionCost,a.[Maintenance Code] MaintenanceCode,a.[Insurance No_] InsuranceNo,a.[Budgeted FA No_] BudgetedFANo,a.[Duplicate in Depreciation Book] DuplicateinDepreciationBook,a.[Use Duplication List] UseDuplicationList,a.[Responsibility Center] ResponsibilityCenter,a.[Cross-Reference No_] CrossReferenceNo,a.[Unit of Measure (Cross Ref_)] UnitofMeasureCrossRef,a.[Cross-Reference Type] CrossReferenceType,a.[Cross-Reference Type No_] CrossReferenceTypeNo,a.[Item Category Code] ItemCategoryCode,a.[Nonstock] Nonstock,a.[Purchasing Code] PurchasingCode,a.[Product Group Code] ProductGroupCode,a.[Special Order] SpecialOrder,a.[Special Order Sales No_] SpecialOrderSalesNo,a.[Special Order Sales Line No_] SpecialOrderSalesLineNo,a.[Completely Received] CompletelyReceived,a.[Requested Receipt Date] RequestedReceiptDate,a.[Promised Receipt Date] PromisedReceiptDate,a.[Lead Time Calculation] LeadTimeCalculation,a.[Inbound Whse_ Handling Time] InboundWhseHandlingTime,a.[Planned Receipt Date] PlannedReceiptDate,a.[Order Date] OrderDate,a.[Allow Item Charge Assignment] AllowItemChargeAssignment,a.[Return Qty_ to Ship] ReturnQtytoShip,a.[Return Qty_ to Ship (Base)] ReturnQtytoShipBase,a.[Return Qty_ Shipped Not Invd_] ReturnQtyShippedNotInvd,a.[Ret_ Qty_ Shpd Not Invd_(Base)] RetQtyShpdNotInvdBase,a.[Return Shpd_ Not Invd_] ReturnShpdNotInvd,a.[Return Shpd_ Not Invd_ (LCY)] ReturnShpdNotInvdLCY,a.[Return Qty_ Shipped] ReturnQtyShipped,a.[Return Qty_ Shipped (Base)] ReturnQtyShippedBase,a.[Return Shipment No_] ReturnShipmentNo,a.[Return Shipment Line No_] ReturnShipmentLineNo,a.[Return Reason Code] ReturnReasonCode,a.[Routing No_] RoutingNo,a.[Operation No_] OperationNo,a.[Work Center No_] WorkCenterNo,a.[Finished] Finished,a.[Prod_ Order Line No_] ProdOrderLineNo,a.[Overhead Rate] OverheadRate,a.[MPS Order] MPSOrder,a.[Planning Flexibility] PlanningFlexibility,a.[Safety Lead Time] SafetyLeadTime,a.[Routing Reference No_] RoutingReferenceNo,a.[Original Country] OriginalCountry,a.[Lot No_] LotNo,a.[Expiration Date] ExpirationDate,a.[Experiment No_] ExperimentNo,a.[Usage %] UsagePer,a.[Checked] Checked,a.[Error] Error,a.[Sold] Sold,a.[Temped] Temped,a.[Priority] Priority,a.[No_ 2] No2,a.[IF Amount] IFAmount,a.[Free of Purchase Account] FreeofPurchaseAccount,a.[Amount 2] Amount2,a.[Print] [Print],a.[Description 1] Description1,a.[Category Code] CategoryCode,a.[Diameter] Diameter,a.[Sub Group Code] SubGroupCode,a.[Surface] Surface,a.[Height] Height,a.[Payment No_] PaymentNo,a.[Width] Width,a.[Length] Length,a.[Quantity Received (Base)] QuantityReceivedBase,a.[Item Specification] ItemSpecification,a.[Item Name] ItemName,a.[Order Line No_] OrderLineNo,a.[Date of Manufacture] DateofManufacture,a.[Test Result] TestResult,a.[QA Comments] QAComments,a.[Unit Price] UnitPrice,a.[Unit Average] UnitAverage
            FROM [Purchase Invoice Line] a 
            LEFT JOIN [Item] i ON a.[No_]=i.[No_]
            WHERE a.[Document No_]=N'${parentRow.AppliestoDoc_No_}'
            ORDER BY a.[RowID];`;
        let h = await AccessData.GetDataTable(id,pw,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.No + " " + item.FFItemName, 
                    value: item.No,
                    item:item
                }));
                setListItem2(newdt2);
            }  
        }
        setLoading(false); 
    }
    
    const [tbPurchaseReturnOrderLine, settbPurchaseReturnOrderLine] = useState(initPurChaseOrderLine);


    const LoadData = async () => {
        settbPurchaseReturnOrderLine(initPurChaseOrderLine);
        await GetListItem2();
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] "
                    title={<FaPlus size={18} color="#fff" title="Thêm hàng hóa đơn hàng" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title={"Thêm hàng hóa đơn hàng #"+DocNo}
                    closeBtn
                    titleBtn="Thêm"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] py-3 px-2 items-center justify-start w-[700px] max-[699px]:w-screen flex-wrap">
                        <RowInput valueinput={tbPurchaseReturnOrderLine.No} List={ListItem2} type={0} params={{
                            type: 0, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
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

export default Add;
