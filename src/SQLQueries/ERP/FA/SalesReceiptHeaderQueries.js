import AccessData from "../../../AccessData/AccessData";
export let strMasterTable1 = (UserID) => {
    return `select [MasterTable1] from [User Setup] where [User ID]='${UserID}'`;
}
export let strBillToCustomerNo = `select [No_] [Code], [Name] [Description] from [Customer]`;

export let strAccountNo = (res, src,srcHeader) => {
    let sql;
    sql = `select [No_] [Code], [Name] [Description] from [Bank Account]
    ${AccessData.CheckRange(" Where ", "[Source Code]", src, 0)}
    ${AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0)}`;

    //console.log(sql);
    return sql;
}
export let strUser1$2 = `select [No_] [Code], [Name] [Description] from [Employee]`;
export let strJobNo =`select [No_] [Code] ,[Name] [Description] from [Project] where [Status]>1`;
export let strAppliestoDocNo = (BilltoCustomerNo) => {
    let sql;
    sql= `select [No_] [Code], [Bill-to Customer No_] [Description] from [Sales Invoice Header] where [Bill-to Customer No_]=N'${BilltoCustomerNo}' AND [IC Status]=0`;
    return sql
}
export let strCurrencyCode =`select [Code] ,[Description] from [Currency]`;
export let strBankNo = (BilltoCustomerNo) => {
    return `select [Code], [Name] [Description] from [Customer Bank Account] where [Customer No_]=N'${BilltoCustomerNo}'`;
}
export let strIndentureNo =`select [No_] [Code] ,[Indenture No_] [Description] from [Loan Disbursement Plan Header]`;
export let strGlAccountNo = `select [No_] [Code], [Name] [Description] from [G_L Account] where [Blocked]=0 and [Account Type]=0`;
