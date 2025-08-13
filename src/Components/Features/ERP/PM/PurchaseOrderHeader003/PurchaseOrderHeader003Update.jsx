import { useEffect, useState } from "react";
import Modal from "../../../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../../../Common/Input";
import Label from "../../../../Common/Label";
import InputContainer from "../../../../Container/InputContainer";
import moment from "moment";
// import Loading from "../../../../Common/Loading";
import AccessData from "../../../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import RowInput from "../../../../Views/RowInput/RowInput";
import SelectList from "../../../../Common/SelectList";
import { strTransMethodCode, strPayMethodCode, strPayTermCode, strPurchaserCode } from "../../../../../SQLQueries/PurchaseOrder001Queries"
import { useAppContext } from "../../../../../Context/AppProvider";

function PurchaseOrderHeader003Update({
    idsql,
    pwsql,
    itemSelect,
    GetListDef,
    ReloadDataSelected,
    PageF,
    setItemSelect,
    nameOfTable,
}) {
    // const [itemSelect, setItemSelect] = useState({});
    const [tbItem, setTBItem] = useState(itemSelect);
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    const {
        // id: id,
        // pw: pw,
        // UserID: userID,
        // EmployeeNo: EmployeeNo,
        ResponsibilityCenter: resOrder,
        SourceCode: srcOrder,
        LocationCode: LocationCode,
    } = location.state.params.tb[0];

    const handleSelect = async (name, value, item) => {
        if (name === "LocationCode") {
            let sc = "";
            let rp = "";
            if (item) {
                let t = item.item;
                sc = AccessData.IsDBNULL(t.SourceCode, "");
                rp = AccessData.IsDBNULL(t.ResponsibilityCenter, "");
            }
            setTBItem((pre) => ({
                ...pre,
                [name]: value,
                ["SourceCode"]: sc,
                ["ResponsibilityCenter"]: rp,
            }));
        }
        else if (name === "BuyfromVendorNo") {
            let vbp = "";
            if (item) {
                vbp = AccessData.IsDBNULL(item.item.VATBusPostingGroup, "");
            }
            setTBItem((pre) => ({
                ...pre,
                [name]: value,
                ["PaytoVendorNo"]: value,
                ["VATBusPostingGroup"]: vbp,
            }));
        }
        else if (name === "CurrencyCode") {
            let cf = 1;
            if (item) {
                let t = item.item;
                cf = AccessData.IsDBNULL(t.Factor, 1);
            }
            setTBItem((pre) => ({
                ...pre,
                [name]: value,
                ["CurrencyFactor"]: cf,
                ["OverheadRate"]: cf,
            }));
        }
        else if (name === "PaymentTermsCode") {
            let v = AccessData.IsDBNULL(value, "");
            let DocumentDate = moment(tbItem.DocumentDate).format('yyyy-MM-DD');
            let DueDate = DocumentDate;
            if (item) {
                let t = item.item;
                let DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation, 0));
                DueDate = moment(DocumentDate).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
            }
            setTBItem((pre) => ({
                ...pre,
                [name]: v,
                ["DueDate"]: DueDate,
            }));
        }
        else {
            setTBItem((pre) => ({
                ...pre,
                [name]: value,
            }));
        }
    };
    const HandlerRowInputChange = async (value, type, item) => {
        if (type === 1) {
            await handleSelect("SourceCode", value, item);
        }
        else if (type === 2) {
            await handleSelect("ResponsibilityCenter", value, item);
        }
        else if (type === 3) {
            await handleSelect("LocationCode", value, item);
        }
        else if (type === 4) {
            await handleSelect("BuyfromVendorNo", value, item);
        }
        else if (type === 5) {
            await handleSelect("PaytoVendorNo", value, item);
        }
        else if (type === 6) {
            await handleSelect("TaxVendorNo", value, item);
        }
        else if (type === 7) {
            await handleSelect("CurrencyCode", value, item);
        }
    }
    const handleChange = async (e, type, item) => {
        if (type === 94) {
            let a = AccessData.IsDBNULL(e, "");
            setTBItem((pre) => ({
                ...pre,
                ["PostingDescription"]: a,
            }));

        }
        else {
            const { name, value } = e.target;
            if (name === "PostingDate") {
                let ps = moment(value).format('yyyy-MM-DD');
                let ptc = AccessData.IsDBNULL(tbItem.PaymentTermsCode, "");
                let DueDate = ps;
                let DueDateCalculation = 0;
                if (ptc !== "") {
                    let p = await AccessData.GetPaymentTermsSetup(idsql, pwsql, ptc);
                    if (p) {
                        let t = p.value[0][0];
                        DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation, 0));
                        DueDate = moment(ps).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
                    }
                }

                setTBItem((pre) => ({
                    ...pre,
                    [name]: ps,
                    ["DocumentDate"]: ps,
                    ["DueDate"]: DueDate,
                }));
            }
            else if (name === "DocumentDate") {
                let dd = moment(value).format('yyyy-MM-DD');
                let ptc = AccessData.IsDBNULL(tbItem.PaymentTermsCode, "");
                let DueDate = dd;
                let DueDateCalculation = 0;
                if (ptc !== "") {
                    let p = await AccessData.GetPaymentTermsSetup(idsql, pwsql, ptc);
                    if (p) {
                        let t = p.value[0][0];
                        DueDateCalculation = parseInt(AccessData.IsDBNULL(t.DueDateCalculation, 0));
                        DueDate = moment(dd).add(DueDateCalculation, 'days').format('yyyy-MM-DD');
                    }
                }
                setTBItem((pre) => ({
                    ...pre,
                    [name]: dd,
                    ["DueDate"]: DueDate,
                }));
            }
            else if (name === "CurrencyFactor") {
                setTBItem((pre) => ({
                    ...pre,
                    [name]: value,
                    ["OverheadRate"]: value,
                }));
            }
            else {
                setTBItem((pre) => ({
                    ...pre,
                    [name]: value,
                }));
            }
        }
    };
    const ResetValueColumn = () => {
        setItemSelect([]);
    }
    const handleSubmit = async () => {
        setLoading(true);
        if (tbItem === itemSelect) { return { status: "success" }; } //Có thay đổi
        let dn = AccessData.IsDBNULL(tbItem.No, "");
        let rid = AccessData.IsDBNULL(tbItem.RowID, 0);
        if(dn==="" || rid<1){
            setLoading(false);
            setNotic({
                result: "error",
                message: "Chưa chọn đơn hàng để cập nhật\r\n",
            });
            return;
        }else if (tbItem.BuyfromVendorNo === "" || tbItem.PaytoVendorNo === "") {
            setLoading(false);
            setNotic({
                result: "error",
                message: "Nhà cung cấp mua và nhà cung cấp thanh toán không được trống\r\n",
            });
            return;
        }
        else if (tbItem.LocationCode === "" || tbItem.SourceCode === "" || tbItem.ResponsibilityCenter === "") {
            setLoading(false);
            setNotic({
                result: "error",
                message: "Mã kho hoặc chi nhánh hoặc TTPP không được trống\r\n",
            });
            return;
        }
        else if (tbItem.CurrencyFactor === "" || tbItem.CurrencyFactor <= 1) {
            setLoading(false);
            setNotic({
                result: "error",
                message: "Tiền tệ không được trống, hoặc tỷ giá phải lớn hơn 1\r\n",
            });
            return;
        } else {
            let oldOverHeadRate=parseFloat(AccessData.IsDBNULL(itemSelect.OverheadRate,0));
            let newRate=parseFloat(AccessData.IsDBNULL(tbItem.OverheadRate,0));
            let oldLocation = AccessData.IsDBNULL(itemSelect.LocationCode,"");
            let newLocation = AccessData.IsDBNULL(tbItem.LocationCode,"");
            let oldPayVendor = AccessData.IsDBNULL(itemSelect.PaytoVendorNo,"");
            let newPayVendor = AccessData.IsDBNULL(tbItem.PaytoVendorNo,"");

            let strSql = `UPDATE [${nameOfTable}] set                             
                            [Buy-from Vendor No_]=N'${AccessData.IsDBNULL(tbItem.BuyfromVendorNo, '')}'
                            ,[Posting Description]=N'${AccessData.IsDBNULL(tbItem.PostingDescription, '')}'
                            ,[Posting Date]='${moment(tbItem.PostingDate).format('yyyy-MM-DD')}'
                            ,[Location Code]=N'${AccessData.IsDBNULL(tbItem.LocationCode, '')}'
                            ,[Document Date]='${moment(tbItem.DocumentDate).format('yyyy-MM-DD')}'
                            ,[Order Date]='${moment(tbItem.OrderDate).format('yyyy-MM-DD')}'
                            ,[Requested Receipt Date]='${moment(tbItem.RequestedReceiptDate).format('yyyy-MM-DD')}'
                            ,[Transport Method]=N'${AccessData.IsDBNULL(tbItem.TransportMethod, '')}'
                            ,[Pay-to Vendor No_]=N'${AccessData.IsDBNULL(tbItem.PaytoVendorNo, '')}'
                            ,[Payment Method Code]=N'${AccessData.IsDBNULL(tbItem.PaymentMethodCode, '')}'
                            ,[Payment Terms Code]=N'${AccessData.IsDBNULL(tbItem.PaymentTermsCode, '')}'
                            ,[Tax Due Date]='${moment(tbItem.TaxDueDate).format('yyyy-MM-DD')}'
                            ,[VAT Bus_ Posting Group]=N'${AccessData.IsDBNULL(tbItem.VATBusPostingGroup, '')}'
                            ,[External Document No_]=N'${AccessData.IsDBNULL(tbItem.ExternalDocumentNo, '')}'
                            ,[Currency Code]=N'${AccessData.IsDBNULL(tbItem.CurrencyCode, '')}'
                            ,[Currency Factor]=${AccessData.IsDBNULL(tbItem.CurrencyFactor, 0)}
                            ,[Purchaser Code]=N'${AccessData.IsDBNULL(tbItem.PurchaserCode, '')}'                            
                            ,[Overhead Rate]=${AccessData.IsDBNULL(tbItem.OverheadRate, 0)}
                            ,[Customs Department]=N'${AccessData.IsDBNULL(tbItem.CustomsDepartment, '')}'
                            ,[Due Date]='${moment(tbItem.DueDate).format('yyyy-MM-DD HH:mm')}'
                            ,[Order Address Code]=N'${AccessData.IsDBNULL(tbItem.OrderAddressCode, '')}'
                            ,[Vendor Shipment No_]=N'${AccessData.IsDBNULL(tbItem.VendorShipmentNo, '')}'
                            ,[Tax Vendor No_]=N'${AccessData.IsDBNULL(tbItem.TaxVendorNo, '')}'
                            WHERE [RowID] = ${rid};                            
                    `;

            // ,[Document Type]=${AccessData.IsDBNULL(tbItem.DocumentType,0)}
            // ,[No_]=N'${AccessData.IsDBNULL(tbItem.No,'')}'
            // ,[Pay-to Name]=N'${AccessData.IsDBNULL(tbItem.PaytoName,'')}'
            // ,[Pay-to Name 2]=N'${AccessData.IsDBNULL(tbItem.PaytoName2,'')}'
            // ,[Pay-to Address]=N'${AccessData.IsDBNULL(tbItem.PaytoAddress,'')}'
            // ,[Pay-to Address 2]=N'${AccessData.IsDBNULL(tbItem.PaytoAddress2,'')}'
            // ,[Pay-to City]=N'${AccessData.IsDBNULL(tbItem.PaytoCity,'')}'
            // ,[Pay-to Contact]=N'${AccessData.IsDBNULL(tbItem.PaytoContact,'')}'
            // ,[Your Reference]=N'${AccessData.IsDBNULL(tbItem.YourReference,'')}'
            // ,[Ship-to Code]=N'${AccessData.IsDBNULL(tbItem.ShiptoCode,'')}'
            // ,[Ship-to Name]=N'${AccessData.IsDBNULL(tbItem.ShiptoName,'')}'
            // ,[Ship-to Name 2]=N'${AccessData.IsDBNULL(tbItem.ShiptoName2,'')}'
            // ,[Ship-to Address]=N'${AccessData.IsDBNULL(tbItem.ShiptoAddress,'')}'
            // ,[Ship-to Address 2]=N'${AccessData.IsDBNULL(tbItem.ShiptoAddress2,'')}'
            // ,[Ship-to City]=N'${AccessData.IsDBNULL(tbItem.ShiptoCity,'')}'
            // ,[Ship-to Contact]=N'${AccessData.IsDBNULL(tbItem.ShiptoContact,'')}'
            // ,[Expected Receipt Date]='${moment(tbItem.ExpectedReceiptDate).format('yyyy-MM-DD HH:mm')}'
            // ,[Payment Discount %]=${AccessData.IsDBNULL(tbItem.PaymentDiscountPer,0)}
            // ,[Pmt_ Discount Date]='${moment(tbItem.PmtDiscountDate).format('yyyy-MM-DD HH:mm')}'
            // ,[Shipment Method Code]=N'${AccessData.IsDBNULL(tbItem.ShipmentMethodCode,'')}'
            // ,[Vendor Posting Group]=N'${AccessData.IsDBNULL(tbItem.VendorPostingGroup,'')}'
            // ,[Prices Including VAT]=${AccessData.IsDBNULL(tbItem.PricesIncludingVAT,0)}
            // ,[Invoice Disc_ Code]=N'${AccessData.IsDBNULL(tbItem.InvoiceDiscCode,'')}'
            // ,[Language Code]=N'${AccessData.IsDBNULL(tbItem.LanguageCode,'')}'
            // ,[Order Class]=N'${AccessData.IsDBNULL(tbItem.OrderClass,'')}'
            // ,[No_ Printed]=${AccessData.IsDBNULL(tbItem.NoPrinted,0)}
            // ,[On Hold]=N'${AccessData.IsDBNULL(tbItem.OnHold,'')}'
            // ,[Applies-to Doc_ Type]=${AccessData.IsDBNULL(tbItem.AppliestoDocType,0)}
            // ,[Applies-to Doc_ No_]=N'${AccessData.IsDBNULL(tbItem.AppliestoDocNo,'')}'
            // ,[Bal_ Account No_]=N'${AccessData.IsDBNULL(tbItem.BalAccountNo,'')}'
            // ,[Job No_]=N'${AccessData.IsDBNULL(tbItem.JobNo,'')}'
            // ,[Receive]=${AccessData.IsDBNULL(tbItem.Receive,0)}
            // ,[Invoice]=${AccessData.IsDBNULL(tbItem.Invoice,0)}
            // ,[Receiving No_]=N'${AccessData.IsDBNULL(tbItem.ReceivingNo,'')}'
            // ,[Posting No_]=N'${AccessData.IsDBNULL(tbItem.PostingNo,'')}'
            // ,[Last Receiving No_]=N'${AccessData.IsDBNULL(tbItem.LastReceivingNo,'')}'
            // ,[Last Posting No_]=N'${AccessData.IsDBNULL(tbItem.LastPostingNo,'')}'
            // ,[Vendor Order No_]=N'${AccessData.IsDBNULL(tbItem.VendorOrderNo,'')}'
            // ,[Vendor Cr_ Memo No_]=N'${AccessData.IsDBNULL(tbItem.VendorCrMemoNo,'')}'
            // ,[VAT Registration No_]=N'${AccessData.IsDBNULL(tbItem.VATRegistrationNo,'')}'
            // ,[Sell-to Customer No_]=N'${AccessData.IsDBNULL(tbItem.SelltoCustomerNo,'')}'
            // ,[Reason Code]=N'${AccessData.IsDBNULL(tbItem.ReasonCode,'')}'
            // ,[Transaction Type]=N'${AccessData.IsDBNULL(tbItem.TransactionType,'')}'
            // ,[VAT Country Code]=N'${AccessData.IsDBNULL(tbItem.VATCountryCode,'')}'
            // ,[Buy-from Vendor Name]=N'${AccessData.IsDBNULL(tbItem.BuyfromVendorName,'')}'
            // ,[Buy-from Vendor Name 2]=N'${AccessData.IsDBNULL(tbItem.BuyfromVendorName2,'')}'
            // ,[Buy-from Address]=N'${AccessData.IsDBNULL(tbItem.BuyfromAddress,'')}'
            // ,[Buy-from Address 2]=N'${AccessData.IsDBNULL(tbItem.BuyfromAddress2,'')}'
            // ,[Buy-from City]=N'${AccessData.IsDBNULL(tbItem.BuyfromCity,'')}'
            // ,[Buy-from Contact]=N'${AccessData.IsDBNULL(tbItem.BuyfromContact,'')}'
            // ,[Pay-to Post Code]=N'${AccessData.IsDBNULL(tbItem.PaytoPostCode,'')}'
            // ,[Pay-to County]=N'${AccessData.IsDBNULL(tbItem.PaytoCounty,'')}'
            // ,[Pay-to Country Code]=N'${AccessData.IsDBNULL(tbItem.PaytoCountryCode,'')}'
            // ,[Buy-from Post Code]=N'${AccessData.IsDBNULL(tbItem.BuyfromPostCode,'')}'
            // ,[Buy-from County]=N'${AccessData.IsDBNULL(tbItem.BuyfromCounty,'')}'
            // ,[Buy-from Country Code]=N'${AccessData.IsDBNULL(tbItem.BuyfromCountryCode,'')}'
            // ,[Ship-to Post Code]=N'${AccessData.IsDBNULL(tbItem.ShiptoPostCode,'')}'
            // ,[Ship-to County]=N'${AccessData.IsDBNULL(tbItem.ShiptoCounty,'')}'
            // ,[Ship-to Country Code]=N'${AccessData.IsDBNULL(tbItem.ShiptoCountryCode,'')}'
            // ,[Bal_ Account Type]=${AccessData.IsDBNULL(tbItem.BalAccountType,0)}
            // ,[Entry Point]=N'${AccessData.IsDBNULL(tbItem.EntryPoint,'')}'
            // ,[Correction]=${AccessData.IsDBNULL(tbItem.Correction,0)}
            // ,[Area]=N'${AccessData.IsDBNULL(tbItem.Area,'')}'
            // ,[Transaction Specification]=N'${AccessData.IsDBNULL(tbItem.TransactionSpecification,'')}'
            // ,[Source Code]=N'${AccessData.IsDBNULL(tbItem.SourceCode,'')}'
            // ,[Posting No_ Series]=N'${AccessData.IsDBNULL(tbItem.PostingNoSeries,'')}'
            // ,[Receiving No_ Series]=N'${AccessData.IsDBNULL(tbItem.ReceivingNoSeries,'')}'
            // ,[Tax Area Code]=N'${AccessData.IsDBNULL(tbItem.TaxAreaCode,'')}'
            // ,[Tax Liable]=${AccessData.IsDBNULL(tbItem.TaxLiable,0)}
            // ,[VAT Bus_ Posting Group]=N'${AccessData.IsDBNULL(tbItem.VATBusPostingGroup,'')}'
            // ,[Applies-to ID]=N'${AccessData.IsDBNULL(tbItem.AppliestoID,'')}'
            // ,[VAT Base Discount %]=${AccessData.IsDBNULL(tbItem.VATBaseDiscountPer,0)}
            // ,[Status]=${AccessData.IsDBNULL(tbItem.Status,0)}
            // ,[Invoice Discount Calculation]=${AccessData.IsDBNULL(tbItem.InvoiceDiscountCalculation,0)}
            // ,[Invoice Discount Value]=${AccessData.IsDBNULL(tbItem.InvoiceDiscountValue,0)}
            // ,[Send IC Document]=${AccessData.IsDBNULL(tbItem.SendICDocument,0)}
            // ,[IC Status]=${AccessData.IsDBNULL(tbItem.ICStatus,0)}
            // ,[Buy-from IC Partner Code]=N'${AccessData.IsDBNULL(tbItem.BuyfromICPartnerCode,'')}'
            // ,[Pay-to IC Partner Code]=N'${AccessData.IsDBNULL(tbItem.PaytoICPartnerCode,'')}'
            // ,[IC Direction]=${AccessData.IsDBNULL(tbItem.ICDirection,0)}
            // ,[Doc_ No_ Occurrence]=${AccessData.IsDBNULL(tbItem.DocNoOccurrence,0)}
            // ,[Campaign No_]=N'${AccessData.IsDBNULL(tbItem.CampaignNo,'')}'
            // ,[Buy-from Contact No_]=N'${AccessData.IsDBNULL(tbItem.BuyfromContactNo,'')}'
            // ,[Pay-to Contact No_]=N'${AccessData.IsDBNULL(tbItem.PaytoContactNo,'')}'
            // ,[Responsibility Center]=N'${AccessData.IsDBNULL(tbItem.ResponsibilityCenter,'')}'
            // ,[Posting from Whse_ Ref_]=${AccessData.IsDBNULL(tbItem.PostingfromWhseRef,0)}
            // ,[Promised Receipt Date]='${moment(tbItem.PromisedReceiptDate).format('yyyy-MM-DD HH:mm')}'
            // ,[Lead Time Calculation]=N'${AccessData.IsDBNULL(tbItem.LeadTimeCalculation,'')}'
            // ,[Inbound Whse_ Handling Time]=N'${AccessData.IsDBNULL(tbItem.InboundWhseHandlingTime,'')}'
            // ,[Vendor Authorization No_]=N'${AccessData.IsDBNULL(tbItem.VendorAuthorizationNo,'')}'
            // ,[Return Shipment No_]=N'${AccessData.IsDBNULL(tbItem.ReturnShipmentNo,'')}'
            // ,[Return Shipment No_ Series]=N'${AccessData.IsDBNULL(tbItem.ReturnShipmentNoSeries,'')}'
            // ,[Ship]=${AccessData.IsDBNULL(tbItem.Ship,0)}
            // ,[Last Return Shipment No_]=N'${AccessData.IsDBNULL(tbItem.LastReturnShipmentNo,'')}'
            // ,[VAT Description]=N'${AccessData.IsDBNULL(tbItem.VATDescription,'')}'
            // ,[Date Received]='${moment(tbItem.DateReceived).format('yyyy-MM-DD HH:mm')}'
            // ,[Time Received]='${moment(tbItem.TimeReceived).format('yyyy-MM-DD HH:mm')}'
            // ,[Date Sent]='${moment(tbItem.DateSent).format('yyyy-MM-DD HH:mm')}'
            // ,[Time Sent]='${moment(tbItem.TimeSent).format('yyyy-MM-DD HH:mm')}'
            // ,[Vendor Quote No_]=N'${AccessData.IsDBNULL(tbItem.VendorQuoteNo,'')}'
            // ,[Original Country]=N'${AccessData.IsDBNULL(tbItem.OriginalCountry,'')}'
            // ,[Login ID]=N'${AccessData.IsDBNULL(tbItem.LoginID,'')}'
            // ,[MCP]=N'${AccessData.IsDBNULL(tbItem.MCP,'')}'
            // ,[Transport ID]=N'${AccessData.IsDBNULL(tbItem.TransportID,'')}'
            // ,[Driver Name]=N'${AccessData.IsDBNULL(tbItem.DriverName,'')}'
            // ,[Ordering User]=N'${AccessData.IsDBNULL(tbItem.OrderingUser,'')}'
            // ,[Delivery User]=N'${AccessData.IsDBNULL(tbItem.DeliveryUser,'')}'
            // ,[Invoicing User]=N'${AccessData.IsDBNULL(tbItem.InvoicingUser,'')}'
            // ,[Warehouse User]=N'${AccessData.IsDBNULL(tbItem.WarehouseUser,'')}'
            // ,[Picking User]=N'${AccessData.IsDBNULL(tbItem.PickingUser,'')}'
            // ,[Packing User]=N'${AccessData.IsDBNULL(tbItem.PackingUser,'')}'
            // ,[Free of Purchase Account]=N'${AccessData.IsDBNULL(tbItem.FreeofPurchaseAccount,'')}'
            // ,[Checked]=${AccessData.IsDBNULL(tbItem.Checked,0)}
            // ,[Container]=${AccessData.IsDBNULL(tbItem.Container,0)}
            // ,[No_ 2]=N'${AccessData.IsDBNULL(tbItem.No2,'')}'
            // ,[Transfer]=${AccessData.IsDBNULL(tbItem.Transfer,0)}
            // ,[THC]=${AccessData.IsDBNULL(tbItem.THC,0)}
            // ,[System Date]='${moment(tbItem.SystemDate).format('yyyy-MM-DD HH:mm')}'
            // ,[Expected Receipt To Date]='${moment(tbItem.ExpectedReceiptToDate).format('yyyy-MM-DD HH:mm')}'
            // ,[Pricing Conditions]=N'${AccessData.IsDBNULL(tbItem.PricingConditions,'')}'
            // ,[Other Terms]=N'${AccessData.IsDBNULL(tbItem.OtherTerms,'')}'
            // ,[Require Adjustment]=N'${AccessData.IsDBNULL(tbItem.RequireAdjustment,'')}'
            // ,[Received Days]=N'${AccessData.IsDBNULL(tbItem.ReceivedDays,'')}'
            // ,[External Document Days]=N'${AccessData.IsDBNULL(tbItem.ExternalDocumentDays,'')}'
            // ,[Description]=N'${AccessData.IsDBNULL(tbItem.Description,'')}'
            // ,[Received No_]=N'${AccessData.IsDBNULL(tbItem.ReceivedNo,'')}'
            // ,[Days of Debt]=${AccessData.IsDBNULL(tbItem.DaysofDebt,0)}
            // ,[FFReceivedNo]=N'${AccessData.IsDBNULL(tbItem.FFReceivedNo,'')}'
            // ,[FFReceivedDate]='${moment(tbItem.FFReceivedDate).format('yyyy-MM-DD HH:mm')}'
            // ,[Order Type]=${AccessData.IsDBNULL(tbItem.OrderType,0)}
            // ,[Departments]=N'${AccessData.IsDBNULL(tbItem.Departments,'')}'
            // ,[RowID]=${AccessData.IsDBNULL(tbItem.RowID,0)}
            // ,[TotalAmount]=${AccessData.IsDBNULL(tbItem.TotalAmount,0)}
            // ,[Delete Date]='${moment(tbItem.DeleteDate).format('yyyy-MM-DD HH:mm')}'

            let strUL = "";// ;
            if(tbItem.BuyfromVendorNo !== itemSelect.BuyfromVendorNo){
                strUL=`UPDATE [Purchase Order Line] set [Buy-from Vendor No_]=N'${AccessData.IsDBNULL(tbItem.BuyfromVendorNo, '')}',
                        [Purchasing Code]=N'${AccessData.IsDBNULL(tbItem.BuyfromVendorNo, '')}'`;
            }

            if(newRate !== oldOverHeadRate){
                if(strUL!==""){
                    strUL += `, [Unit Cost (LCY)]= (([Unit Cost (LCY)]/${oldOverHeadRate})*${newRate}),
                            [Outstanding Amount (LCY)]= (([Outstanding Amount (LCY)]/${oldOverHeadRate})*${newRate}),
                            [Amt_ Rcd_ Not Invoiced (LCY)]= (([Amt_ Rcd_ Not Invoiced (LCY)]/${oldOverHeadRate})*${newRate}),
                            [VAT Amount]= (([VAT Amount]/${oldOverHeadRate})*${newRate}),
                            [VAT Base Amount]= (([VAT Base Amount]/${oldOverHeadRate})*${newRate}),
                            [Amount Including VAT]= (([Amount Including VAT]/${oldOverHeadRate})*${newRate}),
                            [Line Amount]= (([Line Amount]/${oldOverHeadRate})*${newRate}) `;
                } else {
                    strUL = `UPDATE [Purchase Order Line] set                             
                            [Unit Cost (LCY)]= (([Unit Cost (LCY)]/${oldOverHeadRate})*${newRate}),
                            [Outstanding Amount (LCY)]= (([Outstanding Amount (LCY)]/${oldOverHeadRate})*${newRate}),
                            [Amt_ Rcd_ Not Invoiced (LCY)]= (([Amt_ Rcd_ Not Invoiced (LCY)]/${oldOverHeadRate})*${newRate}),
                            [VAT Amount]= (([VAT Amount]/${oldOverHeadRate})*${newRate}),
                            [VAT Base Amount]= (([VAT Base Amount]/${oldOverHeadRate})*${newRate}),
                            [Amount Including VAT]= (([Amount Including VAT]/${oldOverHeadRate})*${newRate}),
                            [Line Amount]= (([Line Amount]/${oldOverHeadRate})*${newRate}) `;
                }
            }
            if(newLocation !== oldLocation){
                if(strUL!==""){
                    strUL +=`,[Location Code]=N'${AccessData.IsDBNULL(tbItem.LocationCode, '')}'`;
                }
                else{
                   strUL +=`UPDATE [Purchase Order Line] set [Location Code]=N'${AccessData.IsDBNULL(tbItem.LocationCode, '')}'`;
                }
            } 
            if(newPayVendor !== oldPayVendor){
                if(strUL!==""){
                    strUL +=`,[Pay-to Vendor No_]=N'${AccessData.IsDBNULL(tbItem.PaytoVendorNo, '')}'`;
                }
                else{
                   strUL +=`UPDATE [Purchase Order Line] set [Pay-to Vendor No_]=N'${AccessData.IsDBNULL(tbItem.PaytoVendorNo, '')}'`;
                }
            }             
            if(strUL!==""){
                strSql += strUL + ` WHERE [Document No_] = N'${dn}';`;
            }
          
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListDef(PageF);
                setItemSelect(tbItem);
                setNotic({
                    result: "success",
                    message: `Bạn đã cập nhật ${dn} thành công!!!`,
                });
                await ReloadDataSelected(dn);
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
                });
                setLoading(false);
            }
        }
    };

    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    const [listCurrency, setListCurrency] = useState([]);
    const [listVendor, setListVendor] = useState([]);
    useEffect(() => {
        setTBItem(itemSelect);
        (async () => {
            let OSc = "";
            if (srcOrder.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", srcOrder.toString(), 0); }
            let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListSourceCode(l);
            }
            OSc = "";
            if (resOrder.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", resOrder.toString(), 0); }
            h = null;
            h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListRespon(l);
            }
            OSc = "";
            if (LocationCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "r.Code", LocationCode.toString(), 0); }
            if (srcOrder.toString().length > 0) { OSc += AccessData.CheckRangeLike(" AND ", "r.[Source Code]", srcOrder.toString(), 0); }
            if (resOrder.toString().length > 0) { OSc += AccessData.CheckRangeLike(" AND ", "r.[Responsibility Center]", resOrder.toString(), 0); }
            h = null;
            h = await AccessData.GetListLocation(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListLocation(l);
            }
            h = null;
            h = await AccessData.GetListVendor(idsql, pwsql, "");
            if (h) {
                setListVendor(h.value[0]);
            }
            h = null;
            h = await AccessData.GetListCurrency(idsql, pwsql, "", 1);
            if (h) {
                setListCurrency(h.value[0]);
            }

        })();
    }, [itemSelect?.RowID]);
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
                    title="Chỉnh sửa dữ liệu"
                    closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="update"
                    handleSubmit={handleSubmit}
                // handleClear={handleClearClasses}
                >
                    <div className="flex flex-row flex-wrap relative h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full items-start">
                        <RowInput valueinput={tbItem.BuyfromVendorNo} List={listVendor} type={0} params={{
                            type: 4, kind: 'selectwitem', id: 'BuyfromVendorNo', mode: '', showSearch: true,
                            title: 'Mua từ NCC:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={tbItem.LocationCode} List={ListLocation} type={0} params={{
                            type: 3, kind: 'selectwitem', id: 'LocationCode', mode: '', showSearch: true,
                            title: 'Mã Kho:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày ghi sổ: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="PostingDate"
                                    name="PostingDate"
                                    value={moment(tbItem.PostingDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                    readOnly
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày chứng từ: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="DocumentDate"
                                    name="DocumentDate"
                                    value={moment(tbItem.DocumentDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <RowInput valueinput={tbItem.CurrencyCode} List={listCurrency} type={0} params={{
                            type: 7, kind: 'selectwitem', id: 'CurrencyCode', mode: '', showSearch: true,
                            title: 'Tiền tệ:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tỷ giá (>1): " required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="CurrencyFactor"
                                    name="CurrencyFactor"
                                    value={tbItem.CurrencyFactor}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tỷ giá hải quan: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="OverheadRate"
                                    name="OverheadRate"
                                    value={moment(tbItem.OverheadRate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <RowInput valueinput={tbItem.PostingDescription} List={null} type={0} params={{
                                readOnly: false, allowClear: true, type: 94, kind: 'textarea', id: 'Posting Description', mode: '',
                                title: 'Ghi chú:', bgstyle1: 'flex flex-row flex-wrap w-1/4 w-full max-[500px]:mb-1', bgstyle2: 'w-1/4 max-[599px]:w-full pl-1', titlestyle: 'block text-[13px]', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border-[#d6d6d6] border rounded-md', inputstyle: ''
                            }} HandlerChange={handleChange} />
                        </InputContainer>
                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Chịu thuế" />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <Checkbox
                                    value={tbItem.TaxLiable}
                                    onChange={() => handleCheckbox("TaxLiable")}
                                />
                            </div>
                        </InputContainer> */}


                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã hồ sơ thầu: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="JobNo"
                                    name="JobNo"
                                    value={tbItem.JobNo}
                                    onChange={handleSelect}
                                    strSQL={strJobNo}
                                />
                            </div>
                        </InputContainer> */}

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày hợp đồng: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="OrderDate"
                                    name="OrderDate"
                                    value={moment(tbItem.OrderDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày YC nhận hàng: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="RequestedReceiptDate"
                                    name="RequestedReceiptDate"
                                    value={moment(tbItem.RequestedReceiptDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Cục hải quan: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="CustomsDepartment"
                                    name="CustomsDepartment"
                                    value={tbItem.CustomsDepartment}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="PT giao hàng: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="ShipmentMethodCode"
                                    name="ShipmentMethodCode"
                                    value={tbItem.ShipmentMethodCode}
                                    onChange={handleSelect}
                                    strSQL={strShipCode}
                                />
                            </div>
                        </InputContainer> */}

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="PT vận chuyển: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="TransportMethod"
                                    name="TransportMethod"
                                    value={tbItem.TransportMethod}
                                    onChange={handleSelect}
                                    strSQL={strTransMethodCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="PT thanh toán: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="PaymentMethodCode"
                                    name="PaymentMethodCode"
                                    value={tbItem.PaymentMethodCode}
                                    onChange={handleSelect}
                                    strSQL={strPayMethodCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Điều khoản TT: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="PaymentTermsCode"
                                    name="PaymentTermsCode"
                                    value={tbItem.PaymentTermsCode}
                                    onChange={handleSelect}
                                    strSQL={strPayTermCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày thanh toán: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="DueDate"
                                    name="DueDate"
                                    value={moment(tbItem.DueDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số tờ khai HQ: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="OrderAddressCode"
                                    name="OrderAddressCode"
                                    value={tbItem.OrderAddressCode}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số vận tải đơn: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="VendorShipmentNo"
                                    name="VendorShipmentNo"
                                    value={tbItem.VendorShipmentNo}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <RowInput valueinput={tbItem.PaytoVendorNo} List={listVendor} type={0} params={{
                            type: 5, kind: 'selectwitem', id: 'PaytoVendorNo', mode: '', showSearch: true,
                            title: 'NCC thanh toán:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />

                        <RowInput valueinput={tbItem.TaxVendorNo} List={listVendor} type={0} params={{
                            type: 6, kind: 'selectwitem', id: 'TaxVendorNo', mode: '', showSearch: true,
                            title: 'Cục HQ(Thuế):', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày nộp thuế: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="TaxDueDate"
                                    name="TaxDueDate"
                                    value={moment(tbItem.TaxDueDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Hóa đơn" />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <Checkbox
                                    value={tbItem.Invoice}
                                    onChange={() => handleCheckbox("Invoice")}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Đã nhận: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="Receive"
                                    name="Receive"
                                    value={tbItem.Receive}
                                    onChange={handleSelect}
                                    strSQL={strReceive}
                                />
                            </div>
                        </InputContainer> */}

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số chứng từ ngoại: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ExternalDocumentNo"
                                    name="ExternalDocumentNo"
                                    value={tbItem.ExternalDocumentNo}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="NV mua hàng: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="PurchaserCode"
                                    name="PurchaserCode"
                                    value={tbItem.PurchaserCode}
                                    onChange={handleSelect}
                                    strSQL={strPurchaserCode}
                                />
                            </div>
                        </InputContainer>

                        <RowInput valueinput={tbItem.SourceCode} List={ListSourceCode} type={0} params={{
                            readOnly: true, type: 1, kind: 'selectwitem', id: 'SourceCode', mode: '', showSearch: true,
                            title: 'Chi nhánh:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />

                        <RowInput valueinput={tbItem.ResponsibilityCenter} List={ListRespon} type={0} params={{
                            readOnly: true, type: 2, kind: 'select', id: 'ResponsibilityCenter', mode: '', showSearch: true,
                            title: 'TTPP:', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />

                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã nguyên do: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="ReasonCode"
                                    name="ReasonCode"
                                    value={tbItem.ReasonCode}
                                    onChange={handleSelect}
                                    strSQL={strReasonCode}
                                />
                            </div>
                        </InputContainer> */}



                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}
export default PurchaseOrderHeader003Update;
