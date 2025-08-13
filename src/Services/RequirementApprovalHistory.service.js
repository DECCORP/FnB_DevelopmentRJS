import AccessData from "../AccessData/AccessData";
import moment from "moment";

class ApprovalHistoryServices {
    static async getByRequirementDoc({ idsql, pwsql, requirementDocNo }) {
        let strSQL = `SELECT RAH.No, RAH.ProcessStepNo, RAH.Result, RAH.Note, RAH.[File], RAH.LastDateModified, RAH.LoginID, RAH.ApproverID, PS.Description
                    FROM RequirementApprovalHistory RAH
                    LEFT JOIN ProcessStepApprovalDetail PSA ON RAH.ProcessStepNo = PSA.Code 
                    LEFT JOIN ProcessStep PS ON PSA.ProcessStepNo = PS.No  
                    WHERE RAH.DocumentNo = N'${requirementDocNo}'`

        const response = await AccessData.GetDataTable(idsql, pwsql, strSQL);

        return response.value[0];
    }

    static async getSQLCreate({ idsql, pwsql, objData }) {
        let strcolin =
            "[No], [ProcessStepNo], [DocumentNo], [Round], [ApproverID], [Result], [Note], [File], [LastDateModified], [LoginID]";

        let H = await AccessData.GetListColumnTableDatabase(
            idsql,
            pwsql,
            "RequirementApprovalHistory",
            strcolin
        );

        if (H) {
            let strSql = H.value[0];

            strSql = strSql.replaceAll("_0No0_", objData.No);
            strSql = strSql.replaceAll("_0ProcessStepNo0_", objData.ProcessStepNo);
            strSql = strSql.replaceAll("_0DocumentNo0_", objData.DocumentNo);
            strSql = strSql.replaceAll("_0Round0_", objData.Round);
            strSql = strSql.replaceAll("_0ApproverID0_", objData.ApproverID);
            strSql = strSql.replaceAll("_0Result0_", objData.Result);
            strSql = strSql.replaceAll("_0Note0_", objData.Note);
            strSql = strSql.replaceAll("_0File0_", AccessData.IsDBNULL(objData.File, ""));
            strSql = strSql.replaceAll("_0LoginID0_", objData.LoginID);
            strSql = strSql.replaceAll(
                "_0LastDateModified0_",
                moment().format("yyyy-MM-DD HH:mm:ss")
            );

            return strSql
        }
        else return null;
    }
}

export default ApprovalHistoryServices