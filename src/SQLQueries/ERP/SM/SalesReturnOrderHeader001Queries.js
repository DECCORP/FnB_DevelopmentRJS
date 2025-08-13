
import AccessData from "../../../AccessData/AccessData";
// export let strSQLAccount = `select Code, [Description] from DataIntLookup where type = 38 and YourReference = 'Glbactype'`;

export let strNo = `
select [Starting No_] [Code], [Code] [Description] 
from [No_ Series Line] 
where [Series Code]= (Select top 1 SaleReturn  from [Number Sequence])`;

export let strSQLAppliestoDocType = `select Code, [Description] from DataIntLookup where type = 96 and YourReference = 'AppliestoDocType'`;

export let strSQLAppliestoDocNo = `select [No_] [Code], [External Document No_] [Description] from [Sales Invoice Header] where No_ != ''`;



export let strSQLSelltoCustomerNo = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0 and [No_] != '' and [Customer Price Group]='GIABUON' AND [Status] = 1`;


export let strSQLBilltoCustomerNo = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0 and [No_] != '' and [Customer Price Group]='GIABUON' AND [Status] = 1`;

export let strSQLInvoiceCustomerCode = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0 and [No_] != '' and [Customer Price Group]='GIABUON' AND [Status] = 1`;


export let strSQLSalespersonCode = `  SELECT Code, Name [Description] from Salesperson_Purchaser`;

export let strSQLCurrencyCode = `SELECT Code, [Description] from Currency`;

export let strSQLInvoiceType = `select Code, [Description] from DataIntLookup where type = 84 and YourReference = 'SOH002InvoiceType'`;


export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 97 and YourReference = 'StatusSalesReturn'`;


export let strSQLSourceCode = (srcOrder) => {
    let sql = `
        SELECT 
            [Code], [Description]
        FROM 
            [Source Code]
        WHERE 1 = 1 ${AccessData.CheckRange(" AND ", "[Code]", srcOrder, 0)}
    `;

    // Thêm điều kiện bằng AccessData.CheckRange
   // //console.log('sql source code', sql);
    return sql;
};

export let strSQLResponsibilityCenter = (res, refSourceCodeFromSelect) => {
    let sql = `
        SELECT 
            [Responsibility Center].[Code] AS [Code], 
            [Responsibility Center].[Name] AS [Description]
        FROM 
            [Responsibility Center]
        WHERE 
          [Source Code] = '${refSourceCodeFromSelect}' ${AccessData.CheckRange(" AND ", "[Code]", res, 0)}
    `;
    return sql;
};


export let strSQLLocationCode = (location, refResponsibilityCenterFromSelect) => {

    let sql = `
        SELECT 
            [Location].[Code] AS [Code], 
            [Location].[Name] AS [Description]
        FROM 
            [Location]
        WHERE 
            [Location].[Responsibility Center] = '${refResponsibilityCenterFromSelect}' ${AccessData.CheckRange(" AND ", "[Code]", location, 0)}
    `;

    return sql;
}
