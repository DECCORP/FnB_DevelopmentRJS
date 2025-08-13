
import AccessData from "../../../AccessData/AccessData";

export let strNo = `
select [Starting No_] [Code], [Code] [Description] 
from [No_ Series Line] 
where  [Series Code]=(Select top 1 SalesBlkOrder from [Number Sequence]) 
and [Open]=0`;


export let strSQLSelltoCustomerNo = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0 and [No_] != '' and [Customer Price Group]='GIABUON'`;


export let strSQLBilltoCustomerNo = ` SELECT No_ [Code], Name [Description] from Customer where [Blocked] = 0 and [No_] != '' and [Customer Price Group] = 'GIABUON'`;


export let strSQLPaymentMethodCode = `select [Code], [Description] from [Payment Method]`;


export let strSQLPaymentTermsCode = `select [Code], [Description] from [Payment Term]`;

export let strSQLShippingAgentCode = `select [Code], Name [Description] from [Shipping Agent]`;


export let strSQLShipmentMethodCode = `select [Code], [Description] from [Shipment Method]`;


export let  strSQLCurrencyCode = `SELECT Code, [Description] from Currency`;

export let strSQLInvoiceType = `select Code, [Description] from DataIntLookup where type = 84 and YourReference = 'SOH002InvoiceType'`;

export let strSQLInvoiceCustomerCode = ` SELECT No_ [Code], Name [Description] from Customer`;


export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 97 and YourReference = 'SalesBlkOrderStatus'`;

export let strSQLSourceCode = (srcOrder) => {
    let sql = `
        SELECT 
            [Code], [Description]
        FROM 
            [Source Code]
        WHERE 1 = 1 ${AccessData.CheckRange(" AND ", "[Code]", srcOrder, 0)}`;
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
          [Source Code] = '${refSourceCodeFromSelect}' ${AccessData.CheckRange(" AND ", "[Code]", res, 0)}`;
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
            [Location].[Responsibility Center] = '${refResponsibilityCenterFromSelect}'
            AND [Totaling] = 0 ${AccessData.CheckRange(" AND ", "[Code]", location, 0)}`;
    return sql;
}