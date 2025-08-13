export let strSQLSourceAccount =`SELECT e.[No_] [Code],e.[Name] [Description] FROM [G_L Account] e where e.[Blocked]=0 and e.[Account Type]=0 and e.[New Page]=0 ORDER BY e.[No_]` ;

export let strSQLDebitCredit = `SELECT e.[Code],e.[Description] FROM [DataIntLookup] e 
Where e.[Type] =13 AND e.[YourReference] = 'credit' ORDER BY e.[Code]`;

export let strSQLSourceCode = `SELECT e.[Code],e.[Description] FROM [Source Code] e ORDER BY e.[Code]`;

export function strSQLResponsibilityCenter (pSourcCode) {
    return `
        SELECT e.[Code], e.[Name] [Description] 
        FROM [Responsibility Center] e
        WHERE e.[Source Code] = '${pSourcCode}'
        ORDER BY e.[Code]
    `;
}

