import InputContainer from "../../../../Container/InputContainer";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import { useState, useEffect } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import { enTableModule } from "../../../../../SQLQueries/ERP/Common/enTableModule";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
//import { GetMaxLineNo } from "../../../../../SQLQueries/ERP/Common";
import GetGLAccount from "../../../../../SQLQueries/ERP/Common/GetGLAccount";
//import GetExchangeRate from "../../../../../SQLQueries/ERP/Common/GetExchangeRate";
import GetGLAccountByColName from "../../../../../SQLQueries/ERP/Common/GetGLAccountByColName";
import RoundWithCurrency from "../../../../../SQLQueries/ERP/Common/RoundWithCurrency";
//import GetLCY from "../../../../../SQLQueries/ERP/Common/GetLCY";
import isValueExistsInTablesMultiColumn from "../../../../../SQLQueries/ERP/Common/isValueExistsInTablesMultiColumn";
import {
  strDocumentType,
  strType,
  strNo,
  strGlAccountNo,
  strDepartmentCode,
  strDimensionValue,
} from "../../../../../SQLQueries/ERP/FA/PurchasePaymentLineQueries";
import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { TextArea } from "../../../../Common";
import { RiEdit2Line } from "react-icons/ri";

function PurchasePaymentLineUpdateRow({
  GetListItem,
  Page,
  //listDef,
  docNo,
  parentRow,
  itemSelect,
  ResetValueColumn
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
  const [strDeleteDocumentDimension, setstrDeleteDocumentDimension] =
    useState("");
  const [strUpdateDocumentDimension, setstrUpdateDocumentDimension] =
    useState("");
    const [checkNo, setCheckNo] = useState(false);

  // const initPurchasePaymentLine = {
  //   DocumentType: 0,
  //   Description: "",
  //   Description2: "",
  //   DepartmentCode: "",
  //   Type: 3,
  //   No: [],
  //   PaytoName: "",
  //   PaytoAddress: "",
  //   GLAccountNo: "",
  //   Amount: 0,
  //   AmountLCY: 0,
  //   Status: 0,
  //   LineNo: 0,
  //   DocumentNo: parentRow.No,
  //   DimensionValue: "",
  //   Dimension: "",
  //   VATRegistrationNo: "",
  // };
  const [tbPurchasePaymentLine, setTBPurchasePaymentLine] =
    useState(itemSelect);
  // const fetchData = async () => {
  //   //setIsLoading(true);
  //   try {
  //     const pCode = await GetLCY({idsql, pwsql});
  //     let sql = `SELECT b.[No_] [No],b.[No_3] [No3],a.[Source Code] [SourceCode],a.[Responsibility Center] [ResponsibilityCenter] FROM [No_ Series Line] a CROSS join [Employee] b  WHERE a.[Series Code]=(SELECT top 1 Salesreceipt  from [Number Sequence])`;
  //     sql += ` and GETDATE()>=a.[From Date] and a.[To Date]>=GETDATE() and b.[No_3] in (3,6) `;

  //     const h = await AccessData.GetDataTable(idsql, pwsql, sql);
  //     if (h.value[0].length > 0) {
  //       const pNo = h.value[0][0].No;
  //       const pNo3 = h.value[0][0].No3;
  //       const pSourceCode = h.value[0][0].SourceCode;
  //       const pResponsibilityCenter = h.value[0][0].ResponsibilityCenter;
  //       setTBSalesReceiptLine((pre) => {
  //         return {
  //           ...pre,
  //           CurrencyCode: pCode,
  //           User1: pNo3 === 3 ? pNo : pre.User1,
  //           User2: pNo3 === 6 ? pNo : pre.User2,
  //           SourceCode: pSourceCode,
  //           ResponsibilityCenter: pResponsibilityCenter,
  //         };
  //       });
  //     }
  //   } catch (err) {
  //     console.error(err);
  //   } finally {
  //     //setIsLoading(false);
  //   }
  // };
  useEffect(() => {
    setTBPurchasePaymentLine(itemSelect);
  }, [itemSelect?.RowID]);
  const trigger = async (name, value) => {
    let r = { ...tbPurchasePaymentLine, [name]: value };
    let sql, data;
    //let CurrencyFactor = parentRow.getCurrencyFactor;
    switch (name) {
      case "No":
        setCheckNo(true)
        setdataNew([]);
        switch (parseInt(r.Type)) {
          case 0:
            sql = `select a.[Name] from [G_L Account] a where a.[No_] = N'${AccessData.IsDBNULL(
              r.No,
              ""
            )}'`;
            data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
            if (data.length > 0) {
              r.Description2 = AccessData.IsDBNULL(data[0].Name, "");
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
              r.Description2 = AccessData.IsDBNULL(data[0].Name, "");
            }
            switch (parseInt(r.DocumentType)) {
              case 7:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asBankaccount,
                  docType: 3,
                  idsql,
                  pwsql,
                });
                break;
              default:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asBankaccount,
                  docType: 0,
                  idsql,
                  pwsql,
                });
                break;
            }
            break;
          case 2:
            sql = `select a.[Name],a.[Address],a.[VAT Registration No_] [VATRegistrationNo] from [Customer] a where a.[No_] = N'${AccessData.IsDBNULL(
              r.No,
              ""
            )}'`;
            data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
            if (data.length > 0) {
              r.Description2 = AccessData.IsDBNULL(data[0].Name, "");
              r.PaytoName = AccessData.IsDBNULL(data[0].Name, "");
              r.PaytoAddress = AccessData.IsDBNULL(data[0].Address, "");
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
                  docType: 55,
                  idsql,
                  pwsql,
                });
                break;
              case 6:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  docType: 52,
                  idsql,
                  pwsql,
                });
                break;
              case 7:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asCustomer,
                  docType: 54,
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
              r.Description2 = AccessData.IsDBNULL(data[0].Name, "");
              r.PaytoName = AccessData.IsDBNULL(data[0].Name, "");
              r.PaytoAddress = AccessData.IsDBNULL(data[0].Address, "");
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
              case 5:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 13,
                  idsql,
                  pwsql,
                });
                break;
              case 6:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 14,
                  idsql,
                  pwsql,
                });
                break;
              case 7:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 12,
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
              r.Description2 = AccessData.IsDBNULL(data[0].Name, "");
              r.PaytoName = AccessData.IsDBNULL(data[0].Name, "");
              r.PaytoAddress = AccessData.IsDBNULL(data[0].Address, "");
              r.VATRegistrationNo = AccessData.IsDBNULL(
                data[0].VATRegistrationNo,
                ""
              );
            }
            switch (parseInt(r.DocumentType)) {
              case 0: //Chi lương
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 2,
                  idsql,
                  pwsql,
                });
                break;
              case 5:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 4,
                  idsql,
                  pwsql,
                });
                break;
              case 6:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 3,
                  idsql,
                  pwsql,
                });
                break;
              case 7:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 5,
                  idsql,
                  pwsql,
                });
                break;
              case 8: //Tam ung NV mua hang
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
          case 6:
            sql = `select a.[Name],a.[Address],a.[Income tax Code] [VATRegistrationNo] from [Employee] a where a.[No_] = N'${AccessData.IsDBNULL(
              r.No,
              ""
            )}'`;
            data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
            if (data.length > 0) {
              r.Description2 = AccessData.IsDBNULL(data[0].Name, "");
              r.PaytoName = AccessData.IsDBNULL(data[0].Name, "");
              r.PaytoAddress = AccessData.IsDBNULL(data[0].Address, "");
              r.VATRegistrationNo = AccessData.IsDBNULL(
                data[0].VATRegistrationNo,
                ""
              );
            }
            switch (parseInt(r.DocumentType)) {
              case 0: //Chi lương
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 2,
                  idsql,
                  pwsql,
                });
                break;
              case 7:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asAsset,
                  docType: 9,
                  idsql,
                  pwsql,
                });
                break;

              case 8: //Tam ung NV mua hang
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asEmployee,
                  docType: 300,
                  idsql,
                  pwsql,
                });
                break;
              default:
                r.GLAccountNo = "";
                break;
            }
            break;
          default:
          //throw new Error("Invalid Type: " + name);
        }
        //LÀM BÊN UPDATE
        let strDelete = `delete from [Document Dimension] where [Table ID]=0 and [Document No_] = N'${r.DocumentNo}' and [Line No_]=${r.LineNo};`;
        setstrDeleteDocumentDimension(strDelete);
        let strInsert = `select [Dimension Code] [DimensionCode],[Dimension Value Code] [DimensionValueCode], [Value Posting] [ValuePosting] from [Default Dimension]`;
        strInsert += ` where [Table ID]=0`;
        strInsert += ` and [No_]=N'${r.No}'`;
        strInsert += ` and [Value Posting]=0`;
        strInsert += ` and [Blocked]=0`;
        data = await AccessData.GetDataBySQL(idsql, pwsql, strInsert);
        let dataLength = data.length;
        //console.log(dataLength)
        if (dataLength > 0) {
          for (let i = 0; i < dataLength; i++) {
            data[i].TableID = 0;
            data[i].LineNo = r.LineNo;
            data[i].DocumentNo = parentRow.No;
            data[i].PostingSite = 0;
            data[i].AccountNo = r.No;
          }
          setdataNew(data);
        }
        //console.log('dataNew',dataNew)

        break;
      case "Type":
      case "Document Type":
        //r.No = "";
        r.No = [];
        switch (parseInt(r.Type)) {
          case 0:
            if (parseInt(r.DocumentType) === 4) {
              setNotic({
                result: "error",
                message: `Loại chứng từ không hợp lệ cho đối tượng này, xin xem lại!`,
              });
              r.Type = 3;
            } else {
              r.GLAccountNo = "";
              r.No = "";
            }
            break;
          case 1:
            if (parseInt(r.DocumentType) === 4) {
              setNotic({
                result: "error",
                message: `Loại chứng từ không hợp lệ cho đối tượng này, xin xem lại!`,
              });
              r.Type = 3;
            } else {
              switch (parseInt(r.DocumentType)) {
                case 7: //Chi lương
                  r.GLAccountNo = await GetGLAccount({
                    No: r.No,
                    TableID: enTableModule.asBankaccount,
                    docType: 3,
                    idsql,
                    pwsql,
                  });
                  break;
                default:
                  r.GLAccountNo = await GetGLAccount({
                    No: r.No,
                    TableID: enTableModule.asBankaccount,
                    docType: 0,
                    idsql,
                    pwsql,
                  });
                  break;
              }
            }
            break;
          case 2: //Khach hang
            if (parseInt(r.DocumentType) === 4) {
              setNotic({
                result: "error",
                message: `Loại chứng từ không hợp lệ cho đối tượng này, xin xem lại!`,
              });
              r.Type = 3;
            } else {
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
                    docType: 55,
                    idsql,
                    pwsql,
                  });
                  break;
                case 6:
                  r.GLAccountNo = await GetGLAccount({
                    No: r.No,
                    TableID: enTableModule.asCustomer,
                    docType: 52,
                    idsql,
                    pwsql,
                  });
                  break;
                case 7:
                  r.GLAccountNo = await GetGLAccount({
                    No: r.No,
                    TableID: enTableModule.asCustomer,
                    docType: 54,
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
          case 3: //refund from Vendor
            switch (parseInt(r.DocumentType)) {
              case 1:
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
              case 5:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 13,
                  idsql,
                  pwsql,
                });
                break;
              case 6:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 14,
                  idsql,
                  pwsql,
                });
                break;
              case 7:
                r.GLAccountNo = await GetGLAccount({
                  No: r.No,
                  TableID: enTableModule.asVendor,
                  docType: 12,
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
          case 5: //HR
            if (parseInt(r.DocumentType) === 4) {
              setNotic({
                result: "error",
                message: `Loại chứng từ không hợp lệ cho đối tượng này, xin xem lại!`,
              });
              r.Type = 3;
            } else {
              switch (parseInt(r.DocumentType)) {
                case 0: //Chi lương
                  r.GLAccountNo = await GetGLAccount({
                    No: r.No,
                    TableID: enTableModule.asEmployee,
                    docType: 2,
                    idsql,
                    pwsql,
                  });
                  break;
                case 5:
                  r.GLAccountNo = await GetGLAccount({
                    No: r.No,
                    TableID: enTableModule.asEmployee,
                    docType: 4,
                    idsql,
                    pwsql,
                  });
                  break;
                case 6:
                  r.GLAccountNo = await GetGLAccount({
                    No: r.No,
                    TableID: enTableModule.asEmployee,
                    docType: 3,
                    idsql,
                    pwsql,
                  });
                  break;
                case 7:
                  r.GLAccountNo = await GetGLAccount({
                    No: r.No,
                    TableID: enTableModule.asEmployee,
                    docType: 5,
                    idsql,
                    pwsql,
                  });
                  break;
                case 8: //Tam ung NV mua hang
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
            break;
          case 6: //HR
            if (parseInt(r.DocumentType) === 4) {
              setNotic({
                result: "error",
                message: `Loại chứng từ không hợp lệ cho đối tượng này, xin xem lại!`,
              });
              r.Type = 3;
            } else {
              switch (parseInt(r.DocumentType)) {
                case 7: //Thu hoi tien da ung truoc
                  r.GLAccountNo = await GetGLAccount({
                    No: r.No,
                    TableID: enTableModule.asAsset,
                    docType: 9,
                    idsql,
                    pwsql,
                  });
                  break;

                default:
                  r.GLAccountNo = "";
                  break;
              }
            }
            break;
          //throw new Error("Invalid Type: " + name);
        }
        break;
      case "DocumentType":
        let checked = false;
        if (parentRow.AppliestoDocNo !== "") {
          sql = `select * from [Purchase Invoice Header] a where a.[Doc_ No_ Occurrence]=1 and a.[No_] = N'${AccessData.IsDBNULL(
            parentRow.No,
            ""
          )}'`;
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          if (data.length > 0) {
            checked = true;
            setNotic({
              result: "error",
              message: `Chứng Từ Áp Không Cho Phép Chọn Lại Loại Chứng Từ, Xin Xem Lại !`,
            });
            r.DocumentType = 4;
          }
        }
        if (parentRow.PuchaserCode !== "" && !checked) {
          r.Type = 5;
          r.No = parentRow.PuchaserCode;
          sql = `select a.[Name],a.[Address],a.[Income tax Code] [VATRegistrationNo] from [Employee] a where a.[No_] = N'${AccessData.IsDBNULL(
            r.No,
            ""
          )}'`;
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          if (data.length > 0) {
            r.Description2 = AccessData.IsDBNULL(data[0].Name, "");
            r.PaytoName = AccessData.IsDBNULL(data[0].Name, "");
            r.PaytoAddress = AccessData.IsDBNULL(data[0].Address, "");
            r.VATRegistrationNo = AccessData.IsDBNULL(
              data[0].VATRegistrationNo,
              ""
            );
          }
          switch (parseInt(r.DocumentType)) {
            case 0: //chi lương
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asEmployee,
                docType: 2,
                idsql,
                pwsql,
              });
              break;
            case 5:
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asEmployee,
                docType: 4,
                idsql,
                pwsql,
              });
              break;
            case 6:
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asEmployee,
                docType: 3,
                idsql,
                pwsql,
              });
              break;
            case 7:
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asEmployee,
                docType: 5,
                idsql,
                pwsql,
              });
              break;
            case 8: //Thu hoi tien da ung truoc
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
        if (parentRow.PaytoVendorNo !== "" && !checked) {
          r.Type = 3;
          r.No = parentRow.PaytoVendorNo;
          sql = `select a.[Name],a.[Address],a.[VAT Registration No_] [VATRegistrationNo] from [Vendor] a where a.[No_] = N'${AccessData.IsDBNULL(
            r.No,
            ""
          )}'`;
          data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
          if (data.length > 0) {
            r.Description2 = AccessData.IsDBNULL(data[0].Name, "");
            r.PaytoName = AccessData.IsDBNULL(data[0].Name, "");
            r.PaytoAddress = AccessData.IsDBNULL(data[0].Address, "");
            r.VATRegistrationNo = AccessData.IsDBNULL(
              data[0].VATRegistrationNo,
              ""
            );
          }
          switch (parseInt(r.DocumentType)) {
            case 1:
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
            case 4: //Case này thêm để chi cho hàng nhập ký gửi và post theo chi cho NCC
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asVendor,
                docType: 0,
                idsql,
                pwsql,
              });
              break;
            case 5: //Thu hoi tien da ung truoc
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asVendor,
                docType: 13,
                idsql,
                pwsql,
              });
              break;
            case 6:
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asVendor,
                docType: 14,
                idsql,
                pwsql,
              });
              break;
            case 7:
              r.GLAccountNo = await GetGLAccount({
                No: r.No,
                TableID: enTableModule.asVendor,
                docType: 12,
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
          // return;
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
      case "DimensionValue":
        setdataNew([]);
        setstrUpdateDocumentDimension("");
        let Diname = "";
        sql = `select [Dimension Code] [DimensionCode], [Name] from [Dimension Value] where [Code] = N'${AccessData.IsDBNULL(
          r.DimensionValue,
          ""
        )}'`;
        data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
        if (data.length > 0) {
          r.Dimension = AccessData.IsDBNULL(data[0].DimensionCode, "");
          Diname = AccessData.IsDBNULL(data[0].Name, "");
        }
        const checkLine = await isValueExistsInTablesMultiColumn({
          id: idsql,
          pw: pwsql,
          tables: ["Document Dimension"],
          column: ["Document No_", "Line No_", "Dimension Code", "Table ID"],
          value: [r.DocumentNo, r.LineNo, r.Dimension, 0],
        });
        if (checkLine === "TRUE" && checkNo===false) {
          let strUpdate = `Update [Document Dimension] set`;
          strUpdate += ` [Account No_]='${r.GLAccountNo}',[Amount]=${r.AmountLCY},[Document Type]=0,[Posting Site]=0,[Dimension Value Code]='${r.DimensionValue}',[Description]=N'${Diname}'`;
          strUpdate += ` where [Document No_]='${r.DocumentNo}' and [Line No_]=${r.LineNo} and [Dimension Code]='${r.Dimension}';`;
          setstrUpdateDocumentDimension(strUpdate);
        } else {
          let result2 = {
            TableID: 0,
            LineNo: r.LineNo,
            DocumentNo: r.DocumentNo,
            DimensionCode: r.Dimension,
            DimensionValueCode: r.DimensionValue,
            PostingSite: 0,
            AccountNo: r.GLAccountNo,
            Amount: r.AmountLCY,
            DocumentType: 0,
            Description: Diname,
          };
          setdataNew(result2);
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
        break;
      //throw new Error("Invalid name: " + name);
    }
    return r;
  };

  const handleChange = async (e) => {
    const { name, value } = e.target;
    const dataTrigger = await trigger(name, value);
    setTBPurchasePaymentLine(dataTrigger);
    // setTBSalesReceiptHeader((pre) => ({
    //   ...pre,
    //   [name]: value,
    // }));
  };
  const handleSelect = async (name, value) => {
    const dataTrigger = await trigger(name, value);
    setTBPurchasePaymentLine(dataTrigger);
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
    setTBPurchasePaymentLine(itemSelect);
    setdataNew([]);
    setstrDeleteDocumentDimension("");
    setCheckNo(false)
  };
  //   const ResetValueColumn = () => {
  //     setTBSalesReceiptLine([]);
  // }
  const handleSubmit = async () => {
    setLoading(true);
    let strSQLDocumentDimension = "";
    let datalength = Object.keys(dataNew).length;
    if (tbPurchasePaymentLine.No.length < 1) {
      setNotic({
        result: "error",
        message: "Mã đối tượng bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else if (tbPurchasePaymentLine.GLAccountNo.length < 1) {
      setNotic({
        result: "error",
        message: "TK Nợ bắt buộc nhập!",
      });
      setLoading(false);
      return;
    }
    else if (parseFloat(tbPurchasePaymentLine.Amount) < 1) {
      setNotic({
        result: "error",
        message: "Số tiền phải lớn hơn 0!",
      });
      setLoading(false);
      return;
    }else if (tbPurchasePaymentLine.Amount.length < 1) {
      setNotic({
        result: "error",
        message: "Số tiền bắt buộc nhập!",
      });
      setLoading(false);
      return;
    }  
    else if (parseFloat(tbPurchasePaymentLine.AmountLCY) < 1) {
      setNotic({
        result: "error",
        message: "Số tiền bản tệ phải lớn hơn 0!",
      });
      setLoading(false);
      return;
    }
    else if (tbPurchasePaymentLine.Amount.length < 1) {
      setNotic({
        result: "error",
        message: "Số tiền bản tệ bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } 
     else {
      let strcolinDocDime =
        "[Table ID],[Document No_],[Document Type],[Account No_],[Amount],[Line No_],[Dimension Value Code],[Dimension Code],[Posting Site],[Description]";
      if (datalength > 0) {
        let strSQL = await AccessData.GetListColumnTableMultiDatabase(
          idsql,
          pwsql,
          ["Document Dimension"],
          [strcolinDocDime],
          [dataNew],
          [["[Line No_]"]]
        );
        // strSQL = strSQL.replaceAll(
        //   "0_0[No_]0_",
        //  no
        // );
        strSQL = strSQL.replaceAll(
          "0_0[Line No_]0_",
          AccessData.IsDBNULL(tbPurchasePaymentLine.LineNo, "")
        );
        strSQLDocumentDimension = strDeleteDocumentDimension + strSQL;
        //console.log(strSQLFinal);
      } else {
        //console.log('strDeleteDocumentDimension',strDeleteDocumentDimension)
        strSQLDocumentDimension = strDeleteDocumentDimension + strUpdateDocumentDimension;
      }
      let strUpdatePurchaseLine = `Update [Purchase Payment Line] set`;
      strUpdatePurchaseLine += ` [No_]='${tbPurchasePaymentLine.No}',[Type]=${tbPurchasePaymentLine.Type},`;
      strUpdatePurchaseLine += ` [Description]=N'${tbPurchasePaymentLine.Description}',[Document Type]=${tbPurchasePaymentLine.DocumentType},`;
      strUpdatePurchaseLine += ` [Description 2]=N'${tbPurchasePaymentLine.Description2}',[G_L Account No_]=${tbPurchasePaymentLine.GLAccountNo},`;
      strUpdatePurchaseLine += ` [Amount]=${tbPurchasePaymentLine.Amount},[Amount (LCY)]=${tbPurchasePaymentLine.AmountLCY},`;
      strUpdatePurchaseLine += ` [Department Code]=N'${tbPurchasePaymentLine.DepartmentCode}',[Dimension Value]=N'${tbPurchasePaymentLine.DimensionValue}',`;
      strUpdatePurchaseLine += ` [VAT Registration No_]=N'${tbPurchasePaymentLine.VATRegistrationNo}',[Pay-to Name]=N'${tbPurchasePaymentLine.PaytoName}',`;
      strUpdatePurchaseLine += ` [Pay-to Address]=N'${tbPurchasePaymentLine.PaytoAddress}'`;
      strUpdatePurchaseLine += ` WHERE [RowID]=${tbPurchasePaymentLine.RowID};`;

      let strSQLFinal=strUpdatePurchaseLine+strSQLDocumentDimension
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQLFinal);
      if (pC.value[0].toString() === "success") {
         ResetValueColumn();
        await GetListItem(Page, docNo);
        // setNotic({
        //   result: "success",
        //   message: "Cập nhật thành công",
        // });
        handleClear();
        setLoading(false);
        return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
        });
        setLoading(false);
      }
    }
    setLoading(false);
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
                <Label name="Nội dung:" />
              </div><div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <TextArea
                  id="Description"
                  name="Description"
                  value={tbPurchasePaymentLine.Description}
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
                  value={tbPurchasePaymentLine.DocumentType}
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
                  value={tbPurchasePaymentLine.Type}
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
                  value={tbPurchasePaymentLine.No}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strNo(
                    resOrder,
                    srcOrder,
                    parseInt(tbPurchasePaymentLine.Type)
                  )}
                  trigger={tbPurchasePaymentLine.Type}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="TK Nợ:" required />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="GLAccountNo"
                  //defaultValue={pUser1}
                  value={tbPurchasePaymentLine.GLAccountNo}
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
                <Label name="Số tiền:" required/>
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input required
                  id="Amount"
                  name="Amount"
                  value={tbPurchasePaymentLine.Amount}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
              <Label name={"Số tiền " + parentRow.CurrencyCode +":"} required />
              </div>
              <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                <Input
                  id="AmountLCY"
                  name="AmountLCY"
                  value={tbPurchasePaymentLine.AmountLCY}
                  onChange={handleChange}
                  type="number"
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Phòng ban:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="DepartmentCode"
                  //defaultValue={pUser1}
                  value={tbPurchasePaymentLine.DepartmentCode}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strDepartmentCode}
                />
              </div>
            </InputContainer>
            <InputContainer>
              <div className="w-1/4 max-[599px]:w-full">
                <Label name="Mã phân tích:" />
              </div>
              <div className="w-3/4 max-[599px]:w-full">
                <SelectList
                  name="DimensionValue"
                  //defaultValue={pUser1}
                  value={tbPurchasePaymentLine.DimensionValue}
                  onChange={handleSelect}
                  loading={setLoading}
                  idsql={idsql}
                  pwsql={pwsql}
                  strSQL={strDimensionValue}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default PurchasePaymentLineUpdateRow;
