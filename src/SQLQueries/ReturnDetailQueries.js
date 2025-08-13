export let strSQLNo = `SELECT [No_] Code, e.[Name] Description
FROM [InformationItem] e
ORDER BY e.[No_]`

// export let strSQLDVT = `SELECT [Code] Code, [Item No_] Description 
// FROM [Item Unit of Measure]
// ORDER BY Code`
export let strSQLDVT = (no) => {
    let sql;
    sql = `SELECT [Code] [Code], [Item No_] [Description] 
    FROM [Item Unit of Measure] WHERE [Item No_] = '${no}'`;
    return sql;
}
export let strSQLPCode = `SELECT [No_] Code, [Name] Description
FROM [Vendor]
ORDER BY Code`

export let strSQLVATProd = `SELECT [Code] Code, [Description] Description
FROM [VAT Product Posting Group]
ORDER BY Code`

export let strSQLVATBus = `SELECT [Code] Code, [Description] Description
FROM [VAT Business Posting Group]
ORDER BY Code`

export let strSQLLMH = `SELECT e.[Code], e.[Description]
FROM [DataIntLookup] e
WHERE e.[YourReference] = 'LMH' ORDER BY e.[RowID]`

export let strSQLLotNo = `SELECT e.[Item No_][Code], e.[Unit of Measure Code][Description]
FROM [Item Lot Number] e
ORDER By Code`

export let strSQLCrossNo_ = (jno) => {
    let sql;
    sql = `SELECT [No_] [Code], [Description] FROM [Purchase Invoice Line] WHERE [Document No_] = '${jno}'`;
    return sql;
}