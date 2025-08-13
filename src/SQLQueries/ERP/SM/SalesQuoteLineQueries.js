
import AccessData from "../../../AccessData/AccessData";


export let strNo = (res) => {
    let sql;
    sql = `select [Starting No_] [Code], [Code] [Description] from [No_ Series Line] 
    where [Series Code]=(Select top 1 SalesQuote  from [Number Sequence]) 
    and [Open]=0 and [Type]=0 ${AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0)}`

    ////console.log(sql);
    return sql;
}

//BH Item Lookup

export let strSQLNo = `select [No_] [Code], [Name] [Description] from [Item]
                        where [Blocked] = 0`;

export let strSQLUnitofMeasure = (No) => {
    let sql;
    sql = `SELECT DISTINCT ium.[Code], ium.[Description]
        FROM [Item Unit of Measure] AS ium
        LEFT JOIN [Sales Quote Line] AS sql
        ON ium.[Item No_] = sql.[No_]
        WHERE ium.[Item No_] = '${No}'`;

   // //console.log('sql unit ', sql);
    return sql;
}

export let strSQLItemName = (No) => {
    let sql;
    sql = `select [Name] [Code], [Description] from [Item] where [No_] = '${No}'`;
   // //console.log('sql item name', sql);
    return sql;
}


export let strSQLDocumentType = `select Code, [Description] from DataIntLookup where type = 80 and YourReference = 'Sales Quote'`;

//export let strSQLSelltoCustomerNo = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0 and [No_] != '' and [Customer Price Group]='GIABUON' AND [Status] = 1`;

// export let strSQLSourceCode = (srcOrder) => {
//     let sql = `
//         SELECT 
//             [Code], [Description]
//         FROM 
//             [Source Code]
//         WHERE 1 = 1
//     `;

//     // Thêm điều kiện bằng AccessData.CheckRange
//     sql += AccessData.CheckRange(" AND ", "[Code]", srcOrder, 0);
//     //console.log('sql source code', sql);
//     return sql;
// };

//View_SalesLineCampaign
export let strSQLServiceOrderNo = (No) => {
    let sql = `
        SELECT distinct
        vslc.[No_] AS [Code], 
        vslc.[Description]
    FROM 
        [View_SalesLineCampaign] AS vslc
    LEFT JOIN 
        [Sales Order Line] AS sol
    ON 
        sol.[No_] = vslc.[Item Code]
    WHERE 
    vslc.[Club No_] = 'B' 
    AND vslc.[Sales Type] = 0
    and vslc.[Item Code] = '${No}'
    `;

   // //console.log(sql);  // Kiểm tra câu lệnh SQL
    return sql;
};

export let strSQLPurchasingCode = `select [No_] [Code], [Name] [Description] from [Vendor] where Blocked = 0`;

export let strSQLVATBusPostingGroup = `select [Code], [Description] from [VAT Business Posting Group]`;

export let strSQLVATProdPostingGroup = `select [Code], [Description] from [VAT Product Posting Group]`;

export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 81 and YourReference = 'SalesQuoteLine_status'`;

export let strSQLResponsibilityCenter = (res, refSourceCodeFromSelect) => {
    let sql = `
        SELECT 
            [Responsibility Center].[Code] AS [Code], 
            [Responsibility Center].[Name] AS [Description]
        FROM 
            [Responsibility Center]
        WHERE 
          [Source Code] = '${refSourceCodeFromSelect}'
    `;
    // Thêm điều kiện bằng AccessData.CheckRange
    sql += AccessData.CheckRange(" AND ", "[Code]", res, 0);
    // sql += ')';
   // //console.log(sql);  // Kiểm tra câu lệnh SQL
    return sql;
};

export let strSQLLocationCode = () => {

    let sql = `

    SELECT 
    [Code], 
    [Name] [Description]
FROM 
    [Location]
            
    `;

   // //console.log('sql location: ', sql);
    return sql;


    //    let sql;
    //    sql = `select * from [Sales Quote Header] where [Responsibility Center]= '${res}'`
    //    sql += AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0);
    //    sql += AccessData.CheckRange(" AND ", "[Location]", res, 0);

    //    //console.log('sql query',sql);
    //    return sql;
}


export let strSQLCorrection = `select Code, [Description] from DataIntLookup where type = 76 and YourReference = 'Correction2'`;


export let strSQLShiptoPostCode = `select No_ [Code], [Description] from View_SalesLineCampaignBill`;

export let strSQLPaymentMethodCode = `select [Code], [Description] from [Payment Method]`;


export let strSQLPaymentTermsCode = `select [Code], [Description] from [Payment Term]`;

export let strSQLShippingAgentCode = `select [Code], Name [Description] from [Shipping Agent]`;


export let strSQLShipmentMethodCode = `select [Code], [Description] from [Shipment Method]`;

export let strSQLSalespersonCode = `  SELECT Code, Name [Description] from Salesperson_Purchaser`;


export let strSQLBilltoCustomerNo = ` SELECT No_ [Code], Name [Description] from Customer where [Blocked] = 0 and [No_] != '' and [Customer Price Group] = 'GIABUON' and [Status] = 1 SELECT No_ [Code], Name [Description] from Customer where [Blocked] = 0 and [No_] != '' and [Customer Price Group] = 'GIABUON' and [Status] = 1`;

export let strSQLInvoiceCustomerCode = ` SELECT No_ [Code], Name [Description] from Customer`;

// export let strSQLCustomerPriceGroup = ` SELECT [Code], [Description] from Customer Price Group where [Code] = Allow Territory Price`;

export let strSQLCurrencyCode = `SELECT Code, [Description] from Currency`;

export let strSQLInvoiceType = `select Code, [Description] from DataIntLookup where type = 78 and YourReference = 'StatusSales'`;

//export let strSQLLoginID = `SELECT Code, [Description] from Currency`;

// ma cu

export let strSQLTotalling = `select [No_] Code, Name [Description] from [G_L Account]`;

export let strSQLDebitCredit = `select Code, [Description] from DataIntLookup where type = 37 and YourReference = 'debit_credit'`;

export let strSQLAssset = `select Code, Name [Description] from [G_L Account Balance]`;

export let strSQLProfit = `select Code, Name [Description] from [G_L Company Profit]`;
