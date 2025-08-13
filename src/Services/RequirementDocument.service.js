import moment from "moment";
import AccessData from "../AccessData/AccessData";
import ProcessStepServices from "./ProcessStep.service";
import ProcessStepApprovalDetail from "./ProcessStepApprovalDetail.service";

export default class RequirementDocumentService {
    static async getAllByTypeNo({ idsql, pwsql, typeNo }) {
        let strSQL = " ";
        strSQL += "SELECT a.RowID, a.No , a.RequirementTypeNo, c.Name RequirementTypeDesc, a.Status , b.Description StatusDesc, a.RequesterID ,a.LastDateModified ,a.LastUserModified ,a.LoginID ,a.PostingDate ,a.DocumentDate ,a.Title ,a.Description ,a.MainDocument ,a.RoundNumber ,a.ApprovedDate ,a.RelatedRequirementDocuments";
        strSQL += " FROM RequirementDocument a";
        strSQL += " LEFT JOIN RequirementType c ON a.RequirementTypeNo = c.No";
        strSQL += " LEFT JOIN DataIntLookup b ON a.Status = b.Code AND b.Type = 74 AND b.YourReference='eOfficeStatus'";
        strSQL += " WHERE a.RequirementTypeNo = '" + typeNo + "' AND c.Actived = 1";

        return await AccessData.GetDataTable(idsql, pwsql, strSQL);
    }

