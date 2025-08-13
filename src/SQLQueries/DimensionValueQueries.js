export let strSQLDimensionValueType = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] =21 AND e.[YourReference] = 'dvtype' ORDER BY e.[Code]`;


export function strSQLTotalling (pDimensionCode) {
    return `
        SELECT e.[Code], e.[Name] [Description] 
        FROM [Dimension Value] e
        WHERE e.[Dimension Code] = '${pDimensionCode}'
        ORDER BY e.[Code]
    `;
}