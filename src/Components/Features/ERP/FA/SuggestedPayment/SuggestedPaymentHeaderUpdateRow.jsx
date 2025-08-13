import InputContainer from "../../../../Container/InputContainer";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import { enTableModule } from "../../../../../SQLQueries/ERP/Common/enTableModule";
import GetGLAccount from "../../../../../SQLQueries/ERP/Common/GetGLAccount";
import GetExchangeRate from "../../../../../SQLQueries/ERP/Common/GetExchangeRate";

import {
  strJobNo,
  strUser1$2,
  strCurrencyCode,
} from "../../../../../SQLQueries/ERP/FA/PurchasePaymentHeaderQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { TextArea } from "../../../../Common";
import { RiEdit2Line } from "react-icons/ri";
import { strDepartmentCode } from "../../../../../SQLQueries/ERP/FA/PurchasePaymentLineQueries";

function SuggestedPaymentHeaderUpdateRow({
  ResetValueColumn,
  GetListDef,
  PageF,
  itemSelect,
  ReloadDataSelected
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
    EmployeeNo:EmployeeNo,
  } = location.state.params.tb[0];
  // const [pCurrencyCode, setPCurrencyCode] = useState();
  // const [pUser1, setPUser1] = useState();
  // const [pUser2, setPUser2] = useState();
  const [strUpdateLine, setstrUpdateLine] = useState("");
  // const [checkLine, setCheckLine] = useState(0);
  // const [MaxLine, setMaxLine] = useState(0);
  const [dataNew, setdataNew] = useState([]);
  const [dataLine, setdataLine] = useState([]);
  const [checkDataLine, setCheckDataLine] = useState(0);
  const [strUpdateInvoiceHeader, setstrUpdateInvoiceHeader] = useState("");
  const [tbSuggestedPaymentHeader, settbSuggestedPaymentHeader] =
    useState(itemSelect);
  //console.log(strAccountNo(resOrder, srcOrder));
  // useEffect(() => {
  //   settbSuggestedPaymentHeader({
  //     ...itemSelect,
  //     AppliestoDocNo: itemSelect.AppliestoDocNo
  //       ? itemSelect.AppliestoDocNo.split("|")
  //       : [],
  //   });
  //   fetchLine();
  // }, [itemSelect?.RowID]);

  const fetchLine = async () => {
    // console.log("RowID: " + itemSelect.RowID);
    //setIsLoading(true);
    try {
      //lấy ra dữ liệu của bảng Sales Receipt Line và lấy ra max Line No_
      //max(Line No_) dùng để insert tiếp tục cho bảng Sales Receipt Line khi người dùng thêm số chứng từ
      // let sql = `SELECT b.[MaxLine],* FROM [ViewPurchasePaymentLine] a`;
      // sql += ` cross join (select max([LineNo]) [MaxLine] from [ViewPurchasePaymentLine]  where [DocumentNo]='${itemSelect.No}') b`;
      // sql += ` where a.[DocumentNo]='${itemSelect.No}'`;
      // const h = await AccessData.GetDataTable(idsql, pwsql, sql);
      setdataLine(itemSelect);
      // if (h.value[0].length > 0) {
      //   setCheckLine(h.value[0].length);
      //   setMaxLine(h.value[0][0].MaxLine);
      // }
    } catch (err) {
      console.error(err);
    } finally {
      //setIsLoading(false);
    }
  };
  const trigger = async (name, value) => {
    let r = { ...tbSuggestedPaymentHeader, [name]: value };
    let sql, data, data2, strUpdate;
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
        if(r.DepartmentCode===""){
            sql = `SELECT d.[No_] [User1],d.Department
            FROM [Employee] f left join [Employee] d ON d.Department=f.Department
            WHERE f.[No_]=N'${value}' AND d.[No_3]=7;`;
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          if (data.length > 0) {
            r.DepartmentCode = AccessData.IsDBNULL(data[0].Department, "");
            r.User1 = AccessData.IsDBNULL(data[0].User1, "");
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
        // if (checkLine > 0) {
        //   let AmountLCY;
        //   strUpdate = "";
        //   for (let i = 0; i < dataLine.length; i++) {
        //     AmountLCY = await RoundWithCurrency({
        //       number: dataLine[i].Amount * r.CurrencyFactor,
        //       idsql,
        //       pwsql,
        //     });
        //     strUpdate += `Update [Purchase Payment Line] set [Amount (LCY)]=${AmountLCY} where [RowID]=${dataLine[i].RowID};`;
        //   }
        //   setstrUpdateLine(strUpdate);
        // }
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
        // if (checkLine > 0) {
        //   let AmountLCY;
        //   strUpdate = "";
        //   for (let i = 0; i < dataLine.length; i++) {
        //     AmountLCY = await RoundWithCurrency({
        //       number: dataLine[i].Amount * r.CurrencyFactor,
        //       idsql,
        //       pwsql,
        //     });
        //     strUpdate += `Update [Purchase Payment Line] set [Amount (LCY)]=${AmountLCY} where [RowID]=${dataLine[i].RowID};`;
        //   }
          //setstrUpdateLine(strUpdate);
        //}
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
        // if (checkLine > 0) {
        //   let AmountLCY;
        //   strUpdate = "";
        //   for (let i = 0; i < dataLine.length; i++) {
        //     AmountLCY = await RoundWithCurrency({
        //       number: dataLine[i].Amount * r.CurrencyFactor,
        //       idsql,
        //       pwsql,
        //     });
        //     strUpdate += `Update [Purchase Payment Line] set [Amount (LCY)]=${AmountLCY} where [RowID]=${dataLine[i].RowID};`;
        //   }
        //   setstrUpdateLine(strUpdate);
        // }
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
          sql = `select l.[Document No_] [DocumentNo], h.[Doc_ No_ Occurrence] [DocNoOccurrence], h.[Pay-to Vendor No_] as [VendorNo] ,SUM(l.[Amount Including VAT]) as Amount from [Purchase Invoice Header] h,[Purchase Invoice Line] l`;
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
              result2[i].DocumentNo = tbSuggestedPaymentHeader.No;
              result2[i].BuyfromVendorNo = result[i].VendorNo;
              result2[i].Type = 3;
              if (result2[i].DocNoOccurrence === 1) {
                result2[i].DocumentType = 4;
              }
              result2[i].Description =
                tbSuggestedPaymentHeader.PostingDescription;
              result2[i].Description2 = result[i].VendorNo;
              result2[i].No = result[i].VendorNo;
              result2[i].GLAccountNo = await GetGLAccount({
                No: result[i].VendorNo,
                TableID: 3,
                idsql,
                pwsql,
              });
              result2[i].Amount =
                result[i].Amount / tbSuggestedPaymentHeader.CurrencyFactor;
              //kiểm tra checkline nếu <1 nghĩa là chưa từng có dữ liệu thì sẽ insert line no bắt đầu từ 1, ngược lại thì lấy MaxLine+1 để tiếp tục insert
              //result2[i].LineNo = MaxLine < 1 ? i + 1 : MaxLine + i + 1;
              result2[i].AmountLCY = pAmount;
              result2[i].CrossReferenceNo = result[i].DocumentNo;
              result2[i].ExternalDocumentNo =
                tbSuggestedPaymentHeader.ExternalDocumentNo;
              result2[i].AppltoItemEntry = 0;
              result2[i].DocumentDate = tbSuggestedPaymentHeader.DocumentDate;
              result2[i].PaytoName = tbSuggestedPaymentHeader.PaytoName;
              result2[i].PaytoVendorNo = result[i].VendorNo;
              result2[i].VATRegistrationNo =
                tbSuggestedPaymentHeader.VATRegistrationNo;
              setCheckDataLine(1);
              strUpdate += `Update [Purchase Invoice Header] set [Your Reference]='${tbSuggestedPaymentHeader.No}' where [No_]='${AccessData.IsDBNULL(result[0].DocumentNo,'')}';`;
              setstrUpdateInvoiceHeader(strUpdate)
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

  // const handleChange = async (e) => {
  //   const { name, value } = e.target;
  //   const check = await trigger(name, value);
  //   settbSuggestedPaymentHeader(check);
  //   // setTBSalesReceiptHeader((pre) => ({
  //   //   ...pre,
  //   //   [name]: value,
  //   // }));
  // };
  // const handleSelect = async (name, value) => {
  //   const check = await trigger(name, value);
  //   if (name === "AppliestoDocNo") {
  //     settbSuggestedPaymentHeader((check) => ({
  //       ...check,
  //       [name]: value.toString().replace(/,/g, "|"),
  //     }));
  //   }
  //   if (name === "BilltoCustomerNo") {
  //     settbSuggestedPaymentHeader((check) => ({
  //       ...check,
  //       [name]: value,
  //       ["AppliestoDocNo"]: [],
  //     }));
  //   } else {
  //     settbSuggestedPaymentHeader(check);
  //   }
  // };
  const handleChange = async (e) => {
    const { name, value } = e.target;
    const dataTrigger = await trigger(name, value);
    settbSuggestedPaymentHeader(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    settbSuggestedPaymentHeader(dataTrigger);

  };
 

  const handleClear = () => {
    settbSuggestedPaymentHeader(itemSelect);
    setdataNew([]);
    ResetValueColumn();
  };

  const handleSubmit = async () => {
    setLoading(true);
    let dataLength = dataNew.length;
    let result = "";
    let message = "";
    if (!itemSelect || parseInt(itemSelect.RowID)<1) {
      result= "error";
      message+="Lỗi chưa chọn chứng từ để chỉnh sửa!\r\n";
    } 
    else if(tbSuggestedPaymentHeader.PostingDescription.length < 1 || tbSuggestedPaymentHeader.PostingDescription === ""){
      result= "error";
      message+="Lỗi chưa nhập nội dung phiếu!\r\n";
    }
    else if(tbSuggestedPaymentHeader.PostingDescription.length > 150){
      result= "error";
      message+="Lỗi nội dung phiếu đã nhập vượt quá 150 ký tự!\r\n";
    }    
    else if(tbSuggestedPaymentHeader.PurchaserCode.length < 1 || tbSuggestedPaymentHeader.PurchaserCode === ""){
      result= "error";
      message+="Lỗi chưa chọn nhân viên đề nghị!\r\n";
    }   
    else if(tbSuggestedPaymentHeader.User1.length < 1 || tbSuggestedPaymentHeader.User1 === ""){
      result= "error";
      message+="Lỗi chưa chọn trưởng bộ phận!\r\n";
    }   
    else if(tbSuggestedPaymentHeader.User2.length < 1 || tbSuggestedPaymentHeader.User2 === ""){
      result= "error";
      message+="Lỗi chưa chọn phòng KT-TC!\r\n";
    }  
    else if(tbSuggestedPaymentHeader.User3.length < 1 || tbSuggestedPaymentHeader.User3 === ""){
      result= "error";
      message+="Lỗi chưa chọn giám đốc!\r\n";
    }
    else if(tbSuggestedPaymentHeader.DepartmentCode.length < 1 || tbSuggestedPaymentHeader.DepartmentCode === ""){
      result= "error";
      message+="Lỗi chưa chọn bộ phận!\r\n";
    }   
    
    if(result !==""){
       setNotic({
        result: result,
        message: message,
      });
      setLoading(false);
      return;
    } else {
      //let strSQL = "";
      // if (dataLength > 0 && checkDataLine > 0) {
      //   let strcolin2 =
      //     "[Document No_],[Line No_],[Description],[Pay-to Name],[Description 2],[Type],[No_],[G_L Account No_],[Amount],[Amount (LCY)],[Appl_-to Item Entry],[Cross-Reference No_],[External Document No_],[Document Date],[Pay-to Vendor No_],[VAT Registration No_]";
      //   strSQL = await AccessData.GetListColumnTableMultiDatabase(
      //     idsql,
      //     pwsql,
      //     ["Purchase Payment Line"],
      //     [strcolin2],
      //     [dataNew],
      //     ["[Document No_]"]
      //   );
      //   //console.log(dataNew);
      //   for (let i = 0; i < dataLength; i++) {
      //     strSQL = strSQL.replaceAll(
      //       `0${i}_0[Document No_]0_`,
      //       tbSuggestedPaymentHeader.No
      //     );
      //   }
      // }
      let strSQLUpdate = `update [Suggested Payment Header] set 
      [Posting Description]=N'${tbSuggestedPaymentHeader.PostingDescription}', 
      [Job No_]=N'${tbSuggestedPaymentHeader.JobNo}',
      [DepartmentCode]=N'${tbSuggestedPaymentHeader.DepartmentCode}',
      [AdvanceAmount]=${tbSuggestedPaymentHeader.AdvanceAmount},
      [Purchaser Code]=N'${tbSuggestedPaymentHeader.PurchaserCode}',  
      [Currency Code] = N'${tbSuggestedPaymentHeader.CurrencyCode}',[Currency Factor]=N'${tbSuggestedPaymentHeader.CurrencyFactor}',
      [Posting Date]='${tbSuggestedPaymentHeader.PostingDate}',[Document Date]='${tbSuggestedPaymentHeader.DocumentDate}',      
      [User1]=N'${tbSuggestedPaymentHeader.User1}',[User2]=N'${tbSuggestedPaymentHeader.User2}',[User3]=N'${tbSuggestedPaymentHeader.User3}',[Login ID]=N'${userID}'
      where [RowID]=${tbSuggestedPaymentHeader.RowID};`;
      if(itemSelect.PurchaserCode !== tbSuggestedPaymentHeader.PurchaserCode && tbSuggestedPaymentHeader.PurchaserCode !== ""){
        strSQLUpdate += `update [Suggested Payment Line] set [No_]=N'${tbSuggestedPaymentHeader.PurchaserCode}' WHERE [Document No_]=N'${itemSelect.No}';`;
      }
      let strPurchasePaymentHeaderLine = strSQLUpdate;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strPurchasePaymentHeaderLine);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Cập nhật phiếu ${tbSuggestedPaymentHeader.No} thành công`,
        });
        await ReloadDataSelected(tbSuggestedPaymentHeader.No);
        //handleClear();
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
      setLoading(false);
    }
  };

  const LoadData = async () => {
    settbSuggestedPaymentHeader({
      ...itemSelect,
      AppliestoDocNo: itemSelect.AppliestoDocNo
        ? itemSelect.AppliestoDocNo.split("|")
        : [],
    });
    fetchLine();
  }
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa phiếu đề nghị thanh toán" />}
          opens="update-row"
        ></Modal.Open>
        <Modal.Body
          name="update-row"
          title={"Chỉnh sửa phiếu #" +itemSelect.No}
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
          handleLoad={LoadData}
          loadData={true}
        >
          <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nội dung:" required/>
              </div><div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <TextArea
                  id="PostingDescription"
                  name="PostingDescription"
                  value={tbSuggestedPaymentHeader.PostingDescription}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Dự án:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="JobNo"
                  value={tbSuggestedPaymentHeader.JobNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strJobNo}
                />
              </div>
            </InputContainer>  
             <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số tiền tạm ứng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AdvanceAmount"
                  name="AdvanceAmount"
                  value={tbSuggestedPaymentHeader.AdvanceAmount}
                  onChange={handleChange}
                  type="number"
                  className="font-bold"
                />
              </div>
            </InputContainer>          
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhân viên ĐN:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PurchaserCode"
                  value={tbSuggestedPaymentHeader.PurchaserCode}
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
                <Label name="Trưởng bộ phận:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="User1"
                  //defaultValue={pUser1}
                  value={tbSuggestedPaymentHeader.User1}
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
                <Label name="Phòng KT-TC:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="User2"
                  //defaultValue={pUser2}
                  value={tbSuggestedPaymentHeader.User2}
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
                <Label name="Giám đốc:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="User3"
                  //defaultValue={pUser2}
                  value={tbSuggestedPaymentHeader.User3}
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
                <Label name="Bộ phận:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="DepartmentCode"
                  //defaultValue={pUser2}
                  value={tbSuggestedPaymentHeader.DepartmentCode}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strDepartmentCode}
                  //disabled={true}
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
                  value={tbSuggestedPaymentHeader.DocumentDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>   
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày ghi sổ:"/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input readOnly
                  id="PostingDate"
                  type="date"
                  name="PostingDate"
                  value={tbSuggestedPaymentHeader.PostingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tiền tệ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="CurrencyCode"
                  //defaultValue={pCurrencyCode}
                  value={tbSuggestedPaymentHeader.CurrencyCode}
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
                  value={tbSuggestedPaymentHeader.CurrencyFactor}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
            
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Số:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='No' name='No' value={tbSalesReceiptHeader.No} onChange={handleChange} /></div></InputContainer>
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
                  value={tbSuggestedPaymentHeader.AccountNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strAccountNo(
                    resOrder,
                    srcOrder,
                    tbSuggestedPaymentHeader.AccountType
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
                  value={tbSuggestedPaymentHeader.HeaderGLAccount}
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
                <Label name="Chứng từ kèm theo:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="YourReference"
                  name="YourReference"
                  value={tbSuggestedPaymentHeader.YourReference}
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
                  value={tbSuggestedPaymentHeader.SuggestedNo}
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
                <Label name="Người nhận:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PaytoVendorNo"
                  value={tbSuggestedPaymentHeader.PaytoVendorNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strPayToVendorNo}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên người nhận:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PaytoName"
                  name="PaytoName"
                  value={tbSuggestedPaymentHeader.PaytoName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chứng từ áp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="AppliestoDocNo"
                  value={
                    tbSuggestedPaymentHeader.AppliestoDocNo
                      ? tbSuggestedPaymentHeader.AppliestoDocNo
                      : []
                  }
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strAppliestoDocNo(
                    tbSuggestedPaymentHeader.PaytoVendorNo,
                    tbSuggestedPaymentHeader.SourceCode
                  )}
                  trigger={tbSuggestedPaymentHeader.PaytoVendorNo}
                  mode="multiple"
                  maxTagCount={1}

                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa Chỉ Người Nhận:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PaytoAddress"
                  name="PaytoAddress"
                  value={tbSuggestedPaymentHeader.PaytoAddress}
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
                  value={tbSuggestedPaymentHeader.CertificateNo}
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
                  value={tbSuggestedPaymentHeader.IssueDate}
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
                  value={tbSuggestedPaymentHeader.PlaceofIssue}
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
                  value={tbSuggestedPaymentHeader.VATRegistrationNo}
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
                  value={tbSuggestedPaymentHeader.BankNo}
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
                  value={tbSuggestedPaymentHeader.BankName}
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
                  value={tbSuggestedPaymentHeader.BankAddress}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>             */}
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default SuggestedPaymentHeaderUpdateRow;