    static async getAllByTypeNoAndUser({ idsql, pwsql, typeNo, userId }) {
        let strSQL = " ";
        strSQL += "SELECT DISTINCT a.RowID, a.No , a.RequirementTypeNo, c.Name RequirementTypeDesc, a.Status , b.Description StatusDesc, a.RequesterID ,a.LastDateModified ,a.LastUserModified ,a.LoginID ,a.PostingDate ,a.DocumentDate ,a.Title ,a.Description ,a.MainDocument ,a.RoundNumber ,a.ApprovedDate ,a.RelatedRequirementDocuments, a.CurrentStep, a.SendToLeader";
        strSQL += " FROM RequirementDocument a";
        strSQL += " LEFT JOIN RequirementType c ON a.RequirementTypeNo = c.No";
        strSQL += " LEFT JOIN DataIntLookup b ON a.Status = b.Code AND b.Type = 74 AND b.YourReference='eOfficeStatus'";
        strSQL += " LEFT JOIN ProcessStepApprovalDetail d ON a.No = d.RequirementDocumentNo";
        strSQL += " WHERE a.RequirementTypeNo = '" + typeNo + "' AND c.Actived = 1";
        strSQL += " AND (a.LoginID = '" + userId + "' OR d.ApproverId = '" + userId + "')";

        return await AccessData.GetDataTable(idsql, pwsql, strSQL);
    }
    static async getAllByTypeNoAndUserAndFilter({ idsql, pwsql, typeNo, userId, filters }) {
        let strSQL = " ";
        strSQL += " select a.[Name] [RequirementTypeDesc] ,b.[Description] [bStatus],c.[RowID],c.[No],c.[RequirementTypeNo],c.[Status],c.[RequesterID],c.[LastDateModified],c.[LastUserModified],c.[LoginID],c.[PostingDate],c.[DocumentDate],c.[Title],c.[Description],c.[MainDocument],c.[RoundNumber],c.[ApprovedDate],c.[RelatedRequirementDocuments],c.[CurrentStep]";
        strSQL += " From [RequirementDocument] c";
        strSQL += " LEFT JOIN DataIntLookup b ON c.Status = b.Code AND b.Type = 74 AND b.YourReference='eOfficeStatus'";
        strSQL += " LEFT JOIN RequirementType a ON a.No = c.RequirementTypeNo";
        if (parseInt(filters.FFStatus2) === 0) {
            strSQL += " LEFT JOIN [ProcessStepApprovalDetail] d on d.RequirementDocumentNo=c.No AND c.[CurrentStep]=d.[Code]";
        }
        else {
            strSQL += " LEFT JOIN [ProcessStepApprovalDetail] d on d.RequirementDocumentNo=c.No";
        }
        if (filters.FFShare === 0) {
            strSQL += " Where (c.[RequirementTypeNo]='" + typeNo + "' and c.[LoginID]='" + userId + "'";
            strSQL += " or c.[No] in (select f.[DocumentNo] from [RelatedEmployee] f join [RequirementDocument] g on f.[DocumentNo]=g.[No] where g.[RequirementTypeNo]='" + typeNo + "' and f.[Role]>0 and f.[UserID]='" + userId + "' and g.[Status]>0)) "
        }
        else if (filters.FFShare === 1) {
            strSQL += " Where (c.[RequirementTypeNo]='" + typeNo + "' and c.[LoginID]='" + userId + "')";
        }
        else {
            strSQL += " Where c.[No] in (select f.[DocumentNo] from [RelatedEmployee] f join [RequirementDocument] g on f.[DocumentNo]=g.[No] where g.[RequirementTypeNo]='" + typeNo + "' and f.[Role]>0 and f.[UserID]='" + userId + "' and g.[Status]>0) "
        }
        if (parseInt(filters.FFStatus2) === 1) {
            strSQL += ` and d.[ApproverID]='${userId}' AND '${moment(new Date()).format('yyyy-MM-DD 23:59:59')}'> d.[ExpirationDate]`;
        }
        else if (parseInt(filters.FFStatus2) === 2) {
            strSQL += ` and d.[ApproverID]='${userId}' AND '${moment(new Date()).format('yyyy-MM-DD HH:mm')}'= FORMAT(d.[ExpirationDate], 'yyyy-MM-dd HH:mm')`;
        }
        else if (parseInt(filters.FFStatus2) === 3) {
            strSQL += `and d.[ApproverID]='${userId}' AND d.[ExpirationDate] > '${moment(new Date()).format('yyyy-MM-DD 0:0')}'`;
        }
        strSQL += " and a.Actived=1  AND c.[PostingDate] >= '" + moment(filters.FFFromDate).format("yyyy-MM-DD 0:0:0") + "' AND '" + moment(filters.FFToDate).format("yyyy-MM-DD 23:59:59") + "'  >= c.[PostingDate] ";
        if (filters.FFRequesterId) {
            strSQL += " AND c.[RequesterID] = N'" + filters.FFRequesterId.toUpperCase() + "'";
        }
        if (filters.FFNo) {
            strSQL += " AND c.[No] = N'" + filters.FFNo + "'";
        }
        if (filters.FFStatus.length > 0 && filters.FFStatus !== '') { strSQL += AccessData.CheckRangeArr(" AND ", "c.[Status]", filters.FFStatus, 1); }
        strSQL += " ORDER by c.[RowID] desc ";
        return await AccessData.GetDataTable(idsql, pwsql, strSQL);
    }
    static async getAllByTypeNoAndUserAndFilterCVD({ idsql, pwsql, typeNo, userId, filters }) {
        let strSQL = " ";
        strSQL += " select v.[DocumentDate] [dDocumentDate],v.[Abstract],v.[DocumentName],v.[Approver],v.[Signer],v.[Destination],a.[Name] [RequirementTypeDesc] ,b.[Description] [bStatus],c.[RowID],c.[No],c.[RequirementTypeNo],c.[Status],c.[RequesterID],c.[LastDateModified],c.[LastUserModified],c.[LoginID],c.[PostingDate],c.[DocumentDate],c.[Title],c.[Description],c.[MainDocument],c.[RoundNumber],c.[ApprovedDate],c.[RelatedRequirementDocuments],c.[CurrentStep]";
        strSQL += " From [RequirementDocument] c";
        strSQL += " LEFT JOIN DataIntLookup b ON c.Status = b.Code AND b.Type = 74 AND b.YourReference='eOfficeStatus'";
        strSQL += " LEFT JOIN RequirementType a ON a.No = c.RequirementTypeNo";
        strSQL += " LEFT JOIN ShipmentRequirementLine v ON v.No = c.No";
        if (parseInt(filters.FFStatus2) === 0) {
            strSQL += " LEFT JOIN [ProcessStepApprovalDetail] d on d.RequirementDocumentNo=c.No AND c.[CurrentStep]=d.[Code]";
        }
        else {
            strSQL += " LEFT JOIN [ProcessStepApprovalDetail] d on d.RequirementDocumentNo=c.No";
        }
        if (filters.FFShare === 0) {
            strSQL += " Where (c.[RequirementTypeNo]='" + typeNo + "' and c.[LoginID]='" + userId + "'";
            strSQL += " or c.[No] in (select f.[DocumentNo] from [RelatedEmployee] f join [RequirementDocument] g on f.[DocumentNo]=g.[No] where g.[RequirementTypeNo]='" + typeNo + "' and f.[Role]>0 and f.[UserID]='" + userId + "' and g.[Status]>0)) "
        }
        else if (filters.FFShare === 1) {
            strSQL += " Where (c.[RequirementTypeNo]='" + typeNo + "' and c.[LoginID]='" + userId + "')";
        }
        else {
            strSQL += " Where c.[No] in (select f.[DocumentNo] from [RelatedEmployee] f join [RequirementDocument] g on f.[DocumentNo]=g.[No] where g.[RequirementTypeNo]='" + typeNo + "' and f.[Role]>0 and f.[UserID]='" + userId + "' and g.[Status]>0) "
        }
        if (parseInt(filters.FFStatus2) === 1) {
            strSQL += ` and d.[ApproverID]='${userId}' AND '${moment(new Date()).format('yyyy-MM-DD 23:59:59')}'> d.[ExpirationDate]`;
        }
        else if (parseInt(filters.FFStatus2) === 2) {
            strSQL += ` and d.[ApproverID]='${userId}' AND '${moment(new Date()).format('yyyy-MM-DD HH:mm')}'= FORMAT(d.[ExpirationDate], 'yyyy-MM-dd HH:mm')`;
        }
        else if (parseInt(filters.FFStatus2) === 3) {
            strSQL += `and d.[ApproverID]='${userId}' AND d.[ExpirationDate] > '${moment(new Date()).format('yyyy-MM-DD 0:0')}'`;
        }
        strSQL += " and a.Actived=1  AND c.[PostingDate] >= '" + moment(filters.FFFromDate).format("yyyy-MM-DD 0:0:0") + "' AND '" + moment(filters.FFToDate).format("yyyy-MM-DD 23:59:59") + "' >= c.[PostingDate] ";
        if (filters.FFRequesterId) {
            strSQL += " AND c.[RequesterID] = N'" + filters.FFRequesterId.toUpperCase() + "'";
        }
        if (filters.FFNo) {
            strSQL += " AND c.[No] = N'" + filters.FFNo + "'";
        }
        if (filters.FFStatus.length > 0 && filters.FFStatus !== '') { strSQL += AccessData.CheckRangeArr(" AND ", "c.[Status]", filters.FFStatus, 1); }
        strSQL += " ORDER by c.[RowID] desc ";
        return await AccessData.GetDataTable(idsql, pwsql, strSQL);
    }

