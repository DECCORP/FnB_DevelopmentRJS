import { useEffect, useState } from "react";
import HeaderPage from "../../../Views/Menu/HeaderPage";
import { debounce } from "lodash";
import { Input, Label, Loading } from "../../../Common";
import AccessData from "../../../../AccessData/AccessData";
import moment from "moment";
import TabContent from "../../../Views/TabContent/TabContent";
import { Filter, InputContainer } from "../../../Container";
import {  getEndOfMonth } from "../../../Helpers/filterHelpers";
import RowInput from "../../../Views/RowInput/RowInput";

import Notic from "../../../Common/Notic";
import { Tab2, TabHeader2 } from '../../../Container/TabView';

import SalesReturnOrderLine001 from '../../../EntityDetails/ERP/SM/SalesReturnOrderLine001/SalesReturnOrderLine001';
import AddNewRow from '../../../Features/ERP/SM/SalesReturnOrderHeader001/AddNewRow';
import UpdateRow from '../../../Features/ERP/SM/SalesReturnOrderHeader001/UpdateRow';
import DeleteRow from "../../../Features/ERP/SM/SalesReturnOrderHeader001/DeleteRow";
import Button from "../../../Views/Button/Button";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { BsArrowClockwise, BsInfo } from "react-icons/bs";
import Pagination from "../../../Views/Pagination/Pagination";
import { TableAutomatic } from "../../../Common/TableAutomatic";
import { IoMdCheckbox } from "react-icons/io";
import { strTypeOrderReturn } from "../../../../SQLQueries/ERP/SM/SalesOrderHeader001Queries";
import SubmitSRO from "../../../Features/ERP/SM/SalesReturnOrderHeader001/SubmitSRO";
import ReOpenSRO from "../../../Features/ERP/SM/SalesReturnOrderHeader001/ReOpenSRO";
import RequireReceiptSRO from "../../../Features/ERP/SM/SalesReturnOrderHeader001/RequireReceiptSRO";
import SalesBarcodeReturnPost from "../../../Features/ERP/SM/SalesReturnOrderHeader001/SalesBarcodeReturnPost";

