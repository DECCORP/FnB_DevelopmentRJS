export let strSQLNo = `SELECT e.[No_] Code, e.[Name] Description 
FROM [Item] e 
WHERE Blocked = 0
ORDER BY e.[No_]`


export let strUOF = (no) => {
    let sql= `SELECT DISTINCT i.[Code],
    u.[Description],i.[Qty_ per Unit of Measure] [QtyperUnitofMeasure]
    FROM [Item Unit of Measure] i
    LEFT JOIN [Unit of Measure] u ON i.[Code]=u.[Code]
    where i.[Item No_] = '${no}';`
    return sql;
}


export let strVATBus = `SELECT [Code] Code, [Description] Description
FROM [VAT Business Posting Group]
ORDER BY Code`

export let strVATProd = `SELECT [Code] Code, [Description] Description
FROM [VAT Product Posting Group]
ORDER BY Code`

export let strPurCode = `SELECT [No_] Code, [Name] Description 
FROM [Vendor]
WHERE Blocked = 0 AND [No_] != ''
ORDER BY Code`




