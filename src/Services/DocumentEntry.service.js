import moment from "moment";
import AccessData from "../AccessData/AccessData";
import { strcolinDocumentEntry } from "../SQLQueries/DocumentEntryQueries";
import { strcolinDMeetingDE } from "../SQLQueries/DMeetingDocumentEntry";

export const getSQLInsertDE = async ({ idsql, pwsql, objData }) => {
    const listColumnDE = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "Document Entry",
        strcolinDocumentEntry
    );
    let strSqlDE;
    if (listColumnDE) {
        strSqlDE = listColumnDE.value[0];
        strSqlDE = strSqlDE.replaceAll("_0Entry No_0_", AccessData.IsDBNULL(objData.EntryNo, 0));
        strSqlDE = strSqlDE.replaceAll("_0Table ID0_", AccessData.IsDBNULL(objData.TableID, 0));
        strSqlDE = strSqlDE.replaceAll("_0Table Name0_", AccessData.IsDBNULL(objData.TableName, ""));
        strSqlDE = strSqlDE.replaceAll("_0Document Type0_", AccessData.IsDBNULL(objData.DocumentType, 0));
        strSqlDE = strSqlDE.replaceAll("_0Attach File0_", AccessData.IsDBNULL(objData.AttachFile, ""));
        strSqlDE = strSqlDE.replaceAll("_0Document No_0_", AccessData.IsDBNULL(objData.DocumentNo, ""));
        strSqlDE = strSqlDE.replaceAll(
            "_0Posting Date0_",
            moment().format("yyyy-MM-DD HH:mm:ss")
        );
        strSqlDE = strSqlDE.replaceAll("_0User ID0_", AccessData.IsDBNULL(objData.UserID, ""));
        strSqlDE = strSqlDE.replaceAll("_0Status0_", AccessData.IsDBNULL(objData.Status, 0));
        strSqlDE = strSqlDE.replaceAll("_0Line No_0_", AccessData.IsDBNULL(objData.LineNo, 0));
        strSqlDE = strSqlDE.replaceAll("_0Description0_", AccessData.IsDBNULL(objData.Description, ""));
        strSqlDE = strSqlDE.replaceAll("_0Login ID0_", AccessData.IsDBNULL(objData.LoginID, ""));
        strSqlDE = strSqlDE.replaceAll("_0Last User Modified0_", AccessData.IsDBNULL(objData.LastUserModified, ""));
        strSqlDE = strSqlDE.replaceAll("CONVERT(datetime,'_0Last Date Modified0_')", null);
        strSqlDE = strSqlDE.replaceAll("_0Category Code0_", AccessData.IsDBNULL(objData.CategoryCode, ""));
    }

    return strSqlDE;
}

export const getSQLInsertDMeetingDE = async (idsql, pwsql, tableName, fileName, docNo, UserID, LoginID) => {
    const listColumn = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "DMeetingDocumentEntry",
        strcolinDMeetingDE
    );

    let strSQL;
    if (listColumn) {
        strSQL = listColumn.value[0];

        strSQL = strSQL.replaceAll("_0EntryNo0_", 0);
        strSQL = strSQL.replaceAll("_0TableID0_", 0);
        strSQL = strSQL.replaceAll("_0TableName0_", tableName);
        strSQL = strSQL.replaceAll("_0DocumentType0_", 0);
        strSQL = strSQL.replaceAll("_0AttachFile0_", fileName);
        strSQL = strSQL.replaceAll("_0DocumentNo0_", docNo);
        strSQL = strSQL.replaceAll(
            "_0PostingDate0_",
            moment().format("yyyy-MM-DD HH:mm:ss")
        );
        strSQL = strSQL.replaceAll("_0UserID0_", UserID);
        strSQL = strSQL.replaceAll("_0Status0_", 0);
        strSQL = strSQL.replaceAll("_0LineNo0_", 0);
        strSQL = strSQL.replaceAll("_0Description0_", "");
        strSQL = strSQL.replaceAll("_0LoginID0_", LoginID || UserID);
        strSQL = strSQL.replaceAll("_0LastUserModified0_", "");
        strSQL = strSQL.replaceAll("_0CategoryCode0_", "");
        strSQL = strSQL.replaceAll("CONVERT(datetime,'_0LastDateModified0_')", null);
    }
    return strSQL;
}
export const getSqlDeleteDE = ({fileNames}) => {
    let strSqlDE = `delete from [Document Entry] where [Attach File] in (${fileNames})`;
    return strSqlDE;
}
export const checkFileExisted = async (idsql, pwsql, fileName) => {
    const result = await AccessData.GetDataTable(
        idsql,
        pwsql,
        `SELECT COUNT(*) fileCount FROM [Document Entry]
          WHERE [Attach File] = N'${fileName}'`
    );

    return result;
}