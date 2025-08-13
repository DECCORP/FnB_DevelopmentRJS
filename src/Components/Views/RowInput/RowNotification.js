import React, { useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
//  import { TfiMenu } from "react-icons/tfi";
//  import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import { FaEye, FaDownload } from "react-icons/fa";
//import { MdOutlineFileUpload } from "react-icons/md";
//  import { MdKeyboardDoubleArrowUp } from "react-icons/md";
//  import { MdKeyboardDoubleArrowDown } from "react-icons/md";
//  import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
import AccessData from "../../../AccessData/AccessData";
import { CiFileOn } from "react-icons/ci";
import { debounce } from "lodash";
//import { useNavigate} from "react-router-dom";
import FileSaver from 'file-saver';


export default function RowNotification(props) {
    //const nagative = useNavigate();    
    // const [idsql] = useState(props.data.tb[0].id);
    // const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    //const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    //const [URLUploadFile] = useState(() => { return AccessData.IsDBNULL(props.data.tb[0].URLUploadFile, "") + "WorkBase/" });
    //const [PathUpload] = useState(()=>{return AccessData.IsDBNULL(props.data.tb[0].UploadFile,"")+"WorkBase/"});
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
    // const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport);
    const [params] = useState(props.params);
    const [type] = useState(props.type);
    const [ListNoti] = useState(props.ListNoti);
    
    
   


    useEffect(() => {
        (async () => {
            
        })();
    }, []);

    return (
        type === 0 ? (
            props.ListNoti ? (
                <>
                    <div className={`flex flex-wrap relative items-center justify-center w-full px-1 py-2 border-b border-gray-300 hover:bg-gray-100`}>
                        <p className={`text-[12px] text-black w-full text-ellipsis overflow-hidden text-center font-normal`}>{"Bạn đã nhận được "}<b>{parseInt(props.ListNoti.length)}</b>{" thông báo mới."}</p>
                    </div>
                    {props.ListNoti.map((item, i) => {
                        let no = AccessData.IsDBNULL(item.No, "");
                        let name = "[#" + no + "] " + AccessData.IsDBNULL(item.Name, "");
                        let statusname = AccessData.IsDBNULL(item.StatusName, "");
                        return (
                            <div key={i + 1} className={`flex flex-wrap relative items-center w-full px-1 py-1 border-b border-gray-300 hover:bg-gray-100`}
                                onClick={debounce(() => { props.HandlerNotification(666, item) }, 500)}>
                                <label className={`text-[12px] text-black font-medium w-full text-ellipsis overflow-hidden cursor-pointer`}>{name}</label>
                                <label className={`text-[12px] text-black font-normal w-full text-ellipsis overflow-hidden cursor-pointer`}>{statusname}</label>
                            </div>
                        )
                    })}
                </>
            ):(<></>) 
        ) : (<></>)
    );
}
