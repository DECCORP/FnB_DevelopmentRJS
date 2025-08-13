import moment from "moment";
import AccessData from "../../../AccessData/AccessData";

async function GetItemInfo4PO({
  idsql,
  pwsql,
  ItemCode = ""
  ,VendorCode = ""
  ,MinQuantity = 0
  ,CurrencyCode = ""
  ,AcceptDate = moment(new Date()).format("yyyy-MM-DD")
  ,CampaignCode = ""

}) {
  let result = "";
  let sql = `EXEC ValidatePO @ItemCode = '${ItemCode}', @VendorCode = '${VendorCode}' , @AcceptDate = '${AcceptDate}', 
    @MinQuantity = ${MinQuantity}, @CurrencyCode = '${CurrencyCode}', @CampaignCode = '${CampaignCode}'`;
    result = await AccessData.GetDataBySQL(idsql, pwsql, sql);
  return result;
}

export default GetItemInfo4PO;
