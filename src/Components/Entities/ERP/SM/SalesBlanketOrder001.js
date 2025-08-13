import { useEffect, useState } from "react";
import HeaderPage from "../../../Views/Menu/HeaderPage";
//import { Tab, TabBody, TabFooter, TabHeader } from "../../../Container/TabView";//TabDetail,
import { debounce } from "lodash";
import { Input, Label, Loading } from "../../../Common";//, TextSearch
//import { Body, Cell, CellCheckBox, CellHighLight, Header, HeaderCell, HeaderRow, Row, Table } from "../../../Common/Table";
import AccessData from "../../../../AccessData/AccessData";
import moment from "moment";
//import Pagination from "../../../Views/Pagination/Pagination";
import TabContent from "../../../Views/TabContent/TabContent";
//import { useAppContext } from "../../../../Context/AppProvider";
import * as Icons from "react-icons/bs";
import { Filter, InputContainer } from "../../../Container";
//import { Select } from "antd";
import {  getEndOfMonth } from "../../../Helpers/filterHelpers";//convertToOptionList,getCurrentDate,
import RowInput from "../../../Views/RowInput/RowInput";
import Notic from "../../../Common/Notic";
import { strMasterTable1 } from '../../../../SQLQueries/ERP/FA/SalesReceiptHeaderQueries';
import { Tab2, TabHeader2, TabDetail } from '../../../Container/TabView';
import * as IconsMd from "react-icons/md";
import SalesBlanketOrderLine001 from '../../../EntityDetails/ERP/SM/SalesBlanketOrderLine001/SalesBlanketOrderLine001';
import UpdateRow from "../../../Features/ERP/SM/SalesBlanketOrder001/UpdateRow";
import DeleteRow from "../../../Features/ERP/SM/SalesBlanketOrder001/DeleteRow";
import AddNewRow from "../../../Features/ERP/SM/SalesBlanketOrder001/AddNewRow";
import Button from "../../../Views/Button/Button";
import InputSearchList from "../../../Views/RowInput/InputSearchList";


