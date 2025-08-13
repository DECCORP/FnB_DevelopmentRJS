
export let strDocumentType = `select [Code], [Description] from [DataIntLookup] where [Type]=25 and [YourReference]='PurDocType'`;
export let strJournalTemplateName = `select [Code], [Description] from [DataIntLookup] where [Type]=92 and [YourReference]='ShippingAdvice'`;
export let strCurrencyCode = `select [Code] ,[Description] from [Currency]`;
export let strSourceCode = `select [Code] ,[Description] from [Source Code]`;
export let strResponsibilityCenter = `select [Code] ,[Name] [Description] from [Responsibility Center]`;

