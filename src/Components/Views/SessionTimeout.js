import { React, useEffect, useRef,useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AccessData from '../../AccessData/AccessData';

export default function SessionTimeout(props) {
    const nagative = useNavigate();
    const location = useLocation();
    const timeoutRef = useRef();
    const params = location.state.params;
    const [idsql] = useState(params.tb[0].id);
    const [pwsql] = useState(params.tb[0].pw);
    //const [PageRecord] = useState(params.tb[0].PageRecord);
    const [userID] = useState(params.tb[0].UserID);
    //const [userPWD] = useState(params.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(params.tb[0].FolderUploaded);
    // const [URLDownload] = useState(params.tb[0].URLDownload);
    // const [URLUploadFile] = useState(params.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(params.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(params.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(params.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(params.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(params.tb[0].TicketFileUpload);
    const [Employee] = useState(params.tb[0].EmployeeNo);
    // const [srcOrder] = useState(params.tb[0].SourceCode);
    // const [resOrder] = useState(params.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(params.tb[0].UserID+ "|" + params.tb[0].Role);
    const [Adminstrator] = useState(params.tb[0].Adminstrator);
    const [sessionlog] = useState(params.sessionlog);
    const [SRT] = useState(params.tb[0].SystemRequestTime);
    const [SRL] = useState(params.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(params.tb[0].LocationCode);
    //const [employeeName] = useState(params.tb[0].empName);
    // const [PathCopyFrom] = useState(params.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(params.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(params.tb[0].MobilePathUpload);
    // const [PathExport] = useState(params.tb[0].MobilePathExport); 
    const GetListNotification = async () => {
        let EmpLG = AccessData.IsDBNULL(Employee,"");
        let uidLG = AccessData.IsDBNULL(userID,"");
        if(EmpLG!=="" && uidLG!==""){
            // let strSQL = " SELECT a.[RowID] RowID,l.[RowID] [lRowID],a.[ProjectNo] ProjectNo,a.[CategoryCode] CategoryCode,a.[No] No,a.[Name] Name,a.[Level] Level,a.[StartingDate] StartingDate,a.[EndingDate] EndingDate,a.Description,p.[Name] [ProjectName],a.[ReasonCode],a.[ReasonDes],r.[Description] ReasonName, ";
            // strSQL += " a.[CompletedDate] CompletedDate,a.[EmployeeNo] LeaderNo,e.[Name] LeaderName,a.[Department] Department,g.[Name] DepartmentName,a.[SourceCode] SourceCode,a.[ResponsibilityCenter] ResponsibilityCenter,a.[PostingDate] PostingDate, ";
            // strSQL += " a.[Status] Status,a.[LastDateModified] LastDateModified,a.[LastUserModified] LastUserModified,a.[LoginID] LoginID,c.[Description] CategoryName,d.[Description] LevelName,s.[Description] StatusName ";
            // strSQL += " FROM [WorkingLine] l WITH(NOLOCK) LEFT JOIN [WorkingHeader] a WITH(NOLOCK) ON a.[No]=l.[DocumentNo] LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] LEFT JOIN [WorkBaseCategory] c WITH(NOLOCK) ON a.[CategoryCode]=c.[Code] ";
            // strSQL += " LEFT JOIN [DataIntLookup] d WITH(NOLOCK) ON a.[Level]=d.[Code] AND d.[Type]=2 AND d.[YourReference] = 'workbase' ";
            // strSQL += " LEFT JOIN [DataIntLookup] s WITH(NOLOCK) ON a.[Status]=s.[Code] AND s.[Type]=0 AND s.[YourReference] = 'workbase' ";
            // strSQL += " LEFT JOIN [Department] g WITH(NOLOCK) ON a.[Department]=g.[Code] LEFT JOIN [Project] p WITH(NOLOCK) ON a.[ProjectNo]=p.[No_] ";
            // strSQL += " LEFT JOIN [Reason Code] r WITH(NOLOCK) ON a.[ReasonCode]=r.[Code] ";
            // strSQL += " WHERE l.[EmployeeNo]=N'"+EmpLG+"' AND l.[Notification] > 0";
            // strSQL += " ORDER BY a.[EndingDate],a.[No],a.[RowID]";
            let strSQL = "EXECUTE [dbo].[GetNotificationSystem] ";
            strSQL += "N'" + EmpLG + "'";
            strSQL += ",N'" + uidLG + "'";
            let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);    
            if (h) {
                let list = h.value[0];
                if (list) {
                    props.HandlerNotification(0,list);
                }
            }
        }
    }

    
    useEffect(() => {
        const interval = setInterval(() => {
            if (parseInt(Adminstrator) !== 1) {
                (async () => {
                    // let h = await AccessData.CheckRunningDevices(SRL, AccessData.ReturnFileNameNotSpecialChar(userID) + ".txt", 1, sessionlog);
                    // if (h) {
                    //     let p = AccessData.IsDBNULL(h.value[0], 0);
                    //     if (parseInt(p) === 414 || parseInt(p) === 424 || parseInt(p) === 434) {
                    //         props.handler('', parseInt(p));
                    //     }else{
                    //         await GetListNotification();
                    //     }
                    // }
                    await GetListNotification();
                })();
            }else if (parseInt(Adminstrator) === 1) {
                (async () => {
                    await GetListNotification();
                })();
            }
        }, 120000);//60 * 1000 * 2 -> 2 minute

        const handleWindowEvents = () => {
            if(parseInt(Adminstrator)!==1){
                clearTimeout(timeoutRef.current);
                timeoutRef.current = setTimeout(() => {
                    props.handler('', 404);
                }, parseInt(SRT)); //60 * 1000 * 15 --> 15m  
            }
        };

        // listen for specific window events to ensure user is still active
        window.addEventListener('mousemove', handleWindowEvents);
        window.addEventListener('keydown', handleWindowEvents);
        window.addEventListener('click', handleWindowEvents);
        window.addEventListener('scroll', handleWindowEvents);

        handleWindowEvents();

        //cleanup function
        return () => {
            window.removeEventListener('mousemove', handleWindowEvents);
            window.removeEventListener('keydown', handleWindowEvents);
            window.removeEventListener('click', handleWindowEvents);
            window.removeEventListener('scroll', handleWindowEvents);
            clearInterval(interval);
        };
    }, [nagative]);

    return (
    <></>
    );

}