    static async getListShareUser({ idsql, pwsql, requirement }) {
        let strSQL = `select RE.UserID, RE.Role, US.Name
                    from RelatedEmployee RE
                    LEFT JOIN [User Setup] US ON US.[User ID] = RE.UserID
                    where DocumentNo = N'${requirement.No}'`;
        const response = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (response) {
            return response.value[0]
        }
        else {
            return [];
        }
    }

    static async getAllByText({ idsql, pwsql, textSearch }) {
        let strSQL = " ";
        strSQL += "SELECT a.RowID, a.No , a.RequirementTypeNo, c.Name RequirementTypeDesc, a.Status , b.Description StatusDesc, a.RequesterID ,a.LastDateModified ,a.LastUserModified ,a.LoginID ,a.PostingDate ,a.DocumentDate ,a.Title ,a.Description ,a.MainDocument ,a.RoundNumber ,a.ApprovedDate ,a.RelatedRequirementDocuments";
        strSQL += " FROM RequirementDocument a";
        strSQL += " LEFT JOIN RequirementType c ON a.RequirementTypeNo = c.No ";
        strSQL += " LEFT JOIN DataIntLookup b ON a.Status = b.Code AND b.Type = 74 AND b.YourReference='eOfficeStatus'";
        strSQL += " WHERE a.No LIKE '%" + textSearch + "%' OR a.Title LIKE '%" + textSearch + "%'";

        return await AccessData.GetDataTable(idsql, pwsql, strSQL);
    }

