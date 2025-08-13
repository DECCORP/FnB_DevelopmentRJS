import InputContainer from "../../../../Container/InputContainer";
import Label from "../../../../Common/Label";
import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import { useState } from "react";//, useEffect
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";
import { enTableModule } from "../../../../../SQLQueries/ERP/Common/enTableModule";
// import { strSQLAccounttype,strSQLGLAccount,strSQLMark,strSQLOrd } from "../../../SQLQueries/FinancialBalanceSheet";
import { GetMaxLineNo } from "../../../../../SQLQueries/ERP/Common";
import GetGLAccount from "../../../../../SQLQueries/ERP/Common/GetGLAccount";
//import GetExchangeRate from "../../../../../SQLQueries/ERP/Common/GetExchangeRate";
import GetGLAccountByColName from "../../../../../SQLQueries/ERP/Common/GetGLAccountByColName";
import RoundWithCurrency from "../../../../../SQLQueries/ERP/Common/RoundWithCurrency";
//import GetLCY from "../../../../../SQLQueries/ERP/Common/GetLCY";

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
import { FaPlus } from "react-icons/fa";

function PurchasePaymentLineAddNewRow({
  GetListItem,
  Page,
  // listDef,
  // docNo,
  parentRow,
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

  const initPurchasePaymentLine = {
    DocumentType: 0,
    Description: "",
    Description2: "",
    DepartmentCode: "",
    Type: 3,
    No: [],
    PaytoName: "",
    PaytoAddress: "",
    GLAccountNo: "",
    Amount: 0,
    AmountLCY: 0,
    Status: 0,
    LineNo: 0,
    DocumentNo: parentRow.No,
    DimensionValue: "",
    Dimension: "",
    VATRegistrationNo: "",
  };
  const [tbPurchasePaymentLine, setTBPurchasePaymentLine] = useState(
    initPurchasePaymentLine
  );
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

  const trigger = async (name, value) => {
    let r = { ...tbPurchasePaymentLine, [name]: value };
    let sql, data;
    //let CurrencyFactor = parentRow.getCurrencyFactor;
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
        // let strDelete = `delete from [Document Dimension] where [Table ID]=0 and [Document No_] = N'${
        //   r.DocumentType
        // }' and [Line No_]=${MaxLine + 1}`;
        // setstrDeleteDocumentDimension(strDelete);
        // let strInsert = `select [Dimension Code] [DimensionCode],[Dimension Value Code] [DimensionValueCode], [Value Posting] [ValuePosting] from [Default Dimension]`;
        // strInsert += ` where [Table ID]=0`;
        // strInsert += ` and [No_]=N'${r.No}'`;
        // strInsert += ` and [Value Posting]=0`;
        // strInsert += ` and [Blocked]=0`;
        // data = await AccessData.GetDataBySQL(idsql, pwsql, strInsert);
        // let dataLength = data.length;
        // if (dataLength > 0) {
        //   for (let i = 0; i < dataLength; i++) {
        //     data[i].TableID = 0;
        //     data[i].LineNo = MaxLine + 1;
        //     data[i].DocumentNo = parentRow.No;
        //     data[i].PostingSite = 1;
        //     data[i].AccountNo = r.No;
        //   }
        //   setdataLine(data);
        // }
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
    setTBPurchasePaymentLine(initPurchasePaymentLine);
    setdataNew([]);
  };
  
  const handleSubmit = async () => {
    setLoading(true);
    let datalength=Object.keys(dataNew).length
    if (tbPurchasePaymentLine.No.length < 1) {
      setNotic({
        result: "error",
        message: "Mã đối tượng bắt buộc nhập!",
      });
      setLoading(false);
      return;
    } else if (tbPurchasePaymentLine.Amount <= 0) {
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
    else if (tbPurchasePaymentLine.AmountLCY <= 0) {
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
    else if (tbPurchasePaymentLine.GLAccountNo.length < 1) {
      setNotic({
        result: "error",
        message: "TK Nợ bắt buộc nhập!",
      });
      setLoading(false);
      return;
    }
     else {
      let maxLine = await GetMaxLineNo({
        tablename: "Purchase Payment Line",
        docNo: parentRow.No,
        idsql,
        pwsql,
      });
      let strcolinPurLine =
        "[Description],[Description 2],[Document No_],[Document Type],[Type],[No_],[Pay-to Address],[Pay-to Name],[G_L Account No_],[Amount],[Amount (LCY)],[Status],[VAT Registration No_],[Line No_],[Department Code],[Dimension Value],[Dimension]";
      let strcolinDocDime =
        "[Table ID],[Document No_],[Document Type],[Account No_],[Amount],[Line No_],[Dimension Value Code],[Dimension Code],[Posting Site],[Description]";
      let strSQL = await AccessData.GetListColumnTableMultiDatabase(
        idsql,
        pwsql,
        datalength>0
          ? ["Purchase Payment Line", "Document Dimension"]
          : ["Purchase Payment Line"],
          datalength>0 ? [strcolinPurLine, strcolinDocDime] : [strcolinPurLine],
          datalength>0 ? [tbPurchasePaymentLine, dataNew] : [tbPurchasePaymentLine],
          datalength>0 ? [["[Line No_]"], ["[Line No_]"]] : [["[Line No_]"]]
      );
      // strSQL = strSQL.replaceAll(
      //   "0_0[No_]0_",
      //  no
      // );
      strSQL = strSQL.replaceAll(
        "0_0[Line No_]0_",
        AccessData.IsDBNULL(maxLine + 1, "")
      );
      if (datalength>0) {
        strSQL = strSQL.replaceAll(
          "1_0[Line No_]0_",
          AccessData.IsDBNULL(maxLine + 1, "")
        );
      }
      let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

      if (pC.value[0].toString() === "success") {
        ResetValueColumn();
        await GetListItem(Page, parentRow.No);
        // setNotic({
        //   result: "success",
        //   message: "Thêm mới thành công",
        // });
        handleClear();
        setLoading(false);
        //return { status: "success" };
      } else {
        setNotic({
          result: "error",
          message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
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
                    parseFloat(tbPurchasePaymentLine.Type)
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
                <Label name={"Số tiền " + parentRow.CurrencyCode +":"} required/>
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

export default PurchasePaymentLineAddNewRow;
