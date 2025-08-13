import AccessData from "../../../AccessData/AccessData";

export let strDepartmentCode = `select [Code], [Name] [Description] from [Department]`;
export let strNo = (res, src, type) => {
    let sql;
    switch (type) {
        case 1:            
        sql = `SELECT [No_] [Code], [Name] [Description]
            FROM [Bank Account]
            WHERE [Blocked] = 0
            ${AccessData.CheckRange(" AND ", "[Source Code]", src, 0)}
            ${AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0)}`;

            break;
        case 2:
            sql = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0`;
            break;
        case 3:
            sql = `select [No_] [Code], [Name] [Description] from [Vendor] where [Blocked] = 0`;
            break;
        case 5:
            sql = `select [No_] [Code], [Name] [Description] from [Employee] where [Blocked] = 0`;
            break;
        default:
            sql = `SELECT [No_] [Code],[Name] [Description],[Account Type] [AccountType],[Income_Balance],[Debit_Credit],[Direct Posting] [DirectPosting] 
            FROM [G_L Account] 
            WHERE [Direct Posting]=1 AND [Blocked]=0 AND [Status] NOT IN (104,404) 
            ORDER BY [No_];`
            break;
    }
    
    return sql;
}
export let strDocumentType = `select [Code], [Description] from [DataIntLookup] where [Type]=25 and [YourReference]='PurDocType'`;
export let strType = `select [Code], [Description] from [DataIntLookup] where [Type]=66 and [YourReference]='type'`;
export let strGlAccountNo = `select [No_] [Code], [Name] [Description] from [G_L Account] where [Blocked]=0 and [Account Type]=0`;
export let strDimensionValue = `select [Code], [Name] [Description] from [Dimension Value]`;

