import InputContainer from "../../../../Container/InputContainer";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import {  TextArea } from "../../../../Common";//Checkbox,

import moment from "moment";
import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import { enTableModule } from "../../../../../SQLQueries/ERP/Common/enTableModule";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";

import {
  strPayToVendorNo,
  strAccountNo,
  strAppliestoDocNo,
  strSuggested,
  strGlAccountNo,
  strUser1$2,
  strCurrencyCode,
  //strIndentureNo,
} from "../../../../../SQLQueries/ERP/FA/PurchasePaymentBankHeaderQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { CQMRoundWithCurrency ,CQMGetExchangeRate,CQMGetGLAccount,RoundAmt} from "../../../../../SQLQueries/ERP/Common";
import { RiEdit2Line } from "react-icons/ri";

function PurchasePaymentHeaderUpdateRow({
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
  } = location.state.params.tb[0];
  // const [pCurrencyCode, setPCurrencyCode] = useState();
  // const [pUser1, setPUser1] = useState();
  // const [pUser2, setPUser2] = useState();
  const [strUpdateLine, setstrUpdateLine] = useState("");
  const [strUpdateInvoiceHeader, setstrUpdateInvoiceHeader] = useState("");

  const [checkLine, setCheckLine] = useState(0);
  const [MaxLine, setMaxLine] = useState(0);
  const [dataNew, setdataNew] = useState([]);
  const [dataLine, setdataLine] = useState([]);
  const [checkDataLine, setCheckDataLine] = useState(0);
  const [tbPurchasePaymentBankHeader, setTBPurchasePaymentBankHeader] =
    useState(itemSelect);
  //console.log(strAccountNo(resOrder, srcOrder));
  useEffect(() => {
    setTBPurchasePaymentBankHeader({
      ...itemSelect,
      AppliestoDocNo: itemSelect.AppliestoDocNo
        ? itemSelect.AppliestoDocNo.split("|")
        : [],
    });
    fetchLine();
  }, [itemSelect?.RowID]);

  const fetchLine = async () => {
    // console.log("RowID: " + itemSelect.RowID);
    //setIsLoading(true);
    try {
      //lấy ra dữ liệu của bảng Sales Receipt Line và lấy ra max Line No_
      //max(Line No_) dùng để insert tiếp tục cho bảng Sales Receipt Line khi người dùng thêm số chứng từ
      let sql = `SELECT b.[MaxLine],* FROM [ViewPurchasePaymentLine] a`;
      sql += ` cross join (select max([LineNo]) [MaxLine] from [ViewPurchasePaymentLine]  where [DocumentNo]='${itemSelect.No}') b`;
      sql += ` where a.[DocumentNo]='${itemSelect.No}'`;
      const h = await AccessData.GetDataTable(idsql, pwsql, sql);
      setdataLine(h.value[0]);
      if (h.value[0].length > 0) {
        setCheckLine(h.value[0].length);
        setMaxLine(h.value[0][0].MaxLine);
      }
    } catch (err) {
      console.error(err);
    } finally {
      //setIsLoading(false);
    }
  };
  const trigger = async (name, value) => {
    let r = { ...tbPurchasePaymentBankHeader, [name]: value };
    //let sql, data, data2;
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
          if (r.BankNo !== "") {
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
        r.HeaderGLAccount = await CQMGetGLAccount({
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
          r.CurrencyFactor = await CQMGetExchangeRate({
            currencyCode: r.CurrencyCode,
            rateDate: r.PostingDate,
            idsql,
            pwsql,
          });
        }
        if (checkLine > 0) {
          let AmountLCY;
          strUpdate = "";
          for (let i = 0; i < dataLine.length; i++) {
            AmountLCY = await CQMRoundWithCurrency({
              number: dataLine[i].Amount * r.CurrencyFactor,
              idsql,
              pwsql,
            });
            strUpdate += `Update [Purchase Payment Line] set [Amount (LCY)]=${AmountLCY} where [RowID]=${dataLine[i].RowID};`;
          }
          setstrUpdateLine(strUpdate);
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
      case "PostingDate":
        r.CurrencyFactor = await CQMGetExchangeRate({
          currencyCode: r.CurrencyCode,
          rateDate: r.PostingDate,
          idsql,
          pwsql,
        }); 
        if (checkLine > 0) {
          let AmountLCY;
          strUpdate = "";
          for (let i = 0; i < dataLine.length; i++) {
            AmountLCY = await CQMRoundWithCurrency({
              number: dataLine[i].Amount * r.CurrencyFactor,
              idsql,
              pwsql,
            });
            strUpdate += `Update [Purchase Payment Line] set [Amount (LCY)]=${AmountLCY} where [RowID]=${dataLine[i].RowID};`;
          }
          setstrUpdateLine(strUpdate);
        }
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
      // case "PostingDate":
      //   r.DocumentDate = r.PostingDate;
      //   break;
      case "CurrencyFactor":
        if (r.CurrencyFactor <= 0) {
          r.CurrencyFactor = 1;
        }
        if (checkLine > 0) {
          let AmountLCY;
          strUpdate = "";
          for (let i = 0; i < dataLine.length; i++) {
            AmountLCY = await CQMRoundWithCurrency({
              number: dataLine[i].Amount * r.CurrencyFactor,
              idsql,
              pwsql,
            });
            strUpdate += `Update [Purchase Payment Line] set [Amount (LCY)]=${AmountLCY} where [RowID]=${dataLine[i].RowID};`;
          }
          setstrUpdateLine(strUpdate);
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
              strUpdate = "";
              result2[i].DocumentNo = tbPurchasePaymentBankHeader.No;
              result2[i].BuyfromVendorNo = result[i].VendorNo;
              result2[i].Type = 3;
              if (result2[i].DocNoOccurrence === 1) {
                result2[i].DocumentType = 4;
              }
              result2[i].Description =
                tbPurchasePaymentBankHeader.PostingDescription;
              result2[i].Description2 = result[i].VendorNo;
              result2[i].No = result[i].VendorNo;
              result2[i].GLAccountNo = await CQMGetGLAccount({
                No: result[i].VendorNo,
                TableID: 3,
                idsql,
                pwsql,
              });
              result2[i].Amount =
                result[i].Amount / tbPurchasePaymentBankHeader.CurrencyFactor;
              result2[i].LineNo = i + 1;
              result2[i].AmountLCY = pAmount;
              result2[i].CrossReferenceNo = result[i].DocumentNo;
              result2[i].ExternalDocumentNo =
                tbPurchasePaymentBankHeader.ExternalDocumentNo;
              result2[i].AppltoItemEntry = 0;
              result2[i].DocumentDate =
                tbPurchasePaymentBankHeader.DocumentDate;
              result2[i].PaytoName = tbPurchasePaymentBankHeader.PaytoName;
              result2[i].PaytoVendorNo = result[i].VendorNo;
              result2[i].VATRegistrationNo =
                tbPurchasePaymentBankHeader.VATRegistrationNo;
              //updatePIH+="Update [Purchase Invoice Header] set [Your Reference]='"++"'"
              setCheckDataLine(1);
              strUpdate += `Update [Purchase Invoice Header] set [Your Reference]='${tbPurchasePaymentBankHeader.No}' where [No_]='${AccessData.IsDBNULL(result[0].DocumentNo,'')}';`;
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
  //   setTBPurchasePaymentHeader(check);
  //   // setTBSalesReceiptHeader((pre) => ({
  //   //   ...pre,
  //   //   [name]: value,
  //   // }));
  // };
  // const handleSelect = async (name, value) => {
  //   const check = await trigger(name, value);
  //   if (name === "AppliestoDocNo") {
  //     setTBPurchasePaymentHeader((check) => ({
  //       ...check,
  //       [name]: value.toString().replace(/,/g, "|"),
  //     }));
  //   }
  //   if (name === "BilltoCustomerNo") {
  //     setTBPurchasePaymentHeader((check) => ({
  //       ...check,
  //       [name]: value,
  //       ["AppliestoDocNo"]: [],
  //     }));
  //   } else {
  //     setTBPurchasePaymentHeader(check);
  //   }
  // };
  const handleChange = async (e) => {
    const { name, value } = e.target;
    const dataTrigger = await trigger(name, value);
    setTBPurchasePaymentBankHeader(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBPurchasePaymentBankHeader(dataTrigger);

  };
 
  // const handleCheckbox = (name) => {
  //   setTBPurchasePaymentBankHeader((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };
  const handleClear = () => {
    setTBPurchasePaymentBankHeader(itemSelect);
    setdataNew([]);
    ResetValueColumn();
  };

  const handleSubmit = async () => {
    setLoading(true);
    let dataLength = dataNew.length;
    if (tbPurchasePaymentBankHeader.AccountNo.length < 1) {
      setNotic({
        result: "error",
        message: "MS Ngân Quỹ bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else {
      let strSQL = "";
      if (dataLength > 0 && checkDataLine > 0) {
        let strcolin2 =
          "[Document No_],[Line No_],[Description],[Pay-to Name],[Description 2],[Type],[No_],[G_L Account No_],[Amount],[Amount (LCY)],[Appl_-to Item Entry],[Cross-Reference No_],[External Document No_],[Document Date],[Pay-to Vendor No_],[VAT Registration No_]";
        strSQL = await AccessData.GetListColumnTableMultiDatabase(
          idsql,
          pwsql,
          ["Purchase Payment Line"],
          [strcolin2],
          [dataNew],
          ["[Document No_]"]
        );
        //console.log(dataNew);
        for (let i = 0; i < dataLength; i++) {
          strSQL = strSQL.replaceAll(
            `0${i}_0[Document No_]0_`,
            tbPurchasePaymentBankHeader.No
          );
        }
      }
      let strSQLUpdateHeader = `update [Purchase Payment Header] set 
      [Purchaser Code]=N'${tbPurchasePaymentBankHeader.PurchaserCode}',[Pay-to Name] = N'${tbPurchasePaymentBankHeader.PaytoName}',[Certificate No_]=N'${tbPurchasePaymentBankHeader.CertificateNo}',[Issue Date]=N'${tbPurchasePaymentBankHeader.IssueDate}',
      [Place of Issue]=N'${
        tbPurchasePaymentBankHeader.PlaceofIssue
      }',[VAT Registration No_]=N'${
        tbPurchasePaymentBankHeader.VATRegistrationNo
      }',[Applies-to Doc_ No_]=N'${AccessData.IsDBNULL(
        tbPurchasePaymentBankHeader.AppliestoDocNo.toString().replace(/,/g, "|"),
        ""
      )}',
      [Pay-to Vendor No_]=N'${tbPurchasePaymentBankHeader.PaytoVendorNo}',[Pay-to Address]=N'${tbPurchasePaymentBankHeader.PaytoAddress}',[Bank No_] = N'${tbPurchasePaymentBankHeader.BankNo}',[Bank Name]=N'${tbPurchasePaymentBankHeader.BankName}',[Bank Address]=N'${tbPurchasePaymentBankHeader.BankAddress}',
      [Account No_]=N'${tbPurchasePaymentBankHeader.AccountNo}',[Header GL Account]=N'${tbPurchasePaymentBankHeader.HeaderGLAccount}',[Currency Code] = N'${tbPurchasePaymentBankHeader.CurrencyCode}',[Currency Factor]=N'${tbPurchasePaymentBankHeader.CurrencyFactor}',
      [Posting Date]=N'${tbPurchasePaymentBankHeader.PostingDate}',[Document Date]=N'${tbPurchasePaymentBankHeader.DocumentDate}',
      [External Document No_]=N'${tbPurchasePaymentBankHeader.ExternalDocumentNo}',[Your Reference]='${tbPurchasePaymentBankHeader.YourReference}',[Suggested No_]='${tbPurchasePaymentBankHeader.SuggestedNo}',
      [User 1]=N'${tbPurchasePaymentBankHeader.User1}',[User 2]=N'${tbPurchasePaymentBankHeader.User2}',[Login ID]=N'${userID}'
       where [RowID]=${tbPurchasePaymentBankHeader.RowID};`;
      //console.log(strSQLUpdateHeader+strUpdateLine+strSQL);
      let strPurchasePaymentHeaderLine = strSQLUpdateHeader + strUpdateLine +strUpdateInvoiceHeader+ strSQL;
      // console.log(strPurchasePaymentHeaderLine)
      let pC = await AccessData.SetDatabase(idsql, pwsql, strPurchasePaymentHeaderLine);
      //console.log('LOG',pC);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật phiếu ${tbPurchasePaymentBankHeader.No} thành công`,
        });
        //handleClear();
        await ReloadDataSelected(tbPurchasePaymentBankHeader.No);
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
  return (
    <>
      <Modal>
        <Modal.Open
          className="divbutonH bg-orange-300 hover:bg-orange-400"
          title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
          opens="update-row"
        ></Modal.Open>
        <Modal.Body
          name="update-row"
          title="cập nhật dữ liệu"
          closeBtn
          titleBtn="Cập nhật"
          typeBtn="update"
          handleSubmit={handleSubmit}
          handleClear={handleClear}
        >
        <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
            {/* <InputContainer><div className='w-1/4 pl-2'><Label name='Số:'/></div><div className='w-3/4 border-[#d6d6d6] border-b-[1px]'><Input id='No' name='No' value={tbSalesReceiptHeader.No} onChange={handleChange} /></div></InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã ngân quỹ:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="AccountNo"
                  value={tbPurchasePaymentBankHeader.AccountNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strAccountNo(
                    resOrder,
                    srcOrder,
                    tbPurchasePaymentBankHeader.AccountType,
                    tbPurchasePaymentBankHeader.SourceCode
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
                  name="HeaderGLAccount"
                  value={tbPurchasePaymentBankHeader.HeaderGLAccount}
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
                  value={tbPurchasePaymentBankHeader.PostingDescription}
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
                  value={moment(tbPurchasePaymentBankHeader.PostingDate).format("yyyy-MM-DD")}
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
                  value={moment(tbPurchasePaymentBankHeader.DocumentDate).format("yyyy-MM-DD")}
                  onChange={handleChange}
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
                  value={tbPurchasePaymentBankHeader.YourReference}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tk có:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="HeaderGLAccount"
                  name="HeaderGLAccount"
                  value={tbPurchasePaymentBankHeader.HeaderGLAccount}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}            
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Kế toán trưởng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="User1"
                  //defaultValue={pUser1}
                  value={tbPurchasePaymentBankHeader.User1}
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
                  value={tbPurchasePaymentBankHeader.User2}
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
                <Label name="Số đề nghị TT:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="SuggestedNo"
                  value={tbPurchasePaymentBankHeader.SuggestedNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strSuggested(
                    tbPurchasePaymentBankHeader.ResponsibilityCenter,
                    tbPurchasePaymentBankHeader.SourceCode
                  )}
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
                  value={tbPurchasePaymentBankHeader.CurrencyCode}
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
                  value={tbPurchasePaymentBankHeader.CurrencyFactor}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số khế ước/bl:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="IndentureNo"
                  value={tbPurchasePaymentBankHeader.IndentureNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strIndentureNo}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhân viên:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="PurchaserCode"
                  value={tbPurchasePaymentBankHeader.PurchaserCode}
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
                  value={tbPurchasePaymentBankHeader.PaytoVendorNo}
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
                  value={tbPurchasePaymentBankHeader.PaytoName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer> */}
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Chứng từ áp TT:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="AppliestoDocNo"
                  value={
                    tbPurchasePaymentBankHeader.AppliestoDocNo
                      ? tbPurchasePaymentBankHeader.AppliestoDocNo
                      : []
                  }
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strAppliestoDocNo(
                    tbPurchasePaymentBankHeader.PaytoVendorNo,
                    tbPurchasePaymentBankHeader.SourceCode
                  )}
                  trigger={tbPurchasePaymentBankHeader.PaytoVendorNo}
                  mode="multiple"
                  maxTagCount={1}
                />
              </div>
            </InputContainer>
            {/* <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa chỉ người nhận:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PaytoAddress"
                  name="PaytoAddress"
                  value={tbPurchasePaymentBankHeader.PaytoAddress}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Số cmnd:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="CertificateNo"
                  name="CertificateNo"
                  value={tbPurchasePaymentBankHeader.CertificateNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Ngày cấp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="IssueDate"
                  type="date"
                  name="IssueDate"
                  value={moment(tbPurchasePaymentBankHeader.IssueDate).format("yyyy-MM-DD")}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nơi cấp:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="PlaceofIssue"
                  name="PlaceofIssue"
                  value={tbPurchasePaymentBankHeader.PlaceofIssue}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mst cá nhân/tổ chức:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="VATRegistrationNo"
                  name="VATRegistrationNo"
                  value={tbPurchasePaymentBankHeader.VATRegistrationNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tk ngân hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BankNo"
                  name="BankNo"
                  value={tbPurchasePaymentBankHeader.BankNo}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>

            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Tên tk ngân hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BankName"
                  name="BankName"
                  value={tbPurchasePaymentBankHeader.BankName}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Địa chỉ ngân hàng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="BankAddress"
                  name="BankAddress"
                  value={tbPurchasePaymentBankHeader.BankAddress}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phí người chịu nhận" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Checkbox
                  value={tbPurchasePaymentBankHeader.Correction}
                  onChange={() => handleCheckbox("Correction")}
                />
              </div>
            </InputContainer> */}
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default PurchasePaymentHeaderUpdateRow;
