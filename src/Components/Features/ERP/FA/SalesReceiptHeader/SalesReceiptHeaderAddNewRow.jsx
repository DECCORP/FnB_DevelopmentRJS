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
  strBillToCustomerNo,
  strAccountNo,
  strUser1$2,
  strAppliestoDocNo,
  // strJobNo,
  // strBankNo,
  strCurrencyCode,
  strGlAccountNo
} from "../../../../../SQLQueries/ERP/FA/SalesReceiptHeaderQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { TextArea } from "../../../../Common";
import RowInput from "../../../../Views/RowInput/RowInput";
import { FaPlus } from "react-icons/fa";

function SalesReceiptHeaderAddNewRow({
  ResetValueColumn,
  GetListDef,
  PageF,
  //listDef,
  OpenDetailACreate,

}) {
  //const [customer, setCustomer] = useState(initCustomer);
  // Sử dụng useAppContext để truyển state trực tiếp từ component cha đến component con bất kỳ
  // mà không cần treo theo thứ tự qua từng components
  // Trong useAppContext đã xây dựng sẵn Loading và Notic sử dụng chung trong các components,
  // nên khi truyền state setLoading, setNotic là để người dùng set lại state để thực hiện components
  const { setLoading, setNotic } = useAppContext();

  //Sử dụng useLocation là để lấy dữ liệu từ React Router context
  //Nó là một hook dùng để truy cập thông tin liên quan đến URL hiện tại từ React Router.
  const location = useLocation();
  const {
    id: idsql, //id là key ban đầu, idsql là key khi muốn đặt lại tên
    pw: pwsql,
    UserID: userID,
    ResponsibilityCenter: resOrder,
    SourceCode: srcOrder,
  } = location.state.params.tb[0];

  const [dataNew, setdataNew] = useState([]);
  const [uUser1, setUUser1] = useState("");
  const [uUser2, setUUser2] = useState("");
  const [uCurrencyCode, setUCurrencyCode] = useState("");
  const [uSourceCode, setuSourceCode] = useState("");
  const [uRespon, setuRespon] = useState("");
  const [listNoSeriesLine, setListNoSeriesLine] = useState([]);//
  const [NoSeries, setNoSeries] = useState("");
  //const [SeriesCode, setSeriesCode] = useState('');
  const [RowIDSeries, setRowIDSeries] = useState(0);

  const initSalesReceiptHeader = {
    DocumentType: 0,
    No: "",
    SelltoCustomerNo: "",
    BilltoCustomerNo: "",
    BilltoName: "",
    BilltoAddress: "",
    YourReference: "",
    ShiptoCode: "",
    ShiptoName: "",
    OrderDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    PostingDate: moment(new Date()).format("yyyy-MM-DD"),
    ShipmentDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    PostingDescription: "",
    PaymentTermsCode: "",
    DueDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    PaymentDiscountPer: 0,
    PmtDiscountDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    ShipmentMethodCode: "",
    LocationCode: "",
    CurrencyCode: uCurrencyCode,
    CurrencyFactor: 1,
    CustomerPriceGroup: "",
    InvoiceCustomerCode: "",
    CustomerDiscGroup: "",
    SalespersonCode: "",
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
    DocumentDate: moment(new Date()).format("yyyy-MM-DD"),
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
    RequestedDeliveryDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    PromisedDeliveryDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    ShippingTime: "",
    SourceCode: uSourceCode,
    ShippingAgentServiceCode: "",
    AccountType: 1,
    ExpirationDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    AutoCreated: 0,
    LoginID: userID,
    VATDescription: "",
    DateReceived: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    TimeReceived: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    DateSent: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    TimeSent: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    CertificateNo: "",
    PlaceofIssue: "",
    IssueDate: moment(new Date()).format("yyyy-MM-DD"),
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
    HeaderGLAccount: "1111",
    InternalARNo: "",
    InternalAPNo: "",
    BankNo: "",
    SystemDate: moment(new Date()).format("yyyy-MM-DD HH:mm:ss"),
    IndentureNo: "",
    RowID: 0,
    User1: uUser1,
    User2: uUser2,
    User3: "",
  };

  const [tbSalesReceiptHeader, setTBSalesReceiptHeader] = useState(
    initSalesReceiptHeader
  );
  //console.log(strAccountNo(resOrder, srcOrder));
  useEffect(() => {
    fetchData();

    (async () => {

      let OSc = "";
      
      OSc+= AccessData.CheckRange(" AND ", "l.[Source Code]", srcOrder, 0);
      OSc += AccessData.CheckRange(" AND ", "l.[Responsibility Center]", resOrder, 0);
      OSc += " ORDER BY l.[Starting No_] DESC";
      let h = await AccessData.GetListNoSeriesLine(idsql, pwsql, ",l.[Series Code] [SeriesCode] ", "Salesreceipt", OSc);
      if (h) {
        let l = h.value[0];
        setListNoSeriesLine(l);
      }

    })();

  }, []);

  const fetchData = async () => {
    //setIsLoading(true);
    try {
      const pCode = await GetLCY({ idsql, pwsql });
      let sql = `SELECT b.[No_] [No],b.[No_3] [No3],a.[Source Code] [SourceCode],a.[Responsibility Center] [ResponsibilityCenter] FROM [No_ Series Line] a CROSS join [Employee] b  WHERE a.[Series Code]=(SELECT top 1 Salesreceipt  from [Number Sequence])`;
      sql += ` and GETDATE()>=a.[From Date] and a.[To Date]>=GETDATE() and b.[No_3] in (3,6)  ORDER BY b.[No_]`;
      const h = await AccessData.GetDataTable(idsql, pwsql, sql);
      if (h.value[0].length > 0) {
        const pNo = h.value[0][0].No;
        const pNo3 = h.value[0][0].No3;
        const pSourceCode = h.value[0][0].SourceCode;
        const pResponsibilityCenter = h.value[0][0].ResponsibilityCenter;
        setUCurrencyCode(pCode);
        setUUser1(pNo3 === 3 ? pNo : "");
        setUUser2(pNo3 === 6 ? pNo : "");
        setuSourceCode(pSourceCode);
        setuRespon(pResponsibilityCenter);
        setTBSalesReceiptHeader((pre) => {
          return {
            ...pre,
            CurrencyCode: pCode,
            User1: pNo3 === 3 ? pNo : pre.User1,
            User2: pNo3 === 6 ? pNo : pre.User2,
            SourceCode: pSourceCode,
            ResponsibilityCenter: pResponsibilityCenter,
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
    // tạo nên 1 object trong đó có ...tbSalesReceiptHeader là để sao chép dữ liệu từ tbSalesReceiptHeader
    // và computed property  [name]: value --> trong đó key name sẽ nhận giá trị tên key là value
    let r = { ...tbSalesReceiptHeader, [name]: value };
    let sql, data;
    switch (name) {
      case "SalespersonCode":
        if (r.BilltoCustomerNo === "") {
          sql = `select Name,[ID Card No_] [IDCardNo],[Date of Issue] [DateofIssue],[Place of Issue] [PlaceofIssue],[Income tax Code] [IncometaxCode]
          from [Employee] where [No_] = '${r.SalespersonCode}'`;
          // data = [];
          data = await AccessData.GetDataTable(idsql, pwsql, sql);
          if (data.value[0].length > 0) {
            //r.BilltoName = AccessData.IsDBNULL(data.value[0][0].Name, "");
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
          // nếu chỉ gán result2=result thì nó sẽ tham chiếu đến giá trị của result
          // nên result thay đổi thì result2 cũng sẽ bị thay đổi theo
          // sao chép giá trị của mảng result vào mảng result2 mới bằng funct map
          let result2 = result.map((item) => ({ ...item }));
          for (var i = 0; i < result2.length; i++) {
            result2[i].DocumentNo = tbSalesReceiptHeader.No;
            result2[i].SelltoCustomerNo = result[i].CustomerNo;
            result2[i].Description = tbSalesReceiptHeader.PostingDescription;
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
              tbSalesReceiptHeader.CurrencyFactor * result[i].Amount;
            result2[i].CrossReferenceNo = result[i].DocumentNo;
            result2[i].ExternalDocumentNo =
              tbSalesReceiptHeader.ExternalDocumentNo;
            result2[i].AppltoItemEntry = 0;
            result2[i].DocumentDate = tbSalesReceiptHeader.DocumentDate;
            result2[i].BilltoName = tbSalesReceiptHeader.BilltoName;
            result2[i].BilltoCustomerNo = result[i].CustomerNo;
            result2[i].VATRegistrationNo =
              tbSalesReceiptHeader.VATRegistrationNo;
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
    setTBSalesReceiptHeader(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBSalesReceiptHeader(dataTrigger);

    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  // const handleCheckbox = (name) => {
  //   setTBSalesReceiptHeader((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const handleClear = () => {
    setTBSalesReceiptHeader(initSalesReceiptHeader);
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

  const HandlerRowInputChange = (value, type, item) => {
    if (parseInt(type) === 9999999999) {
      if (item) {
        let t = item.item;
        let icode = AccessData.IsDBNULL(t.Code, '');
        let sc = AccessData.IsDBNULL(t.SourceCode, '');
        let res = AccessData.IsDBNULL(t.ResponsibilityCenter, '');
        let rid = AccessData.IsDBNULL(t.RowID, 0);
        setNoSeries(icode);
        tbSalesReceiptHeader.SourceCode = sc;
        tbSalesReceiptHeader.ResponsibilityCenter = res;
        setRowIDSeries(rid);
        //setSeriesCode(sec);
        tbSalesReceiptHeader.SeriesCode = icode;
      }
    }
  }

  const handleSubmit = async () => {
    setLoading(true);
    let dataLength = dataNew.length;
    if (tbSalesReceiptHeader.AccountNo.length < 1) {
      setNotic({
        result: "error",
        message: "Mã ngân quỹ bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else {
     
      let strCondition=` AND l.[RowID]=${RowIDSeries}`;//`AND GETDATE()>=[From Date] and [To Date]>= GETDATE() AND [Open]=0`
      // strCondition+= AccessData.CheckRange(" AND ", "[Source Code]", srcOrder, 0);
      // strCondition += AccessData.CheckRange(" AND ", "[Responsibility Center]", resOrder, 0);
      const no = await AccessData.GenerateOrderNo(
        idsql,
        pwsql,
        "Salesreceipt",
        strCondition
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
          ? [tbSalesReceiptHeader, dataNew]
          : [tbSalesReceiptHeader],
        dataLength > 0
          ? [["[No_]", "[Applies-to Doc_ No_]"], ["[Document No_]"]]
          : [["[No_]", "[Applies-to Doc_ No_]"]]
      );
      strSQL = strSQL.replaceAll("0_0[No_]0_", no);
      strSQL = strSQL.replaceAll(
        "0_0[Applies-to Doc_ No_]0_",
        AccessData.IsDBNULL(
          tbSalesReceiptHeader.AppliestoDocNo.toString().replace(/,/g, "|"),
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
                <Label name="Ngân quỹ:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="AccountNo"
                  value={tbSalesReceiptHeader.AccountNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strAccountNo(
                    resOrder,
                    srcOrder,
                    tbSalesReceiptHeader.SourceCode
                  )}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK nợ:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="HeaderGLAccount"
                  value={tbSalesReceiptHeader.HeaderGLAccount}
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
                  value={tbSalesReceiptHeader.PostingDescription}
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
                  value={tbSalesReceiptHeader.PostingDate}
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
                  value={tbSalesReceiptHeader.DocumentDate}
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
                  value={tbSalesReceiptHeader.User1}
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
                  value={tbSalesReceiptHeader.User2}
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
                <Label name="Chứng từ kèm theo:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="YourReference"
                  name="YourReference"
                  value={tbSalesReceiptHeader.YourReference}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã nhân viên:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="SalespersonCode"
                  value={tbSalesReceiptHeader.SalespersonCode}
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
                <Label name="Người nộp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="BilltoCustomerNo"
                  value={tbSalesReceiptHeader.BilltoCustomerNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strBillToCustomerNo}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên người nộp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BilltoName"
                  name="BilltoName"
                  value={tbSalesReceiptHeader.BilltoName}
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
                    tbSalesReceiptHeader.AppliestoDocNo
                      ? tbSalesReceiptHeader.AppliestoDocNo
                      : []
                  }
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strAppliestoDocNo(
                    tbSalesReceiptHeader.BilltoCustomerNo
                  )}
                  trigger={tbSalesReceiptHeader.BilltoCustomerNo}
                  mode="multiple"
                  maxTagCount={1}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã tiền tệ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="CurrencyCode"
                  //defaultValue={pCurrencyCode}
                  value={tbSalesReceiptHeader.CurrencyCode}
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
                  value={tbSalesReceiptHeader.CurrencyFactor}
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

export default SalesReceiptHeaderAddNewRow;
