import moment from "moment";
import AccessData from "../AccessData/AccessData";

class ProcessStepApprovalDetail {
    static async getByRequirementDocumentNo({ idsql, pwsql, RequirementDocumentNo }) {
        if (RequirementDocumentNo) {
            let strSQL = `select RowID,
                            Code,
                            ProcessStepNo,
                            RequirementDocumentNo,
                            ProcessStepTypeNo,
                            ApproverID,
                            ExpirationDate,
                            PostingDate,
                            LastDateModified,
                            LastUserModified,
                            LoginID 
                            from ProcessStepApprovalDetail 
                            where RequirementDocumentNo = N'${RequirementDocumentNo}'`;
            // strSQL += "SELECT a.RowID, a.No , a.RequirementTypeNo, c.Name RequirementTypeDesc, a.Status , b.Description StatusDesc, a.RequesterID ,a.LastDateModified ,a.LastUserModified ,a.LoginID ,a.PostingDate ,a.DocumentDate ,a.Title ,a.Description ,a.MainDocument ,a.RoundNumber ,a.ApprovedDate ,a.RelatedRequirementDocuments";
            // strSQL += " FROM RequirementDocument a";
            // strSQL += " LEFT JOIN RequirementType c ON a.RequirementTypeNo = c.No AND c.Actived = 1";
            // strSQL += " LEFT JOIN DataIntLookup b ON a.Status = b.Code AND b.Type = 74 AND b.YourReference='eOfficeStatus'";
            // strSQL += " WHERE a.RequirementTypeNo = '" + RequirementDocumentNo + "'";
            const data = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            return data.value[0];
        }
        else throw new Error("Sai mã phiếu yêu cầu");
    }
    static async getSqlSaveApprovalProcess({ idsql, pwsql, processStep, RequirementDocumentNo, userID }) {
        //Check data
        let strSQLSave = "";
        let firstCode = "";
        let data = await this.getByRequirementDocumentNo({ idsql, pwsql, RequirementDocumentNo });
        if (data.length > 0) {
            if (data[0].RequirementDocumentNo === RequirementDocumentNo) {
                // firstCode = processStep[0].No;
                firstCode = data[0].Code;
                // console.log(processStep[0].No);
                for (let i = 0; i < processStep.length; i++) {
                    strSQLSave += `UPDATE ProcessStepApprovalDetail SET 
                ApproverID = '${processStep[i].ApproverID}', 
                ExpirationDate = '${moment(processStep[i].ExpirationDate).format("YYYY-MM-DD HH:mm:ss")}', 
                ProcessStepTypeNo = '${processStep[i].ProcessStepTypeNo.join(',')}', 
                LastDateModified = GETDATE(),
                    LastUserModified = '${userID}' 
                WHERE RowID = '${processStep[i].RowID}'; `
                }
            }
        }
        else {
            let strcolin =
                `[Code],
                    [ProcessStepNo],
                    [RequirementDocumentNo],
                    [ProcessStepTypeNo],
                    [ApproverID],
                    [ExpirationDate],
                    [PostingDate],
                    [LastDateModified],
                    [LastUserModified],
                    [LoginID]`;
            let H = await AccessData.GetListColumnTableDatabase(
                idsql,
                pwsql,
                "ProcessStepApprovalDetail",
                strcolin
            );
            if (H) {
                for (let i = 0; i < processStep.length; i++) {
                    const Code = await AccessData.GenerateOrderNo(
                        idsql,
                        pwsql,
                        "PSAD",
                        ``
                    );
                    let strSql = H.value[0];
                    // console.log("A",Code);
                    if (i === 0) firstCode = Code;
                    // console.log("B",firstCode);
                    strSql = strSql.replaceAll("_0Code0_", Code);
                    strSql = strSql.replaceAll("_0ProcessStepNo0_", processStep[i].No);
                    strSql = strSql.replaceAll("_0RequirementDocumentNo0_", RequirementDocumentNo);
                    strSql = strSql.replaceAll("_0ProcessStepTypeNo0_", processStep[i].ProcessStepTypeNo.join(','));
                    strSql = strSql.replaceAll("_0ApproverID0_", processStep[i].ApproverID);
                    strSql = strSql.replaceAll("_0ExpirationDate0_", moment(processStep[i].ExpirationDate).format("yyyy-MM-DD HH:mm:ss"));
                    strSql = strSql.replaceAll(
                        "_0PostingDate0_",
                        moment().format("yyyy-MM-DD HH:mm:ss")
                    );
                    strSql = strSql.replaceAll(
                        "_0LastDateModified0_",
                        moment().format("yyyy-MM-DD HH:mm:ss")
                    );
                    strSql = strSql.replaceAll(
                        "_0LastUserModified0_",
                        userID
                    );
                    strSql = strSql.replaceAll(
                        "_0LoginID0_",
                        processStep[i].LoginID
                    );
                    strSQLSave += strSql + ";";
                }
            }
        }
        // else throw new Error("Không tìm thấy phiếu yêu cầu");
        return { strSQLSave, firstCode };
    }
    // static async getSqlUpdateStatus({idsql,pwsql, requirementDocumentNo, status, userID}) {
    //     let strSql = `UPDATE RequirementDocument SET Status = ${ status }, LastDateModified = '${moment().format("yyyy-MM-DD HH:mm:ss")}', LastUserModified = '${userID}' WHERE RequirementTypeNo = '${requirementDocumentNo}'`;
    //     return await AccessData.SetDatabase(idsql, pwsql, strSql);
    // }


    static async getNextStep({ idsql, pwsql, requirementDocNo, currentStep }) {
        let strSQL = `SELECT Top 1 PSA.*
                    FROM ProcessStepApprovalDetail PSA
                    LEFT JOIN ProcessStep PS ON  PSA.ProcessStepNo = PS.No
                    WHERE PSA.RequirementDocumentNo = N'${requirementDocNo}' AND OrderNumber > (SELECT OrderNumber FROM ProcessStep PS
                                    LEFT JOIN ProcessStepApprovalDetail PSA ON  PSA.ProcessStepNo = PS.No
                                    WHERE PSA.Code = '${currentStep}')
                    ORDER BY OrderNumber`

        const response = await AccessData.GetDataTable(idsql, pwsql, strSQL);

        if (response.value[0].length === 0) {
            return {}
        }
        return response.value[0][0];
    }

    static async getCurrentStep({ idsql, pwsql, requirementDocNo, currentStepCode }) {
        let strSQL = `SELECT PSA.*
                    FROM ProcessStepApprovalDetail PSA
                    WHERE PSA.RequirementDocumentNo = '${requirementDocNo}' AND PSA.Code = '${currentStepCode}'`;

        const response = await AccessData.GetDataTable(idsql, pwsql, strSQL);

        if (response.value[0].length === 0)
            throw new Error('Could not find current step');
        return response.value[0][0];
    }
}

export default ProcessStepApprovalDetail;