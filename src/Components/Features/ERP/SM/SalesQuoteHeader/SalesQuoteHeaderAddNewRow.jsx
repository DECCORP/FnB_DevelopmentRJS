import InputContainer from "../../../../Container/InputContainer";
import * as IconsFa from "react-icons/fa6";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import { enTableModule } from "../../../../../SQLQueries/ERP/Common/enTableModule";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
import GetGLAccount from "../../../../../SQLQueries/ERP/Common/GetGLAccount";
import GetExchangeRate from "../../../../../SQLQueries/ERP/Common/GetExchangeRate";
import GetLCY from "../../../../../SQLQueries/ERP/Common/GetLCY";
import {
  strBillToCustomerNo,
  strAccountNo,
  strUser1$2,
  strAppliestoDocNo,
  strJobNo,
  strBankNo,
  strCurrencyCode,
} from "../../../../../SQLQueries/ERP/FA/SalesReceiptHeaderQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";

function SalesQuoteHeaderAddNewRow({
  ResetValueColumn,
  GetListDef,
  PageF,
  listDef,
}) {
  //const [customer, setCustomer] = useState(initCustomer);
  const { setLoading, setNotic } = useAppContext();
  const location = useLocation();

  const {
    id: idsql,
    pw: pwsql,
    UserID: userID,
    ResponsibilityCenter: resOrder,
    SourceCode: srcOrder,
  } = location.state.params.tb[0];

  const [dataNew, setdataNew] = useState([]);
  // const [uUser1, setUUser1] = useState("");
  // const [uUser2, setUUser2] = useState("");
  const [uCurrencyCode, setUCurrencyCode] = useState("");
  const [uSourceCode, setuSourceCode] = useState("");
  const [uRespon, setuRespon] = useState("");


  const initSalesQuoteHeader = {
    RowID: 0,
    DocumentType: 0,
    FieldCustomername: "",
    No_: "",
    SelltoCustomerNo_: "",
    BilltoCustomerNo_: "",
    BilltoName: "",
    BilltoName2: "",
    BilltoAddress: "",
    BilltoAddress2: "",
    BilltoCity: "",
    BilltoContact: "",
    YourReference: "",
    ShiptoCode: "",
    ShiptoName: "",
    ShiptoName2: "",
    ShiptoAddress: "",
    ShiptoAddress2: "",
    ShiptoCity: "",
    ShiptoContact: "",
    OrderDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    PostingDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    ShipmentDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    PostingDescription: "",
    PaymentTermsCode: "",
    DueDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    PaymentDiscount: 0,
    Pmt_DiscountDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    ShipmentMethodCode: "",
    LocationCode: "",
    CustomerPostingGroup: "",
    CurrencyCode: "",
    CurrencyFactor: "",
    CustomerPriceGroup: "BANBUON",
    PricesIncludingVAT: 0,
    InvoiceCustomerCode: "",
    CustomerDisc_Group: "",
    LanguageCode: "",
    SalespersonCode: "",
    OrderClass: "",
    No_Printed: 0,
    OnHold: "",
    AppliestoDoc_Type: 0,
    AppliestoDoc_No_: "",
    Bal_AccountNo_: "",
    JobNo_: "",
    Ship: 0,
    Invoice: 0,
    ShippingNo_: "",
    PostingNo_: "",
    LastShippingNo_: "",
    LastPostingNo_: "",
    VATRegistrationNo_: "",
    CombineShipments: 0,
    ReasonCode: "",
    EU3PartyTrade: 0,
    TransactionType: "",
    TransportMethod: "",
    VATCountryCode: "",
    SelltoCustomerName: "",
    SelltoCustomerName2: "",
    SelltoAddress: "",
    SelltoAddress2: "",
    SelltoCity: "",
    SelltoContact: "",
    BilltoPostCode: "",
    BilltoCounty: "",
    BilltoCountryCode: "",
    SelltoPostCode: "",
    SelltoCounty: "",
    SelltoCountryCode: "",
    ShiptoPostCode: "",
    ShiptoCounty: "",
    ShiptoCountryCode: "",
    Bal_AccountType: 0,
    ExitPoint: "",
    Correction: 1,
    DocumentDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    ExternalDocumentNo_: "",
    Area: "",
    TransactionSpecification: "",
    PaymentMethodCode: "",
    ShippingAgentCode: "",
    PackageTrackingNo_: "",
    SourceCode: "",
    PostingNo_Series: "",
    ShippingNo_Series: "",
    TaxAreaCode: "",
    TaxLiable: 0,
    VATBus_PostingGroup: "",
    Reserve: 0,
    AppliestoID: "",
    VATBaseDiscount: 0,
    Status: 0,
    InvoiceDiscountCalculation: 0,
    InvoiceDiscountValue: 0,
    SendICDocument: 0,
    ICStatus: 0,
    SelltoICPartnerCode: "",
    BilltoICPartnerCode: "",
    ICDirection: 0,
    Doc_No_Occurrence: 0,
    CampaignNo_: "",
    SelltoCustomerTemplateCode: "",
    SelltoContactNo_: "",
    BilltoContactNo_: "",
    BilltoCustomerTemplateCode: "",
    OpportunityNo_: "",
    ResponsibilityCenter: "",
    ShippingAdvice: 0,
    PostingfromWhse_Ref_: 0,
    RequestedDeliveryDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    PromisedDeliveryDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    ShippingTime: "",
    OutboundWhse_HandlingTime: "",
    ShippingAgentServiceCode: "",
    Receive: 0,
    ReturnReceiptNo_: "",
    ReturnReceiptNo_Series: "",
    LastReturnReceiptNo_: "",
    ServiceMgt_Document: 0,
    ExpirationDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    CPStatus: 0,
    AutoCreated: 0,
    LoginID: "",
    WebSiteCode: "",
    AllowLineDisc_: 0,
    GetShipmentUsed: 0,
    VATDescription: "",
    DateReceived: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    TimeReceived: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    DateSent: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    TimeSent: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    CustomerQuoteNo_: "",
    CustomerOrderNo_: "",
    MCP: "",
    DriverName: "",
    TransportID: "",
    OrderingUser: "",
    DeliveryUser: "",
    InvoicingUser: "",
    WarehouseUser: "",
    PickingUser: "",
    PackingUser: "",
    RecipientNo_: "",
    LineDiscount: 0,
    LineDiscountAmount: 0,
    Inv_Temp_Type: 0,
    Inv_CurrencyType: 0,
    Inv_LineType: 0,
    CustomDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    CustomNo_: "",
    BankAccountCode: "",
    BankName: "",
    BankBranch: "",
    BankAddress: "",
    FreeofPurchaseAccount: "",
    DayOfGrace: "",
    Error: "",
    ScrapPercent: 0,
    Tolerance: 0,
    DeliveryEmployeeNo_: "",
    CustomerDestination: "",
    SystemDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    OtherTerms: "",
    ExternalDocumentDays: "",
    RequireAdjustment: "",
    RequestedShipDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    ShipmentDays: "",
    FFShippedNo: "",
    FFShippedDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    DaysofDebt: 0,
    AmendDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    NumberofAmendment: 0,
    QuantitySaleTolerantPercent: 0,
    InvoiceType: 5,
    DDLM: "",
    TPLM: "",
    PercentDiscount: 0,
    PercentDiscount2: 0,
    AmountCampaign: 0,
    CARD_NUM: "",
    PASSCODE: "",
    SI_TR_ID: 0,
    BALANCE: "",
    DB_POINTS: 0,
    AmountTE: 0,
    AmountPointTE: 0,
  }

  // const [tbSalesQuoteHeader, setTBSalesQuoteHeader] = useState(
  //   initSalesReceiptHeader
  // );

  const [tbSalesQuoteHeader, setTBSalesQuoteHeader] = useState(
    initSalesQuoteHeader
  );


  //console.log(strAccountNo(resOrder, srcOrder));
  useEffect(() => {

    fetchData();
  }, []);
  const fetchData = async () => {
    //setIsLoading(true);
    // try {

    //   // ham nay tuong tu nhu trong vs2022, nó có tác dụng khi mà vào ngay cái No_, nói chung là làm trên web
    //   // thì người ta sẽ phải load lại dữ liệu 1 cái trước.


    //   const pCode = await GetLCY({ idsql, pwsql });
    //   let sql = `SELECT b.[No_] [No],b.[No_3] [No3],a.[Source Code] [SourceCode],a.[Responsibility Center] [ResponsibilityCenter] FROM [No_ Series Line] a CROSS join [Employee] b  WHERE a.[Series Code]=(SELECT top 1 Salesreceipt  from [Number Sequence])`;
    //   sql += ` and GETDATE()>=a.[From Date] and a.[To Date]>=GETDATE() and b.[No_3] in (3,6) `;
    //   const h = await AccessData.GetDataTable(idsql, pwsql, sql);

    //   if (h.value[0].length > 0) {
    //     // const pNo = h.value[0][0].No;
    //     // const pNo3 = h.value[0][0].No3;
    //     const pSourceCode = h.value[0][0].SourceCode;
    //     const pResponsibilityCenter = h.value[0][0].ResponsibilityCenter;
    //     setUCurrencyCode(pCode);
    //     // setUUser1(pNo3 === 3 ? pNo : "");
    //     // setUUser2(pNo3 === 6 ? pNo : "");
    //     setuSourceCode(pSourceCode);
    //     setuRespon(pResponsibilityCenter);
    //     setTBSalesQuoteHeader((pre) => {
    //       return {
    //         ...pre,
    //         CurrencyCode: pCode,
    //         // User1: pNo3 === 3 ? pNo : pre.User1,
    //         // User2: pNo3 === 6 ? pNo : pre.User2,
    //         SourceCode: pSourceCode,
    //         ResponsibilityCenter: pResponsibilityCenter,
    //       };
    //     });
    //   }
    // } catch (err) {
    //   console.error(err);
    // } finally {
    //   //setIsLoading(false);
    // }

    try {
      // Truy vấn "Sales Order Header"
      let sql = `
      SELECT * 
      FROM [Sales Order Header] 
      WHERE [No_] IN (SELECT [No_] FROM [Sales Quote Header])
    `;
      let result = await AccessData.GetDataTable(idsql, pwsql, sql);

      if (result.value[0][0].RecordCount > 1) {
        // Nếu bị trùng, xóa dòng và thông báo
        let deleteSql = `DELETE FROM [Sales Order Header] WHERE [RowID] IN (SELECT [RowID] FROM [Sales Quote Header])`;
        await AccessData.Execute(idsql, pwsql, deleteSql);

        //  console.log(`Số đơn hàng bị trùng vui lòng chọn lại!!!`);
        // r["No_"] = "";
        return;
      }

      // Truy vấn "Sales Order Header Posted"
      sql = `SELECT COUNT(*) AS RecordCount FROM [Sales Order Header Posted] WHERE [No_] IN (SELECT [No_] FROM [Sales Quote Header])`;
      result = await AccessData.GetDataTable(idsql, pwsql, sql);
      if (result.value[0][0].RecordCount > 0) {
        // Nếu bị trùng, xóa dòng và thông báo
        let deleteSql = `DELETE FROM [Sales Order Header] WHERE [RowID] IN (SELECT [RowID] FROM [Sales Quote Header])`;
        await AccessData.Execute(idsql, pwsql, deleteSql);

        //  console.log(`Số đơn hàng bị trùng vui lòng chọn lại!!!`);
        // r["No_"] = "";
        return;
      }

      //
      // Xử lý Series Number
      let seriesCode = Framework.Session("Series");
      let sequenceCode = Framework.Session("Sequence");
      let objSeries;

      if (!WorkSession.Read("CoreObjectSeries")) {
        objSeries = new CodeLibrary.SeriesNumber(
          sequenceCode,
          "",
          "",
          sender.TableName,
          "",
          seriesCode
        );
      } else {
        objSeries = WorkSession.Read("CoreObjectSeries");
      }

      if (objSeries) {
        objSeries.Update_ExtDocNo(sequenceCode);
      }

      // Lấy Customer Price Group
      let typeSalesPrice = 0;
      sql = `SELECT [Code] FROM [Customer Price Group] WHERE [Allow Territory Price] = ${typeSalesPrice}`;
      result = await AccessData.GetDataTable(idsql, pwsql, sql);
      let cusPriceGroup = result.value[0][0]?.Code || "";

      // Cập nhật thông tin vào r
      r["External Document No_"] = objSeries._Ext_DocumentNo_;
      r["Responsibility Center"] = objSeries.GetResponsibilityCenter();
      r["Source Code"] = objSeries.GetSourceCode();
      r["Location Code"] = objSeries.GetLocation();
      r["Login ID"] = Framework.UserID.toUpperCase();
      r["System Date"] = new Date().toISOString();

    } catch (error) {
      console.error("Error processing sales order:", error);
    }
  };

  const trigger = async (name, value) => {
    let r = { ...tbSalesQuoteHeader, [name]: value };
    let sql, data;
    switch (name) {
      case "SalespersonCode":
        if (r.BilltoCustomerNo === "") {
          sql = `select Name,[ID Card No_] [IDCardNo],[Date of Issue] [DateofIssue],[Place of Issue] [PlaceofIssue],[Income tax Code] [IncometaxCode]
          from [Employee] where [No_] = '${r.SalespersonCode}'`;
          // data = [];
          data = await AccessData.GetDataTable(idsql, pwsql, sql);
          if (data.value[0].length > 0) {
            r.BilltoName = AccessData.IsDBNULL(data.value[0][0].Name, "");
            r.CertificateNo = AccessData.IsDBNULL(
              data.value[0][0].IDCardNo,
              ""
            );
            r.IssueDate = moment(data.value[0][0].DateofIssue).format(
              "YYYY-MM-DD"
            );
            r.PlaceofIssue = AccessData.IsDBNULL(
              data.value[0][0].PlaceofIssue,
              ""
            );
            r.VATRegistrationNo = AccessData.IsDBNULL(
              data.value[0][0].IncometaxCode,
              ""
            );
          }
        }
        break;
      case "BilltoCustomerNo":
        r.AppliestoDocNo = [];
        setdataNew([]);
        sql = `select a.[Name],a.[Address],a.[Cirtificate No_] [CertificateNo],a.[Issue Date] [IssueDate],a.[Place Of Issue] [PlaceOfIssue],a.[VAT Registration No_] [VATRegistrationNo],a.[Default Bank Account] [DefaultBankAccount],b.[Bank Account No_] [BankCode], b.[Name] [BankName],b.[Address] [BankAddress]
            from [Customer] a left join [Customer Bank Account] b on a.[Default Bank Account] =b.[Code] where a.[No_] = '${r.BilltoCustomerNo}'`;
        //data = [];
        data = await AccessData.GetDataTable(idsql, pwsql, sql);
        //console.log(data);
        if (data.value[0].length > 0) {
          //giá trị lấy trong bảng Customer
          r.BilltoName = AccessData.IsDBNULL(data.value[0][0].Name, "");
          r.BilltoAddress = AccessData.IsDBNULL(data.value[0][0].Address, "");
          r.CertificateNo = AccessData.IsDBNULL(
            data.value[0][0].CertificateNo,
            ""
          );
          r.IssueDate = moment(data.value[0][0].IssueDate).format("YYYY-MM-DD");
          r.PlaceofIssue = AccessData.IsDBNULL(
            data.value[0][0].PlaceofIssue,
            ""
          );
          r.VATRegistrationNo = AccessData.IsDBNULL(
            data.value[0][0].VATRegistrationNo,
            ""
          );
          r.BankNo = AccessData.IsDBNULL(
            data.value[0][0].DefaultBankAccount,
            ""
          );
          //giá trị lấy trong bảng Customer Bank Account
          r.BankCode = AccessData.IsDBNULL(data.value[0][0].BankCode, "");
          r.BankName = AccessData.IsDBNULL(data.value[0][0].BankName, "");
          r.BankAddress = AccessData.IsDBNULL(data.value[0][0].BankAddress, "");
        }

        break;
      case "BankNo":
        sql = `select b.[Bank Account No_] [BankCode], b.[Name] [BankName],b.[Address] [BankAddress]
            from  [Customer Bank Account] b  where b.[Code] = '${r.BankNo}'`;
        // data = [];
        data = await AccessData.GetDataTable(idsql, pwsql, sql);
        if (data.value[0].length > 0) {
          //giá trị lấy trong bảng Customer Bank Account
          r.BankCode = AccessData.IsDBNULL(data.value[0][0].BankCode, "");
          r.BankName = AccessData.IsDBNULL(data.value[0][0].BankName, "");
          r.BankAddress = AccessData.IsDBNULL(data.value[0][0].BankAddress, "");
        }
        break;
      case "AccountNo":
        r.HeaderGLAccount = await GetGLAccount({
          No: r.AccountNo,
          TableID: enTableModule.asBankaccount,
          docType: 0,
          idsql,
          pwsql,
        });
        sql = `select a.*
              from  [Bank Account] a  where a.[No_] = '${r.AccountNo}'`;
        // data = [];
        data = await AccessData.GetDataTable(idsql, pwsql, sql);
        if (data.value[0].length > 0) {
          //giá trị lấy trong bảng Bank Account
          r.CurrencyCode = data.value[0][0]["Currency Code"];
          r.CurrencyFactor = await GetExchangeRate({
            currencyCode: r.CurrencyCode,
            rateDate: r.PostingDate,
            idsql,
            pwsql,
          });
        }



        // --- Đoạn code này đã được comment từ trước ---//

        ///Update sẽ làm dưới submit

        // Q = Query.From(LineTable).Transaction(True)
        // Q.Where("Document No_").Is(r("No_"))
        // Dim result As DataTable = Q.ToTable

        // For Each rLine As DataRow In result.Rows
        //     Dim UpdateLine As Query = Query.Update(LineTable)
        //     UpdateLine.WhereAs("RowID") = rLine("RowID")
        //     UpdateLine.Fields("Amount (LCY)") = RoundWithCurrency(rLine("Amount") * r("Currency Factor"))
        //     UpdateLine.Execute()
        // Next

        // --- Đoạn code này đã được comment từ trước ---//


        break;
      case "CurrencyCode":
        r.CurrencyFactor = await GetExchangeRate({
          currencyCode: r.CurrencyCode,
          rateDate: r.PostingDate,
          idsql,
          pwsql,
        });


        // --- Đoạn code này đã được comment từ trước ---//
        ///Update sẽ làm dưới submit

        // Dim DimControler As WXSource
        // DimControler = sender.Relations(0)
        // Dim LineTable As String = DimControler.TableName

        // Dim Q As Query = Query.From(LineTable).Transaction(True)
        // Q.Where("Document No_").Is(r("No_"))
        // Dim result As DataTable = Q.ToTable

        // For Each rLine As DataRow In result.Rows
        //     Dim UpdateLine As Query = Query.Update(LineTable)
        //     UpdateLine.WhereAs("RowID") = rLine("RowID")
        //     UpdateLine.Fields("Amount (LCY)") = RoundWithCurrency(rLine("Amount") * r("Currency Factor"))
        //     UpdateLine.Execute()
        // Next
        // --- Đoạn code này đã được comment từ trước ---//

        break;
      case "PostingDate":
        r.DocumentDate = r.PostingDate;
        break;
      case "CurrencyFactor":
        if (r.CurrencyFactor <= 0) {
          r.CurrencyFactor = 1;
        }

        // --- Đoạn code này đã được comment từ trước ---//
        // Dim DimControler As WXSource
        // DimControler = sender.Relations(0)
        // Dim LineTable As String = DimControler.TableName

        // Dim Q As Query = Query.From(LineTable).Transaction(True)
        // Q.Where("Document No_").Is(r("No_"))
        // Dim result As DataTable = Q.ToTable

        // For Each rLine As DataRow In result.Rows
        //     Dim UpdateLine As Query = Query.Update(LineTable)
        //     UpdateLine.WhereAs("RowID") = rLine("RowID")
        //     UpdateLine.Fields("Amount (LCY)") = RoundWithCurrency(rLine("Amount") * r("Currency Factor"))
        //     UpdateLine.Execute()
        // Next
        // --- Đoạn code này đã được comment từ trước ---//

        break;
      case "AppliestoDocNo":
        if (r.AppliestoDocNo.length === 0) {
          setdataNew([]);
        } else {
          // r.AppliestoDocNo.length là multile select là một mảng nên sẽ lấy length để kiểm tra
          if (r.AppliestoDocNo.length === 1) {
            sql = `select b.*,a.* from [Sales Invoice Header] a left join  (select a.[Document No_] [DocumentNo],a.[Customer No_] [CustomerNo] ,SUM(a.[Amount to Apply]) as Amount from [Cust_ Ledger Entry] a  where 1=1`;
            if (r.BilltoCustomerNo !== "") {
              sql += ` AND a.[Customer No_]='${r.BilltoCustomerNo}'`;
            }
            sql += ` AND a.[Document No_]='${r.AppliestoDocNo}'`;
            sql += ` Group by a.[Document No_],a.[Customer No_]) b`;
            sql += ` on a.[No_]=b.[DocumentNo]`;
            sql += ` where a.[No_]='${r.AppliestoDocNo}'`;
          } else {
            sql = `select a.[Document No_] [DocumentNo],a.[Customer No_] [CustomerNo],SUM(a.[Amount to Apply]) as Amount from [Cust_ Ledger Entry] a  where 1=1`;
            if (r.BilltoCustomerNo !== "") {
              sql += ` AND a.[Customer No_]='${r.BilltoCustomerNo}'`;
            }
            sql += AccessData.CheckRangeArr(
              " AND ",
              "a.[Document No_]",
              r.AppliestoDocNo,
              0
            );
            sql += ` Group by a.[Document No_],a.[Customer No_]`;
          }
          data = await AccessData.GetDataTable(idsql, pwsql, sql);
          let dataFilter;
          if (r.AppliestoDocNo.length === 1) {
            r.BilltoCustomerNo = AccessData.IsDBNULL(
              data.value[0][0]["Bill-to Customer No_"],
              ""
            );
            r.SelltoCustomerNo = AccessData.IsDBNULL(
              data.value[0][0]["Sell-to Customer No_"],
              ""
            );
            r.ExternalDocumentNo = AccessData.IsDBNULL(
              data.value[0][0]["External Document No_"],
              ""
            );
            r.YourReference = AccessData.IsDBNULL(data.value[0][0]["No_"], "");
            dataFilter = data.value[0].map((item) => ({
              DocumentNo: item.DocumentNo,
              CustomerNo: item.CustomerNo,
              Amount: item.Amount,
            }));
          }
          let result = dataFilter
            ? dataFilter.filter((v) => v.Amount > 0)
            : data.value[0].filter((v) => v.Amount > 0);
          //setdataNew(result);
          let result2 = result.map(item => ({ ...item }));
          for (var i = 0; i < result2.length; i++) {
            result2[i].DocumentNo = tbSalesQuoteHeader.No;
            result2[i].SelltoCustomerNo = result[i].CustomerNo;
            result2[i].Description = tbSalesQuoteHeader.PostingDescription;
            result2[i].Type = 2;
            result2[i].No = result[i].CustomerNo;
            result2[i].GLAccountNo = await GetGLAccount({
              No: result[i].CustomerNo,
              TableID: enTableModule.asCustomer,
              idsql,
              pwsql,
            });
            result2[i].LineNo = i + 1;
            result2[i].AmountLCY =
              tbSalesQuoteHeader.CurrencyFactor * result[i].Amount;
            result2[i].CrossReferenceNo = result[i].DocumentNo;
            result2[i].ExternalDocumentNo =
              tbSalesQuoteHeader.ExternalDocumentNo;
            result2[i].AppltoItemEntry = 0;
            result2[i].DocumentDate = tbSalesQuoteHeader.DocumentDate;
            result2[i].BilltoName = tbSalesQuoteHeader.BilltoName;
            result2[i].BilltoCustomerNo = result[i].CustomerNo;
            result2[i].VATRegistrationNo =
              tbSalesQuoteHeader.VATRegistrationNo;
          }
          setdataNew(result2);
        }


        // --- Đoạn code này đã được comment từ trước ---//
        //data = [];

        // Dim DimControler As WXSource
        // DimControler = sender.Relations(0)
        // Dim LineTable As String = DimControler.TableName

        // Dim Q As Query = Query.From(LineTable).Transaction(True)
        // Q.Where("Document No_").Is(r("No_"))
        // Dim result As DataTable = Q.ToTable

        // For Each rLine As DataRow In result.Rows
        //     Dim UpdateLine As Query = Query.Update(LineTable)
        //     UpdateLine.WhereAs("RowID") = rLine("RowID")
        //     UpdateLine.Fields("Amount (LCY)") = RoundWithCurrency(rLine("Amount") * r("Currency Factor"))
        //     UpdateLine.Execute()
        // Next
        // --- Đoạn code này đã được comment từ trước ---//

        break;
      default:
        //throw new Error("Invalid name: " + name);
        break;
    }
    return r;
  };

  const handleChange = async (e) => {
    const { name, value } = e.target;
    const dataTrigger = await trigger(name, value);
    setTBSalesQuoteHeader(dataTrigger);



    // --- Đoạn code này đã được comment từ trước ---//
    // setTBSalesQuoteHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
    // --- Đoạn code này đã được comment từ trước ---//


  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBSalesQuoteHeader(dataTrigger);


    // --- Đoạn code này đã được comment từ trước ---//
    // setTBSalesQuoteHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
    // --- Đoạn code này đã được comment từ trước ---//



  };

  // --- Đoạn code này đã được comment từ trước ---//
  // const handleCheckbox = (name) => {
  //   setTBSalesQuoteHeader((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };
  // --- Đoạn code này đã được comment từ trước ---//

  const handleClear = () => {
    setTBSalesQuoteHeader(initSalesQuoteHeader);
    setdataNew([]);
  };

  const handleSubmit = async () => {
    setLoading(true);
    let dataLength = dataNew.length;
    if (tbSalesQuoteHeader.AccountNo.length < 1) {
      setNotic({
        result: "error",
        message: "MS Ngân Quỹ bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else {
      const no = await AccessData.GenerateOrderNo(
        idsql,
        pwsql,
        "Salesreceipt",
        "AND GETDATE()>=[From Date] and [To Date]>= GETDATE()"
      );
      let strcolin =
        "[No_],[Posting Date],[Document Date],[Account No_],[Header GL Account],[Posting Description],[User 1],[User 2],[Your Reference],[Job No_],[Salesperson Code],[Bill-to Customer No_],";
      strcolin +=
        "[Bill-to Name],[Applies-to Doc_ No_],[Bill-to Address],[Certificate No_],[Issue Date],[Place of Issue],[VAT Registration No_],[Bank No_],[Bank Code],[Bank Name],[Bank Address],[Currency Code],[Currency Factor],[Status],[Login ID],";
      strcolin +=
        "[Account Type],[Responsibility Center],[Source Code],[Sell-to Customer No_],[External Document No_],[Your Reference],[Document Type]";
      let strcolin2 =
        "[Document No_],[Line No_],[Sell-to Customer No_],[Bill-to Name],[Description],[Type],[No_],[G_L Account No_],[Amount],[Amount (LCY)],[Appl_-to Item Entry],[Cross-Reference No_],[External Document No_],[Document Date],[Bill-to Customer No_],[VAT Registration No_]";
      let strSQL = await AccessData.GetListColumnTableMultiDatabase(
        idsql,
        pwsql,
        dataLength > 0
          ? ["Sales Receipt Header", "Sales Receipt Line"]
          : ["Sales Receipt Header"],
        dataLength > 0 ? [strcolin, strcolin2] : [strcolin],
        dataLength > 0
          ? [tbSalesQuoteHeader, dataNew]
          : [tbSalesQuoteHeader],
        dataLength > 0
          ? [["[No_]", "[Applies-to Doc_ No_]"], ["[Document No_]"]]
          : [["[No_]", "[Applies-to Doc_ No_]"]]
      );
      strSQL = strSQL.replaceAll("0_0[No_]0_", no);
      strSQL = strSQL.replaceAll(
        "0_0[Applies-to Doc_ No_]0_",
        AccessData.IsDBNULL(
          tbSalesQuoteHeader.AppliestoDocNo.toString().replace(/,/g, "|"),
          ""
        )
      );
      if (dataLength > 0) {
        for (let i = 0; i < dataLength; i++) {
          strSQL = strSQL.replaceAll(`1${i}_0[Document No_]0_`, no);
        }
      }
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: "Thêm mới thành công",
        });
        handleClear();
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
      setLoading(false);
    }
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#02c41c] hover:bg-green-600"
          title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
          opens="add-row"
        ></Modal.Open>
        <Modal.Body
          name="add-row"
          title="Thêm mới dữ liệu đơn báo giá"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Số:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='No' name='No' value={tbSalesQuoteHeader.No} onChange={handleChange} /></div></InputContainer> */}


            {/* bat dau lam lai giao dien cua them don bao gia */}

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="No_"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã KH:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="sellToCustomerNo"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên khách hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="FieldCustomername"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa chỉ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ShiptoAddress"
                  name="ShiptoAddress"
                  value={tbSalesQuoteHeader.HeaderGLAccount}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số điện thoại khách hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="SelltoContact"
                  name="SelltoContact"
                  value={tbSalesQuoteHeader.HeaderGLAccount}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Diễn giải" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDescription"
                  name="PostingDescription"
                  value={tbSalesQuoteHeader.HeaderGLAccount}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tổng thanh toán" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AmountTE"
                  name="AmountTE"
                  value={tbSalesQuoteHeader.HeaderGLAccount}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Kho:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="LocationCode"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Xuất kí gửi:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="Correction"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Công nợ khách hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ScrapPercent"
                  name="ScrapPercent"
                  value={tbSalesQuoteHeader.CurrencyFactor}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày Ghi Sổ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  type="date"
                  name="PostingDate"
                  value={tbSalesQuoteHeader.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày Chứng Từ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DocumentDate"
                  type="date"
                  name="DocumentDate"
                  value={tbSalesQuoteHeader.DocumentDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Khuyến mãi trị giá bill:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="ShiptoPostCode"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chứng từ ngoại" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ExternalDocument_No"
                  name="ExternalDocument_No"
                  value={tbSalesQuoteHeader.HeaderGLAccount}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày yêu cầu giao:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DocumentDate"
                  type="date"
                  name="DocumentDate"
                  value={tbSalesQuoteHeader.DocumentDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày xuất hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="ShipmentDate"
                  type="date"
                  name="ShipmentDate"
                  value={tbSalesQuoteHeader.DocumentDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phương thức thanh toán:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PaymentMethodCode"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã kỳ hạn thanh toán:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PaymentTermsCode"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày thanh toán:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DueDate"
                  type="date"
                  name="DueDate"
                  value={tbSalesQuoteHeader.DocumentDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="CQ Giao nhận:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="ShippingAgentCode"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>



            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phương thức giao hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="ShipmentMethodCode"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phụ trách bán hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="SalespersonCode"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã KH (Trả tiền):" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="Bill-toCustomerNo_"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Khách hàng nhận hóa đơn:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="InvoiceCustomerCode"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect} //khong can quan tam
                  loading={setLoading} //khong can quan tam
                  idsql={idsql} //khong can quan tam
                  pwsql={pwsql} //khong can quan tam
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhóm giá bán:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="Customer Price Group"
                  value={tbSalesQuoteHeader.BankNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                //strSQL={strBankNo(tbSalesQuoteHeader.BilltoCustomerNo)}
                />
              </div>
            </InputContainer>


            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="MS Ngân Quỹ:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="AccountNo"
                  value={tbSalesQuoteHeader.AccountNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                // strSQL={strAccountNo(
                //   resOrder,
                //   srcOrder,
                //   tbSalesQuoteHeader.SourceCode
                // )}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Nợ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="HeaderGLAccount"
                  name="HeaderGLAccount"
                  value={tbSalesQuoteHeader.HeaderGLAccount}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nội Dung:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDescription"
                  name="PostingDescription"
                  value={tbSalesQuoteHeader.PostingDescription}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Kế toán trưởng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="User1"
                  //defaultValue={pUser1}
                  value={tbSalesQuoteHeader.User1}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Thủ quỹ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="User2"
                  //defaultValue={pUser2}
                  value={tbSalesQuoteHeader.User2}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Chứng Từ Kèm Theo:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="YourReference"
                  name="YourReference"
                  value={tbSalesQuoteHeader.YourReference}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Dự Án:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="JobNo"
                  value={tbSalesQuoteHeader.JobNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                //strSQL={strJobNo}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Nhân Viên:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="SalespersonCode"
                  value={tbSalesQuoteHeader.SalespersonCode}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                //strSQL={strUser1$2}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="MS Người Nộp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="BilltoCustomerNo"
                  value={tbSalesQuoteHeader.BilltoCustomerNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                //strSQL={strBillToCustomerNo}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên Người Nộp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BilltoName"
                  name="BilltoName"
                  value={tbSalesQuoteHeader.BilltoName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số Chứng Từ Áp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="AppliestoDocNo"
                  value={
                    tbSalesQuoteHeader.AppliestoDocNo
                      ? tbSalesQuoteHeader.AppliestoDocNo
                      : []
                  }
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  // strSQL={strAppliestoDocNo(
                  //   tbSalesQuoteHeader.BilltoCustomerNo
                  // )}
                  trigger={tbSalesQuoteHeader.BilltoCustomerNo}
                  mode="multiple"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa Chỉ Người Nộp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BilltoAddress"
                  name="BilltoAddress"
                  value={tbSalesQuoteHeader.BilltoAddress}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số CMND:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="CertificateNo"
                  name="CertificateNo"
                  value={tbSalesQuoteHeader.CertificateNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày Cấp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="IssueDate"
                  type="date"
                  name="IssueDate"
                  value={tbSalesQuoteHeader.IssueDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nơi Cấp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PlaceofIssue"
                  name="PlaceofIssue"
                  value={tbSalesQuoteHeader.PlaceofIssue}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Số Thuế Cá Nhân/Tổ Chức:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATRegistrationNo"
                  name="VATRegistrationNo"
                  value={tbSalesQuoteHeader.VATRegistrationNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="MS TK Ngân Hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="BankNo"
                  value={tbSalesQuoteHeader.BankNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                //strSQL={strBankNo(tbSalesQuoteHeader.BilltoCustomerNo)}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số TK Ngân Hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BankCode"
                  name="BankCode"
                  value={tbSalesQuoteHeader.BankCode}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên TK Ngân hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BankName"
                  name="BankName"
                  value={tbSalesQuoteHeader.BankName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa Chỉ Ngân Hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BankAddress"
                  name="BankAddress"
                  value={tbSalesQuoteHeader.BankAddress}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Tiền Tệ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="CurrencyCode"
                  //defaultValue={pCurrencyCode}
                  value={tbSalesQuoteHeader.CurrencyCode}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                //strSQL={strCurrencyCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tỷ Giá:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="CurrencyFactor"
                  name="CurrencyFactor"
                  value={tbSalesQuoteHeader.CurrencyFactor}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>






          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default SalesQuoteHeaderAddNewRow;
