export let strSQLLocationAll = `select Code, [Name] [Description] from [DMeetingDepartment]`;

export let strSQLLocation = (startDate, EndDate,Code="") => {
    if(!Code)
    {
        return `select a.Code, a.[Name] [Description] from [DMeetingDepartment] a where [Blocked]!=1 AND a.Code  not in  (
            select [LocationCode] from [DMeeting] where [Status]!=100 and [Status]!=404 and '${startDate}'>=FORMAT([StartingDate], 'yyyy-MM-dd HH:mm') and FORMAT([EndingDate], 'yyyy-MM-dd HH:mm')>='${EndDate}'
        
        ) and a.[Blocked]=0 and [Actived]=1`;
    }
    else{
        return `select a.Code, a.[Name] [Description] from [DMeetingDepartment] a where [Blocked]!=1 AND a.Code  not in  (
            select [LocationCode] from [DMeeting] where [Status]!=100 and [Status]!=404 and '${startDate}'>=FORMAT([StartingDate], 'yyyy-MM-dd HH:mm') and FORMAT([EndingDate], 'yyyy-MM-dd HH:mm')>='${EndDate}'
        and [Code]!=N'${Code}'
        ) and a.[Blocked]=0 and [Actived]=1`;
    }
   
}
export let strSQLBlocked = `select Code, [Description] from DataIntLookup where type = 46 and YourReference = 'blocked' AND [Blocked]!=1`;
export let strSQLCheckCompleteVoting = (DocumentNo) => {
    return `select [Complete] from [DMeetingVote] where [DocumentNo]=N'${DocumentNo}' group by [Complete]
`;
}
export let strSQLDMeetType = `select Code, [Description] from DataIntLookup D 
where  D.YourReference = 'DMeetType' and D.[Type] = 68 AND [Blocked]!=1 `;

export let strSQLStatus = `select Code, [Description] from DataIntLookup where type = 72 and YourReference = 'meeting' AND [Blocked]!=1
`;

//DMeetingLine
export let strSQLPosition = `select Code, [Description] from DataIntLookup where type = 73 and YourReference = 'position' AND [Blocked]!=1
`;

export let strSQLOra = `select [OrganizationCode] [Code], [OrganizationName] [Description] from [Organization]
`;
export let strSQLOraLevel = `select [Code], [Description] from DataIntLookup where [YourReference] = 'OrganizationLevel' and [Type] = 70
`;

export let strSQLUserID = (docNo) => {
    return `select [User ID] [UserID], [User Setup].[Name] [Description], [Email], [Cell Phone] [PhoneNumber] ,
[MasterTable11] [QRCode], [OrganizationCode], [OrganizationLevel],e.[E-Mail] [eEmail],e.[Phone No_] [ePhoneNo]
from [User Setup] LEFT JOIN [Employee] e ON [User Setup].[Employee No_]=e.[No_]
WHERE [Active] = 1 and [User ID] not in (Select [UserID] from [DMeetingLine] where Code = '${docNo}')`
}
//)
export let strSQLHostCode = `select [User ID] [Code], [Name] [Description]
from [User Setup] WHERE [Active] != 104 `

export let strGetDepartmentStructureCode = (DMeetingCode) => {
    return `select StructureCode from [DMeetingDepartment] MD
    left join [DMeeting] M on M.LocationCode = MD.Code 
    where  MD.[Blocked]!=1 AND M.[Code] = N'${DMeetingCode}'`
}