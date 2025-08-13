export let strSQLVendor = `select [No_] [Code], [Name] [Description] from [Vendor] where Blocked = 0
`;

export let strSQLPaymentTerm = `select [Code], [Description] from [Payment Term]
`;

export let strSQLCurrency = `select [Code], [Description] from [Currency]`;

export let strSQLStatus = `select [Code], [Description] from [DataIntLookup] where [Type] = 0 and YourReference = 'trd'`;