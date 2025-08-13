const moment = require("moment");
const { strcolinDMeetingDE } = require("../SQLQueries/DMeetingDocumentEntry");
const { default: AccessData } = require("../AccessData/AccessData");

class EOfficeDocumentEntryServices {
    static async getAll({ idsql, pwsql, DocumentNo }) {
        let strSQL = " ";
        strSQL +=
            " SELECT a.RowID, a.[AttachFile], a.[DocumentNo], a.[PostingDate], a.[UserID], a.[Description], a.[CategoryCode], a.[LastDateModified], a.[LastUserModified], a.[LoginID], DC.Name CategoryName";
        // strSQL += ` (SELECT DIL.[Description] StatusDesc FROM DMeeting DM LEFT JOIN DataIntLookup DIL ON DM.[Status] = DIL.[Code] and DIL.[Type] = 72 AND DIL.[YourReference] = 'meeting' WHERE DM.Code = '${docDMeeting}') StatusDesc, `;
        // strSQL += ` (SELECT DIL.[Code] StatusDesc FROM DMeeting DM LEFT JOIN DataIntLookup DIL ON DM.[Status] = DIL.[Code] and DIL.[Type] = 72 AND DIL.[YourReference] = 'meeting' WHERE DM.Code = '${docDMeeting}') Status`;
        strSQL += " FROM [EOfficeDocumentEntry] a WITH(Nolock)";
        // strSQL +=
        //     " LEFT JOIN [DataIntLookup] b ON a.[Status] = b.[Code] and b.[Type] = 72 AND b.[YourReference] = 'meeting'";
        strSQL += " LEFT JOIN [Document Category] DC ON a.[CategoryCode] = DC.Code";
        // strSQL += ` LEFT JOIN [DMeetingDocumentEntryGrand] DEG ON a.RowID = DEG.RowID AND DEG.UserList = '${UserID}'`;
        strSQL += " WHERE a.[DocumentNo] = N'" + DocumentNo + "'";
        strSQL += " AND a.[DocumentType] != 1";
        strSQL += " ORDER BY a.[RowID]";

        // return await AccessData.GetDataTable(idsql, pwsql, strSQL);
        return await AccessData.GetDataTable(idsql, pwsql, strSQL);
    }

    static async getSQLInsert({ idsql, pwsql, objData }) {
        const listColumn = await AccessData.GetListColumnTableDatabase(
            idsql,
            pwsql,
            "EOfficeDocumentEntry",
            strcolinDMeetingDE
        );

        let strSQL;
        if (listColumn) {
            strSQL = listColumn.value[0];

            strSQL = strSQL.replaceAll("_0EntryNo0_", AccessData.IsDBNULL(objData.EntryNo, 0));
            strSQL = strSQL.replaceAll("_0TableID0_", AccessData.IsDBNULL(objData.TableID, 0));
            strSQL = strSQL.replaceAll("_0TableName0_", AccessData.IsDBNULL(objData.TableName, ""));
            strSQL = strSQL.replaceAll("_0DocumentType0_", AccessData.IsDBNULL(objData.DocumentType, 0));
            strSQL = strSQL.replaceAll("_0AttachFile0_", AccessData.IsDBNULL(objData.AttachFile, ""));
            strSQL = strSQL.replaceAll("_0DocumentNo0_", AccessData.IsDBNULL(objData.DocumentNo, ""));
            strSQL = strSQL.replaceAll(
                "_0PostingDate0_",
                moment().format("yyyy-MM-DD HH:mm:ss")
            );
            strSQL = strSQL.replaceAll("_0UserID0_", AccessData.IsDBNULL(objData.UserID, ""));
            strSQL = strSQL.replaceAll("_0Status0_", AccessData.IsDBNULL(objData.Status, 0));
            strSQL = strSQL.replaceAll("_0LineNo0_", AccessData.IsDBNULL(objData.LineNo, 0));
            strSQL = strSQL.replaceAll("_0Description0_", AccessData.IsDBNULL(objData.Description, ""));
            strSQL = strSQL.replaceAll("_0LoginID0_", AccessData.IsDBNULL(objData.LoginID, ""));
            strSQL = strSQL.replaceAll("_0LastUserModified0_", AccessData.IsDBNULL(objData.LastUserModified, ""));
            strSQL = strSQL.replaceAll("CONVERT(datetime,'_0LastDateModified0_')", null);
            strSQL = strSQL.replaceAll("_0CategoryCode0_", AccessData.IsDBNULL(objData.CategoryCode, ""));
        }

        return strSQL;
    }

    static async getSqlDelete({ fileNames,DocumentNo }) {
        let strSqlDE = `delete from [EOfficeDocumentEntry] where [AttachFile] in (${fileNames}) and [DocumentNo]=N'${DocumentNo}'`;
        return strSqlDE;
    }
}

export default EOfficeDocumentEntryServices