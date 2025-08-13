//import moment from "moment";
import AccessData from "../AccessData/AccessData";
import RelatedEmployeeServices from "../Services/RelatedEmployee.service";
//import { useLocation } from "react-router-dom";

class EmailServices {
    static async submissionLetter({ idsql, pwsql, DocumentNo }) {
       
        let recipientsmail = "";
        let strSQL = "select a.[MainDocument],a.[RequirementTypeNo],a.[LoginID],a.[No],a.[Title],b.[Name] [RequirementTypeName],h.[E-Mail] [Email],e.[Name] [EmployeeName],f.[Name] [DepartmentName],g.[User ID] [ApproverID]";
        strSQL += " from [RequirementDocument] a";
        strSQL += " left join [RequirementType] b  on a.[RequirementTypeNo]=b.[No]";
        strSQL += " left join [ProcessStepApprovalDetail] c on c.[Code]=a.[CurrentStep] ";
        strSQL += " left join [User Setup] d on d.[User ID]=a.[LoginID]  ";
        strSQL += " left join [Employee] e on d.[Employee No_]=e.[No_] ";
        strSQL += " left join [Department] f on e.[Department]= f.[Code] ";
        strSQL += " left join [User Setup] g on g.[User ID]=c.[ApproverID] ";
        strSQL += " left join [Employee] h on g.[Employee No_]=h.[No_] ";
        strSQL += " where a.[No]=N'" + DocumentNo + "' and b.[Actived]=1 ";
        //console.log('SQL '+strSQL);
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        let result = h.value[0][0];

        if (h) {
            let p = h.value[0];
            if (p) {
                for (let i = 0; i < p.length; i++) {
                    //console.log(p[i])
                    if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
                        if (recipientsmail !== "") {
                            recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
                        } else {
                            recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
                        }
                    }
                }
            }
        }
        if (recipientsmail !== "") {
            let bodymail = "";
            let subjectmail = `Đề xuất cần phê duyệt - ${result.Title}`;
            let title = result.Title;
            let documentno = result.No;
            let requirementname = result.RequirementTypeName;
            let Requestername = result.LoginID;
            let department = result.DepartmentName;
            let requirementtype = result.RequirementTypeNo;
            let approverID = result.ApproverID;
            //let file = `${PathUploadFile}Files/${result.MainDocument}`;


            await AccessData.SendMailRequestInformation(
                idsql,
                pwsql,
                1,
                recipientsmail,
                bodymail,
                subjectmail,
                documentno,
                requirementname,
                title,
                Requestername,
                department,
                requirementtype,
                approverID,

            );

        }
    }
    static async approveLetter({ idsql, pwsql, DocumentNo }) {
        let recipientsmail = "";
        let strSQL = "select a.[RequirementTypeNo],a.[LoginID],a.[No],a.[Title],b.[Name] [RequirementTypeName],e.[E-Mail] [Email],e.[Name] [EmployeeName],f.[Name] [DepartmentName],g.[User ID] [ApproverID]";
        strSQL += " from [RequirementDocument] a";
        strSQL += " left join [RequirementType] b  on a.[RequirementTypeNo]=b.[No]";
        strSQL += " left join [ProcessStepApprovalDetail] c on c.[Code]=a.[CurrentStep] ";
        strSQL += " left join [User Setup] d on d.[User ID]=a.[LoginID]  ";
        strSQL += " left join [Employee] e on d.[Employee No_]=e.[No_] ";
        strSQL += " left join [Department] f on e.[Department]= f.[Code] ";
        strSQL += " left join [User Setup] g on g.[User ID]=c.[ApproverID] ";
        strSQL += " left join [Employee] h on g.[Employee No_]=h.[No_] ";
        strSQL += " where a.[No]=N'" + DocumentNo + "' and b.[Actived]=1";
        //console.log('SQL '+strSQL);
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        let result = h.value[0][0];

        if (h) {
            let p = h.value[0];
            if (p) {
                for (let i = 0; i < p.length; i++) {
                    //console.log(p[i])
                    if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
                        if (recipientsmail !== "") {
                            recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
                        } else {
                            recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
                        }
                    }
                }
            }
        }
        if (recipientsmail !== "") {
            let bodymail = "";
            let subjectmail = `Đề xuất đã được phê duyệt - ${result.Title}`;
            let title = result.Title;
            let documentno = result.No;
            let requirementname = result.RequirementTypeName;
            let Requestername = result.LoginID;
            let department = result.DepartmentName;
            let requirementtype = result.RequirementTypeNo;
            let approverID = result.LoginID;

            await AccessData.SendMailRequestInformation(
                idsql,
                pwsql,
                2,
                recipientsmail,
                bodymail,
                subjectmail,
                documentno,
                requirementname,
                title,
                Requestername,
                department,
                requirementtype,
                approverID
            );

        }
    }
    static async rejectedLetter({ idsql, pwsql, DocumentNo }) {
        let recipientsmail = "";
        let strSQL = "select a.[RequirementTypeNo],a.[LoginID],a.[No],a.[Title],b.[Name] [RequirementTypeName],e.[E-Mail] [Email],e.[Name] [EmployeeName],f.[Name] [DepartmentName],g.[User ID] [ApproverID]";
        strSQL += " from [RequirementDocument] a";
        strSQL += " left join [RequirementType] b  on a.[RequirementTypeNo]=b.[No]";
        strSQL += " left join [ProcessStepApprovalDetail] c on c.[Code]=a.[CurrentStep] ";
        strSQL += " left join [User Setup] d on d.[User ID]=a.[LoginID]  ";
        strSQL += " left join [Employee] e on d.[Employee No_]=e.[No_] ";
        strSQL += " left join [Department] f on e.[Department]= f.[Code] ";
        strSQL += " left join [User Setup] g on g.[User ID]=c.[ApproverID] ";
        strSQL += " left join [Employee] h on g.[Employee No_]=h.[No_] ";
        strSQL += " where a.[No]=N'" + DocumentNo + "' and b.[Actived]=1";
        //console.log('SQL '+strSQL);
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        let result = h.value[0][0];

        if (h) {
            let p = h.value[0];
            if (p) {
                for (let i = 0; i < p.length; i++) {
                    //console.log(p[i])
                    if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
                        if (recipientsmail !== "") {
                            recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
                        } else {
                            recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
                        }
                    }
                }
            }
        }
        if (recipientsmail !== "") {
            let bodymail = "";
            let subjectmail = `Đề xuất đã bị từ chối - ${result.Title}`;
            let title = result.Title;
            let documentno = result.No;
            let requirementname = result.RequirementTypeName;
            let Requestername = result.LoginID;
            let department = result.DepartmentName;
            let requirementtype = result.RequirementTypeNo;
            let approverID = result.LoginID;

            await AccessData.SendMailRequestInformation(
                idsql,
                pwsql,
                6,
                recipientsmail,
                bodymail,
                subjectmail,
                documentno,
                requirementname,
                title,
                Requestername,
                department,
                requirementtype,
                approverID
            );

        }
    }
    static async requiredToUpdateLetter({ idsql, pwsql, DocumentNo }) {
        let recipientsmail = "";
        let strSQL = "select a.[RequirementTypeNo],a.[LoginID],a.[No],a.[Title],b.[Name] [RequirementTypeName],e.[E-Mail] [Email],e.[Name] [EmployeeName],f.[Name] [DepartmentName],g.[User ID] [ApproverID]";
        strSQL += " from [RequirementDocument] a";
        strSQL += " left join [RequirementType] b  on a.[RequirementTypeNo]=b.[No]";
        strSQL += " left join [ProcessStepApprovalDetail] c on c.[Code]=a.[CurrentStep] ";
        strSQL += " left join [User Setup] d on d.[User ID]=a.[LoginID]  ";
        strSQL += " left join [Employee] e on d.[Employee No_]=e.[No_] ";
        strSQL += " left join [Department] f on e.[Department]= f.[Code] ";
        strSQL += " left join [User Setup] g on g.[User ID]=c.[ApproverID] ";
        strSQL += " left join [Employee] h on g.[Employee No_]=h.[No_] ";
        strSQL += " where a.[No]=N'" + DocumentNo + "' and b.[Actived]=1";
        //console.log('SQL '+strSQL);
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        let result = h.value[0][0];

        if (h) {
            let p = h.value[0];
            if (p) {
                for (let i = 0; i < p.length; i++) {
                    //console.log(p[i])
                    if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
                        if (recipientsmail !== "") {
                            recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
                        } else {
                            recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
                        }
                    }
                }
            }
        }
        if (recipientsmail !== "") {
            let bodymail = "";
            let subjectmail = `Đề xuất được yêu cầu chỉnh sửa - ${result.Title}`;
            let title = result.Title;
            let documentno = result.No;
            let requirementname = result.RequirementTypeName;
            let Requestername = result.LoginID;
            let department = result.DepartmentName;
            let requirementtype = result.RequirementTypeNo;
            let approverID = result.LoginID;

            await AccessData.SendMailRequestInformation(
                idsql,
                pwsql,
                5,
                recipientsmail,
                bodymail,
                subjectmail,
                documentno,
                requirementname,
                title,
                Requestername,
                department,
                requirementtype,
                approverID
            );

        }
    }
    static async BKTTInspectorLetter({ idsql, pwsql, DocumentNo, shareApprovers2 }) {
        let recipientsmail = "";
        let approverID = "";
        let strSQL = "select f.[Name] [DepartmentName],c.[E-Mail] [Email],d.[User ID] [ApproverID],c.[Name],a.[RequirementTypeNo],a.[LoginID],a.[No],a.[Title],b.[Name] [RequirementTypeName]";
        strSQL += " from [RequirementDocument] a";
        strSQL += " left join [RequirementType] b  on a.[RequirementTypeNo]=b.[No]";
        strSQL += " left join [Employee] c on 1=1 ";
        strSQL += " left join [User Setup] d on d.[Employee No_]=c.[No_]";
        strSQL += " left join [User Setup] e on e.[User ID]=a.[LoginID]";
        strSQL += " left join [Employee] f on e.[Employee No_]=f.[No_]";
        strSQL += " left join [Department] g on f.[Department]= g.[Code]";
        strSQL += " where a.[No]=N'" + DocumentNo + "' and b.[Actived]=1 and c.[Department]='BKTT'";
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        let result = h.value[0][0];
        let shareApprovers = new Set([]);

        if (h) {
            let p = h.value[0];
            if (p) {
                for (let i = 0; i < p.length; i++) {
                    shareApprovers.add(p[i].ApproverID);
                    //console.log(p[i])
                    if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
                        if (recipientsmail !== "") {
                            recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
                        } else {
                            recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
                        }
                    }
                    if (AccessData.IsDBNULL(p[i].ApproverID, "") !== "") {
                        if (approverID !== "") {
                            approverID += ";" + AccessData.IsDBNULL(p[i].ApproverID, "");
                        } else {
                            approverID = AccessData.IsDBNULL(p[i].ApproverID, "");
                        }
                    }
                }
            }
        }
        if (recipientsmail !== "") {
            let bodymail = "";
            let subjectmail = `BKTT đã được phê duyệt - ${result.Title}`;
            let title = result.Title;
            let documentno = DocumentNo;
            let requirementname = result.RequirementTypeName;
            let Requestername = result.LoginID;
            let department = result.DepartmentName;
            let requirementtype = result.RequirementTypeNo;
            // let approverID = approverID;
            //let file = `http://192.168.2.103:8011/Uploads/Files/BienNhan.docx`;

            await AccessData.SendMailRequestInformation(
                idsql,
                pwsql,
                7,
                recipientsmail,
                bodymail,
                subjectmail,
                documentno,
                requirementname,
                title,
                Requestername,
                department,
                requirementtype,
                approverID,
                //file
            );
            let [strSQLShareApprover] =
                await Promise.all([
                    RelatedEmployeeServices.getSqlShareApproversBKTT({
                        shareApprovers,
                        RequirementDocumentNo: DocumentNo,
                        LoginID: Requestername,
                        shareApprovers2
                    }),
                ]);
            await AccessData.SetDatabase(idsql, pwsql, strSQLShareApprover);

        }
    }
    static async sendSeniorLeadersInformation({ idsql, pwsql, DocumentNo,PathUploadFile }) {
      
        let recipientsmail = "";
        let strSQL = "select a.[MainDocument],a.[RequirementTypeNo],a.[LoginID],a.[No],a.[Title],b.[Name] [RequirementTypeName],h.[E-Mail] [Email],e.[Name] [EmployeeName],f.[Name] [DepartmentName],g.[User ID] [ApproverID]";
        strSQL += " from [RequirementDocument] a";
        strSQL += " left join [RequirementType] b  on a.[RequirementTypeNo]=b.[No]";
        strSQL += " left join [ProcessStepApprovalDetail] c on c.[Code]=a.[CurrentStep] ";
        strSQL += " left join [User Setup] d on d.[User ID]=a.[LoginID]  ";
        strSQL += " left join [Employee] e on d.[Employee No_]=e.[No_] ";
        strSQL += " left join [Department] f on e.[Department]= f.[Code] ";
        strSQL += " left join [User Setup] g on g.[User ID]=c.[ApproverID] ";
        strSQL += " left join [Employee] h on g.[Employee No_]=h.[No_] ";
        strSQL += " where a.[No]=N'" + DocumentNo + "' and b.[Actived]=1 ";
        //console.log('SQL '+strSQL);
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        let result = h.value[0][0];

        if (h) {
            let p = h.value[0];
            if (p) {
                for (let i = 0; i < p.length; i++) {
                    //console.log(p[i])
                    if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
                        if (recipientsmail !== "") {
                            recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
                        } else {
                            recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
                        }
                    }
                }
            }
        }
        if (recipientsmail !== "") {
            let bodymail = "";
            let subjectmail = `Thông báo đề xuất đã được phê duyệt - ${result.Title}`;
            let title = result.Title;
            let documentno = result.No;
            let requirementname = result.RequirementTypeName;
            let Requestername = result.LoginID;
            let department = result.DepartmentName;
            let requirementtype = result.RequirementTypeNo;
            let approverID = result.ApproverID;
            let file = `${PathUploadFile}Files/${result.MainDocument}`;


            await AccessData.SendMailRequestInformation(
                idsql,
                pwsql,
                8,
                recipientsmail,
                bodymail,
                subjectmail,
                documentno,
                requirementname,
                title,
                Requestername,
                department,
                requirementtype,
                approverID,
                file

            );

        }
    }

}

export default EmailServices;