    static async getAll({ idsql, pwsql }) {
        let strSQL = " ";
        strSQL += "SELECT a.RowID, a.No , a.RequirementTypeNo, c.Name RequirementTypeDesc, a.Status , b.Description StatusDesc, a.RequesterID ,a.LastDateModified ,a.LastUserModified ,a.LoginID ,a.PostingDate ,a.DocumentDate ,a.Title ,a.Description ,a.MainDocument ,a.RoundNumber ,a.ApprovedDate ,a.RelatedRequirementDocuments";
        strSQL += " FROM RequirementDocument a";
        strSQL += " LEFT JOIN RequirementType c ON a.RequirementTypeNo = c.No";
        strSQL += " LEFT JOIN DataIntLookup b ON a.Status = b.Code AND b.Type = 74 AND b.YourReference='eOfficeStatus'";
        strSQL += " WHERE c.Actived = 1";

        return await AccessData.GetDataTable(idsql, pwsql, strSQL);
    }

    static async getListRelated({ idsql, pwsql, relatedList }) {
        let relatedListArr = relatedList.split(";");
        relatedListArr = relatedListArr.map(item => `N'${item}'`);
        let strSQL = " ";
        strSQL += "SELECT a.RowID, a.No , a.RequirementTypeNo, c.Name RequirementTypeDesc, a.Status , b.Description StatusDesc, a.RequesterID ,a.LastDateModified ,a.LastUserModified ,a.LoginID ,a.PostingDate ,a.DocumentDate ,a.Title ,a.Description ,a.MainDocument ,a.RoundNumber ,a.ApprovedDate ,a.RelatedRequirementDocuments";
        strSQL += " FROM RequirementDocument a";
        strSQL += " LEFT JOIN RequirementType c ON a.RequirementTypeNo = c.No";
        strSQL += " LEFT JOIN DataIntLookup b ON a.Status = b.Code AND b.Type = 74 AND b.YourReference='eOfficeStatus'";
        strSQL += " WHERE a.No IN (" + relatedListArr.join(',') + ") AND c.Actived = 1";

        const response = await AccessData.GetDataTable(idsql, pwsql, strSQL);

        if (response) {
            return response.value[0]
        }
        else {
            return [];
        }
    }

