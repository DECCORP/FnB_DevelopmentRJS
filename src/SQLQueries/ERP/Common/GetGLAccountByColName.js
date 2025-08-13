import { enTableModule } from "./enTableModule";
import AccessData from "../../../AccessData/AccessData";
const GetGLAccountByColName = async ({ No, TableID, docType = 0, ColName = "", location = "", PostingGroupCode = "", ReasonCode = "", idsql, pwsql }) => {
  let GLAccount = ""
  let q, h;
  switch (TableID) {
    case enTableModule.asBankaccount: // Sales
      q = `select b.*
    from [Bank Account] a left join [Bank Account Posting Group] b on a.[Bank Acc_ Posting Group]=b.[Code]
    where a.[No_]= '${No}'`
      if (ReasonCode !== "") {
        q = `select b.*
    from [Bank Account] a left join [Bank Account Posting Group] b on a.[Bank Acc_ Posting Group]=b.[Code]
    where a.[No_]= '${No}' and b.[Reason Code]='${ReasonCode}'`
      }
      h = await AccessData.GetDataBySQL(idsql, pwsql, q);
      if (h.length > 0) {
        GLAccount = h[0][ColName];
      }
      break;
    case enTableModule.asCustomer: // Purchase
      q = `select * from [customer posting group]`
      if (PostingGroupCode !== "") {
        q = `select * from [customer posting group] where [Code]= ${PostingGroupCode}`
      }
      else {
        q = `select * from [customer posting group] where [Code]=(select [Customer Posting Group] from [customer] WHERE [No_]=N'${No}')`
      }

      if (ReasonCode !== "") {
        q = `select * from [customer posting group] and [Reason Code]=N'${ReasonCode}'`
      }
      h = await AccessData.GetDataBySQL(idsql, pwsql, q);
      if (h.length > 0) {
        GLAccount = h[0][ColName];
      }
      break;
    case enTableModule.asVendor: // Inventory
      break;
    case enTableModule.asAsset: // Inventory
      break;
    case enTableModule.asEmployee: // Inventory
      break;
    default:
      break;

  }
  return GLAccount;
}

export default GetGLAccountByColName