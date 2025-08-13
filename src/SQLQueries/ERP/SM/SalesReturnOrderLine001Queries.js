
//import AccessData from "../../../AccessData/AccessData";
// export let strSQLAccount = `select Code, [Description] from DataIntLookup where type = 38 and YourReference = 'Glbactype'`;



export let strSQLNo = `select [No_] [Code], [Name] [Description] from [Item]
                        where [Blocked] = 0`;

export let strSQLUnitofMeasure = (No) => {

    let sql;
    sql = `
                            
                            SELECT DISTINCT [Item Unit of Measure].[Code],
                            [Item Unit of Measure].[Description]
                            FROM [Item Unit of Measure]
                            LEFT JOIN [Sales Order Line]
                            ON [Sales Order Line].[No_] = [Item Unit of Measure].[Item No_]
                            where [Item Unit of Measure].[Item No_] = '${No}';
                            `
    //console.log('strSQLUnitofMeasure: ', sql);
    return sql;
}

export let strSQLDocumentType = `select Code, [Description] from DataIntLookup where type = 80 and YourReference = 'Sales Quote'`;

export let strSQLLotNo = (No, Location) => {

    let sql;
    sql = `
                            SELECT DISTINCT [Item Lot Number].[Lot No_] as [Code],
                            [Item Lot Number].[Description]
                            FROM [Item Lot Number]
                            LEFT JOIN [Sales Return Order Line]
                            ON [Sales Return Order Line].[No_] = [Item Lot Number].[Item No_] 
                            AND [Sales Return Order Line].[Location Code] = [Item Lot Number].[Location Code]
                            where 
                            [Item Lot Number].[Expiration Date] > GETDATE() and
                            [Item Lot Number].[Item No_] = '${No}' and
                            [Item Lot Number].[Location Code] = '${Location}';
                            `
    //console.log('strSQLLotNo: ', sql);
    return sql;
}

export let strSQLVariantCode = `select [No_] [Code], [Name] [Description] from [Vendor]`;

export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 97 and YourReference = 'StatusSalesReturn'`;

export let strSQLVATBusPostingGroup = `select [Code], [Description] from [VAT Business Posting Group]`;

export let strSQLVATProdPostingGroup = `select [Code], [Description] from [VAT Product Posting Group]`;

export let strSQLWorkTypeCode = `select [Code], [Description] from [Work Type]`;

export let strSQLLocationCode =  `SELECT [Code], [Name] [Description] FROM [Location]`;
