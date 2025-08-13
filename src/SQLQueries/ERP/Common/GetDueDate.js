import AccessData from "../../../AccessData/AccessData";

const GetDueDate = async ({idsql, pwsql, PaymentTermsCode, BuyfromVendorNo}) => {
  let sql = `select p.[Due Date Calculation] [DueDateCalculation]
  from [Payment Terms] p where p.Code = '${PaymentTermsCode}' 
  and (select count(*) from Vendor where [No_] = '${BuyfromVendorNo}') > 0`
  let data = await AccessData.GetDataBySQL(idsql, pwsql, sql);

  if (data.length>0) {
    let dueDate = 0;
    for (let i = 0; i < data.length; i++) {
      dueDate += AccessData.IsDBNULL(data[i].DueDateCalculation, 0);
    }
    return dueDate;
  }
  else return 0;
}

export default GetDueDate;