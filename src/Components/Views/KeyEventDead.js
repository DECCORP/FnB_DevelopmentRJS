import { React, useEffect, useRef,useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AccessData from '../../AccessData/AccessData';

export default function KeyEventDead(props) {
    
    const nagative = useNavigate();
    const location = useLocation();
    const timeoutRef = useRef();
    const params = location.state.params;
    //const [idsql] = useState(params.tb[0].id);
    //const [pwsql] = useState(params.tb[0].pw);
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
    // const [Employee] = useState(params.tb[0].EmployeeNo);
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


    
    useEffect(() => {
        const handleGlobalChange = (e) => {
            const value = e.target.value;
            const replacedValue = value.replace(/[']/g, ''); // Thay thế ký tự đặc biệt bằng chuỗi rỗng
            e.target.value = replacedValue;
        };

        window.addEventListener('input', handleGlobalChange);

        // Cleanup event listener khi component unmount
        return () => {
            window.removeEventListener('input', handleGlobalChange);
        };
    }, [nagative]);

    return (
    <></>
    );

}