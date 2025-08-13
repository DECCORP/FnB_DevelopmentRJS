import AccessData from "../AccessData/AccessData";
export let strSQLAccountType = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] =20 AND e.[YourReference] = 'actype' ORDER BY e.[Code]`;

export let strSQLSourceCode = ""
strSQLSourceCode += " SELECT e.[Code],e.[Description] FROM [Source Code] e ";
strSQLSourceCode += " ORDER BY e.[Code] ";

export function strSQLResponsibilityCenter (pSourcCode) {
    return `
        SELECT e.[Code], e.[Name] [Description] 
        FROM [Responsibility Center] e
        WHERE e.[Source Code] = '${pSourcCode}'
        ORDER BY e.[Code]
    `;
}
export function strSQLTotaling (pSourcCode) {
    return `
        SELECT e.[Code], e.[Name] [Description] 
        FROM [Department] e
        WHERE e.[Source Code] = '${pSourcCode}'
        ORDER BY e.[Code]
    `;
}
export function strSQLWorkShopCode (FFRespon,FFSourceCode) {
    let str =`SELECT a.[Code], a.[Name] [Description] FROM [Work shop] a 
    ${AccessData.CheckRange(" Where ", "a.[Responsibility Center]", FFRespon, 0)}
    ${AccessData.CheckRange(" AND ", "a.[Source Code]", FFSourceCode, 0)}`

    return str;
}




