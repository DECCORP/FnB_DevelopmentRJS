
export let strSQLItemCategory = `SELECT l.[Starting No_] [Code], l.[Description] FROM [No_ Series Line] l 
WHERE [Series Code] IN (SELECT TOP 1 [MaterialsProducts] FROM [Number Sequence]) and [Type] = 1
`;
