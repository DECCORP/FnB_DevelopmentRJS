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
import RoundWithCurrency from "../../../../../SQLQueries/ERP/Common/RoundWithCurrency";
import {
  strBillToCustomerNo,
  strAccountNo,
  strUser1$2,
  strAppliestoDocNo,
  strJobNo,
  strBankNo,
  strCurrencyCode,
  strIndentureNo,
  strGlAccountNo
} from "../../../../../SQLQueries/ERP/FA/SalesReceiptHeaderQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { TextArea } from "../../../../Common";
import { RiEdit2Line } from "react-icons/ri";

function SalesReceiptBankHeaderUpdateRow({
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
  const [checkLine, setCheckLine] = useState(0);
  const [MaxLine, setMaxLine] = useState(0);
  const [dataNew, setdataNew] = useState([]);
  const [dataLine, setdataLine] = useState([]);

  const [tbSalesReceiptBankHeader, setTBSalesReceiptBankHeader] =
    useState(itemSelect);
  useEffect(() => {
    setTBSalesReceiptBankHeader({
      ...itemSelect,
      AppliestoDocNo: itemSelect.AppliestoDocNo
        ? itemSelect.AppliestoDocNo.split("|")
        : [],
    });

    //fetchData();
    fetchLine();
  }, [itemSelect?.RowID]);

  const fetchLine = async () => {
    //setIsLoading(true);
    try {
      //lấy ra dữ liệu của bảng Sales Receipt Line và lấy ra max Line No_
      //max(Line No_) dùng để insert tiếp tục cho bảng Sales Receipt Line khi người dùng thêm số chứng từ
      let sql = `SELECT b.[MaxLine],* FROM [ViewSalesReceiptLine] a`;
      sql += ` cross join (select max([LineNo]) [MaxLine] from [ViewSalesReceiptLine]  where [DocumentNo]='${itemSelect.No}') b`;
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
    let r = { ...tbSalesReceiptBankHeader, [name]: value };
    let sql, data, strUpdate;
    switch (name) {
      case "SalespersonCode":
        if (r.BilltoCustomerNo === "") {
          sql = `select Name,[ID Card No_] [IDCardNo],[Date of Issue] [DateofIssue],[Place of Issue] [PlaceofIssue],[Income tax Code] [IncometaxCode]
          from [Employee] where [No_] = '${r.SalespersonCode}'`;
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
        //Kiểm tra xem có dữ liệu bên dưới bảng Sales receipt line hay không
        if (checkLine > 0) {
          let AmountLCY;
          strUpdate = "";
          for (let i = 0; i < dataLine.length; i++) {
            AmountLCY = await RoundWithCurrency({
              number: dataLine[i].Amount * r.CurrencyFactor,
              idsql,
              pwsql,
            });
            strUpdate += `Update [Sales Receipt Line] set [Amount (LCY)]=${AmountLCY} where [RowID]=${dataLine[i].RowID};`;
          }
          setstrUpdateLine(strUpdate);
        }
        break;
      case "CurrencyCode":
        r.CurrencyFactor = await GetExchangeRate({
          currencyCode: r.CurrencyCode,
          rateDate: r.PostingDate,
          idsql,
          pwsql,
        });
        //Kiểm tra xem có dữ liệu bên dưới bảng Sales receipt line hay không
        if (checkLine > 0) {
          let AmountLCY;
          strUpdate = "";
          for (let i = 0; i < dataLine.length; i++) {
            AmountLCY = await RoundWithCurrency({
              number: dataLine[i].Amount * r.CurrencyFactor,
              idsql,
              pwsql,
            });
            strUpdate += `Update [Sales Receipt Line] set [Amount (LCY)]=${AmountLCY} where [RowID]=${dataLine[i].RowID};`;
          }
          setstrUpdateLine(strUpdate);
        }
        break;
      case "PostingDate":
        r.DocumentDate = r.PostingDate;
        break;
      case "CurrencyFactor":
        if (r.CurrencyFactor <= 0) {
          r.CurrencyFactor = 1;
        }
        //Kiểm tra xem có dữ liệu bên dưới bảng Sales receipt line hay không
        if (checkLine > 0) {
          let AmountLCY;
          strUpdate = "";
          for (let i = 0; i < dataLine.length; i++) {
            AmountLCY = await RoundWithCurrency({
              number: dataLine[i].Amount * r.CurrencyFactor,
              idsql,
              pwsql,
            });
            strUpdate += `Update [Sales Receipt Line] set [Amount (LCY)]=${AmountLCY} where [RowID]=${dataLine[i].RowID};`;
          }
          setstrUpdateLine(strUpdate);
        }
        break;
      case "AppliestoDocNo":
        if (r.AppliestoDocNo.length !== 0) {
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
            let result2 = result.map((item) => ({ ...item }))
          for (var i = 0; i < result2.length; i++) {
            result2[i].DocumentNo = tbSalesReceiptBankHeader.No;
            result2[i].SelltoCustomerNo = result[i].CustomerNo;
            result2[i].Description = tbSalesReceiptBankHeader.PostingDescription;
            result2[i].Type = 2;
            result2[i].No = result[i].CustomerNo;
            result2[i].GLAccountNo = await GetGLAccount({
              No: result[i].CustomerNo,
              TableID: enTableModule.asCustomer,
              idsql,
              pwsql,
            });
            //kiểm tra checkline nếu <1 nghĩa là chưa từng có dữ liệu thì sẽ insert line no bắt đầu từ 1, ngược lại thì lấy MaxLine+1 để tiếp tục insert
            result2[i].LineNo = MaxLine < 1 ? i + 1 : MaxLine + i + 1;
            result2[i].AmountLCY =
              tbSalesReceiptBankHeader.CurrencyFactor * result[i].Amount;
            result2[i].CrossReferenceNo = result[i].DocumentNo;
            result2[i].ExternalDocumentNo =
              tbSalesReceiptBankHeader.ExternalDocumentNo;
            result2[i].AppltoItemEntry = 0;
            result2[i].DocumentDate = tbSalesReceiptBankHeader.DocumentDate;
            result2[i].BilltoName = tbSalesReceiptBankHeader.BilltoName;
            result2[i].BilltoCustomerNo = result[i].CustomerNo;
            result2[i].VATRegistrationNo =
              tbSalesReceiptBankHeader.VATRegistrationNo;
          }
          //console.log(result2);
          setdataNew(result2);
        }
        else{
          setdataNew([]);
        }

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
    setTBSalesReceiptBankHeader(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBSalesReceiptBankHeader(dataTrigger);

    // if (name === "AppliestoDocNo") {
    //   setTBSalesReceiptBankHeader((check) => ({
    //     ...check,
    //     [name]: value.toStsring().replace(/,/g, "|"),
    //   }));
    // }
    // if (name === "BilltoCustomerNo") {
    //   setTBSalesReceiptBankHeader((check) => ({
    //     ...check,
    //     [name]: value,
    //     ["AppliestoDocNo"]: [],
    //   }));
    // } else {
    //   setTBSalesReceiptBankHeader(check);
    // }
  };
  // const handleSelect = (name, value) => {
  //   if (name === "AppliestoDocNo") {
  //     setTBSalesReceiptHeader((pre) => ({
  //       ...pre,
  //       [name]: value.toString().replace(/,/g, "|"),
  //     }));
  //   } else {
  //     setTBSalesReceiptHeader((pre) => ({
  //       ...pre,
  //       [name]: value,
  //     }));
  //   }
  // };
  // const handleCheckbox = (name) => {
  //   setTBSalesReceiptHeader((pre) => ({
  //     ...pre,
  //     [name]: pre[name] === 1 ? 0 : 1,
  //   }));
  // };

  const handleClear = () => {
    setTBSalesReceiptBankHeader(itemSelect);
    setdataNew([]);
    ResetValueColumn();
  };
  const tb = "Sales receipt header";
  const handleSubmit = async () => {
    setLoading(true);
    let dataLength = dataNew.length;

    //console.log(dataNew);
    // let CheckResult = listDef.find((item) => {
    //   return item.No === tbSalesReceiptHeader.No;
    // });
    // if (CheckResult) {
    //   setNotic({
    //     result: "error",
    //     message: "Số đã tồn tại!",
    //   });
    //   setLoading(false);
    //   return;
    // }
    if (tbSalesReceiptBankHeader.AccountNo.length < 1) {
      setNotic({
        result: "error",
        message: "Mã ngân quỹ bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else {
      let strSQL = "";
      if (dataLength > 0) {
        let strcolin2 =
          "[Document No_],[Line No_],[Sell-to Customer No_],[Bill-to Name],[Description],[Type],[No_],[G_L Account No_],[Amount],[Amount (LCY)],[Appl_-to Item Entry],[Cross-Reference No_],[External Document No_],[Document Date],[Bill-to Customer No_],[VAT Registration No_]";
        strSQL = await AccessData.GetListColumnTableMultiDatabase(
          idsql,
          pwsql,
          ["Sales Receipt Line"],
          [strcolin2],
          [dataNew],
          ["[Document No_]"]
        );
        //console.log(dataNew);
        for (let i = 0; i < dataLength; i++) {
          strSQL = strSQL.replaceAll(
            `0${i}_0[Document No_]0_`,
            tbSalesReceiptBankHeader.No
          );
        }
      }
      let strSQLUpdateHeader = `update [${tb}] set 
      [Salesperson Code]=N'${tbSalesReceiptBankHeader.SalespersonCode}',[Bill-to Name] = N'${tbSalesReceiptBankHeader.BilltoName}',[Certificate No_]=N'${tbSalesReceiptBankHeader.CertificateNo}',[Issue Date]=N'${tbSalesReceiptBankHeader.IssueDate}',
      [Place of Issue]=N'${
        tbSalesReceiptBankHeader.PlaceofIssue
      }',[VAT Registration No_]=N'${
        tbSalesReceiptBankHeader.VATRegistrationNo
      }',[Applies-to Doc_ No_]=N'${AccessData.IsDBNULL(
        tbSalesReceiptBankHeader.AppliestoDocNo.toString().replace(/,/g, "|"),
        ""
      )}',
      [Bill-to Customer No_]=N'${tbSalesReceiptBankHeader.BilltoCustomerNo}',[Bill-to Address]=N'${tbSalesReceiptBankHeader.BilltoAddress}',[Bank No_] = N'${tbSalesReceiptBankHeader.BankNo}',[Bank Code]=N'${tbSalesReceiptBankHeader.BankCode}',[Bank Name]=N'${tbSalesReceiptBankHeader.BankName}',[Bank Address]=N'${tbSalesReceiptBankHeader.BankAddress}',
      [Account No_]=N'${tbSalesReceiptBankHeader.AccountNo}',[Header GL Account]=N'${tbSalesReceiptBankHeader.HeaderGLAccount}',[Currency Code] = N'${tbSalesReceiptBankHeader.CurrencyCode}',[Currency Factor]=N'${tbSalesReceiptBankHeader.CurrencyFactor}',
      [Posting Date]=N'${tbSalesReceiptBankHeader.PostingDate}',[Document Date]=N'${tbSalesReceiptBankHeader.DocumentDate}',
      [Sell-to Customer No_]=N'${tbSalesReceiptBankHeader.SelltoCustomerNo}',[External Document No_]=N'${tbSalesReceiptBankHeader.ExternalDocumentNo}',[Your Reference]='${tbSalesReceiptBankHeader.YourReference}',[Indenture No_]='${tbSalesReceiptBankHeader.IndentureNo}',
      [User 1]=N'${tbSalesReceiptBankHeader.User1}',[User 2]=N'${tbSalesReceiptBankHeader.User2}',[Login ID]=N'${userID}'
       where [RowID]=${tbSalesReceiptBankHeader.RowID}`;

      // console.log(strSQLUpdateHeader+strUpdateLine+strSQL);
      let strSalesReceiptBankHeaderLine = strSQLUpdateHeader + strUpdateLine + strSQL;
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSalesReceiptBankHeaderLine);
      //console.log('LOG',pC);
      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListDef(PageF);
        setNotic({
          result: "success",
          message: `Bạn đã cập nhật phiếu ${tbSalesReceiptBankHeader.No} thành công`,
        });
        //handleClear();
        await ReloadDataSelected(tbSalesReceiptBankHeader.No);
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
          title="Cập nhật dữ liệu"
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
                <Label name="Ngân quỹ:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="AccountNo"
                  value={tbSalesReceiptBankHeader.AccountNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strAccountNo(
                    resOrder,
                    srcOrder,
                    tbSalesReceiptBankHeader.SourceCode
                  )}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Nợ:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="HeaderGLAccount"
                  value={tbSalesReceiptBankHeader.HeaderGLAccount}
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
                  value={tbSalesReceiptBankHeader.PostingDescription}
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
                  value={moment(tbSalesReceiptBankHeader.PostingDate).format(
                    "yyyy-MM-DD"
                  )}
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
                  value={moment(tbSalesReceiptBankHeader.DocumentDate).format(
                    "yyyy-MM-DD"
                  )}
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
                  value={tbSalesReceiptBankHeader.User1}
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
                  value={tbSalesReceiptBankHeader.User2}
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
                  value={tbSalesReceiptBankHeader.YourReference}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Nhân viên:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="SalespersonCode"
                  value={tbSalesReceiptBankHeader.SalespersonCode}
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
                  value={tbSalesReceiptBankHeader.BilltoCustomerNo}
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
                  value={tbSalesReceiptBankHeader.BilltoName}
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
                  // value={
                  //   tbSalesReceiptHeader.AppliestoDocNo
                  //     ? tbSalesReceiptHeader.AppliestoDocNo.split("|")
                  //     : []
                  // }
                  value={tbSalesReceiptBankHeader.AppliestoDocNo}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strAppliestoDocNo(
                    tbSalesReceiptBankHeader.BilltoCustomerNo
                  )}
                  trigger={tbSalesReceiptBankHeader.BilltoCustomerNo}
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
                  value={tbSalesReceiptBankHeader.CurrencyCode}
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
                  value={tbSalesReceiptBankHeader.CurrencyFactor}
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

export default SalesReceiptBankHeaderUpdateRow;
