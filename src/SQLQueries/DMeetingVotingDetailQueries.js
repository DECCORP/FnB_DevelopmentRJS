export let strSQLDMeetingVotingDetail = (UserId,docNo,Code,VotingCode) => `SELECT [Code],[DocumentNo] [Description]  FROM [DMeetingVotingDetail]
WHERE [UserID] = N'${UserId}' and [DocumentNo]=N'${docNo}' and [Code]=N'${Code}' and [VotingCode]=N'${VotingCode}'`

export let strSQLDocumentNo = `SELECT e.[Code], e.[Name] [Description] FROM [DMeeting] e WHERE e.[Status]=4`
export let strSQLVoters = `select [User ID] [Code], [Name] [Description] from [user setup]`

export let strSQLDMeetingVotingDetailMultiple = (UserId,docNo,Code) => `SELECT [Code],[DocumentNo] [Description]  FROM [DMeetingVotingDetail]
WHERE [UserID] = N'${UserId}' and [DocumentNo]=N'${docNo}' and [Code]=N'${Code}'`

export let strSQLCheckDMeetingVotingDetail = (docNo,Code) => `SELECT [Code],[DocumentNo] [Description]  FROM [DMeetingVotingDetail]
WHERE [DocumentNo]=N'${docNo}' and [Code]=N'${Code}'`

export let strSQLCheckInDMeetingVotingDetail = (docNo,Code,VotingCode) => `SELECT [Code],[DocumentNo] [Description]  FROM [DMeetingVotingDetail]
WHERE [DocumentNo]=N'${docNo}' and [Code]=N'${Code}' and [VotingCode]=N'${VotingCode}'`

export let strSQLCheckStatusDMeeting = (Code) => `select [Status] from [DMeeting] where [Code]=N'${Code}'`

export let strSQLSum = (docNo,Code) => `select count(*) [Sum] from [DMeetingVotingDetail]  WHERE [DocumentNo] = N'${docNo}' and  [Code]=N'${Code}'  GROUP by [DocumentNo],[Code] 
`


export let strSQLUserCheckIn = (UserId,Code) => {
    //let result = ({value:[]});
    let strSQL = " ";
    strSQL +=  `SELECT COALESCE((select  [CheckedIn] from [DMeetingLine] where [UserID]=N'${UserId}' and [Code]=N'${Code}'
), 0) AS CheckedIn`;
    return strSQL
  }



