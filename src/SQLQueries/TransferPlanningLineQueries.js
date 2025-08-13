import moment from "moment";

export const strSQLItemNo = "SELECT a.[No_] Code, a.[Name] Description FROM [Item] a WHERE a.[Blocked] = 0"

export let strSQLUnitofMeasure = (No) => {
    if (!No) return null;
    return `SELECT e.Code, e.Description FROM [Item Unit of Measure] e WHERE e.[Item No_] = '${No}'`
}

export const strSQLLocationCode = "SELECT Code, Name Description FROM Location"

export const strSQLServiceOrderNo = (itemNo) => {
    if (!itemNo) return null;
    return `SELECT v.[No_] Code, v.[Description] FROM (
        SELECT  cast(  ROW_NUMBER() OVER (ORDER BY l.[Item Code]) as int) AS RowID ,h.[Club No_],h.[Sales Type],
    h.No_,h.Description,h.[Starting Date],h.[Ending Date], l.[Item Code],h.[Responsibility Center]
    FROM     dbo.Campaign AS h LEFT OUTER JOIN
                      dbo.[Sales Line Discount] AS l ON h.No_ = l.[Sales Code]
    WHERE  (h.Block = 2) and h.[Ending Date]>= ${moment(new Date()).format("yyyy-MM-DD 23:59:59")} 
    GROUP BY h.No_, l.[Item Code],h.Description,h.[Starting Date],h.[Ending Date],h.[Sales Type],h.[Club No_],h.[Responsibility Center]
    ) v 
    WHERE  [Club No_] = 'B' AND [Item Code] = ${itemNo}`
}

export const strSQLDocType = "SELECT Code, Description FROM [DataIntLookup] WITH(Nolock) WHERE Type = 17 AND YourReference = 'type'"