import AccessData from "../AccessData/AccessData"

export let strSQLBFVN = `SELECT e.[No_] Code, e.[Name] Description 
FROM [Vendor] e 
WHERE e.[No_] != ''
ORDER BY e.[No_]`

export let strLocationCode = `SELECT e.Code, e.[Name] Description
FROM [Location] e
ORDER BY e.Code`

export let strJobNo = `SELECT e.[No_] Code, e.Description
FROM [Project] e
ORDER BY e.[No_]`

export let strShipCode = `SELECT Code, Description
FROM [Shipment Method]
ORDER BY Code`

export let strTransMethodCode = `SELECT Code, Description
FROM [Transport Method]
ORDER BY Code`

export let strPayMethodCode = `SELECT Code, Description
FROM [Payment Method]
ORDER BY Code`

export let strPayTermCode = `SELECT Code, Description
FROM [Payment Term]
ORDER BY Code`

export let strCurrCode = `SELECT Code, Description
FROM [Currency]
ORDER BY Code`

export let strPurchaserCode = `SELECT Code, e.[Name] Description
FROM [Salesperson_Purchaser] e
ORDER BY Code`

export let strSourceCode = (src) => {
    let sql;
    sql = `SELECT Code, Description FROM [Source Code] ${AccessData.CheckRange(" WHERE ", "[Code]", src, 0)}`
    return sql;
}

// export let strReCenter = `SELECT Code, e.[Name] Description
// FROM [Responsibility Center] e
// ORDER BY Code`

export let strReasonCode = `SELECT Code, Description
FROM [Reason Code]
ORDER BY Code`

export let strReCenter = (src, res) => {
let sql = `SELECT e.Code, e.[Name] Description 
           FROM [Responsibility Center] e
           ${AccessData.CheckRange(" WHERE ", "e.[Code]", res, 0)}
           AND e.[Source Code] = '${src}'`;

    return sql;
}

export let strPaytoVendorNo = `SELECT e.[No_] Code, e.[Name] Description 
FROM [Vendor] e 
WHERE e.[No_] != ''
ORDER BY e.[No_]`

export let strReceive = ` SELECT e.[Code], e.[Description]
FROM [DataIntLookup] e
WHERE YourReference = 'Receive'
ORDER BY e.[Code]`