    static async getSQLCreate({ idsql, pwsql, RequirementTypeNo, objData }) {
        let strcolin =
            "[No], [RequirementTypeNo], [Status], [LoginID], [PostingDate], [Title], [Description], [MainDocument], [DocumentDate], [ApprovedDate], [SendToLeader]";

        let H = await AccessData.GetListColumnTableDatabase(
            idsql,
            pwsql,
            "RequirementDocument",
            strcolin
        );

        if (H) {
            let strSql = H.value[0];

            strSql = strSql.replaceAll("_0No0_", objData.cbr5Code);
            strSql = strSql.replaceAll("_0RequirementTypeNo0_", RequirementTypeNo);
            strSql = strSql.replaceAll("_0Status0_", AccessData.IsDBNULL(objData.Status, 0));
            strSql = strSql.replaceAll("_0LoginID0_", objData.LoginID);
            strSql = strSql.replaceAll(
                "_0PostingDate0_",
                moment().format("yyyy-MM-DD HH:mm:ss")
            );

            strSql = strSql.replaceAll("_0Title0_", objData.Title);
            strSql = strSql.replaceAll(
                "_0Description0_",
                AccessData.IsDBNULL(objData.Description, "")
            );
            strSql = strSql.replaceAll(
                "_0MainDocument0_",
                AccessData.IsDBNULL(objData.MainDocument, "")
            );
            strSql = strSql.replaceAll(
                "CONVERT(datetime,'_0DocumentDate0_')",
                null
            );
            strSql = strSql.replaceAll(
                "CONVERT(datetime,'_0ApprovedDate0_')",
                null
            );
            strSql = strSql.replaceAll(
                "_0SendToLeader0_",
                objData.SendToLeader ? 1 : 0
            );

            return strSql
        }
        else return null;
    }

    static getSQLUpdate({ userID, report }) {
        let strSql = "UPDATE [RequirementDocument] set ";
        strSql += "[Title] = N'" + report.Title + "',";
        strSql += "[Description] = N'" + report.Description + "',";
        strSql += "[MainDocument] = N'" + report.MainDocument + "',";
        strSql += "[RelatedRequirementDocuments] = N'" + report.RelatedRequirementDocuments + "',";
        strSql += "[SendToLeader] = " + (report.SendToLeader ? 1 : 0) + ",";
        strSql +=
            "[LastDateModified] = '" +
            moment(new Date()).format("yyyy-MM-DD HH:mm:ss") +
            "',";
        strSql += "[LastUserModified] = '" + userID + "'";
        strSql += " WHERE [RowID] = " + report.RowID;
        return strSql;
    }

    static getSqlUpdateStatus({ userID, requirement, status, roundNumber }) {
        let strSql = "UPDATE [RequirementDocument] set ";
        strSql += "[Status] = " + status + ",";
        if (status === 1) {
            strSql += "RequesterID = '" + userID + "',";
        }
        if (roundNumber) {
            strSql += "RoundNumber = " + roundNumber + ",";
        }

        strSql +=
            "[LastDateModified] = '" +
            moment(new Date()).format("yyyy-MM-DD HH:mm:ss") +
            "',";
        if (status === 2) {
            strSql +=
                "[ApprovedDate] = '" +
                moment(new Date()).format("yyyy-MM-DD HH:mm:ss") +
                "',";
        }

        strSql += "[LastUserModified] = '" + userID + "'";
        strSql += " WHERE [RowID] = " + requirement.RowID;
        return strSql;
    }

    static async getSqlUpdateStep({ requirement, userID, processStepCode }) {
        let strSql = `UPDATE RequirementDocument 
        SET CurrentStep = '${processStepCode}', 
        LastDateModified = '${moment().format("yyyy-MM-DD HH:mm:ss")}', 
        LastUserModified = '${userID}' WHERE [RowID] = '${requirement.RowID}';`;
        return strSql;
    }

