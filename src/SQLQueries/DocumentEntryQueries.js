import moment from "moment";

export let strcolinDocumentEntry =
    `[Entry No_],[Table ID],[Table Name],[Document Type],[Attach File],[Document No_],[Posting Date],[User ID],[Status],[Line No_],[Description],[RowID],[Login ID],[Last User Modified], [Last Date Modified],[Category Code]`;

export let strSqlDocumentEntry = ({ filename, userModify, docNo }) => {
let str = `UPDATE [Document Entry] SET 
  [Attach File] = N'${filename}',
  [Last User Modified] = '${userModify}',
  [Last Date Modified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}'
WHERE [Document No_] = '${docNo}'`;


    return str;
}

export let strSqlEOfficeDocEntry = ({ filename, userModify, docNo }) => {
let str = `UPDATE [EOfficeDocumentEntry] SET 
  [AttachFile] = N'${filename}',
  [LastUserModified] = '${userModify}',
  [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}'
WHERE [DocumentNo] = '${docNo}'`;


    return str;
}