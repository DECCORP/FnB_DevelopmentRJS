import moment from "moment";

export let strSQLNo = `SELECT e.[No_] Code, e.Name Description
FROM [Item] e WHERE e.Blocked = 0`

export let strSQLUnitofMeasure = (No) => {
    if (!No) return null;
    return `SELECT e.Code, e.Description FROM [Item Unit of Measure] e WHERE e.[Item No_] = '${No}'`
}

export let strSQLVariantCode = `SELECT e.[No_] Code, e.Name Description FROM [Vendor] e WHERE e.blocked = 0`

export let strSQLVATBusPostingGroup = `SELECT Code, Description FROM [VAT Business Posting Group] ORDER BY Code`

export let strSQLVATProPostingGroup = `SELECT Code, Description FROM [VAT Product Posting Group] ORDER BY Code`

export let strSQLWorkTypeCode = `SELECT Code, Description FROM [Work Type] ORDER BY Code`


export let strSQLDocType = `select a.Code, a.Description from [DataIntLookup] a where a.Type = 15 and a.YourReference = 'soleh'`

export let strSQLViewSalesLineCampaign = (No, ResponsibilityCenter) => {
    if (!No) return null;
    return `SELECT v.[No_] Code, v.Description FROM (
        SELECT  cast(  ROW_NUMBER() OVER (ORDER BY l.[Item Code]) as int) AS RowID ,h.[Club No_],h.[Sales Type],
    h.No_,h.Description,h.[Starting Date],h.[Ending Date], l.[Item Code],h.[Responsibility Center]
    FROM     dbo.Campaign AS h LEFT OUTER JOIN
                      dbo.[Sales Line Discount] AS l ON h.No_ = l.[Sales Code]
    WHERE  (h.Block = 2) and h.[Ending Date]>= ${moment(new Date()).format("yyyy-MM-DD 23:59:59")} 
    GROUP BY h.No_, l.[Item Code],h.Description,h.[Starting Date],h.[Ending Date],h.[Sales Type],h.[Club No_],h.[Responsibility Center]
    ) v
    WHERE v.[Item Code] = ${No} AND v.[Club No_] = 'B' AND v.[Sales Type] = 0 AND ( v.[Responsibility Center] = ${ResponsibilityCenter} OR v.[Responsibility Center] = '')`
}

export let strSQLStatus = `SELECT e.[Code], e.[Description] FROM [DataIntLookup] e 
Where e.[Type] = 0 AND e.[YourReference] = 'soleh'
ORDER BY e.[Code]`