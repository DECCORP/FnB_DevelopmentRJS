export function strSQLDocEnUserID(DMeetingCode) {
    return `SELECT a.[UserID] Code, b.Name Description FROM [DMeetingLine] a LEFT JOIN [User Setup] b ON a.UserID = b.[User ID] WHERE a.Code = '${DMeetingCode}' `
}

export const strSQLCategoryCode = "SELECT Code, Name Description FROM [Document Category]"

export let strcolinDMeetingDE = "[EntryNo],[TableID],[TableName],[DocumentType],[AttachFile],[DocumentNo],[PostingDate],[UserID],[Status],[LineNo],[Description],[RowID],[LoginID],[LastUserModified], [LastDateModified],[CategoryCode]";