export default function SalesReturnOrderHeader001(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);
    const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    const [srcOrder] = useState(props.data.tb[0].SourceCode);
    const handleFilter = async () => {
        try {
            if ((filters.FFToDate < filters.FFFromDate) || !moment(filters.FFToDate).isValid() || !moment(filters.FFFromDate).isValid()) {
                setNotic({
                    result: "Error",
                    message: "Ngày tìm kiếm không đúng!!!",
                });
                return;
            }
            await GetListDef(1)

            return { status: 'success' }
        } catch (err) { console.log(err) }
    }

    const [ListRespon, setListRespon] = useState([]);

    const HandlerRowInputChange = (value, type, item) => {
        if (parseInt(type) === 504) {
            setFilters(pre => ({
                ...pre,
                FFRespon: value
            }));
        }

    }

    const handleChangeFilter = (e) => {
        const { name, value } = e.target;
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))

    }

    const [filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-01-01'),
        FFToDate: getEndOfMonth(),
        //ffuser is Acount
        FFUser: userID,
        FFSourceCode: srcOrder,
        //ffrespon is TTPP
        FFRespon: resOrder,
        FFExternalDocumentNo: '',
    });

    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState([]);
    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }

    const getListDataInt = async () => {
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                FROM [DataIntLookup] d 
                WHERE d.[YourReference] = N'TransferPlanningStatus'
                ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];`;
        //console.log('getListDataInt', strSQL);
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            let newdt = list.filter((item) => {
                return parseInt(item.Type) === 95;
            }).map((item) => ({
                label: item.Description,
                value: parseInt(item.Code),
                item: item
            }));

        }
    }

    const GetListDef = async (p) => {
        setLoading(true);
        let strSQL = `
            SELECT a.[RowID] RowID
            ,a.[Document Type] DocumentType
            ,a.[No_] No
            ,a.[Sell-to Customer No_] SelltoCustomerNo
            ,a.[Bill-to Name] BilltoName
            ,a.[Your Reference] YourReference
            ,a.[Ship-to Address] ShiptoAddress
            ,a.[Posting Date] PostingDate
            ,a.[Posting Description] PostingDescription
            ,a.[Payment Terms Code] PaymentTermsCode
            ,a.[Due Date] DueDate
            ,a.[Location Code] LocationCode
            ,a.[Currency Code] CurrencyCode
            ,a.[Currency Factor] CurrencyFactor
            ,a.[Customer Price Group] CustomerPriceGroup
            ,a.[Invoice Customer Code] InvoiceCustomerCode
            ,a.[Salesperson Code] SalespersonCode
            ,a.[Ship] Ship
            ,a.[Invoice] Invoice
            ,a.[Sell-to Contact] SelltoContact
            ,a.[Ship-to Post Code] ShiptoPostCode
            ,a.[Correction] Correction
            ,a.[Area] Area
            ,a.[Payment Method Code] PaymentMethodCode
            ,a.[Source Code] SourceCode
            ,a.[Status] Status
            ,a.[Responsibility Center] ResponsibilityCenter
            ,a.[Service Mgt_ Document] ServiceMgtDocument
            ,a.[Login ID] LoginID
            ,a.[System Date] SystemDate
            ,a.[Invoice Type] InvoiceType
            ,b.[Name] AS [bName]
            ,e.[Code] [StatusCode]
            ,e.[Description] [eStatus]            
            ,a.[Document Date] DocumentDate
            ,a.[External Document No_] ExternalDocumentNo
            ,a.[Job No_] JobNo
            ,p.[Name] JobName
            ,a.[Shipment Date] ShipmentDate
            ,a.[Shipment Method Code] ShipmentMethodCode
            ,a.[Sell-to County] SelltoCounty
            ,a.[Shipping Agent Code] ShippingAgentCode
            ,a.[Bill-to Customer No_] BilltoCustomerNo
            ,a.[Applies-to Doc_ Type] AppliestoDocType
            ,a.[Applies-to Doc_ No_] AppliestoDocNo
            ,a.[Receive] Receive
            -- ,a.[Bill-to Name 2] BilltoName2
            -- ,a.[Bill-to Address] BilltoAddress
            -- ,a.[Bill-to Address 2] BilltoAddress2
            -- ,a.[Bill-to City] BilltoCity
            -- ,a.[Bill-to Contact] BilltoContact
            -- ,a.[Ship-to Code] ShiptoCode
            -- ,a.[Ship-to Name] ShiptoName
            -- ,a.[Ship-to Name 2] ShiptoName2
            -- ,a.[Ship-to Address 2] ShiptoAddress2
            -- ,a.[Ship-to City] ShiptoCity
            -- ,a.[Ship-to Contact] ShiptoContact
            -- ,a.[Order Date] OrderDate
            -- ,a.[Payment Discount %] PaymentDiscountPer
            -- ,a.[Pmt_ Discount Date] PmtDiscountDate
            -- ,a.[Customer Posting Group] CustomerPostingGroup
            -- ,a.[Prices Including VAT] PricesIncludingVAT
            -- ,a.[Customer Disc_ Group] CustomerDiscGroup
            -- ,a.[Language Code] LanguageCode
            -- ,a.[Order Class] OrderClass
            -- ,a.[No_ Printed] NoPrinted
            -- ,a.[On Hold] OnHold
            -- ,a.[Bal_ Account No_] BalAccountNo
            -- ,a.[Shipping No_] ShippingNo
            -- ,a.[Posting No_] PostingNo
            -- ,a.[Last Shipping No_] LastShippingNo
            -- ,a.[Last Posting No_] LastPostingNo
            -- ,a.[VAT Registration No_] VATRegistrationNo
            -- ,a.[Combine Shipments] CombineShipments
            -- ,a.[Reason Code] ReasonCode
            -- ,a.[EU 3-Party Trade] EU3PartyTrade
            -- ,a.[Transaction Type] TransactionType
            -- ,a.[Transport Method] TransportMethod
            -- ,a.[VAT Country Code] VATCountryCode
            -- ,a.[Sell-to Customer Name] SelltoCustomerName
            -- ,a.[Sell-to Customer Name 2] SelltoCustomerName2
            -- ,a.[Sell-to Address] SelltoAddress
            -- ,a.[Sell-to Address 2] SelltoAddress2
            -- ,a.[Sell-to City] SelltoCity
            -- ,a.[Bill-to Post Code] BilltoPostCode
            -- ,a.[Bill-to County] BilltoCounty
            -- ,a.[Bill-to Country Code] BilltoCountryCode
            -- ,a.[Sell-to Post Code] SelltoPostCode
            -- ,a.[Sell-to Country Code] SelltoCountryCode
            -- ,a.[Ship-to County] ShiptoCounty
            -- ,a.[Ship-to Country Code] ShiptoCountryCode
            -- ,a.[Bal_ Account Type] BalAccountType
            -- ,a.[Exit Point] ExitPoint
            -- ,a.[Transaction Specification] TransactionSpecification
            -- ,a.[Package Tracking No_] PackageTrackingNo
            -- ,a.[Posting No_ Series] PostingNoSeries
            -- ,a.[Shipping No_ Series] ShippingNoSeries
            -- ,a.[Tax Area Code] TaxAreaCode
            -- ,a.[Tax Liable] TaxLiable
            -- ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
            -- ,a.[Reserve] Reserve
            -- ,a.[Applies-to ID] AppliestoID
            -- ,a.[VAT Base Discount %] VATBaseDiscountPer
            -- ,a.[Invoice Discount Calculation] InvoiceDiscountCalculation
            -- ,a.[Invoice Discount Value] InvoiceDiscountValue
            -- ,a.[Send IC Document] SendICDocument
            -- ,a.[IC Status] ICStatus
            -- ,a.[Sell-to IC Partner Code] SelltoICPartnerCode
            -- ,a.[Bill-to IC Partner Code] BilltoICPartnerCode
            -- ,a.[IC Direction] ICDirection
            -- ,a.[Doc_ No_ Occurrence] DocNoOccurrence
            -- ,a.[Campaign No_] CampaignNo
            -- ,a.[Sell-to Customer Template Code] SelltoCustomerTemplateCode
            -- ,a.[Sell-to Contact No_] SelltoContactNo
            -- ,a.[Bill-to Contact No_] BilltoContactNo
            -- ,a.[Bill-to Customer Template Code] BilltoCustomerTemplateCode
            -- ,a.[Opportunity No_] OpportunityNo
            -- ,a.[Shipping Advice] ShippingAdvice
            -- ,a.[Posting from Whse_ Ref_] PostingfromWhseRef
            -- ,a.[Promised Delivery Date] PromisedDeliveryDate
            -- ,a.[Shipping Time] ShippingTime
            -- ,a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime
            -- ,a.[Shipping Agent Service Code] ShippingAgentServiceCode
            -- ,a.[Return Receipt No_] ReturnReceiptNo
            -- ,a.[Return Receipt No_ Series] ReturnReceiptNoSeries
            -- ,a.[Last Return Receipt No_] LastReturnReceiptNo
            -- ,a.[Expiration Date] ExpirationDate
            -- ,a.[CP Status] CPStatus
            -- ,a.[Auto Created] AutoCreated
            -- ,a.[Web Site Code] WebSiteCode
            -- ,a.[Allow Line Disc_] AllowLineDisc
            -- ,a.[Get Shipment Used] GetShipmentUsed
            -- ,a.[VAT Description] VATDescription
            -- ,a.[Date Received] DateReceived
            -- ,a.[Time Received] TimeReceived
            -- ,a.[Date Sent] DateSent
            -- ,a.[Time Sent] TimeSent
            -- ,a.[Customer Quote No_] CustomerQuoteNo
            -- ,a.[Customer Order No_] CustomerOrderNo
            -- ,a.[MCP] MCP
            -- ,a.[Driver Name] DriverName
            -- ,a.[Transport ID] TransportID
            -- ,a.[Ordering User] OrderingUser
            -- ,a.[Delivery User] DeliveryUser
            -- ,a.[Invoicing User] InvoicingUser
            -- ,a.[Warehouse User] WarehouseUser
            -- ,a.[Picking User] PickingUser
            -- ,a.[Packing User] PackingUser
            -- ,a.[Recipient No_] RecipientNo
            -- ,a.[Line Discount %] LineDiscountPer
            -- ,a.[Line Discount Amount] LineDiscountAmount
            -- ,a.[Inv_ Temp_ Type] InvTempType
            -- ,a.[Inv_ Currency Type] InvCurrencyType
            -- ,a.[Inv_ Line Type] InvLineType
            -- ,a.[Custom Date] CustomDate
            -- ,a.[Custom No_] CustomNo
            -- ,a.[Bank Account Code] BankAccountCode
            -- ,a.[Bank Name] BankName
            -- ,a.[Bank Branch] BankBranch
            -- ,a.[Bank Address] BankAddress
            -- ,a.[Free of Purchase Account] FreeofPurchaseAccount
            -- ,a.[Day Of Grace] DayOfGrace
            -- ,a.[Error] Error
            -- ,a.[Scrap Percent] ScrapPercent
            -- ,a.[Tolerance %] TolerancePer
            -- ,a.[Delivery Employee No_] DeliveryEmployeeNo
            -- ,a.[Customer Destination] CustomerDestination
            -- ,a.[Other Terms] OtherTerms
            -- ,a.[External Document Days] ExternalDocumentDays
            -- ,a.[Require Adjustment] RequireAdjustment
            -- ,a.[Requested Ship Date] RequestedShipDate
            -- ,a.[Shipment Days] ShipmentDays
            -- ,a.[FFShippedNo] FFShippedNo
            -- ,a.[FFShippedDate] FFShippedDate
            -- ,a.[Days of Debt] DaysofDebt
            -- ,a.[Amend Date] AmendDate
            -- ,a.[Number of Amendment] NumberofAmendment
            -- ,a.[Quantity Sale Tolerant Percent] QuantitySaleTolerantPercent
            -- ,a.[DDLM] DDLM
            -- ,a.[TPLM] TPLM
            -- ,a.[Percent Discount] PercentDiscount
            -- ,a.[Percent Discount 2] PercentDiscount2
            -- ,a.[Amount Campaign] AmountCampaign
            -- ,a.[CARD_NUM] CARDNUM
            -- ,a.[PASSCODE] PASSCODE
            -- ,a.[SI_TR_ID] SITRID
            -- ,a.[BALANCE] BALANCE
            -- ,a.[DB_POINTS] DBPOINTS 
            ,a.[Requested Delivery Date] RequestedDeliveryDate
            FROM [Sales Return Order Header] a
            LEFT JOIN [Project] p ON a.[Job No_]=p.[No_]
            LEFT JOIN [Customer] b ON a.[Sell-to Customer No_] = b.[No_]
            LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] AND e.[type] = 97 and e.[YourReference] = 'StatusSalesReturn'
            LEFT JOIN [DataIntLookup] f ON a.[Applies-to Doc_ Type] = f.[Code] AND f.[type] = 96 and f.[YourReference] = 'AppliestoDocType'
            WHERE a.[Posting Date] >= '${ moment(filters.FFFromDate).format("yyyy-MM-DD 0:0:0")}' AND '${moment(filters.FFToDate).format("yyyy-MM-DD 23:59:59")}' >= a.[Posting Date]
            ${AccessData.CheckRange(" AND ", "a.[Responsibility Center]", filters.FFRespon, 0)}
            AND a.[Invoice] = 0
            AND 6 > a.[Status]
            ORDER BY a.[No_] DESC`;

        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (!h || !h.value || !Array.isArray(h.value) || h.value.length === 0) {
            console.error("Invalid data structure returned:", h);
            return; 
        }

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
        }
        setLoading(false);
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

    const ClickRow = async (item) => {
        if (Tabview === "g" || Tabview === "d") {
            if (itemSelect === item) {
                setItemSelect([]);
            } else {
                setItemSelect(item);
            }
        }

    }
    const OpenDetail = async () => {
        if (itemSelect) {
            // setItem(itemSelect);
            setTabview("d");

        }
    }

    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect(null);
        let strSQL = `SELECT TOP 1 a.[RowID] RowID
            ,a.[Document Type] DocumentType
            ,a.[No_] No
            ,a.[Sell-to Customer No_] SelltoCustomerNo
            ,a.[Bill-to Name] BilltoName
            ,a.[Your Reference] YourReference
            ,a.[Ship-to Address] ShiptoAddress
            ,a.[Posting Date] PostingDate
            ,a.[Posting Description] PostingDescription
            ,a.[Payment Terms Code] PaymentTermsCode
            ,a.[Due Date] DueDate
            ,a.[Location Code] LocationCode
            ,a.[Currency Code] CurrencyCode
            ,a.[Currency Factor] CurrencyFactor
            ,a.[Customer Price Group] CustomerPriceGroup
            ,a.[Invoice Customer Code] InvoiceCustomerCode
            ,a.[Salesperson Code] SalespersonCode
            ,a.[Ship] Ship
            ,a.[Invoice] Invoice
            ,a.[Sell-to Contact] SelltoContact
            ,a.[Ship-to Post Code] ShiptoPostCode
            ,a.[Correction] Correction
            ,a.[Area] Area
            ,a.[Payment Method Code] PaymentMethodCode
            ,a.[Source Code] SourceCode
            ,a.[Status] Status
            ,a.[Responsibility Center] ResponsibilityCenter
            ,a.[Service Mgt_ Document] ServiceMgtDocument
            ,a.[Login ID] LoginID
            ,a.[System Date] SystemDate
            ,a.[Invoice Type] InvoiceType
            ,b.[Name] AS [bName]
            ,e.[Code] [StatusCode]
            ,e.[Description] [eStatus]            
            ,a.[Document Date] DocumentDate
            ,a.[External Document No_] ExternalDocumentNo
            ,a.[Job No_] JobNo
            ,p.[Name] JobName
            ,a.[Shipment Date] ShipmentDate
            ,a.[Shipment Method Code] ShipmentMethodCode
            ,a.[Sell-to County] SelltoCounty
            ,a.[Shipping Agent Code] ShippingAgentCode
            ,a.[Bill-to Customer No_] BilltoCustomerNo
            -- ,a.[Bill-to Name 2] BilltoName2
            -- ,a.[Bill-to Address] BilltoAddress
            -- ,a.[Bill-to Address 2] BilltoAddress2
            -- ,a.[Bill-to City] BilltoCity
            -- ,a.[Bill-to Contact] BilltoContact
            -- ,a.[Ship-to Code] ShiptoCode
            -- ,a.[Ship-to Name] ShiptoName
            -- ,a.[Ship-to Name 2] ShiptoName2
            -- ,a.[Ship-to Address 2] ShiptoAddress2
            -- ,a.[Ship-to City] ShiptoCity
            -- ,a.[Ship-to Contact] ShiptoContact
            -- ,a.[Order Date] OrderDate
            -- ,a.[Payment Discount %] PaymentDiscountPer
            -- ,a.[Pmt_ Discount Date] PmtDiscountDate
            -- ,a.[Customer Posting Group] CustomerPostingGroup
            -- ,a.[Prices Including VAT] PricesIncludingVAT
            -- ,a.[Customer Disc_ Group] CustomerDiscGroup
            -- ,a.[Language Code] LanguageCode
            -- ,a.[Order Class] OrderClass
            -- ,a.[No_ Printed] NoPrinted
            -- ,a.[On Hold] OnHold
            -- ,a.[Applies-to Doc_ Type] AppliestoDocType
            -- ,a.[Applies-to Doc_ No_] AppliestoDocNo
            -- ,a.[Bal_ Account No_] BalAccountNo
            -- ,a.[Shipping No_] ShippingNo
            -- ,a.[Posting No_] PostingNo
            -- ,a.[Last Shipping No_] LastShippingNo
            -- ,a.[Last Posting No_] LastPostingNo
            -- ,a.[VAT Registration No_] VATRegistrationNo
            -- ,a.[Combine Shipments] CombineShipments
            -- ,a.[Reason Code] ReasonCode
            -- ,a.[EU 3-Party Trade] EU3PartyTrade
            -- ,a.[Transaction Type] TransactionType
            -- ,a.[Transport Method] TransportMethod
            -- ,a.[VAT Country Code] VATCountryCode
            -- ,a.[Sell-to Customer Name] SelltoCustomerName
            -- ,a.[Sell-to Customer Name 2] SelltoCustomerName2
            -- ,a.[Sell-to Address] SelltoAddress
            -- ,a.[Sell-to Address 2] SelltoAddress2
            -- ,a.[Sell-to City] SelltoCity
            -- ,a.[Bill-to Post Code] BilltoPostCode
            -- ,a.[Bill-to County] BilltoCounty
            -- ,a.[Bill-to Country Code] BilltoCountryCode
            -- ,a.[Sell-to Post Code] SelltoPostCode
            -- ,a.[Sell-to Country Code] SelltoCountryCode
            -- ,a.[Ship-to County] ShiptoCounty
            -- ,a.[Ship-to Country Code] ShiptoCountryCode
            -- ,a.[Bal_ Account Type] BalAccountType
            -- ,a.[Exit Point] ExitPoint
            -- ,a.[Transaction Specification] TransactionSpecification
            -- ,a.[Package Tracking No_] PackageTrackingNo
            -- ,a.[Posting No_ Series] PostingNoSeries
            -- ,a.[Shipping No_ Series] ShippingNoSeries
            -- ,a.[Tax Area Code] TaxAreaCode
            -- ,a.[Tax Liable] TaxLiable
            -- ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
            -- ,a.[Reserve] Reserve
            -- ,a.[Applies-to ID] AppliestoID
            -- ,a.[VAT Base Discount %] VATBaseDiscountPer
            -- ,a.[Invoice Discount Calculation] InvoiceDiscountCalculation
            -- ,a.[Invoice Discount Value] InvoiceDiscountValue
            -- ,a.[Send IC Document] SendICDocument
            -- ,a.[IC Status] ICStatus
            -- ,a.[Sell-to IC Partner Code] SelltoICPartnerCode
            -- ,a.[Bill-to IC Partner Code] BilltoICPartnerCode
            -- ,a.[IC Direction] ICDirection
            -- ,a.[Doc_ No_ Occurrence] DocNoOccurrence
            -- ,a.[Campaign No_] CampaignNo
            -- ,a.[Sell-to Customer Template Code] SelltoCustomerTemplateCode
            -- ,a.[Sell-to Contact No_] SelltoContactNo
            -- ,a.[Bill-to Contact No_] BilltoContactNo
            -- ,a.[Bill-to Customer Template Code] BilltoCustomerTemplateCode
            -- ,a.[Opportunity No_] OpportunityNo
            -- ,a.[Shipping Advice] ShippingAdvice
            -- ,a.[Posting from Whse_ Ref_] PostingfromWhseRef
            -- ,a.[Promised Delivery Date] PromisedDeliveryDate
            -- ,a.[Shipping Time] ShippingTime
            -- ,a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime
            -- ,a.[Shipping Agent Service Code] ShippingAgentServiceCode
            -- ,a.[Receive] Receive
            -- ,a.[Return Receipt No_] ReturnReceiptNo
            -- ,a.[Return Receipt No_ Series] ReturnReceiptNoSeries
            -- ,a.[Last Return Receipt No_] LastReturnReceiptNo
            -- ,a.[Expiration Date] ExpirationDate
            -- ,a.[CP Status] CPStatus
            -- ,a.[Auto Created] AutoCreated
            -- ,a.[Web Site Code] WebSiteCode
            -- ,a.[Allow Line Disc_] AllowLineDisc
            -- ,a.[Get Shipment Used] GetShipmentUsed
            -- ,a.[VAT Description] VATDescription
            -- ,a.[Date Received] DateReceived
            -- ,a.[Time Received] TimeReceived
            -- ,a.[Date Sent] DateSent
            -- ,a.[Time Sent] TimeSent
            -- ,a.[Customer Quote No_] CustomerQuoteNo
            -- ,a.[Customer Order No_] CustomerOrderNo
            -- ,a.[MCP] MCP
            -- ,a.[Driver Name] DriverName
            -- ,a.[Transport ID] TransportID
            -- ,a.[Ordering User] OrderingUser
            -- ,a.[Delivery User] DeliveryUser
            -- ,a.[Invoicing User] InvoicingUser
            -- ,a.[Warehouse User] WarehouseUser
            -- ,a.[Picking User] PickingUser
            -- ,a.[Packing User] PackingUser
            -- ,a.[Recipient No_] RecipientNo
            -- ,a.[Line Discount %] LineDiscountPer
            -- ,a.[Line Discount Amount] LineDiscountAmount
            -- ,a.[Inv_ Temp_ Type] InvTempType
            -- ,a.[Inv_ Currency Type] InvCurrencyType
            -- ,a.[Inv_ Line Type] InvLineType
            -- ,a.[Custom Date] CustomDate
            -- ,a.[Custom No_] CustomNo
            -- ,a.[Bank Account Code] BankAccountCode
            -- ,a.[Bank Name] BankName
            -- ,a.[Bank Branch] BankBranch
            -- ,a.[Bank Address] BankAddress
            -- ,a.[Free of Purchase Account] FreeofPurchaseAccount
            -- ,a.[Day Of Grace] DayOfGrace
            -- ,a.[Error] Error
            -- ,a.[Scrap Percent] ScrapPercent
            -- ,a.[Tolerance %] TolerancePer
            -- ,a.[Delivery Employee No_] DeliveryEmployeeNo
            -- ,a.[Customer Destination] CustomerDestination
            -- ,a.[Other Terms] OtherTerms
            -- ,a.[External Document Days] ExternalDocumentDays
            -- ,a.[Require Adjustment] RequireAdjustment
            -- ,a.[Requested Ship Date] RequestedShipDate
            -- ,a.[Shipment Days] ShipmentDays
            -- ,a.[FFShippedNo] FFShippedNo
            -- ,a.[FFShippedDate] FFShippedDate
            -- ,a.[Days of Debt] DaysofDebt
            -- ,a.[Amend Date] AmendDate
            -- ,a.[Number of Amendment] NumberofAmendment
            -- ,a.[Quantity Sale Tolerant Percent] QuantitySaleTolerantPercent
            -- ,a.[DDLM] DDLM
            -- ,a.[TPLM] TPLM
            -- ,a.[Percent Discount] PercentDiscount
            -- ,a.[Percent Discount 2] PercentDiscount2
            -- ,a.[Amount Campaign] AmountCampaign
            -- ,a.[CARD_NUM] CARDNUM
            -- ,a.[PASSCODE] PASSCODE
            -- ,a.[SI_TR_ID] SITRID
            -- ,a.[BALANCE] BALANCE
            -- ,a.[DB_POINTS] DBPOINTS 
            ,a.[Requested Delivery Date] RequestedDeliveryDate
            FROM [Sales Return Order Header] a
            LEFT JOIN [Project] p ON a.[Job No_]=p.[No_]
            LEFT JOIN [Customer] b ON a.[Sell-to Customer No_] = b.[No_]
            LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] AND e.[type] = 97 and e.[YourReference] = 'StatusSalesReturn'
            LEFT JOIN [DataIntLookup] f ON a.[Applies-to Doc_ Type] = f.[Code] AND f.[type] = 96 and f.[YourReference] = 'AppliestoDocType'
            WHERE a.[No_] =N'${docno}' `;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let item = list[0];
                setItemSelect(item);
                setTabview("d");
            }
        }

        setLoading(false);
    }

    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    }

    const RollBackMainPage = async () => {
        setTabview("g");
        ResetValueColumn();
    }
     
    const ListTypeOrderReturn = strTypeOrderReturn;
    useEffect(() => {
        (async () => {
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            await GetListDef(1);

            await getListDataInt();

            let OSc = "";
            if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
            let h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListRespon(l);
            }


        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);

    return (
        <div className='flex flex-wrap w-full h-full px-1 py-1 bg-transparent bg-cover'>
            <div className='flex w-full cursor-pointer h-7 hover:underline hover:underline-offset-1'>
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
                        {itemSelect && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <AddNewRow
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                listDef={listDef}
                                ReloadDataSelected={ReloadDataSelected}
                                setTabview={setTabview}
                            />
                        ) : (null)}
                        {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}

                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            <Filter handleFilter={handleFilter}>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Từ Ngày:' />
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Đến Ngày:' />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <RowInput valueinput={filters.FFRespon} List={ListRespon} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 504, kind: "select", id: "FFRowInput504", mode: "multiple",
                                    title: "TTPP", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} />
                            </Filter>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={false}
                            indexCol={false}
                            FixColumn={3}
                            ArrayColumn={{
                                Title: ['Số', 'Mã KH (mua)', 'Tên KH (mua)','Loại chứng từ','Chứng từ áp','Số hóa đơn VAT', 'Ghi chú', 'Mã kho', 'Địa chỉ', 'SĐT', 'Tuyến BH', 'Ngày ghi số', 'Ngày chứng từ', 'Số tham chiếu', 'Mã dự án', 'Tên dự án', 'PT thanh toán', 'Điều khoản TT', 'Ngày thanh toán', 'NV bán hàng', 'Mã KH (TT)', 'Mã KH (HĐ)', 'Nhóm giá bán', 'Mã tiền tệ', 'Tỷ giá', 'Chuyển nhập kho', 'Nhập kho', 'Hóa đơn',  'Chi nhánh', 'TTPP', 'Trạng thái', 'Login ID', 'Ngày lập'],
                                Column: ['No', 'SelltoCustomerNo', 'bName','AppliestoDocType','AppliestoDocNo','ExternalDocumentNo', 'PostingDescription', 'LocationCode', 'ShiptoAddress', 'SelltoContact', 'Area', 'PostingDate','DocumentDate', 'YourReference', 'JobNo', 'JobName', 'PaymentMethodCode', 'PaymentTermsCode', 'DueDate', 'SalespersonCode', 'BilltoCustomerNo', 'InvoiceCustomerCode', 'CustomerPriceGroup', 'CurrencyCode', 'CurrencyFactor', 'Receive', 'Ship', 'Invoice', 'SourceCode', 'ResponsibilityCenter', 'eStatus', 'LoginID', 'SystemDate'],
                                ColumnType: ['', '', '','','','', '', '', '', '', '', 'd', 'd', '', '', '', '', '', 'd', '', '', '', '', '', 'n|2', 'checkbox|1', 'checkbox|1', 'checkbox|1', '', '', '', '', 'dt'],
                                ColumnClass: ['left-0 min-w-24 max-w-24', 'left-24 min-w-24 max-w-24', 'left-48 min-w-52 max-w-52','','','', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnFormat: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '','','','', '', '', '', '', '', '', '', '', '', ''],
                                ReturnSumColumn: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '','','','', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnLookup: ['AppliestoDocType'],
                                ListLookup: [ListTypeOrderReturn]
                            }}
                            ArrayStyleRow={{
                                Column: ['Status', 'Status', 'Status', 'Status', 'Status','Status', 'Status', 'Status', 'Status'],
                                Logic: ['=', '=', '=', '=', '=', '=','=', '=', '='],
                                ValueLogic: [2, 3, 4, 5, 7,8, 104, 404, 100],
                                Style: ['trSt2', 'trSt3', 'trSt100', 'trSt5', 'trSt100', 'trSt100', 'trDeleted', 'trDeleted', 'trSt100']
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
            {itemSelect && Tabview === "d" &&
                    (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                    <Tab2>
                        <TabHeader2>
                            <div className="flex w-full">
                                <div className='flex flex-wrap w-3/12'>
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />
                                    <div className="flex w-5 max-[599px]:w-0"></div>
                                    {parseInt(itemSelect.RowID) > 0 && itemSelect.Status < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <UpdateRow
                                            itemSelect={itemSelect}
                                            GetListDef={GetListDef}
                                            PageF={PageF}
                                            ReloadDataSelected={ReloadDataSelected}
                                        />
                                    ) : (null)}
                                    {parseInt(itemSelect.RowID) > 0 && itemSelect.Status < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                                        <DeleteRow
                                            itemSelect={itemSelect}
                                            GetListDef={GetListDef}
                                            RollBackMainPage={RollBackMainPage}
                                            setTabview={setTabview}
                                            PageF={PageF} />
                                    ) : (null)}
                                </div>
                                <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                    {itemSelect && itemSelect.Status < 2 && itemSelect.Ship === 0 && itemSelect.Invoice === 0 ?
                                        <SubmitSRO
                                            itemSelect={itemSelect}
                                            ReloadDataSelected={ReloadDataSelected}
                                            GetListDef={GetListDef}
                                            PageF={PageF} />
                                        : <></>}
                                    {itemSelect && itemSelect.Status === 2 && itemSelect.Ship === 0 && itemSelect.Invoice === 0 ?
                                        <ReOpenSRO
                                            itemSelect={itemSelect}
                                            ReloadDataSelected={ReloadDataSelected}
                                            GetListDef={GetListDef}
                                            PageF={PageF} />
                                        : <></>}
                                        
                                    {itemSelect && itemSelect.Status === 2 && itemSelect.Ship === 0 && itemSelect.Invoice === 0 ?
                                        <RequireReceiptSRO
                                            itemSelect={itemSelect}
                                            ReloadDataSelected={RollBackMainPage}
                                            GetListDef={GetListDef}
                                            PageF={PageF} />
                                        : <></>}                                        
                                    {itemSelect && itemSelect.Status > 4 && itemSelect.Ship === 1 && itemSelect.Invoice === 0 && itemSelect.AppliestoDocType === 1 ?
                                        //Đối với trả lại của bill bán lẻ
                                        <SalesBarcodeReturnPost
                                            itemSelect={itemSelect}
                                            ReloadDataSelected={RollBackMainPage}
                                            GetListDef={GetListDef}
                                            PageF={PageF} />
                                        : <></>}
                                </div>
                            </div>
                        </TabHeader2>
                        <div className="flex flex-wrap items-center w-full mb-1">
                            <TabContent type={0} title={`#${itemSelect.No} - ${moment(itemSelect.PostingDate).format('DD/MM/yyyy')} - #${itemSelect.SelltoCustomerNo} ${itemSelect.bName}`} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-1 border border-t-0 border-blue-200">
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.No} /></div></InputContainer> */}
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã KH (mua): ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SelltoCustomerNo} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên KH mua: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline01`}
                                                    type="textarea" value={itemSelect.bName} /></div>
                                            </InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Chứng từ áp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.AppliestoDocNo} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số hóa đơn VAT: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ExternalDocumentNo} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ghi chú: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline02`}
                                                type="textarea" value={itemSelect.PostingDescription} />
                                        </div>
                                        </InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tổng thanh toán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label right className='text-base block md:mb-0 pr-3 pl-1 min-h-8 content-end font-bold bg2Light2' name={AccessData.FormatCurrency(itemSelect.AmountTE, 0, ",")} /></div></InputContainer> */}
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tiền hàng trả lại: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label right className='text-base block md:mb-0 pr-3 pl-1 min-h-8 content-end font-bold bg2Light2' name={AccessData.FormatCurrency(itemSelect.ScrapPercent,0,",")} /></div></InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã kho: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.LocationCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Địa chỉ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline01`}
                                                type="textarea" value={itemSelect.ShiptoAddress} />
                                        </div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='SĐT: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SelltoContact} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tuyến BH: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.Area} /></div></InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Có hóa đơn VAT: ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end'>
                                                {parseInt(itemSelect.ServiceMgtDocument) === 1 ? (<IoMdCheckbox size={20} color='#1c00d4' />) : (null)}
                                            </div>
                                        </InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Xuất ký gửi: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.cCorrection} /></div></InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày ghi số: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày chứng từ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số tham chiếu: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.YourReference} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã dự án: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.JobNo} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên dự án: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline01`}
                                                type="textarea" value={itemSelect.JobName} />
                                        </div></InputContainer>                                        
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='KM trị giá bill: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ShiptoPostCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Chứng từ ngoại: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ExternalDocumentNo} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày YC giao: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.RequestedDeliveryDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày xuất hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.ShipmentDate).format('DD/MM/yyyy')} /></div></InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='PT thanh toán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.PaymentMethodCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã Điều khoản TT: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.PaymentTermsCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày thanh toán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.DueDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='CQ giao nhận: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ShippingAgentCode} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='PT giao hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ShipmentMethodCode} /></div></InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='NV bán hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SalespersonCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã KH(TT): ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.BilltoCustomerNo} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã KH(HĐ): ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.InvoiceCustomerCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm giá bán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.CustomerPriceGroup} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã tiền tệ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.CurrencyCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tỷ giá: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label right className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={AccessData.FormatCurrency(itemSelect.CurrencyFactor, 2, ",")} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Chuyển nhập kho: ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end'>
                                                {parseInt(itemSelect.Receive) === 1 ? (<IoMdCheckbox size={20} color='#1c00d4' />) : (null)}
                                            </div>                                        
                                        </InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhập kho: ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end'>
                                                {parseInt(itemSelect.Ship) === 1 ? (<IoMdCheckbox size={20} color='#1c00d4' />) : (null)}
                                            </div>
                                        </InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Hóa đơn: ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end'>
                                                {parseInt(itemSelect.Invoice) === 1 ? (<IoMdCheckbox size={20} color='#1c00d4' />) : (null)}
                                            </div>
                                        </InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Loại hóa đơn: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.InvoiceType + '.' + itemSelect.dInvoiceType} /></div></InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Chi nhánh: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SourceCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='TTPP: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ResponsibilityCenter} /></div></InputContainer>
                                        <RowInput valueinput={itemSelect.AppliestoDocType} List={ListTypeOrderReturn} type={0} params={{type: 20, kind: 'select', mode: '',readOnly: true, showSearch: true,
                                            title: 'Loại chứng từ:', bgstyle1: 'flex md:items-end mb-0 w-1/4 py-1 max-[1099px]:w-1/3 max-[899px]:w-1/2 max-[499px]:w-full', bgstyle2: 'w-2/5 pl-2',
                                            titlestyle: '', bgstyle3: 'w-3/5', borderfull: '', inputstyle: ''}} HandlerChange={HandlerRowInputChange} />
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Trạng thái: ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                    (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3 || parseInt(itemSelect.Status) === 4 || parseInt(itemSelect.Status) === 5 || parseInt(itemSelect.Status) === 6 || parseInt(itemSelect.Status) === 7 || parseInt(itemSelect.Status) === 8 || parseInt(itemSelect.Status) === 9 ? "BoxSt2" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))}`}
                                                    name={itemSelect.eStatus} />
                                            </div>
                                        </InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Login ID: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.LoginID} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày lập: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.SystemDate).format('DD/MM/yyyy HH:mm:ss')} /></div></InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='TT trả về: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.OutboundWhseHandlingTime} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Check số lượng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SelltoCounty} /></div></InputContainer> */}
                                    </div>
                                }
                            />
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"Chi tiết đơn hàng"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200 max-md:w-screen max-md:pr-0 max-md:py-2">
                                        <SalesReturnOrderLine001
                                            PageRecord={PageRecord}
                                            MenuRoles={MenuRoles}
                                            parentRow={itemSelect}
                                            docNo={itemSelect.No}
                                            ResetValueColumn={ResetValueColumn}
                                        />
                                    </div>
                                }
                            />
                        </div>
                    </Tab2>
                ) : null
            }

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
                        <div className="fixed inset-0 z-40 opacity-70"></div>
                    </>
                ) : null
            }
        </div>
    );
}