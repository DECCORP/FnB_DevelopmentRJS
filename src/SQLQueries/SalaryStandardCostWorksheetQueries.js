export let strSQLItemNo = `SELECT e.[No_] [Code],e.[Name] [Description] FROM [Item] e`;

export let strSQLType = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] =50 AND e.[YourReference] = 'salatype' ORDER BY e.[Code]`;

export let strSQLUnitofMeasure =`SELECT e.[Code],e.[Description] FROM [Unit of Measure] e ORDER BY e.[Code]`;

// export function strSQLResponsibilityCenter (pSourcCode) {
//     return `
//         SELECT e.[Code], e.[Name] [Description] 
//         FROM [Responsibility Center] e
//         WHERE e.[Source Code] = '${pSourcCode}'
//         ORDER BY e.[Code]
//     `;
// }

