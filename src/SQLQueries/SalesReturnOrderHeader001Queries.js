import moment from "moment";
import AccessData from "../AccessData/AccessData";

export let strSQLNo = (ResponsibilityCenter) => {
    return `SELECT e.[Series Code], e.Code, e.[Starting No_], e.[Ending No_], e.[Warning No_], e.[Increment-by No_], e.[Last No_ Used], e.[Proposal No_], e.[Open], e.[Last Date Used], e.[Location Code] LocationCode, e.[Responsibility Center] ResponsibilityCenter, e.Description, e.[Source Code] SourceCode
    FROM [No_ Series Line] e 
    WHERE e.[Series Code] = (Select top 1 SalesOrder  from [Number Sequence]) AND e.[Open] = 0 ${AccessData.CheckRangeArr(" AND ", "e.[Responsibility Center]", ResponsibilityCenter.split("|"), 0)}  AND e.Type = 0`
}

export let strSQLSelltoCustomerNo = `SELECT e.[Reminder Terms Code] ReminderTermsCode, e.[No_] Code, e.Name Description, e.Address, e.[Phone No_], e.City, e.[Search Name], e.[Currency Code] CurrencyCode 
FROM [Customer] e 
WHERE e.[Blocked] = 0 AND e.[No_] != 0 AND e.[Customer Price Group] = 'GIABUON' AND e.[Status] = 1`

export let strSQLBilltoCustomerNo = `SELECT e.[Reminder Terms Code] ReminderTermsCode, e.[No_] Code, e.Name Description, e.Address, e.[Phone No_], e.City, e.[Search Name] FROM [Customer] e WHERE e.[Blocked] = 0 AND e.[No_] != '' AND e.[Status] = 1 AND e.[Customer Price Group] = 'GIABUON'`

export let strSQLCurrencyCode = `SELECT e.[Code], e.[Description], e.[Last Date Modified], e.[Last Date Adjusted], e.[Unrealized Gains Acc_], e.[Realized Gains Acc_] FROM [Currency] e`

export let strSQLShiptoPostCode = `SELECT  cast(ROW_NUMBER() OVER (ORDER BY h.No_) as int) AS RowID ,h.[Club No_],h.[Sales Type],h.No_ Code,h.Description,h.[Starting Date],h.[Ending Date]
FROM     dbo.Campaign AS h 

             
WHERE  h.Block = 2 and h.[Ending Date]>= ${moment(new Date()).format("yyyy-MM-DD 23:59:59")} and h.[Club No_]='A' and [Campaign Type]=0
GROUP BY h.No_,h.Description,h.[Starting Date],h.[Ending Date],h.[Sales Type],h.[Club No_]`

export let strSQLApplytoDocType = `Select e.[Code], e.[Description] from [DataIntLookup] e where e.[YourReference]='SROH' and e.[Blocked] = 0`;

export let strSQLApplytoDocNo = `Select a.[No_] No, a.[External Document No_] ExternalDocumentNo,a.[Your Reference] YourReference, a.[Sell-to Customer No_] SelltoCustomerNo,
e.[Reminder Terms Code] ReminderTermsCode, e.[No_] Code, e.Name Description, e.Address, e.[Phone No_], e.City, e.[Search Name], e.[Currency Code] CurrencyCode,
a.[Bill-to Customer No_] BilltoCustomerNo,
a.[Bill-to Name] BilltoName,
a.[Bill-to Address] BilltoAddress,
a.[VAT Registration No_] VATRegistrationNo
From [Sales Invoice Header] a
Left join [Customer] e On a.[Sell-to Customer No_] = e.[No_]
WHERE e.[Blocked] = 0 AND e.[No_] != 0 AND e.[Customer Price Group] = 'GIABUON' AND e.[Status] = 1`

export let strSQLLocationCode = (ResponsibilityCenter, Location) => {
    if (!ResponsibilityCenter) return null;
    return `SELECT e.Code, e.Name Description, e.[Source Code], e.Address, e.City, e.[Phone No_]
    FROM Location e
    WHERE e.[Responsibility Center] = ${ResponsibilityCenter}
    ${AccessData.CheckRangeArr(" AND ", "e.[Code]", Location.split("|"), 0)} 
    AND e.Totaling = 0`
}

export let strSQLSalespersonCode = `SELECT e.Code, e.Name Description
FROM Salesperson_Purchaser e`

export let strSQLSourceCode = (SourceCode) => {
    if (!SourceCode) return null;
    return `SELECT e.Code, e.Description
    FROM [Source Code] e
    WHERE ${AccessData.CheckRangeArr("", "e.Code", SourceCode.split("|"), 0)}`
}

export let strSQLResponsibilityCenter = (ResponsibilityCenter, SourceCode) => {
    if (!ResponsibilityCenter || !SourceCode) return null;
    return `SELECT e.Code, e.Name Description
    FROM [Responsibility Center] e
    WHERE ${AccessData.CheckRangeArr("", "e.[Code]", ResponsibilityCenter.split("|"), 0)}
    AND e.[Source Code] = ${SourceCode}`
}

export let strSQLEmployeeNo = (UserId) => `SELECT [Employee No_] EmployeeNo FROM [User Setup]
WHERE [User ID] = '${UserId}'`
