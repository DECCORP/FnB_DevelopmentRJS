import AccessData from "../../../AccessData/AccessData";
export let strMasterTable1 = (UserID) => {
    return `select [MasterTable1] from [User Setup] where [User ID]='${UserID}'`;
}
export let strPayToVendorNo = `select [No_] [Code], [Name] [Description] from [Vendor]`;
export let strAccountNo = (res, src, type,SourceCode) => {
    let sql;
    switch (type) {
        case 0:
            sql = `select [No_] [Code], [Name] [Description] from [G_L Account] where [Blocked] = 0 and [Account Type] = 0 and [Direct Posting] = 1`;
            break;
        case 3:
            sql = `select [No_] [Code], [Name] [Description] from [Vendor] where [Blocked] = 0`;
            break;
        case 5:
            sql = `select [No_] [Code], [Name] [Description] from [Employee] where [Cause of Termination Code] = ''`;
            break;
        default:
         sql = `SELECT [No_] [Code], [Name] [Description]
       FROM [Bank Account]
       WHERE [Blocked] = 0
       AND [Source Code] = '${SourceCode}'
       ${AccessData.CheckRange(" AND ", "[Source Code]", src, 0)}
       ${AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0)}`;

            break;
    }
    return sql;
}
export let strUser1$2 = `select [No_] [Code], [Name] [Description] from [Employee]`;
export let strJobNo = `select [No_] [Code] ,[Name] [Description] from [Project] where [Status]>1`;
export let strAppliestoDocNo = (PaytoVendorNo, SourceCode) => {
    let sql;
    sql = `select [No_] [Code], [Buy-from Vendor No_] [Description] from [Purchase Invoice Header] where [Pay-to Vendor No_]=N'${PaytoVendorNo}' AND [IC Status]=0 AND [Source Code]=N'${SourceCode}'`;
    return sql
}
export let strSuggested = (res, src) => {
    let sql;
    sql = `select [No_] [Code], [Document Date] [Description] from [Suggested Payment Header] where [Status]=3 and [Source Code]='${src}' and [Responsibility Center]='${res}'`;

    // sql += AccessData.CheckRange(" AND ", "[Source Code]", src, 0);
    // sql += AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0);
    return sql
}
export let strCurrencyCode = `select [Code] ,[Description] from [Currency]`;
export let strBankNo = (BilltoCustomerNo) => {
    return `select [Code], [Name] [Description] from [Customer Bank Account] where [Customer No_]=N'${BilltoCustomerNo}'`;
}
export let strIndentureNo = `select [No_] [Code] ,[Indenture No_] [Description] from [Loan Disbursement Plan Header]`;
export let strGlAccountNo = `select [No_] [Code], [Name] [Description] from [G_L Account] where [Blocked]=0 and [Account Type]=0`;
