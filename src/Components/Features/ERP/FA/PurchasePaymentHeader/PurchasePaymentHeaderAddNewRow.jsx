import InputContainer from "../../../../Container/InputContainer";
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
  strPayToVendorNo,
  strAccountNo,
  strAppliestoDocNo,
  strSuggested,
  //strJobNo,
  strUser1$2,
  strCurrencyCode,
} from "../../../../../SQLQueries/ERP/FA/PurchasePaymentHeaderQueries";

import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { strGlAccountNo } from "../../../../../SQLQueries/ERP/FA/PurchasePaymentBankHeaderQueries";
import { TextArea } from "../../../../Common";
import RowInput from "../../../../Views/RowInput/RowInput";
import { FaPlus } from "react-icons/fa";

function PurchasePaymentHeaderAddNewRow({
  ResetValueColumn,
  GetListDef,
  PageF,
  //listDef,
  OpenDetailACreate,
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
  const [uUser1, setUUser1] = useState("");
  const [uUser2, setUUser2] = useState("");
  const [uCurrencyCode, setUCurrencyCode] = useState("");
  const [uCurrencyFactor, setUCurrencyFactor] = useState("");
  const [uHeaderGLAccount, setUHeaderGLAccount] = useState("");
  const [uSourceCode, setuSourceCode] = useState("");
  const [uRespon, setuRespon] = useState("");
  const [checkDataLine, setCheckDataLine] = useState(0);
  const [listNoSeriesLine, setListNoSeriesLine] = useState([]);//
  const [NoSeries, setNoSeries] = useState("");
  //const [SeriesCode, setSeriesCode] = useState('');
  const [RowIDSeries, setRowIDSeries] = useState(0);
  const dt = moment(new Date()).format("yyyy-MM-DD HH:mm:ss");
  const n = moment(new Date()).format("yyyy-MM-DD");
  const initPurchasePaymentHeader = {
    DocumentType: 0,
    No: "",
    PaytoVendorNo: "",
    PaytoName: "",
    PaytoAddress: "",
    YourReference: "",
    ShiptoCode: "",
    ShiptoName: "",
    OrderDate: dt,
    PostingDate: n,
    ShipmentDate: dt,
    PostingDescription: "",
    PaymentTermsCode: "",
    DueDate: dt,
    PaymentDiscountPer: 0,
    PmtDiscountDate: dt,
    ShipmentMethodCode: "",
    LocationCode: "",
    CurrencyCode: uCurrencyCode,
    CurrencyFactor: uCurrencyFactor ? uCurrencyFactor : 1,
    CustomerPriceGroup: "",
    InvoiceCustomerCode: "",
    CustomerDiscGroup: "",
    CustomerDiscGroup: "",
    PurchaserCode: "",
    OrderClass: "",
    NoPrinted: 0,
    OnHold: "",
    AppliestoDocNo: "",
    AccountNo: "",
    JobNo: "",
    Invoice: 0,
    VATRegistrationNo: "",
    ReasonCode: "",
    TransactionType: "",
    TransportMethod: "",
    ExitPoint: "",
    Correction: 0,
    DocumentDate: n,
    ExternalDocumentNo: "",
    Area: "",
    TransactionSpecification: "",
    PaymentMethodCode: "",
    ShippingAgentCode: "",
    PackageTrackingNo: "",
    VATBusPostingGroup: "",
    Status: 0,
    CampaignNo: "",
    OpportunityNo: "",
    ResponsibilityCenter: uRespon,
    RequestedDeliveryDate: dt,
    PromisedDeliveryDate: dt,
    ShippingTime: "",
    SourceCode: uSourceCode,
    ShippingAgentServiceCode: "",
    AccountType: 1,
    ExpirationDate: dt,
    AutoCreated: 0,
    LoginID: userID,
    VATDescription: "",
    DateReceived: dt,
    TimeReceived: dt,
    DateSent: dt,
    TimeSent: dt,
    CertificateNo: "",
    PlaceofIssue: "",
    IssueDate: n,
    BankAddress: "",
    BankCode: "",
    BankName: "",
    PersonIncharge: "",
    CashTaked: 0,
    CashExchange: 0,
    CashDifferent: 0,
    CashRoundingUp: 0,
    PostingGroupCode: "",
    SuggestedNo: "",
    AppliestoDocType: 0,
    SelltoName: "",
    SelltoAddress: "",
    SelltoContact: "",
    SelltoContactNo: "",
    BilltoContact: "",
    BilltoContactNo: "",
    BalAccountNo: "",
    BalAccountType: 0,
    HeaderGLAccount: uHeaderGLAccount ? uHeaderGLAccount : "1111",
    InternalARNo: "",
    InternalAPNo: "",
    BankNo: "",
    SystemDate: dt,
    IndentureNo: "",
    RowID: 0,
    User1: uUser1,
    User2: uUser2,
    User3: "",
    LineNo:-1
  };

  const [tbPurchasePaymentHeader, setTBPurchasePaymentHeader] = useState(
    initPurchasePaymentHeader
  );
  //console.log("VAT", tbPurchasePaymentHeader.VATRegistrationNo);
  useEffect(() => {
    fetchData();
    (async () => {

      let OSc = "";
      
      OSc+= AccessData.CheckRange(" AND ", "l.[Source Code]", srcOrder, 0);
      OSc += AccessData.CheckRange(" AND ", "l.[Responsibility Center]", resOrder, 0);
      OSc += " ORDER BY l.[Starting No_] DESC";
      let h = await AccessData.GetListNoSeriesLine(idsql, pwsql, ",l.[Series Code] [SeriesCode] ", "PurchasePayment", OSc);
      if (h) {
        let l = h.value[0];
        setListNoSeriesLine(l);
      }

    })();
  }, []);
  const fetchData = async () => {
    //setIsLoading(true);
    try {
      let pCurrencyFactor;
      let pHeaderGLAccount = tbPurchasePaymentHeader.HeaderGLAccount;
      let pCode = await GetLCY({ idsql, pwsql });
      //console.log(pCode);
      let sql = `SELECT b.[No_] [No],b.[No_3] [No3],a.[Source Code] [SourceCode],a.[Responsibility Center] [ResponsibilityCenter],a.[Bank Account] [BankAccount],c.[Currency Code] [CurrencyCode] FROM [No_ Series Line] a left join [Bank Account] c on a.[Bank Account]=c.[No_] CROSS join [Employee] b  WHERE a.[Series Code]=(SELECT top 1 Salesreceipt  from [Number Sequence])`;
      sql += ` and GETDATE()>=a.[From Date] and a.[To Date]>=GETDATE() and b.[No_3] in (3,6) ORDER BY b.[No_]`;
      const h = await AccessData.GetDataBySQL(idsql, pwsql, sql);
      if (h.length > 0) {
        const pNo = AccessData.IsDBNULL(h[0].No, "");
        const pNo3 = AccessData.IsDBNULL(h[0].No3, "");
        const pSourceCode = AccessData.IsDBNULL(h[0].SourceCode, "");
        const pResponsibilityCenter = AccessData.IsDBNULL(
          h[0].ResponsibilityCenter
        );
        const pBankAccount = AccessData.IsDBNULL(h[0].BankAccount, "");
        if (pBankAccount !== "") {
          pHeaderGLAccount = await GetGLAccount({
            No: pBankAccount,
            TableID: enTableModule.asBankaccount,
          });
          pCode = AccessData.IsDBNULL(h[0].CurrencyCode, "");
          pCurrencyFactor = await GetExchangeRate({
            currencyCode: pCode,
            rateDate: tbPurchasePaymentHeader.PostingDate,
            idsql,
            pwsql,
          });
        }
        //setState sau đó gán state vào initPurchasePaymentHeader để khi hàm handleClear
        //set lại setTBPurchasePaymentHeader thì sẽ không lấy giá trị cũ khi khởi tạo ban đầu
        setUCurrencyCode(pCode);
        setUUser1(pNo3 === 3 ? pNo : "");
        setUUser2(pNo3 === 6 ? pNo : "");
        setuSourceCode(pSourceCode);
        setuRespon(pResponsibilityCenter);
        setUCurrencyFactor(pCurrencyFactor);
        setUHeaderGLAccount(pHeaderGLAccount);
        setTBPurchasePaymentHeader((pre) => {
          return {
            ...pre,
            CurrencyCode: pCode,
            User1: pNo3 === 3 ? pNo : pre.User1,
            User2: pNo3 === 6 ? pNo : pre.User2,
            SourceCode: pSourceCode,
            ResponsibilityCenter: pResponsibilityCenter,
            CurrencyFactor: pCurrencyFactor ? pCurrencyFactor : 1,
            HeaderGLAccount: pHeaderGLAccount ? pHeaderGLAccount : "1111",
          };
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      //setIsLoading(false);
    }
  };

  const trigger = async (name, value) => {
    let r = { ...tbPurchasePaymentHeader, [name]: value };
    let sql, data, data2;
    switch (name) {
      case "PurchaserCode":
        if (r.PaytoVendorNo === "") {
          sql = `select Name,[ID Card No_] [IDCardNo],[Date of Issue] [DateofIssue],[Place of Issue] [PlaceofIssue],[Income tax Code] [IncometaxCode]
          from [Employee] where [No_] = '${r.PurchaserCode}'`;
          //data = [];
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          //console.log("PurchaserCode", data);
          if (data.length > 0) {
            r.PaytoName = AccessData.IsDBNULL(data[0].Name, "");
            r.CertificateNo = AccessData.IsDBNULL(data[0].IDCardNo, "");
            r.IssueDate = moment(data[0].DateofIssue).format("YYYY-MM-DD");
            r.PlaceofIssue = AccessData.IsDBNULL(data[0].PlaceofIssue, "");
            r.VATRegistrationNo = AccessData.IsDBNULL(
              data[0].IncometaxCode,
              ""
            );
          }
        }
        break;
      case "PaytoVendorNo":
        r.AppliestoDocNo = [];
        setdataNew([]);
        sql = `select a.[Contact],a.[Name],a.[Address],a.[VAT Registration No_] [VATRegistrationNo],a.[Default Bank Account] [DefaultBankAccount],a.[Default Bank Name] [DefaultBankName],b.[Bank Account No_] [BankCode], b.[Name] [BankName],b.[Address] [BankAddress]
            from [Vendor] a left join [Vendor Bank Account] b on a.[Default Bank Account] =b.[Code] where a.[No_] = '${r.PaytoVendorNo}'`;
        //data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        //console.log("PaytoVendorNo", data);
        //console.log(data);
        if (data.length > 0) {
          //giá trị lấy trong bảng Vendor
          if (data[0].Contact !== "") {
            r.PaytoName = AccessData.IsDBNULL(data[0].Contact, "");
          } else {
            r.PaytoName = AccessData.IsDBNULL(data[0].Name, "");
          }
          r.PaytoAddress = AccessData.IsDBNULL(data[0].Address, "");
          r.VATRegistrationNo = AccessData.IsDBNULL(
            data[0].VATRegistrationNo,
            ""
          );
          r.BankNo = AccessData.IsDBNULL(data[0].DefaultBankAccount, "");
          r.BankCode = AccessData.IsDBNULL(data[0].DefaultBankAccount, "");
          r.BankName = AccessData.IsDBNULL(data[0].DefaultBankName, "");
          if (AccessData.IsDBNULL(data[0].DefaultBankAccount, "") !== "") {
            r.BankCode = AccessData.IsDBNULL(data[0].BankCode, "");
            r.BankName = AccessData.IsDBNULL(data[0].BankName, "");
            r.BankAddress = AccessData.IsDBNULL(data[0].BankAddress, "");
          }
          //giá trị lấy trong bảng Customer Bank Account
        }
        break;
      case "BankNo":
        sql = `select b.[Bank Account No_] [BankCode], b.[Name] [BankName],b.[Address] [BankAddress]
            from  [Vendor Bank Account] b  where b.[Code] = '${r.BankNo}'`;
        //data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        //console.log("BankNo", data);
        if (data.length > 0) {
          //giá trị lấy trong bảng Customer Bank Account
          r.BankCode = AccessData.IsDBNULL(data[0].BankCode, "");
          r.BankName = AccessData.IsDBNULL(data[0].BankName, "");
          r.BankAddress = AccessData.IsDBNULL(data[0].BankAddress, "");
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
        sql = `select *
              from [Bank Account] where [No_] = '${r.AccountNo}'`;
        //data = [];
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        //console.log("AccountNo", data);
        if (data.length > 0) {
          //giá trị lấy trong bảng Bank Account
          r.CurrencyCode = data[0]["Currency Code"];
          r.CurrencyFactor = await GetExchangeRate({
            currencyCode: r.CurrencyCode,
            rateDate: r.PostingDate,
            idsql,
            pwsql,
          });
        }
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

        break;
      case "CurrencyCode":
        r.CurrencyFactor = await GetExchangeRate({
          currencyCode: r.CurrencyCode,
          rateDate: r.PostingDate,
          idsql,
          pwsql,
        });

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

        break;
      case "PostingDate":
        r.DocumentDate = r.PostingDate;
        break;
      case "CurrencyFactor":
        if (r.CurrencyFactor <= 0) {
          r.CurrencyFactor = 1;
        }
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
        break;
      case "AppliestoDocNo":
        if (r.AppliestoDocNo.length === 0) {
          setdataNew([]);
        } else {
          // r.AppliestoDocNo.length là multile select là một mảng nên sẽ lấy length để kiểm tra
          sql = `select l.[Document No_] [DocumentNo], h.[Doc_ No_ Occurrence] [DocNoOccurrence], h.[Pay-to Vendor No_] as [VendorNo] ,SUM(l.[Amount Including VAT]) as Amount from [Purchase Invoice Header] h, [Purchase Invoice Line] l`;
          sql += ` where h.[No_] = l.[Document No_]`;
          sql += ` AND h.[Pay-to Vendor No_]=N'${AccessData.IsDBNULL(
            r.PaytoVendorNo,
            ""
          )}'`;
          sql += AccessData.CheckRangeArr(
            " AND ",
            "l.[Document No_]",
            r.AppliestoDocNo,
            0
          );
          sql += ` Group by l.[Document No_],h.[Pay-to Vendor No_], h.[Doc_ No_ Occurrence]`;
          //console.log(sql);
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          let result = data.filter((v) => v.Amount > 0);
          let result2 = result.map((item) => ({ ...item }));
          let result2length = result2.length;
          for (var i = 0; i < result2length; i++) {
            sql = `select sum([Amount (LCY)]) AmountDebit from [Vendor Ledger Entry]`;
            sql += ` where [Applies-to Doc_ Type]=0 and [Applies-to Doc_ No_]='${AccessData.IsDBNULL(
              result[i].DocumentNo,
              ""
            )}'`;
            //console.log(sql);
            data2 = await AccessData.GetDataBySQL(idsql, pwsql, sql);
            let pAmount = 0;
            if (
              result2[i].Amount -
                Math.abs(AccessData.IsDBNULL(data2[0].AmountDebit, 0)) >
              0
            ) {
              pAmount =
                data[i].Amount -
                Math.abs(AccessData.IsDBNULL(data2[0].AmountDebit, 0));
            }
            if (pAmount > 0) {
              result2[i].DocumentNo = tbPurchasePaymentHeader.No;
              result2[i].BuyfromVendorNo = result[i].VendorNo;
              result2[i].Type = 3;
              if (result2[i].DocNoOccurrence === 1) {
                result2[i].DocumentType = 4;
              }
              result2[i].Description =
                tbPurchasePaymentHeader.PostingDescription;
              result2[i].Description2 = result[i].VendorNo;
              result2[i].No = result[i].VendorNo;
              result2[i].GLAccountNo = await GetGLAccount({
                No: result[i].VendorNo,
                TableID: 3,
                idsql,
                pwsql,
              });
              result2[i].Amount =
                result[i].Amount / tbPurchasePaymentHeader.CurrencyFactor;
              result2[i].LineNo = i + 1;
              result2[i].AmountLCY = pAmount;
              result2[i].CrossReferenceNo = result[i].DocumentNo;
              result2[i].ExternalDocumentNo =
                tbPurchasePaymentHeader.ExternalDocumentNo;
              result2[i].AppltoItemEntry = 0;
              result2[i].DocumentDate = tbPurchasePaymentHeader.DocumentDate;
              result2[i].PaytoName = tbPurchasePaymentHeader.PaytoName;
              result2[i].PaytoVendorNo = result[i].VendorNo;
              result2[i].VATRegistrationNo =
                tbPurchasePaymentHeader.VATRegistrationNo;
              //updatePIH+="Update [Purchase Invoice Header] set [Your Reference]='"++"'"
              setCheckDataLine(1);
            }
          }
          setdataNew(result2);
        }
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
    setTBPurchasePaymentHeader(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  // const handleSelect = async (name, value) => {
  //   const check = await trigger(name, value);
  //   //setTBPurchasePaymentHeader(check);
  //   if (name === "PaytoVendorNo") {
  //     setTBPurchasePaymentHeader((check) => ({
  //       ...check,
  //       [name]: value,
  //       ["AppliestoDocNo"]: [],
  //     }));
  //     setdataNew([]);
  //   } else {
  //     setTBPurchasePaymentHeader(check);
  //   }
  //   // setTBSalesReceiptHeader((pre) => ({
  //   //   ...pre,
  //   //   [name]: value,
  //   // }));
  // };
  // const handleCheckbox = (name) => {
  //   setTBSalesReceiptHeader((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBPurchasePaymentHeader(dataTrigger);

    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleClear = () => {
    setTBPurchasePaymentHeader(initPurchasePaymentHeader);
    setdataNew([]);
    setNoSeries("");
    setRowIDSeries(0);
    //setSeriesCode("");
    //setUUser1("");
    //setUCurrencyCode("");
    //setUUser2("");
    setuSourceCode("");
    setuRespon("");
  };
  const HandlerRowInputChange = (value, type,item) => {
    if(parseInt(type) === 9999999999){
        if(item){
            let t=item.item;                
            let icode = AccessData.IsDBNULL(t.Code, '');
            let sc = AccessData.IsDBNULL(t.SourceCode, '');
            let res = AccessData.IsDBNULL(t.ResponsibilityCenter, '');
            let rid = AccessData.IsDBNULL(t.RowID, 0);
            let sec = AccessData.IsDBNULL(t.SeriesCode, '');
            setNoSeries(icode);
            tbPurchasePaymentHeader.SourceCode= sc;
            tbPurchasePaymentHeader.ResponsibilityCenter=res;
            setRowIDSeries(rid);
            //setSeriesCode(sec);
            tbPurchasePaymentHeader.SeriesCode=icode;
        }
    }
}
  const handleSubmit = async () => {
    setLoading(true);
    let updatePIH = "";
    let dataLength = dataNew.length;
    if (tbPurchasePaymentHeader.AccountNo.length < 1) {
      setNotic({
        result: "error",
        message: "Mã ngân quỹ bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else {
      // let strCondition=`AND GETDATE()>=[From Date] and [To Date]>= GETDATE() AND [Open]=0`
      // strCondition+= AccessData.CheckRange(" AND ", "[Source Code]", srcOrder, 0);
      // strCondition += AccessData.CheckRange(" AND ", "[Responsibility Center]", resOrder, 0);
      let strCondition=` AND l.[RowID]=${RowIDSeries}`;
      const no = await AccessData.GenerateOrderNo(
        idsql,
        pwsql,
        "PurchasePayment",
        strCondition
      );
      let strcolin =
        "[No_],[Posting Date],[Document Date],[Account No_],[Header GL Account],[Posting Description],[User 1],[User 2],[Your Reference],[Job No_],[Purchaser Code],[Pay-to Vendor No_],[Suggested No_],";
      strcolin +=
        "[Pay-to Name],[Applies-to Doc_ No_],[Pay-to Address],[Certificate No_],[Issue Date],[Place of Issue],[VAT Registration No_],[Bank No_],[Bank Code],[Bank Name],[Bank Address],[Currency Code],[Currency Factor],[Status],[Login ID],";
      strcolin +=
        "[Account Type],[Responsibility Center],[Source Code],[Document Type]";
      let strcolin2 =
        "[Document No_],[Line No_],[Description],[Pay-to Name],[Description 2],[Type],[No_],[G_L Account No_],[Amount],[Amount (LCY)],[Appl_-to Item Entry],[Cross-Reference No_],[External Document No_],[Document Date],[Pay-to Vendor No_],[VAT Registration No_]";
      let strSQL = await AccessData.GetListColumnTableMultiDatabase(
        idsql,
        pwsql,
        dataLength > 0
          ? ["Purchase Payment Header", "Purchase Payment Line"]
          : ["Purchase Payment Header"],
        dataLength > 0 ? [strcolin, strcolin2] : [strcolin],
        dataLength > 0
          ? [tbPurchasePaymentHeader, dataNew]
          : [tbPurchasePaymentHeader],
        dataLength > 0
          ? [["[No_]", "[Applies-to Doc_ No_]"], ["[Document No_]"]]
          : [["[No_]", "[Applies-to Doc_ No_]"]]
      );
      strSQL = strSQL.replaceAll("0_0[No_]0_", no);
      strSQL = strSQL.replaceAll(
        "0_0[Applies-to Doc_ No_]0_",
        AccessData.IsDBNULL(
          tbPurchasePaymentHeader.AppliestoDocNo.toString().replace(/,/g, "|"),
          ""
        )
      );
      if (dataLength > 0 && checkDataLine > 0) {
        for (let i = 0; i < dataLength; i++) {
          strSQL = strSQL.replaceAll(`1${i}_0[Document No_]0_`, no);
          updatePIH +=
            "Update [Purchase Invoice Header] set [Your Reference]='" +
            no +
            "' where [No_]='" +
            dataNew[i].CrossReferenceNo +
            "';";
        }
      }
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL+updatePIH);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: "Thêm mới thành công",
        });
        handleClear();
        await OpenDetailACreate(no);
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
          title="Thêm mới dữ liệu"
          closeBtn
          titleBtn="Thêm mới"
          typeBtn="success"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Số:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='No' name='No' value={tbSalesReceiptHeader.No} onChange={handleChange} /></div></InputContainer> */}
            <InputContainer>
               <RowInput valueinput={NoSeries} List={listNoSeriesLine} type={0} params={{
                    readOnly: false, allowClear: false, type: 9999999999, kind: 'selectwitem', id: 'RowI9', mode: '',showSearch:true,
                    title: 'Số phiếu',require:" (*)", bgstyle1: 'flex flex-row flex-wrap mb-0 w-full', bgstyle2: 'w-1/4 max-[599px]:w-full pl-0', titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                }} HandlerChange={HandlerRowInputChange} />
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã ngân quỹ:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="AccountNo"
                  value={tbPurchasePaymentHeader.AccountNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strAccountNo(
                    resOrder,
                    srcOrder,
                    tbPurchasePaymentHeader.AccountType
                  )}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tk Có:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  id="HeaderGLAccount"
                  name="HeaderGLAccount"
                  value={tbPurchasePaymentHeader.HeaderGLAccount}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strGlAccountNo}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nội dung:" />
              </div><div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <TextArea
                  id="PostingDescription"
                  name="PostingDescription"
                  value={tbPurchasePaymentHeader.PostingDescription}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày ghi sổ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PostingDate"
                  type="date"
                  name="PostingDate"
                  value={tbPurchasePaymentHeader.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày chứng từ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="DocumentDate"
                  type="date"
                  name="DocumentDate"
                  value={tbPurchasePaymentHeader.DocumentDate}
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
                  value={tbPurchasePaymentHeader.User1}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strUser1$2}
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
                  value={tbPurchasePaymentHeader.User2}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strUser1$2}
                />
              </div>
            </InputContainer>

            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã Dự Án:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="JobNo"
                  value={tbPurchasePaymentHeader.JobNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strJobNo}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chứng từ kèm theo:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="YourReference"
                  name="YourReference"
                  value={tbPurchasePaymentHeader.YourReference}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số đề nghị TT:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="SuggestedNo"
                  value={tbPurchasePaymentHeader.SuggestedNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSuggested(resOrder, srcOrder)}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhân viên:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PurchaserCode"
                  value={tbPurchasePaymentHeader.PurchaserCode}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strUser1$2}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Người nhận:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PaytoVendorNo"
                  value={tbPurchasePaymentHeader.PaytoVendorNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strPayToVendorNo}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên người nhận:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PaytoName"
                  name="PaytoName"
                  value={tbPurchasePaymentHeader.PaytoName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chứng từ áp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="AppliestoDocNo"
                  value={
                    tbPurchasePaymentHeader.AppliestoDocNo
                      ? tbPurchasePaymentHeader.AppliestoDocNo
                      : []
                  }
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strAppliestoDocNo(
                    tbPurchasePaymentHeader.PaytoVendorNo,
                    tbPurchasePaymentHeader.SourceCode
                  )}
                  trigger={tbPurchasePaymentHeader.PaytoVendorNo}
                  mode="multiple"
                  maxTagCount={1}

                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa Chỉ Người Nhận:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PaytoAddress"
                  name="PaytoAddress"
                  value={tbPurchasePaymentHeader.PaytoAddress}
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
                  value={tbPurchasePaymentHeader.CertificateNo}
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
                  value={tbPurchasePaymentHeader.IssueDate}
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
                  value={tbPurchasePaymentHeader.PlaceofIssue}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="MST Cá Nhân/Tổ Chức:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATRegistrationNo"
                  name="VATRegistrationNo"
                  value={tbPurchasePaymentHeader.VATRegistrationNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Ngân Hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BankNo"
                  name="BankNo"
                  value={tbPurchasePaymentHeader.BankNo}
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
                  value={tbPurchasePaymentHeader.BankName}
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
                  value={tbPurchasePaymentHeader.BankAddress}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tiền tệ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="CurrencyCode"
                  //defaultValue={pCurrencyCode}
                  value={tbPurchasePaymentHeader.CurrencyCode}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strCurrencyCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tỷ giá:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="CurrencyFactor"
                  name="CurrencyFactor"
                  value={tbPurchasePaymentHeader.CurrencyFactor}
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

export default PurchasePaymentHeaderAddNewRow;
