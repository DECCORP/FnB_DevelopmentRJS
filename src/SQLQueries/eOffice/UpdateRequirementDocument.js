import moment from "moment";

export let sqlUpdateRD = (itemUpdate, userID) => {
    let sqlUpdate = `Update RequirementDocument
    Set [Title] = N'${itemUpdate.Title}', 
    [Description] = N'${itemUpdate.Description}', 
    [MainDocument] = N'${itemUpdate.MainDocument}',
    [LastUserModified] = '${userID}',
    [LastDateModified] = '${moment(new Date()).format('yyyy-MM-DD HH:mm:ss')}'
    Where RowID = ${itemUpdate.RowID}`;
    return sqlUpdate;
};