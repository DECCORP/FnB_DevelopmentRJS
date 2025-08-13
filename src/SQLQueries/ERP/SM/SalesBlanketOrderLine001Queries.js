
//import AccessData from "../../../AccessData/AccessData";
// export let strSQLAccount = `select Code, [Description] from DataIntLookup where type = 38 and YourReference = 'Glbactype'`;



export let strSQLNo = `select [No_] [Code], [Name] [Description] from [Item]`;

export let strSQLUnitofMeasure = (No) => {

    let sql;
    sql = `
    
    SELECT DISTINCT [Item Unit of Measure].[Code],
    [Item Unit of Measure].[Description]
    FROM [Item Unit of Measure]
    LEFT JOIN [Customer Item By Project]
    ON [Customer Item By Project].[Item No_] = [Item Unit of Measure].[Item No_]
    where [Item Unit of Measure].[Item No_] = '${No}';
    `
   //console.log('strSQLUnitofMeasure: ', sql);
    return sql;
}

export let strSQLPurchasingCode = `select [No_] [Code], [Name] [Description] from Vendor where [Blocked] = 0`;


export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 97 and YourReference = 'SalesBlkOrderStatus'`;


export let strSQLDocumentType = `select Code, [Description] from DataIntLookup where type = 88 and YourReference = 'SOPHDocumentType'`;



export let strSQLVATBusPostingGroup = `select [Code], [Description] from [VAT Business Posting Group]`;

export let strSQLVATProdPostingGroup = `select [Code], [Description] from [VAT Product Posting Group]`;