    static async getSqlRequimentDocumentCoppy({ idsql, pwsql, No, RequirementTypeNo, cbr5Code, Title }) {
        let strSql = "";
        let strSqlEProccess = "";
        let strSqlShipment = "";

        let strSqlRequi = "INSERT INTO RequirementDocument (No, RequirementTypeNo, Title, Description, MainDocument,Status,RequesterID,LastDateModified,LastUserModified,LoginID,PostingDate,RoundNumber,ApprovedDate,CurrentStep,RelatedRequirementDocuments) ";
        strSqlRequi += " SELECT N'" + cbr5Code + "' ,RequirementTypeNo,CASE WHEN Title = N'" + Title + "' THEN CONCAT('Coppy of ', N'" + Title + "') ELSE Title END AS Title,Description,MainDocument,0,'',GETDATE(),'',LoginID,GETDATE(),RoundNumber,null,'','' ";
        strSqlRequi += "FROM RequirementDocument WHERE No = N'" + No + "';";

        let strSqlDoc = "INSERT INTO [Document Entry] ([Table Name],[Document Type],[Attach File],[Document No_],[Login ID],[Last Date Modified],[Category Code],[Entry No_],[Table ID],[No_ of Records],[No_ of Records 2],[SWPA Code],[Posting Date],[User ID],[Status]) "
        strSqlDoc += "SELECT [Table Name],[Document Type],[Attach File],N'" + cbr5Code + "',[Login ID],GETDATE(),[Category Code],[Entry No_],[Table ID],[No_ of Records],[No_ of Records 2],[SWPA Code],GETDATE() AS [Posting Date],[User ID], [Status] "
        strSqlDoc += "FROM [Document Entry] WHERE [Document No_] = N'" + No + "' order by RowID;";

        let strSqlEof = "INSERT INTO [EOfficeDocumentEntry] ([TableName],[DocumentType],[AttachFile],[DocumentNo],[LoginID],[CategoryCode],[LastDateModified],[PostingDate],[LineNo],[Status]) "
        strSqlEof += "SELECT [TableName],[DocumentType],[AttachFile],N'" + cbr5Code + "',[LoginID],[CategoryCode],GETDATE(),GETDATE(),[LineNo],[Status] "
        strSqlEof += "FROM [EOfficeDocumentEntry] WHERE [DocumentNo] = N'" + No + "' order by RowID ;";
        const response = await ProcessStepServices.getActivedByRequirementType({
            idsql,
            pwsql,
            RequirementTypeNo,
        });
        const data = await ProcessStepApprovalDetail.getByRequirementDocumentNo({ idsql, pwsql, RequirementDocumentNo: No });
        if (data.length > 0) {
            for (let i = 0; i < response.length; i++) {
                const Code = await AccessData.GenerateOrderNo(idsql, pwsql, "PSAD", ``);
                strSqlEProccess += "INSERT INTO [ProcessStepApprovalDetail] ([ProcessStepNo],[RequirementDocumentNo],[ProcessStepTypeNo],[LastDateModified],[PostingDate],[LoginID],[LastUserModified],[ExpirationDate],[Code],[ApproverID],[Active]) "
                strSqlEProccess += "SELECT [ProcessStepNo],N'" + cbr5Code + "',ProcessStepTypeNo,GETDATE(),GETDATE(),[LoginID],[LastUserModified],[ExpirationDate],'" + Code + "',[ApproverID],0 "
                strSqlEProccess += "FROM [ProcessStepApprovalDetail] WHERE [RequirementDocumentNo] = N'" + No + "' AND [ProcessStepNo]='" + response[i].No + "';";

            }

        }

        if (RequirementTypeNo === "RMT00000001" || RequirementTypeNo === "RMT00000006") {
            strSqlShipment += "INSERT INTO ShipmentRequirementLine ([No],[DocumentName],[Abstract],[Destination],[Approver],[Signer],[DocumentDate]) ";
            strSqlShipment += " SELECT N'" + cbr5Code + "' ,CASE WHEN DocumentName = N'" + Title + "' THEN CONCAT('Coppy of ', N'" + Title + "') ELSE DocumentName END AS DocumentName,Abstract,Destination,Approver,Signer,GETDATE() ";
            strSqlShipment += "FROM ShipmentRequirementLine WHERE No = N'" + No + "';";

        }
        strSql += strSqlRequi + strSqlDoc + strSqlEof + strSqlEProccess + strSqlShipment;

        return strSql;
    }
}