export default function SalesBlanketOrder001(props) {
    //nhung bien can thiet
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
    const [master, setMaster] = useState('');

    //xu ly filter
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
        FFRespon: resOrder

        // FFRespon: props.data.tb[0].ResponsibilityCenter,
    });

    //console.log("Initial Filters:", filters);

    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            const h = await AccessData.GetDataTable(idsql, pwsql, strMasterTable1(userID));
            setMaster(h.value[0][0].MasterTable1);

        } catch (err) {
            console.error(err);
        } finally {
        }
    };
    //console.log(master)
    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);
    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }
    const GetListDef = async (p) => {
        setLoading(true);
        setTextSearch('');

        let strSQL = `
            SELECT 
            a.[Document Type] DocumentType
            ,a.[No_] No
            ,a.[Sell-to Customer No_] SelltoCustomerNo
            -- ,a.[Bill-to Customer No_] BilltoCustomerNo
            -- ,a.[Bill-to Name] BilltoName
            -- ,a.[Bill-to Name 2] BilltoName2
            -- ,a.[Bill-to Address] BilltoAddress
            -- ,a.[Bill-to Address 2] BilltoAddress2
            -- ,a.[Bill-to City] BilltoCity
            -- ,a.[Bill-to Contact] BilltoContact
            ,a.[Your Reference] YourReference
            -- ,a.[Ship-to Code] ShiptoCode
            -- ,a.[Ship-to Name] ShiptoName
            -- ,a.[Ship-to Name 2] ShiptoName2
            -- ,a.[Ship-to Address] ShiptoAddress
            -- ,a.[Ship-to Address 2] ShiptoAddress2
            -- ,a.[Ship-to City] ShiptoCity
            -- ,a.[Ship-to Contact] ShiptoContact
            -- ,a.[Order Date] OrderDate
            ,a.[Posting Date] PostingDate
            -- ,a.[Shipment Date] ShipmentDate
            ,a.[Posting Description] PostingDescription
            ,a.[Payment Terms Code] PaymentTermsCode
            ,a.[Due Date] DueDate
            -- ,a.[Payment Discount %] PaymentDiscountPer
            -- ,a.[Pmt_ Discount Date] PmtDiscountDate
            ,a.[Shipment Method Code] ShipmentMethodCode
            ,a.[Location Code] LocationCode
            -- ,a.[Customer Posting Group] CustomerPostingGroup
            ,a.[Currency Code] CurrencyCode
            ,a.[Currency Factor] CurrencyFactor
            ,a.[Customer Price Group] CustomerPriceGroup
            -- ,a.[Prices Including VAT] PricesIncludingVAT
            ,a.[Invoice Customer Code] InvoiceCustomerCode
            -- ,a.[Customer Disc_ Group] CustomerDiscGroup
            -- ,a.[Language Code] LanguageCode
            -- ,a.[Salesperson Code] SalespersonCode
            -- ,a.[Order Class] OrderClass
            -- ,a.[No_ Printed] NoPrinted
            -- ,a.[On Hold] OnHold
            -- ,a.[Applies-to Doc_ Type] AppliestoDocType
            -- ,a.[Applies-to Doc_ No_] AppliestoDocNo
            -- ,a.[Bal_ Account No_] BalAccountNo
            -- ,a.[Job No_] JobNo
            -- ,a.[Ship] Ship
            -- ,a.[Invoice] 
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
            -- ,a.[Sell-to Customer Name] SellToCustomerName
            -- ,a.[Sell-to Customer Name 2] SellToCustomerName2
            -- ,a.[Sell-to Address] SellToAddress
            -- ,a.[Sell-to Address 2] SellToAddress2
            -- ,a.[Sell-to City] SellToCity
            -- ,a.[Sell-to Contact] SellToContact
            -- ,a.[Bill-to Post Code] BillToPostCode
            -- ,a.[Bill-to County] BillToCounty
            -- ,a.[Bill-to Country Code] BillToCountryCode
            -- ,a.[Sell-to Post Code] SellToPostCode
            -- ,a.[Sell-to County] SellToCounty
            -- ,a.[Sell-to Country Code] SellToCountryCode
            -- ,a.[Ship-to Post Code] ShipToPostCode
            -- ,a.[Ship-to County] ShipToCounty
            -- ,a.[Ship-to Country Code] ShipToCountryCode
            -- ,a.[Bal_ Account Type] BalAccountType
            -- ,a.[Exit Point] ExitPoint
            ,a.[Correction] Correction
            ,a.[Document Date] DocumentDate
            ,a.[External Document No_] ExternalDocumentNo
            -- ,a.[Area] Area
            ,a.[Payment Method Code] PaymentMethodCode
            -- ,a.[Shipping Agent Code] ShippingAgentCode
            -- ,a.[Package Tracking No_] PackageTrackingNo
            ,a.[Source Code] SourceCode
            -- ,a.[Posting No_ Series] PostingNoSeries
            -- ,a.[Shipping No_ Series] ShippingNoSeries
            -- ,a.[Tax Area Code] TaxAreaCode
            -- ,a.[Tax Liable] TaxLiable
            -- ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
            -- ,a.[Reserve] Reserve
            -- ,a.[Applies-to ID] AppliesToID
            -- ,a.[VAT Base Discount %] VATBaseDiscountPer
            ,a.[Status] Status
            -- ,a.[Invoice Discount Calculation] InvoiceDiscountCalculation
            -- ,a.[Invoice Discount Value] InvoiceDiscountValue
            -- ,a.[Send IC Document] SendICDocument
            -- ,a.[IC Status] ICStatus
            -- ,a.[Sell-to IC Partner Code] SellToICPartnerCode
            -- ,a.[Bill-to IC Partner Code] BillToICPartnerCode
            -- ,a.[IC Direction] ICDirection
            -- ,a.[Doc_ No_ Occurrence] DocNoOccurrence
            -- ,a.[Campaign No_] CampaignNo
            -- ,a.[Sell-to Customer Template Code] SellToCustomerTemplateCode
            -- ,a.[Sell-to Contact No_] SellToContactNo
            -- ,a.[Bill-to Contact No_] BillToContactNo
            -- ,a.[Bill-to Customer Template Code] BillToCustomerTemplateCode
            -- ,a.[Opportunity No_] OpportunityNo
            ,a.[Responsibility Center] ResponsibilityCenter
            -- ,a.[Shipping Advice] ShippingAdvice
            -- ,a.[Posting from Whse_ Ref_] PostingFromWhseRef
            ,a.[Requested Delivery Date] RequestedDeliveryDate
            ,a.[Promised Delivery Date] PromisedDeliveryDate
            -- ,a.[Shipping Time] ShippingTime
            -- ,a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime
            -- ,a.[Shipping Agent Service Code] ShippingAgentServiceCode
            -- ,a.[Receive] Receive
            -- ,a.[Return Receipt No_] ReturnReceiptNo
            -- ,a.[Return Receipt No_ Series] ReturnReceiptNoSeries
            -- ,a.[Last Return Receipt No_] LastReturnReceiptNo
            -- ,a.[Service Mgt_ Document] ServiceMgtDocument
            -- ,a.[Expiration Date] ExpirationDate
            -- ,a.[CP Status] CPStatus
            -- ,a.[Auto Created] AutoCreated
            ,a.[Login ID] LoginID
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
            -- ,a.[Transport ID] TransportID
            -- ,a.[Driver Name] DriverName
            -- ,a.[Ordering User] OrderingUser
            -- ,a.[Delivery User] DeliveryUser
            -- ,a.[Invoicing User] InvoicingUser
            -- ,a.[Warehouse User] WarehouseUser
            -- ,a.[Picking User] PickingUser
            -- ,a.[Packing User] PackingUser
            -- ,a.[Recipient No_] RecipientNo
            -- ,a.[Inv_ Temp_ Type] InvTempType
            -- ,a.[Inv_ Currency Type] InvCurrencyType
            -- ,a.[Inv_ Line Type] InvLineType
            -- ,a.[Custom Date] CustomDate
            -- ,a.[Custom No_] CustomNo
            -- ,a.[Bank Account Code] BankAccountCode
            -- ,a.[Bank Name] BankName
            -- ,a.[Bank Branch] BankBranch
            -- ,a.[Bank Address] BankAddress
            -- ,a.[Free of Purchase Account] FreeOfPurchaseAccount
            -- ,a.[Field141] Field141
            -- ,a.[Delivery Employee No_] DeliveryEmployeeNo
            -- ,a.[System Date] SystemDate
            -- ,a.[Other Terms] OtherTerms
            -- ,a.[External Document Days] ExternalDocumentDays
            -- ,a.[Require Adjustment] RequireAdjustment
            -- ,a.[Requested Ship Date] RequestedShipDate
            -- ,a.[Shipment Days] ShipmentDays
            -- ,a.[Days of Debt] DaysOfDebt
            -- ,a.[Transfer Method] TransferMethod
            -- ,a.[Percent Advances To] PercentAdvancesTo
            -- ,a.[Amount Advances] AmountAdvances
            -- ,a.[Date Advances] DateAdvances
            ,a.[Delivery Date1] DeliveryDate1
            ,a.[Delivery Date2] DeliveryDate2
            -- ,a.[Payment Period] PaymentPeriod
            -- ,a.[Test Method] TestMethod
            -- ,a.[QA Status] QAStatus
            -- ,a.[Other Documents] OtherDocuments
            -- ,a.[QA No_] QANo
            -- ,a.[Type] Type
            -- ,a.[Closed] Closed
            -- ,a.[DDLM] DDLM
            -- ,a.[TPLM] TPLM
            ,a.[Percent Discount] PercentDiscount
            ,a.[Effective Date] EffectiveDate
            ,a.[Invoice Type] InvoiceType
            -- ,a.[Percent Discount 2] PercentDiscount2
            ,a.[RowID] RowID
            ,a.[Starting Date] StartingDate
            ,a.[Ending Date] EndingDate
            -- ,a.[Description 2] Description2
            -- ,a.[Description 3] Description3
            -- ,a.[Amount Including VAT] AmountIncludingVAT
            -- ,a.[VAT Base Amount] VATBaseAmount
            -- ,a.[VAT Amount] VATAmount
            -- ,a.[THC] THC
            , b.[Name] AS [FieldCustomername], d.[Description] [dInvoiceType], e.[Description] [eStatus]
            FROM [Sales Blanket Order Header] a 
            LEFT JOIN [Customer] b ON a.[Sell-to Customer No_] = b.[No_]
            LEFT JOIN [DataIntLookup] d ON a.[Invoice Type] = d.[Code] AND  d.[type] = 84 and d.[YourReference] = 'SOH002InvoiceType'
            LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] AND e.[type] = 97 and e.[YourReference] = 'SalesBlkOrderStatus'
            WHERE CONVERT(Date, a.[Posting Date]) >= '${filters.FFFromDate}' AND '${filters.FFToDate}' >= CONVERT(Date, a.[Posting Date])
            ${filters.FFUser?` AND a.[LoginID] LIKE N'${filters.FFUser}'`:``}
            ${AccessData.CheckRange(" AND ", "a.[Responsibility Center]", filters.FFRespon, 0)}
            ORDER BY a.[RowID] DESC
        `;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (!h || !h.value || !Array.isArray(h.value) || h.value.length === 0) {
            //console.error("Invalid data structure returned:", h);
            return; // Ngừng xử lý nếu dữ liệu không hợp lệ
        }

        if (h) {
            let list = h.value[0];
            //console.log("Dữ liệu lấy từ cơ sở dữ liệu: ", list);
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

    // const searchListDef2 = (text) => {
    //     setTextSearch(text);
    //     let fp = PageF - 1;
    //     if (text) {
    //         const newData = listDef.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).map(x => {
    //                 te += item[x] + ";";
    //             });
    //             te = te.toString().toLowerCase();
    //             const textData = text.replaceAll('%', '.*').toLowerCase();
    //             let regex = new RegExp(textData);
    //             return regex.test(te) === true;
    //         });
    //         setListDefFilter(newData);
    //         setListRecord(newData.length);
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if (tr > newData.length) { tr = newData.length; }
    //         setToRecord(tr);
    //     } else {
    //         setListDefFilter(listDef);
    //         setListRecord(listDef.length);
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if (tr > listDef.length) { tr = listDef.length; }
    //         setToRecord(tr);
    //     }
    // }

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
        let strSQL = `SELECT 
            a.[Document Type] DocumentType
            ,a.[No_] No
            ,a.[Sell-to Customer No_] SelltoCustomerNo
            -- ,a.[Bill-to Customer No_] BilltoCustomerNo
            -- ,a.[Bill-to Name] BilltoName
            -- ,a.[Bill-to Name 2] BilltoName2
            -- ,a.[Bill-to Address] BilltoAddress
            -- ,a.[Bill-to Address 2] BilltoAddress2
            -- ,a.[Bill-to City] BilltoCity
            -- ,a.[Bill-to Contact] BilltoContact
            ,a.[Your Reference] YourReference
            -- ,a.[Ship-to Code] ShiptoCode
            -- ,a.[Ship-to Name] ShiptoName
            -- ,a.[Ship-to Name 2] ShiptoName2
            -- ,a.[Ship-to Address] ShiptoAddress
            -- ,a.[Ship-to Address 2] ShiptoAddress2
            -- ,a.[Ship-to City] ShiptoCity
            -- ,a.[Ship-to Contact] ShiptoContact
            -- ,a.[Order Date] OrderDate
            ,a.[Posting Date] PostingDate
            -- ,a.[Shipment Date] ShipmentDate
            ,a.[Posting Description] PostingDescription
            ,a.[Payment Terms Code] PaymentTermsCode
            ,a.[Due Date] DueDate
            -- ,a.[Payment Discount %] PaymentDiscountPer
            -- ,a.[Pmt_ Discount Date] PmtDiscountDate
            ,a.[Shipment Method Code] ShipmentMethodCode
            ,a.[Location Code] LocationCode
            -- ,a.[Customer Posting Group] CustomerPostingGroup
            ,a.[Currency Code] CurrencyCode
            ,a.[Currency Factor] CurrencyFactor
            ,a.[Customer Price Group] CustomerPriceGroup
            -- ,a.[Prices Including VAT] PricesIncludingVAT
            ,a.[Invoice Customer Code] InvoiceCustomerCode
            -- ,a.[Customer Disc_ Group] CustomerDiscGroup
            -- ,a.[Language Code] LanguageCode
            -- ,a.[Salesperson Code] SalespersonCode
            -- ,a.[Order Class] OrderClass
            -- ,a.[No_ Printed] NoPrinted
            -- ,a.[On Hold] OnHold
            -- ,a.[Applies-to Doc_ Type] AppliestoDocType
            -- ,a.[Applies-to Doc_ No_] AppliestoDocNo
            -- ,a.[Bal_ Account No_] BalAccountNo
            -- ,a.[Job No_] JobNo
            -- ,a.[Ship] Ship
            -- ,a.[Invoice] 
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
            -- ,a.[Sell-to Customer Name] SellToCustomerName
            -- ,a.[Sell-to Customer Name 2] SellToCustomerName2
            -- ,a.[Sell-to Address] SellToAddress
            -- ,a.[Sell-to Address 2] SellToAddress2
            -- ,a.[Sell-to City] SellToCity
            -- ,a.[Sell-to Contact] SellToContact
            -- ,a.[Bill-to Post Code] BillToPostCode
            -- ,a.[Bill-to County] BillToCounty
            -- ,a.[Bill-to Country Code] BillToCountryCode
            -- ,a.[Sell-to Post Code] SellToPostCode
            -- ,a.[Sell-to County] SellToCounty
            -- ,a.[Sell-to Country Code] SellToCountryCode
            -- ,a.[Ship-to Post Code] ShipToPostCode
            -- ,a.[Ship-to County] ShipToCounty
            -- ,a.[Ship-to Country Code] ShipToCountryCode
            -- ,a.[Bal_ Account Type] BalAccountType
            -- ,a.[Exit Point] ExitPoint
            ,a.[Correction] Correction
            ,a.[Document Date] DocumentDate
            ,a.[External Document No_] ExternalDocumentNo
            -- ,a.[Area] Area
            ,a.[Payment Method Code] PaymentMethodCode
            -- ,a.[Shipping Agent Code] ShippingAgentCode
            -- ,a.[Package Tracking No_] PackageTrackingNo
            ,a.[Source Code] SourceCode
            -- ,a.[Posting No_ Series] PostingNoSeries
            -- ,a.[Shipping No_ Series] ShippingNoSeries
            -- ,a.[Tax Area Code] TaxAreaCode
            -- ,a.[Tax Liable] TaxLiable
            -- ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
            -- ,a.[Reserve] Reserve
            -- ,a.[Applies-to ID] AppliesToID
            -- ,a.[VAT Base Discount %] VATBaseDiscountPer
            ,a.[Status] Status
            -- ,a.[Invoice Discount Calculation] InvoiceDiscountCalculation
            -- ,a.[Invoice Discount Value] InvoiceDiscountValue
            -- ,a.[Send IC Document] SendICDocument
            -- ,a.[IC Status] ICStatus
            -- ,a.[Sell-to IC Partner Code] SellToICPartnerCode
            -- ,a.[Bill-to IC Partner Code] BillToICPartnerCode
            -- ,a.[IC Direction] ICDirection
            -- ,a.[Doc_ No_ Occurrence] DocNoOccurrence
            -- ,a.[Campaign No_] CampaignNo
            -- ,a.[Sell-to Customer Template Code] SellToCustomerTemplateCode
            -- ,a.[Sell-to Contact No_] SellToContactNo
            -- ,a.[Bill-to Contact No_] BillToContactNo
            -- ,a.[Bill-to Customer Template Code] BillToCustomerTemplateCode
            -- ,a.[Opportunity No_] OpportunityNo
            ,a.[Responsibility Center] ResponsibilityCenter
            -- ,a.[Shipping Advice] ShippingAdvice
            -- ,a.[Posting from Whse_ Ref_] PostingFromWhseRef
            ,a.[Requested Delivery Date] RequestedDeliveryDate
            ,a.[Promised Delivery Date] PromisedDeliveryDate
            -- ,a.[Shipping Time] ShippingTime
            -- ,a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime
            -- ,a.[Shipping Agent Service Code] ShippingAgentServiceCode
            -- ,a.[Receive] Receive
            -- ,a.[Return Receipt No_] ReturnReceiptNo
            -- ,a.[Return Receipt No_ Series] ReturnReceiptNoSeries
            -- ,a.[Last Return Receipt No_] LastReturnReceiptNo
            -- ,a.[Service Mgt_ Document] ServiceMgtDocument
            -- ,a.[Expiration Date] ExpirationDate
            -- ,a.[CP Status] CPStatus
            -- ,a.[Auto Created] AutoCreated
            ,a.[Login ID] LoginID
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
            -- ,a.[Transport ID] TransportID
            -- ,a.[Driver Name] DriverName
            -- ,a.[Ordering User] OrderingUser
            -- ,a.[Delivery User] DeliveryUser
            -- ,a.[Invoicing User] InvoicingUser
            -- ,a.[Warehouse User] WarehouseUser
            -- ,a.[Picking User] PickingUser
            -- ,a.[Packing User] PackingUser
            -- ,a.[Recipient No_] RecipientNo
            -- ,a.[Inv_ Temp_ Type] InvTempType
            -- ,a.[Inv_ Currency Type] InvCurrencyType
            -- ,a.[Inv_ Line Type] InvLineType
            -- ,a.[Custom Date] CustomDate
            -- ,a.[Custom No_] CustomNo
            -- ,a.[Bank Account Code] BankAccountCode
            -- ,a.[Bank Name] BankName
            -- ,a.[Bank Branch] BankBranch
            -- ,a.[Bank Address] BankAddress
            -- ,a.[Free of Purchase Account] FreeOfPurchaseAccount
            -- ,a.[Field141] Field141
            -- ,a.[Delivery Employee No_] DeliveryEmployeeNo
            -- ,a.[System Date] SystemDate
            -- ,a.[Other Terms] OtherTerms
            -- ,a.[External Document Days] ExternalDocumentDays
            -- ,a.[Require Adjustment] RequireAdjustment
            -- ,a.[Requested Ship Date] RequestedShipDate
            -- ,a.[Shipment Days] ShipmentDays
            -- ,a.[Days of Debt] DaysOfDebt
            -- ,a.[Transfer Method] TransferMethod
            -- ,a.[Percent Advances To] PercentAdvancesTo
            -- ,a.[Amount Advances] AmountAdvances
            -- ,a.[Date Advances] DateAdvances
            ,a.[Delivery Date1] DeliveryDate1
            ,a.[Delivery Date2] DeliveryDate2
            -- ,a.[Payment Period] PaymentPeriod
            -- ,a.[Test Method] TestMethod
            -- ,a.[QA Status] QAStatus
            -- ,a.[Other Documents] OtherDocuments
            -- ,a.[QA No_] QANo
            -- ,a.[Type] Type
            -- ,a.[Closed] Closed
            -- ,a.[DDLM] DDLM
            -- ,a.[TPLM] TPLM
            ,a.[Percent Discount] PercentDiscount
            ,a.[Effective Date] EffectiveDate
            ,a.[Invoice Type] InvoiceType
            -- ,a.[Percent Discount 2] PercentDiscount2
            ,a.[RowID] RowID
            ,a.[Starting Date] StartingDate
            ,a.[Ending Date] EndingDate
            -- ,a.[Description 2] Description2
            -- ,a.[Description 3] Description3
            -- ,a.[Amount Including VAT] AmountIncludingVAT
            -- ,a.[VAT Base Amount] VATBaseAmount
            -- ,a.[VAT Amount] VATAmount
            -- ,a.[THC] THC
            , b.[Name] AS [FieldCustomername], d.[Description] [dInvoiceType], e.[Description] [eStatus]
            FROM [Sales Blanket Order Header] a 
            LEFT JOIN [Customer] b ON a.[Sell-to Customer No_] = b.[No_]
            LEFT JOIN [DataIntLookup] d ON a.[Invoice Type] = d.[Code] AND  d.[type] = 84 and d.[YourReference] = 'SOH002InvoiceType'
            LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] AND e.[type] = 97 and e.[YourReference] = 'SalesBlkOrderStatus'
             WHERE a.[Document No_] =N'${docno}'`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let item = list[0];
                setItemSelect(item);
            }
        }

        setLoading(false);
    }

    // useEffect(() => {
    //   GetListDef(1);
    //   let t = AccessData.CheckRolesUser(UserRoles, codemenu);
    //   setMenuRoles(t[0]);




    //   window.addEventListener('keydown', e => {
    //     // if (e.key === 'Escape') {
    //     //     setItemSelect([]);
    //     // }
    //   });
    // }, []);

    const RollBackMainPage = async () =>{
        setTabview("g"); 
        ResetValueColumn();
      }
    useEffect(() => {
        (async () => {
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            await GetListDef(1);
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
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
            <p className="self-center font-medium">{scrname}</p> */}
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <Icons.BsArrowClockwise size={18} color='#fff' />
                        </div>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <AddNewRow
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                listDef={listDef}
                                ReloadDataSelected={ReloadDataSelected}
                                setTabview={setTabview}
                            />
                        ) : (null)}                        

                        {/* {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                        <RequirementTypeReadRow initRequirementType={itemSelect} idsql={idsql} pwsql={pwsql} />
                    ) : (null)} */}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin yêu cầu"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <Icons.BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}

                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                            <IconsTi.TfiFilter size={16} color='#000' />
                        </div> */}
                            <Filter handleFilter={handleFilter}>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Từ ngày:' left />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Đến ngày:' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>

                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='User:' left />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input id='FFUser' name='FFUser' value={filters.FFUser} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>

                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='TTPP' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto flex items-center">

                                            <div style={{ width: "220px" }}>
                                                <RowInput
                                                    valueinput={filters.FFRespon}
                                                    List={ListRespon}
                                                    type={0}
                                                    params={{
                                                        readOnly: false,
                                                        showSearch: true,
                                                        allowClear: true,
                                                        type: 504,
                                                        kind: "select",
                                                        id: "FFRowInput504",
                                                        mode: "multiple",
                                                        title: "",
                                                        titlestyle: "",
                                                        borderfull: "",
                                                        inputstyle: "",
                                                    }}
                                                    HandlerChange={HandlerRowInputChange}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </InputContainer>


                            </Filter>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <table className="table-auto w-full">
                            <thead className="sticky top-0">
                                <tr>
                                    <th className='whitespace-nowrap'>{"Số"}</th>
                                    <th className='whitespace-nowrap'>{"Mã KH (mua)"}</th>
                                    <th className='whitespace-nowrap'>{"Tên khách hàng"}</th>
                                    <th className='whitespace-nowrap'>{"Ngày bắt đầu"}</th>
                                    <th className='whitespace-nowrap'>{"Ngày kết thúc"}</th>
                                    <th className='whitespace-nowrap'>{"Ngày ghi số"}</th>
                                    <th className='whitespace-nowrap'>{"Ngày chứng từ"}</th>
                                    <th className='whitespace-nowrap'>{"Ghi chú"}</th>
                                    <th className='whitespace-nowrap'>{"Mã kho"}</th>
                                    <th className='whitespace-nowrap'>{"Loại xuất kho"}</th>
                                    <th className='whitespace-nowrap'>{"Chứng từ ngoại"}</th>
                                    <th className='whitespace-nowrap'>{"Số tham chiếu"}</th>
                                    <th className='whitespace-nowrap'>{"PT thanh toán"}</th>
                                    <th className='whitespace-nowrap'>{"Mã kỳ hạn TT"}</th>
                                    <th className='whitespace-nowrap'>{"Ngày thanh toán"}</th>
                                    <th className='whitespace-nowrap'>{"PT giao hàng"}</th>
                                    <th className='whitespace-nowrap'>{"Mã KH (trả tiền)"}</th>
                                    <th className='whitespace-nowrap'>{"Mã KH nhận hóa đơn"}</th>
                                    <th className='whitespace-nowrap'>{"Nhóm giá bán"}</th>
                                    <th className='whitespace-nowrap'>{"Mã tiền tệ"}</th>
                                    <th className='whitespace-nowrap'>{"Tỷ giá"}</th>
                                    <th className='whitespace-nowrap'>{"Loại hóa đơn"}</th>
                                    <th className='whitespace-nowrap'>{"Chi nhánh"}</th>
                                    <th className='whitespace-nowrap'>{"TTPP"}</th>
                                    <th className='whitespace-nowrap'>{"Trạng thái"}</th>
                                    <th className='whitespace-nowrap'>{"Login ID"}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter.length > 0 && listDefFilter.map((item, i) => {
                                    let cs = "";
                                    let st = parseInt(item.Status);
                                    switch (st) {
                                        //BackColor:Window, ForeColor:WindowText
                                        case 1: cs = "bg-[#FFFFFF] text-[#000000]"; break;
                                        //BackColor:PapayaWhip, ForeColor:WindowText
                                        case 2: cs = "bg-[#FFEFD5] text-[#000000]"; break;
                                        //BackColor:PaleGreen, ForeColor:WindowText
                                        case 3: cs = "bg-[#98FB98] text-[#000000]"; break;
                                        //BackColor:PaleTurquoise, ForeColor:WindowText
                                        case 4: cs = "bg-[#AFEEEE] text-[#000000]"; break;
                                        //BackColor:ControlLight, ForeColor:WindowText
                                        case 5: cs = "bg-[#E3E3E3] text-[#000000]"; break;
                                        default: cs = "";
                                    }
                                    if (item.RowID === itemSelect.RowID) { cs = "trSelect"; }
                                    return (
                                        <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item) }}>
                                            {/* <td>{i + 1}</td> */}
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.No, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.SelltoCustomerNo, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.FieldCustomername, '')}</td>
                                            <td className='colnowrap'>{moment(item.StartingDate).format('DD/MM/yyyy')}</td>
                                            <td className='colnowrap'>{moment(item.EndingDate).format('DD/MM/yyyy')}</td>
                                            <td className='colnowrap'>{moment(item.PostingDate).format('DD/MM/yyyy')}</td>
                                            <td className='colnowrap'>{moment(item.DocumentDate).format('DD/MM/yyyy')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.PostingDescription, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.LocationCode, '')}</td>
                                            <td className='w-16 max-w-16'>{parseInt(item.Correction) === 1 ? (<IconsMd.MdOutlineCheckBox className="m-auto" size={16} color='#1c00d4' />) : (<IconsMd.MdOutlineCheckBoxOutlineBlank className="m-auto" size={16} color='#1c00d4' />)}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.ExternalDocumentNo, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.YourReference, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.PaymentMethodCode, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.PaymentTermsCode, '')}</td>
                                            <td className='colnowrap'>{moment(item.DueDate).format('DD/MM/yyyy')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.ShipmentMethodCode, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.BilltoCustomerNo, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.InvoiceCustomerCode, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.CustomerPriceGroup, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.CurrencyCode, '')}</td>
                                            <td className='colnowrap'>{AccessData.FormatCurrency(item.CurrencyFactor, 2, ',')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.InvoiceType + '.' + item.dInvoiceType, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.SourceCode, '')}</td>

                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.ResponsibilityCenter, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.eStatus, '')}</td>
                                            <td className='colnowrap'>{AccessData.IsDBNULL(item.LoginID, '')}</td>



                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <div className='divPagination'>
                                <div className='divbutonPag bg-[#3590d2] cursor-pointer' title='Xem thông tin' onClick={() => { NextPreviousList(parseInt(PageF - 1)) }}>
                                    <Icons.BsFillSkipBackwardFill size={14} color='#fff' />
                                </div>
                                <p className='pPagination'>{"Show record " + AccessData.FormatCurrency(frRecord, 0, ',') + "-" + AccessData.FormatCurrency(toRecord, 0, ',') + "/" + AccessData.FormatCurrency(ListRecord, 0, ',')}</p>
                                <div className='divbutonPag bg-[#3590d2] cursor-pointer' title='Xem thông tin' onClick={() => { NextPreviousList(parseInt(PageF + 1)) }}>
                                    <Icons.BsFillSkipForwardFill size={14} color='#fff' />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (null)}
            {
                Tabview === "d" &&
                    (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                    <Tab2>
                        <TabHeader2>
                            <div className="flex w-full">
                                <div className='flex flex-wrap w-3/12'>
                                   <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                                    <div className="flex w-5 max-[599px]:w-0"></div>
                                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <UpdateRow
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                itemSelect={itemSelect}
                                                GetListDef={GetListDef}
                                                ResetValueColumn={ResetValueColumn}
                                                PageF={PageF}
                                                ReloadDataSelected={ReloadDataSelected}
                                            />
                                        ) : (null)}

                                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                                            <DeleteRow
                                                itemSelect={itemSelect}
                                                idsql={idsql}
                                                setNotic={setNotic}
                                                pwsql={pwsql}
                                                GetListDef={GetListDef}
                                                ResetValueColumn={setTabview}
                                                PageF={PageF} />
                                        ) : (null)}
                                </div>
                            </div>
                        </TabHeader2>
                        <div className="flex flex-wrap w-full items-center mb-1">

                            <TabContent type={0} title={`#${itemSelect.No}`} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <TabDetail>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.No} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã KH (mua): ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SelltoCustomerNo} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên khách hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.bName} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày bắt đầu: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.StartingDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày kết thúc: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.EndingDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày ghi số: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày chứng từ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ghi chú: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.PostingDescription} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã kho: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.LocationCode} /></div></InputContainer>
                                        
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Loại xuất kho: ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                {/* <Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.Invoice} /> */}
                                                {parseInt(itemSelect.Correction) === 1 ? (<IconsMd.MdOutlineCheckBox size={16} color='#1c00d4' />) : (<IconsMd.MdOutlineCheckBoxOutlineBlank size={16} color='#1c00d4' />)}
                                            </div>
                                        </InputContainer>



                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Chứng từ ngoại: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ExternalDocumentNo} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số tham chiếu: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.YourReference} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Phương thức thanh toán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.PaymentMethodCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã kỳ hạn thanh toán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.PaymentTermsCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày thanh toán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.DueDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Phương thức giao hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ShipmentMethodCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã KH (trả tiền): ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.BilltoCustomerNo} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã KH nhận hóa đơn: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.InvoiceCustomerCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm giá bán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.CustomerPriceGroup} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã tiền tệ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.CurrencyCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tỷ giá: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.CurrencyFactor} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Loại hóa đơn: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.InvoiceType + '.' + itemSelect.dInvoiceType} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Chi nhánh: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SourceCode} /></div></InputContainer>

                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Trung tâm phân phối: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ResponsibilityCenter} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Trạng thái: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.eStatus} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Login ID: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.LoginID} /></div></InputContainer>
                                    </TabDetail>
                                }
                            />
                        </div>

                        <TabContent type={0} title={"Chi tiết đơn hàng"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                            Content={
                                <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                    <SalesBlanketOrderLine001
                                        PageRecord={PageRecord}
                                        MenuRoles={MenuRoles}
                                        parentRow={itemSelect}
                                        docNo={itemSelect.No}
                                        ResetValueColumn={ResetValueColumn}
                                    />
                                </div>
                            }
                        />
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
                        <div className="opacity-70 fixed inset-0 z-40"></div>
                    </>
                ) : null
            }

        </div>
    );
}