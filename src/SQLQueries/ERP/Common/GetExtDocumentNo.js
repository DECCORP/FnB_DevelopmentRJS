import AccessData from "../../../AccessData/AccessData";
import FormatDocumentNumber from "./FormatDocumentNumber";
const GetExtDocumentNo = async ({ idsql, pwsql, SeriesCode, sequenceCode }) => {
  let number = 0;
  let sql = `select * from [No_ Series Line] p where p.[Series Code] = '${sequenceCode}'`
  if (SeriesCode) {
    sql = `select * from [No_ Series Line] p where p.[Series Code] = '${sequenceCode}' and p.[Code]='${SeriesCode}'`
  }
  let data = await AccessData.GetDataBySQL(idsql, pwsql, sql);
  if (data.length > 0) {
    let EndNo, Ext_StartPrefix, Ext_IncrementBy, Ext_LastNumberUsed;
    EndNo = AccessData.IsDBNULL(data[0]['Ending No_'], 0);
    Ext_StartPrefix = AccessData.IsDBNULL(data[0]['Ext_ Starting No_'], '');
    Ext_IncrementBy = AccessData.IsDBNULL(data[0]['Ext_ Increment-by No_'], 0);
    Ext_LastNumberUsed = AccessData.IsDBNULL(data[0]['Ext_ Last No_ Used'], 0);
    number = Ext_StartPrefix + FormatDocumentNumber({ sTemplate: EndNo.toString(), sNumber: (Ext_LastNumberUsed + Ext_IncrementBy).toString() })
    return number;

  }
  else return 0;
}

export default GetExtDocumentNo;