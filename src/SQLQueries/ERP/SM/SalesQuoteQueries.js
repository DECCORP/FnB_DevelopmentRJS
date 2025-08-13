
import AccessData from "../../../AccessData/AccessData";
// export let strSQLAccount = `select Code, [Description] from DataIntLookup where type = 38 and YourReference = 'Glbactype'`;

export let strNo = (res) => {
    let sql;
    sql = `select [Code], [Description] +' '+ [Starting No_] as [Description],[Responsibility Center] [ResponsibilityCenter],
    [Source Code] [SourceCode],[Location Code] [LocationCode] from [No_ Series Line] where  [Series Code]=(Select top 1 SalesQuote  from [Number Sequence]) and [Open]=0 and [Type]=0 ${AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0)}`
    ////console.log(sql);
    return sql;
}
export let strSQLCorrection = `select Code, [Description] from DataIntLookup where type = 76 and YourReference = 'Correction'`;

export let strSQLSelltoCustomerNo = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0 and [No_] != '' and [Customer Price Group]='GIABUON' AND [Status] = 1`;



// export let strSQLLocationCode = `select [No_] [Code], [Name] [Description] from [Customer] where [Blocked] = 0 and [No_] != '' and [Customer Price Group]='GIABUON' AND [Status] = 1`;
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


// export let strSQLResponsibilityCenter = (res, refSourceCodeFromSelect) => {
//     let sql = `
//         SELECT 
//             [Responsibility Center].[Code] AS [Code], 
//             [Responsibility Center].[Name] AS [Description]
//         FROM 
//             [Responsibility Center]
//         WHERE 
//           [Source Code] IN (
//                 SELECT [Source Code]
//                 FROM [Sales Quote Header]
//                 WHERE  [Sales Quote Header].[Source Code] = ${refSourceCodeFromSelect}
//     `;
//     // Thêm điều kiện bằng AccessData.CheckRange
//     sql += AccessData.CheckRange(" AND ", "[Sales Quote Header].[Responsibility Center]", res, 0);
//     sql += ')';
//     //console.log(sql);
//     return sql;
// };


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
    // Thêm điều kiện bằng AccessData.CheckRange
    // sql += ')';
   // //console.log(sql);  // Kiểm tra câu lệnh SQL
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
            AND [Totaling] = 0 ${AccessData.CheckRange(" AND ", "[Code]", location, 0)}
            
    `;

    // Thêm điều kiện bằng AccessData.CheckRange
    //sql += ')';
   // //console.log('sql location: ', sql);
    return sql;


    //    let sql;
    //    sql = `select * from [Sales Quote Header] where [Responsibility Center]= '${res}'`
    //    sql += AccessData.CheckRange(" AND ", "[Responsibility Center]", res, 0);
    //    sql += AccessData.CheckRange(" AND ", "[Location]", res, 0);

    //    //console.log('sql query',sql);
    //    return sql;
}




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

export let strSQLInvoiceType = `select Code, [Description] from DataIntLookup where type = 84 and YourReference = 'SOH002InvoiceType'`;

export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 82 and YourReference = 'SOHstatus'`;


//export let strSQLLoginID = `SELECT Code, [Description] from Currency`;

// ma cu

export let strSQLTotalling = `select [No_] Code, Name [Description] from [G_L Account]`;

export let strSQLDebitCredit = `select Code, [Description] from DataIntLookup where type = 37 and YourReference = 'debit_credit'`;

export let strSQLAssset = `select Code, Name [Description] from [G_L Account Balance]`;

export let strSQLProfit = `select Code, Name [Description] from [G_L Company Profit]`;
