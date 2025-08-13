export let strSQLCountryCode = `SELECT e.[Code],e.[Name] [Description] FROM [Country] e 
ORDER BY e.[Code]`;

export function strSQLCity (pCountryCode) {
    return `
        SELECT e.[City] [Code], e.[Search City] [Description] 
        FROM [Post Code] e
        WHERE e.[Country Code] = '${pCountryCode}'
        ORDER BY e.[City]
    `;
}