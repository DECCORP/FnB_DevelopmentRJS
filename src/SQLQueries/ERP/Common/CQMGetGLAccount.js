import { enTableModule } from "./enTableModule";
import AccessData from "../../../AccessData/AccessData";
const GetGLAccount = async ({ No, TableID, docType = 0, location = "", PostingGroupCode = "", ReasonCode = "", idsql, pwsql }) => {
  let GLAccount = ""
  let q, h;
  switch (TableID) {
    case enTableModule.asBankaccount: // Sales
      q = `select b.*
    from [Bank Account] a left join [Bank Account Posting Group] b on a.[Bank Acc_ Posting Group]=b.[Code]
    where a.[No_]= '${AccessData.IsDBNULL(No, "")}'`
      if (ReasonCode !== "") {
        q = `select b.*
    from [Bank Account] a left join [Bank Account Posting Group] b on a.[Bank Acc_ Posting Group]=b.[Code]
    where a.[No_]= '${AccessData.IsDBNULL(No, "")}' and b.[Reason Code]='${ReasonCode}'`
      }
      h = await AccessData.GetDataBySQL(idsql, pwsql, q);
      if (h.length > 0) {
        switch (docType) {
          case 0:
            GLAccount = h[0]["G_L Bank Account No_"];
            break;
          case 1:
            GLAccount = h[0]["Internal AR"];
            break;
          case 2:
            GLAccount = h[0]["Internal AP"];
            break;
          case 3:
            GLAccount = h[0]["Bank Payable Account"];
            break;
          default:
            GLAccount = h[0]["G_L Bank Account No_"];
            break;
        }
      }
      break;
    case enTableModule.asCustomer: // Purchase
      q = `select * from [customer posting group]`
      if (PostingGroupCode !== "") {
        q = `select * from [customer posting group] where [Code]= ${PostingGroupCode}`
      }
      else {
        q = `select * from [customer posting group] where [Code]=(select [Customer Posting Group] from [customer] WHERE [No_]=N'${AccessData.IsDBNULL(No, "")}')`
      }

      if (ReasonCode !== "") {
        q = `select * from [customer posting group] and [Reason Code]=N'${ReasonCode}'`
      }
      h = await AccessData.GetDataBySQL(idsql, pwsql, q);
      if (h.length > 0) {
        switch (docType) {
          case 0:
            GLAccount = h[0]["Receivables Account"];
            break;
          case 1:
            GLAccount = h[0]["Prepaid Account"];
            break;
          case 2:
            GLAccount = h[0]["Deposite Account"];
            break;
          case 3:
            GLAccount = h[0]["Payment Discount Account"];
            break;
          case 4:
            GLAccount = h[0]["Trade Discount Account"];
            break;
          case 5:
            GLAccount = h[0]["Payment Tolerance Account"];
            break;
          case 6: //Chi phi Hoa hong KH Co Thue
            GLAccount = h[0]["Commission Expense Account"];
            break;
          case 7: //Hang Mau
            GLAccount = h[0]["Sample Expense Account"];
            break;
          case 8: //chi phi ban Hang bao hanh
            GLAccount = h[0]["Warranty Expense  Account"];
            break;
          case 9: //chi phi ban hang doi/hang Bu
            GLAccount = h[0]["Change-Over Expense Account"];
            break;
          case 10: //Sales expense account
            GLAccount = h[0]["Sales Expense Account"];
            break;
          case 11: //Sales expense account
            GLAccount = h[0]["Utility Expense Account"];
            break;
          case 12: // Interim Revenue Account
            GLAccount = h[0]["Interim Revenue Account"];
            break;
          case 15: //Borrow Account
            GLAccount = h[0]["Receivables Account 2"];
            break;
          case 16: //Invoice Discount
            GLAccount = h[0]["Invoice Rounding Account"];
            break;
          case 20: //doanh thu thuong
            GLAccount = h[0]["Revenue Account"];
            break;
          case 21: //DT hoa hong co thue
            GLAccount = h[0]["Commission Account"];
            break;
          case 22: //DT Hoa hong khong thue
            GLAccount = h[0]["Commission Account No Tax"];
            break;
          case 23: //DT ban Vat tu
            GLAccount = h[0]["Item Revenue Account"];
            break;
          case 24: //DT ban HH
            GLAccount = h[0]["Goods Revenue Account"];
            break;
          case 25: //DT XK
            GLAccount = h[0]["Export Revenue Account"];
            break;
          case 26: //DT Hang Phe
            GLAccount = h[0]["Scrap Revenue  Account"];
            break;
          case 27: //doanh thu hang Mau
            GLAccount = h[0]["Sample Revenue Account"];
            break;
          case 28: //doanh thu hang Bao Hanh
            GLAccount = h[0]["Warranty Revernue Account"];
            break;
          case 29: //Doanh thu ban hang doi/bu
            GLAccount = h[0]["Change-Over Revenue Account"];
            break;
          case 30: //DT khac Revenue
            GLAccount = h[0]["Other Revenue Account"];
            break;
          case 31: //Dt tieu dung Revenue
            GLAccount = h[0]["Utility Revenue Account"];
            break;
          case 41: //Dt ve truyen thong
            GLAccount = h[0]["Trad_ Revenue Account"];
            break;
          case 42: //Dt ve cao
            GLAccount = h[0]["Scratch Revennue Account"];
            break;
          case 43: //Dt ve boc
            GLAccount = h[0]["Peel Revenue Account"];
            break;
          case 44: //Dt ve lo to
            GLAccount = h[0]["Bingo Revenue Account"];
            break;
          case 45: //Dt ve dien toan
            GLAccount = h[0]["Elec_ Revenue Account"];
            break;
          case 51: //TK Hoa Hong cho DL
            GLAccount = h[0]["Ticket ISS_ Exp_ Account"];
            break;
          case 52: //TK phai thu khac
            GLAccount = h[0]["Other Receivable Account"];
            break;
          case 53: //TK phai tra Hoa Hong Dai ly
            GLAccount = h[0]["Commission Payable Account"];
            break;
          case 54: //TK phai tra cho Dai Ly
            GLAccount = h[0]["Agent Payable Account"];
            break;
          case 55: //TK phai tra khac
            GLAccount = h[0]["Other Payable Account"];
            break;
          case 99: //hang tra lai '531 -> 131 Giam truc tiep cong no
            GLAccount = h[0]["Long Term AR"];
            break;
          case 100:
            GLAccount = h[0]["Credit Memo Account"];
            break;
          default:
            GLAccount = h[0]["Receivables Account"];
            break;
        }
      } break;
    case enTableModule.asVendor: // Inventory
      q = `select * from [vendor posting group]`
      if (PostingGroupCode !== "") {
        q = `select * from [vendor posting group] where [Code]= ${PostingGroupCode}`
      }
      else {
        q = `select * from [vendor posting group] where [Code]=(select [Vendor Posting Group] from [Vendor] WHERE [No_]=N'${AccessData.IsDBNULL(No, "")}')`
      }

      if (ReasonCode !== "") {
        q = `select * from [vendor posting group] and [Reason Code]=N'${ReasonCode}'`
      }
      h = await AccessData.GetDataBySQL(idsql, pwsql, q);
      if (h.length > 0) {
        switch (docType) {
          case 0:
            GLAccount = h[0]["Payables Account"];
            break;
          case 1:
            GLAccount = h[0]["Prepaid Account"];
            break;
          case 2:
            GLAccount = h[0]["Deposite Account"];
            break;
          case 3:
            GLAccount = h[0]["Payment Discount Account"];
            break;
          case 4:
            GLAccount = h[0]["Trade Discount Account"];
            break;
          case 5:
            GLAccount = h[0]["Payment Tolerance Account"];
            break;
          case 6:
            GLAccount = h[0]["Service Charge Acc_"];
            break;
          case 9:
            GLAccount = h[0]["Credit Memo Account"];
            break;
          case 10:
            GLAccount = h[0]["Purchase Account"];
            break;
          case 11:
            GLAccount = h[0]["Commission Payable Account"];
            break;
          case 12:
            GLAccount = h[0]["Agent Payable Account"];
            break;
          case 13:
            GLAccount = h[0]["Other Payable Account"];
            break;
          case 14:
            GLAccount = h[0]["Other Receivable Account"];
            break;
          default:
            GLAccount = h[0]["Payables Account"];
            break;
        }
      }
      break;
    case enTableModule.asAsset: // Inventory
      q = `select * from [Asset] where [Code]=(select [Asset Posting Group] from [Asset] where [No_]='${AccessData.IsDBNULL(No, "")}') and [Department]=(select [Asset Location Code] from [Asset] where [No_]='${AccessData.IsDBNULL(No, "")}')`
      if (ReasonCode !== '') {
        q = `select * from [Asset] where [Code]=(select [Asset Posting Group] from [Asset] where [No_]='${AccessData.IsDBNULL(No, "")}') and [Department]=(select [Asset Location Code] from [Asset] where [No_]='${AccessData.IsDBNULL(No, "")}') and [Reason Code]=N'${ReasonCode}'`
      }
      //console.log("q")
      h = await AccessData.GetDataBySQL(idsql, pwsql, q);
      if (h.length > 0) {
        switch (docType) {
          case 0://mua va su dung luon
            GLAccount = h[0]["Acquisition Cost Account"];
            break;
          case 1: //Acquisition
            GLAccount = h[0]["Custom 1 Account"];
            break;
          case 2: //Depreciation
            GLAccount = h[0]["Accum_ Depreciation Account"];
            break;
          case 3: //WriteDown
            GLAccount = h[0]["Write-Down Account"];
            break;
          case 4: //Appreciation
            GLAccount = h[0]["Appreciation Account"];
            break;
          case 5: //Maintenance
            GLAccount = h[0]["Maintenance Expense Account"];
            break;
          case 6: //Disposal
            GLAccount = h[0]["Sales Acc_ on Disp_ (Gain)"];
            break;
          case 7: //other
            GLAccount = h[0]["Sales Acc_ on Disp_ (Loss)"];
            break;
          case 8: //Depreciatiopn Expense Account
            GLAccount = h[0]["Depreciation Expense Acc_"];
            break;
          case 9: //335*
            GLAccount = h[0]["Asset Payable Account"];
            break;
        }
      }
      break;
    case enTableModule.asEmployee: // Inventory
      q = `select * from [Employee Posting Profile] where [Code]=(select [Category] from [Employee] WHERE [No_]=N'${AccessData.IsDBNULL(No, "")}') and [Type]=0`
      if (ReasonCode !== "") {
        q = `select * from [Employee Posting Profile] where [Code]=(select [Category] from [Employee] WHERE [No_]=N'${AccessData.IsDBNULL(No, "")}') and [Type]=0 and [Reason Code]=N'${ReasonCode}'`
      }
      h = await AccessData.GetDataBySQL(idsql, pwsql, q);
      if (h.length > 0) {
        switch (docType) {
          case 400:
            GLAccount = h[0]["Loan Account"];
            break;
          case 300:
            GLAccount = h[0]["Len Account"];
            break;
          case 2:
            GLAccount = h[0]["Payroll Account"];
            break;
          case 0:
            GLAccount = h[0]["Company Account"];
            break;
          case 1:
            GLAccount = h[0]["GL Account"];
            break;
          default:
            GLAccount = h[0]["GL Account"];
            break;
        }
      } break;
    default:
      break;

  }
  return GLAccount;
}

export default GetGLAccount