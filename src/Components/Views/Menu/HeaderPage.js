import React, { useState, useEffect } from "react";
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import { GrClose } from "react-icons/gr";
// import { FaSignOutAlt } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
import {BsArrowLeft} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
import AccessData from "../../../AccessData/AccessData";
// import { BsBuildings } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate } from "react-router-dom";


export default function HeaderPage(props) {
    //const [OpenMN, setOpenMN] = useState(true);
    // const nagative = useNavigate();
    // const [OpenSubMN, setOpenSubMN] = useState(false);
    //const [ActMenu, setActMenu]  = useState('');
    // const [AcctMenuIcon, setAcctMenuIcon]  = useState('');
    // const [AcctMenuName, setAcctMenuName]  = useState('');
    //const [VMenu, setVMenu]  = useState([]);    
    //const [MenuAct, setMenuAct]  = useState([]);
    // const [idsql] = useState(props.data.tb[0].id);
    // const [pwsql] = useState(props.data.tb[0].pw);
    // const [userID] = useState(props.data.tb[0].UserID);
    // const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    // const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(props.data.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(props.data.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(props.data.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(props.data.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(props.data.tb[0].TicketFileUpload);
    // const [Employee] = useState(props.data.tb[0].EmployeeNo);
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.data.tb[0].UserID+ "|" + props.data.tb[0].Role);
    // const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.data.tb[0].sessionlog);
    // const [SRT] = useState(props.data.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.data.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.data.tb[0].LocationCode);
    //const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [type] = useState(AccessData.IsDBNULL(props.type,0));
    const [hide,setHide] = useState(0);
    useEffect(() => {
        if(props.Hide){
            setHide(AccessData.IsDBNULL(props.Hide,0));
        }
        (async () => {
            
        })(); 
    }, []);
    return (
        <>
            {type === 0 ? (
                <div className={`w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1 ${hide!==0?"hidden w-0 h-0":""}`}>
                    <BsArrowLeft
                        className="self-center mr-2"
                        size={20}
                        onClick={() => {
                            props.handler("", -1);
                        }}
                    />
                    <p className="self-center font-medium text-base max-[599px]:text-sm">{props.scrname}</p>{/*String(props.scrname).toUpperCase()*/}
                </div>
            ) : (<></>)}
            {type ===1 ? (
                <div className={`w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1 ${hide!==0?"hidden w-0 h-0":""}`}>
                    <p className="self-center font-bold text-lg max-[599px]:text-sm">{props.scrname}</p>
                </div>
            ) : (<></>)}
        </>
    );
}
