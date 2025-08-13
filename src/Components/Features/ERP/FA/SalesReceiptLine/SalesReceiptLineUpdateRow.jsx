import InputContainer from "../../../../Container/InputContainer";
import { RiEdit2Line } from "react-icons/ri";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";

import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import { enTableModule } from "../../../../../SQLQueries/ERP/Common/enTableModule";
import GetGLAccount from "../../../../../SQLQueries/ERP/Common/GetGLAccount";
import GetGLAccountByColName from "../../../../../SQLQueries/ERP/Common/GetGLAccountByColName";
import RoundWithCurrency from "../../../../../SQLQueries/ERP/Common/RoundWithCurrency";
import {
  strDocumentType,
  strType,
  strNo,
  strGlAccountNo,
} from "../../../../../SQLQueries/ERP/FA/SalesReceiptLineQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { TextArea } from "../../../../Common";

function SalesReceiptLineUpdateRow({
  ResetValueColumn,
  GetListItem,
  PageF,
  itemSelect,
  parentRow,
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

  const [dataLine, setdataLine] = useState([]);
  const [MaxLine, setMaxLine] = useState(0);
  const [strDeleteDocumentDimension, setstrDeleteDocumentDimension] =
    useState('');

  const [tbSalesReceiptLine, setTBSalesReceiptLine] = useState(itemSelect);

  // useEffect(() => {
  //    getMaxLineNo();
  // }, []);

  useEffect(() => {
    setTBSalesReceiptLine(itemSelect);
  }, [itemSelect?.RowID]);
  const trigger = async (name, value) => {
    let r = { ...tbSalesReceiptLine, [name]: value };
    let sql, data;
    switch (name) {
      case "No":
        switch (parseInt(r.Type)) {
          case 0:
            sql = `select a.[Name] from [G_L Account] a where a.[No_] = N'${AccessData.IsDBNULL(
              r.No,
              ""
            )}'`;
            data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
            if (data.length > 0) {
              r.BilltoName = AccessData.IsDBNULL(data[0].Name, "");
            }
            r.GLAccountNo = r.No;
            break;
          case 1:
            sql = `select a.[Name] from [Bank Account] a where a.[No_] = N'${AccessData.IsDBNULL(
              r.No,
              ""
            )}'`;
            data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
            if (data.length > 0) {
              r.BilltoName = AccessData.IsDBNULL(data[0].Name, "");
            }
            r.GLAccountNo = await GetGLAccount({
              No: r.No,
              TableID: enTableModule.asBankaccount,
              docType: 0,
              idsql,
              pwsql,
            });
            break;
          case 2:
            sql = `select a.[Name],a.[Address],a.[VAT Registration No_] [VATRegistrationNo] from [Customer] a where a.[No_] = N'${AccessData.IsDBNULL(
              r.No,
              ""
            )}'`;
            data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
            if (data.length > 0) {
              r.BilltoName = AccessData.IsDBNULL(data[0].Name, "");
              r.Address = AccessData.IsDBNULL(data[0].Address, "");
              r.VATRegistrationNo = AccessData.IsDBNULL(
                data[0].VATRegistrationNo,
                ""
              );
            }
            switch (parseInt(r.DocumentType)) {
              case 1:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  docType: 1,
                  idsql,
                  pwsql,
                });
                break;
              case 2:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  docType: 2,
                  idsql,
                  pwsql,
                });
                break;
              case 4:
                r.GLAccountNo = await GetGLAccountByColName({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  ColName: "Bid Escrow Receivables Account",
                  idsql,
                  pwsql,
                });
                break;
              case 5:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  docType: 52,
                  idsql,
                  pwsql,
                });
                break;
              default:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  docType: 0,
                  idsql,
                  pwsql,
                });
                break;
            }
            break;
          case 3:
            sql = `select a.[Name],a.[Address],a.[VAT Registration No_] [VATRegistrationNo] from [Vendor] a where a.[No_] = N'${AccessData.IsDBNULL(
              r.No,
              ""
            )}'`;
            data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
            if (data.length > 0) {
              r.BilltoName = AccessData.IsDBNULL(data[0].Name, "");
              r.Address = AccessData.IsDBNULL(data[0].Address, "");
              r.VATRegistrationNo = AccessData.IsDBNULL(
                data[0].VATRegistrationNo,
                ""
              );
            }
            switch (parseInt(r.DocumentType)) {
              case 1: //Thu hoi tien da ung truoc
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 1,
                  idsql,
                  pwsql,
                });
                break;
              case 2:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 2,
                  idsql,
                  pwsql,
                });
                break;
              default:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 0,
                  idsql,
                  pwsql,
                });
                break;
            }
            break;
          case 5:
            sql = `select a.[Name],a.[Address],a.[Income tax Code] [VATRegistrationNo] from [Employee] a where a.[No_] = N'${AccessData.IsDBNULL(
              r.No,
              ""
            )}'`;
            data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
            if (data.length > 0) {
              r.BilltoName = AccessData.IsDBNULL(data[0].Name, "");
              r.Address = AccessData.IsDBNULL(data[0].Address, "");
              r.VATRegistrationNo = AccessData.IsDBNULL(
                data[0].VATRegistrationNo,
                ""
              );
            }
            switch (parseInt(r.DocumentType)) {
              case 5: //Thu hoi tien da ung truoc
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 3,
                  idsql,
                  pwsql,
                });
                break;
              case 8:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 300,
                  idsql,
                  pwsql,
                });
                break;
              default:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 1,
                  idsql,
                  pwsql,
                });
                break;
            }
            break;
          default:
          //throw new Error("Invalid Type: " + name);
        }
        let strDelete = `delete from [Document Dimension] where [Table ID]=0 and [Document No_] = N'${
          parentRow.No
        }' and [Line No_]=${r.LineNo}`;
        setstrDeleteDocumentDimension(strDelete);
        let strInsert = `select [Dimension Code] [DimensionCode],[Dimension Value Code] [DimensionValueCode], [Value Posting] [ValuePosting] from [Default Dimension]`;
        strInsert += ` where [Table ID]=0`;
        strInsert += ` and [No_]=N'${r.No}'`;
        strInsert += ` and [Value Posting]=0`;
        strInsert += ` and [Blocked]=0`;
        data = await AccessData.GetDataBySQL(idsql, pwsql, strInsert);
        let dataLength = data.length;
        if (dataLength > 0) {
          for (let i = 0; i < dataLength; i++) {
            data[i].TableID = 0;
            data[i].LineNo = r.LineNo;
            data[i].DocumentNo = parentRow.No;
            data[i].PostingSite = 1;
            data[i].AccountNo = r.No;
          }
          setdataLine(data);
        }
        break;
      case "Type":
        r.No=""
        switch (parseInt(r.Type)) {
          case 0:
            r.GLAccountNo = "";
            r.No = "";
            break;
          case 1: //Ngan Quy
            r.GLAccountNo = await GetGLAccount({
              No: r.No,
              TableID: enTableModule.asBankaccount,
              docType: 0,
              idsql,
              pwsql,
            });
            break;
          case 2: //Khach hang
            switch (parseInt(r.DocumentType)) {
              case 1: //Thu trước
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  docType: 1,
                  idsql,
                  pwsql,
                });
                break;
              case 2: //Thu tiền ký quỹ
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  docType: 2,
                  idsql,
                  pwsql,
                });
                break;
              case 4: //Thu hồi ký quỹ dự thầu
                r.GLAccountNo = await GetGLAccountByColName({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  ColName: "Bid Escrow Receivables Account",
                  idsql,
                  pwsql,
                });
                break;
              case 5: //Phai Thu Khac
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  docType: 52,
                  idsql,
                  pwsql,
                });
                break;
              default:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  docType: 0,
                  idsql,
                  pwsql,
                });
                break;
            }
            break;
          case 3:
            switch (parseInt(r.DocumentType)) {
              case 1: //Thu hoi tien da ung truoc
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 1,
                  idsql,
                  pwsql,
                });
                break;
              case 2:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 2,
                  idsql,
                  pwsql,
                });
                break;
              default:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 0,
                  idsql,
                  pwsql,
                });
                break;
            }
            break;
          case 5:
            switch (parseInt(r.DocumentType)) {
              case 5: //Thu hoi tien da ung truoc
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 3,
                  idsql,
                  pwsql,
                });
                break;
              case 8:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 300,
                  idsql,
                  pwsql,
                });
                break;
              default:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 1,
                  idsql,
                  pwsql,
                });
                break;
            }
            break;
          default:
          //throw new Error("Invalid Type: " + name);
        }
        break;
      case "DocumentType":
        if (parentRow.SalespersonCode !== "") {
          r.Type = 5;
          r.No = parentRow.SalespersonCode;
          sql = `select a.[Name],a.[Address],a.[Income tax Code] [IncometaxCode] from [Employee] a where a.[No_] = N'${AccessData.IsDBNULL(
            r.No,
            ""
          )}'`;
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          if (data.length > 0) {
            //giá trị lấy trong bảng Customer
            r.BilltoName = AccessData.IsDBNULL(data[0].Name, "");
            r.BilltoAddress = AccessData.IsDBNULL(data[0].Address, "");
            r.VATRegistrationNo = AccessData.IsDBNULL(
              data[0].IncometaxCode,
              ""
            );
          }
          switch (parseInt(r.DocumentType)) {
            case 5: //Thu trước
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asEmployee,
                docType: 3,
                idsql,
                pwsql,
              });
              break;
            case 8: //Thu tiền ký qu��
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asEmployee,
                docType: 300,
                idsql,
                pwsql,
              });
              break;
            default:
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asEmployee,
                docType: 1,
                idsql,
                pwsql,
              });
              break;
          }
        }
        if (parentRow.BilltoCustomerNo !== "") {
          r.Type = 2;
          r.No = parentRow.BilltoCustomerNo;
          sql = `select a.[Name],a.[Address],a.[VAT Registration No_] [VATRegistrationNo] from [Customer] a where a.[No_] = N'${AccessData.IsDBNULL(
            r.No,
            ""
          )}'`;
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          if (data.length > 0) {
            //giá trị lấy trong bảng Customer
            r.BilltoName = AccessData.IsDBNULL(data[0].Name, "");
            r.BilltoAddress = AccessData.IsDBNULL(data[0].Address, "");
            r.VATRegistrationNo = AccessData.IsDBNULL(
              data[0].VATRegistrationNo,
              ""
            );
          }
          switch (parseInt(r.DocumentType)) {
            case 1: //Thu trước
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asCustomer,
                docType: 1,
                idsql,
                pwsql,
              });
              break;
            case 2: //Thu tiền ký quỹ
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asCustomer,
                docType: 2,
                idsql,
                pwsql,
              });
              break;
            case 4: //Thu hồi ký quỹ dự thầu
              r.GLAccountNo = await GetGLAccountByColName({
                No: r.No,
                TableID: enTableModule.asCustomer,
                ColName: "Bid Escrow Receivables Account",
                idsql,
                pwsql,
              });
              break;
            case 5: //Phai Thu Khac
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asCustomer,
                docType: 52,
                idsql,
                pwsql,
              });
              break;
            default:
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asCustomer,
                docType: 0,
                idsql,
                pwsql,
              });
              break;
          }
        }
        break;
      case "Amount":
        r.AmountLCY = await RoundWithCurrency({
          number: r.Amount * parentRow.CurrencyFactor,
          idsql,
          pwsql,
        });
        break;
      case "GLAccountNo":
        if (parseInt(r.DocumentType) === 5 || parseInt(r.DocumentType) === 6) {
    
        } else {
          setNotic({
            result: "error",
            message: `Loại chứng từ không hợp lệ để được chọn lại Tài khoản!`,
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
      default:
      //throw new Error("Invalid name: " + name);
    }
    return r;
  };

  const handleChange = async (e) => {
    const { name, value } = e.target;
    const dataTrigger = await trigger(name, value);
    setTBSalesReceiptLine(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBSalesReceiptLine(dataTrigger);
    // if (name === "Type") {
    //   setTBSalesReceiptLine((check) => ({
    //     ...check,
    //     [name]: value,
    //     ["No"]: [],
    //   }));
    // } else {
    //   setTBSalesReceiptLine(check);
    // }
    // setTBSalesReceiptLine((pre) => ({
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
    setTBSalesReceiptLine(itemSelect);
  };
  //   const ResetValueColumn = () => {
  //     setTBSalesReceiptLine([]);
  // }
  const handleSubmit = async () => {
    setLoading(true);
    // let dataLength = dataLine.length;
    if (tbSalesReceiptLine.No.length < 1) {
      setNotic({
        result: "error",
        message: "Mã đối tượng bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else if (
      tbSalesReceiptLine.AmountLCY.length < 1 ||
      tbSalesReceiptLine.AmountLCY <= 0) {
      setNotic({
        result: "error",
        message: "Số tiền (bản tệ) bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else if (tbSalesReceiptLine.GLAccountNo.length < 1) {
      setNotic({
        result: "error",
        message: "TK Có bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else {
      // let maxLine = await GetMaxLineNo({
      //   tablename: "Sales Receipt Line",
      //   docNo: parentRow.No,
      //   idsql,
      //   pwsql,
      // });
      let strSQL="";
      if(dataLine.length>0){
        let strcolin =
        "[Table ID],[Line No_],[Type],[Document No_],[Dimension Code],[Dimension Value Code],[Value Posting],[Posting Site],[Account No_]";
      strSQL = await AccessData.GetListColumnTableMultiDatabase(
        idsql,
        pwsql,
        ["Document Dimension"],
        [strcolin],
        [dataLine],
        //[["[Line No_]"]]
      );
      }
      
      // strSQL = strSQL.replaceAll(
      //   "0_0[No_]0_",
      //  no
      // );
      // strSQL = strSQL.replaceAll(
      //   "0_0[Line No_]0_",
      //   AccessData.IsDBNULL(maxLine + 1, "")
      // );
      let strSQLUpdateLine = `update [Sales receipt line] set `
      strSQLUpdateLine+=`[Description]=N'${tbSalesReceiptLine.Description}',[Document Type] = ${tbSalesReceiptLine.DocumentType},[No_]=N'${tbSalesReceiptLine.No}',[Type]=${tbSalesReceiptLine.Type},`
      strSQLUpdateLine+=`[Bill-to Name]=N'${tbSalesReceiptLine.BilltoName}',[VAT Registration No_]=N'${tbSalesReceiptLine.VATRegistrationNo}',[Bill-to Address]=N'${AccessData.IsDBNULL(tbSalesReceiptLine.BilltoAddress,"")}',`
      strSQLUpdateLine+=`[G_L Account No_]=N'${tbSalesReceiptLine.GLAccountNo}',[Amount]=${tbSalesReceiptLine.Amount},[Amount (LCY)] = ${tbSalesReceiptLine.AmountLCY}`
      strSQLUpdateLine+=` where [RowID]=${tbSalesReceiptLine.RowID};`
      strSQLUpdateLine+=strDeleteDocumentDimension+strSQL

      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQLUpdateLine);
      if (pC.value[0].toString() === "success") {
         ResetValueColumn();
        await GetListItem(PageF, parentRow.No);
        // setNotic({
        //   result: "success",
        //   message: "Cập nhật thành công",
        // });
        //handleClear();
        setLoading(false);
        //return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
    }
    //setLoading(false);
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
                <Label name="Diễn giải:" />
              </div><div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <TextArea
                  id="Description"
                  name="Description"
                  value={tbSalesReceiptLine.Description}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại chứng từ:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="DocumentType"
                  value={tbSalesReceiptLine.DocumentType}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strDocumentType}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Loại đối tượng:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="Type"
                  value={tbSalesReceiptLine.Type}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strType}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã đối tượng:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="No"
                  value={tbSalesReceiptLine.No}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strNo(
                    resOrder,
                    srcOrder,
                    parseInt(tbSalesReceiptLine.Type)
                  )}
                  trigger={tbSalesReceiptLine.Type}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK ccó:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="GLAccountNo"
                  //defaultValue={pUser1}
                  value={tbSalesReceiptLine.GLAccountNo}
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
                <Label name="Số tiền:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="Amount"
                  name="Amount"
                  value={tbSalesReceiptLine.Amount}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name={"Số tiền  " + parentRow.CurrencyCode +":"} required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AmountLCY"
                  name="AmountLCY"
                  value={tbSalesReceiptLine.AmountLCY}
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

export default SalesReceiptLineUpdateRow;
