import AccessData from "../AccessData/AccessData";

class RalatedEmployeeServices {
    static async getUserByDocumentNoAndRole({ idsql, pwsql, DocumentNo, Role }) {
        const sql = `SELECT UserID FROM RelatedEmployee WHERE DocumentNo = '${DocumentNo}' AND Role IN (${Role.join(',')})`;

        const response = await AccessData.GetDataTable(idsql, pwsql, sql);

        return response.value[0];
    }

    static getSqlCreateReviewer({ DocumentNo, UserID, LoginID, CurrentStep }) {
        return `MERGE RelatedEmployee AS target
                USING (VALUES ('${DocumentNo}', '${UserID}', 3)) AS source (DocumentNo, UserID, Role)
                ON target.DocumentNo = source.DocumentNo AND target.UserID = source.UserID
                WHEN MATCHED THEN 
                UPDATE SET target.Role = source.Role, target.Description = '${CurrentStep}'
                WHEN NOT MATCHED THEN
                INSERT (DocumentNo, UserID, [Role], PostingDate, LoginID, [Description])
                VALUES (source.DocumentNo, source.UserID, source.Role, GETDATE(), '${LoginID}', '${CurrentStep}');`
    }

    static async getSqlShareApprovers({ RequirementDocumentNo, shareApprovers, LoginID }) {
        let valueUpdate = [], valueReset = [];
        Array.from(shareApprovers).forEach(user => {
            valueUpdate.push(`('${RequirementDocumentNo}', '${user}', 2)`);
            valueReset.push(`('${user}')`);
        })

        let sqlUpdateOrInsert = "MERGE RelatedEmployee AS target";
        sqlUpdateOrInsert += ` USING (VALUES ${valueUpdate.join(",")}) AS source (DocumentNo, UserID, Role) ON target.DocumentNo = source.DocumentNo AND target.UserID = source.UserID`;
        sqlUpdateOrInsert += " WHEN MATCHED THEN UPDATE SET target.Role = source.Role";
        sqlUpdateOrInsert += ` WHEN NOT MATCHED THEN INSERT(DocumentNo, UserID, [Role], PostingDate, LoginID) VALUES(source.DocumentNo, source.UserID, source.Role, GETDATE(), '${LoginID}');`
        let sqlResetRole = ""
        sqlResetRole += "UPDATE RelatedEmployee SET Role = 0";
        sqlResetRole += " WHERE Role = 2";
        sqlResetRole += " AND DocumentNo = '" + RequirementDocumentNo + "'";
        sqlResetRole += ` AND NOT EXISTS(SELECT 1 FROM(VALUES ${valueReset.join(',')}) AS source (UserID) WHERE source.UserID = RelatedEmployee.UserID); `

        return sqlUpdateOrInsert + sqlResetRole;
    }

    static async getSqlShareApproversBKTT({ RequirementDocumentNo, shareApprovers, LoginID, shareApprovers2 }) {
        let valueUpdate = [], valueReset = [];
        let valueReset2 = [];

        Array.from(shareApprovers).forEach(user => {
            valueUpdate.push(`('${RequirementDocumentNo}', '${user}', 1)`);
            valueReset.push(`('${user}')`);
        })
        Array.from(shareApprovers2).forEach(user => {
            valueReset2.push(`('${user}')`);
        })
        let sqlUpdateOrInsert = "MERGE RelatedEmployee AS target";
        sqlUpdateOrInsert += ` USING (VALUES ${valueUpdate.join(",")}) AS source (DocumentNo, UserID, Role) ON target.DocumentNo = source.DocumentNo AND target.UserID = source.UserID`;
        sqlUpdateOrInsert += " WHEN MATCHED THEN UPDATE SET target.Role = source.Role";
        sqlUpdateOrInsert += ` WHEN NOT MATCHED THEN INSERT(DocumentNo, UserID, [Role], PostingDate, LoginID) VALUES(source.DocumentNo, source.UserID, source.Role, GETDATE(), '${LoginID}');`

        let sqlResetRole = ""
        sqlResetRole += " UPDATE RelatedEmployee SET Role = 2";
        sqlResetRole += " WHERE Role = 1";
        sqlResetRole += " AND DocumentNo = '" + RequirementDocumentNo + "'";
        sqlResetRole += ` AND EXISTS(SELECT 1 FROM(VALUES ${valueReset2.join(',')}) AS source (UserID) WHERE source.UserID = RelatedEmployee.UserID); `

        //console.log('KKKK'+sqlUpdateOrInsert + sqlResetRole);
        return sqlUpdateOrInsert + sqlResetRole;
    }

    static async removeUserShared({ idsql, pwsql, requirementDocNo, UserID }) {
        const strSql = `UPDATE RelatedEmployee SET Role = 0 WHERE DocumentNo = '${requirementDocNo}' AND UserID = '${UserID}';`


        const response = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (response.value[0].toString() !== 'success') {
            throw new Error(`Lỗi không thể cập nhật! ${response.value[0]}`)
        }

        return response
    }
}

export default RalatedEmployeeServices;