import { useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
//  import { TfiMenu } from "react-icons/tfi";
//  import { GrClose } from "react-icons/gr";
//  import { FaSignOutAlt } from "react-icons/fa";
//  import { MdOutlineLockReset } from "react-icons/md";
import { MdKeyboardDoubleArrowUp } from "react-icons/md";
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
//  import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";

export default function TabContent(props) {
    // const nagative = useNavigate();    
    // const [idsql] = useState(props.data.tb[0].id);
    // const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    //const [userPWD] = useState(props.data.tb[0].MasterTable9);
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
    // const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport);
    // const DynamicIconMenu = ({ name }) => {
    //     const IconComponent = Icons[name];
    //     if (!IconComponent) {
    //         return <Icons.BsArrowLeft />;
    //     }
    //     return <IconComponent className="mr-3 self-center" size={14}/>;
    // };
    // const ReturnMenuSub = (ParentMenu) =>{
    //     let result = ({value:[]});
    //     for(let i=0;i<VMenu.length;i++){
    //         if(VMenu[i].ParentMenu === ParentMenu){
    //             if(VMenu[i].Parent!==1 || VMenu[i].Parent!==0){
    //                 result.value.push(VMenu[i]);
    //                 for(let j=0;j<VMenu.length;j++){
    //                     if(VMenu[j].ParentMenu === VMenu[i].Code){
    //                         result.value.push(VMenu[j]);
    //                     }
    //                 }
    //             }else{
    //                 result.value.push(VMenu[i]);
    //             }
    //         }            
    //     }
    //     setMenuAcct(result.value);
    // }
    // const HandlerTab = (val,c) => {
    //     //props.HandlerTab(val,c);
    // }
    const [type] = useState(props.type);
    const [title] = useState(props.title);
    const [openFull, setOpenFull] = useState(props.params.opentab);
    const [params] = useState(props.params);
    //console.log(openFull);
    useEffect(() => {
        (async () => {
        })();
    }, []);

    return (
        type === 0 ? (
            <div className="flex-wrap justify-center items-center w-full">
                {openFull === true ? (
                    <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : "flex flex-wrap justify-center items-center w-full bg-white pb-2"}`}>
                        <div className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "flex flex-row h-8 w-full items-center bg-[#c9e3ff] border border-blue-300 pl-1 rounded-t-sm "}`}>
                            <div className={`${params.vttstyle !== "" ? params.vttstyle : `flex flex-row h-full w-[calc(100vw-40px)] items-center px-1`}`}>
                                <p className={`${params.titlestyle !== "" ? params.titlestyle : "text-sm font-medium text-blue-800"}`}>{title}</p>
                            </div>
                            <div className={`${params.vttstyle !== "" ? params.vttstyle : "flex flex-row h-full w-10 items-center justify-center cursor-pointer"}`}
                                onClick={() => { setOpenFull(false); }}>
                                <div className="flex flex-row h-full w-10 items-center justify-center">
                                    <MdKeyboardDoubleArrowDown size={20} color="#000dc2" />
                                </div>
                            </div>
                        </div>
                        <div className={`${params.bgstyle4 !== "" ? params.bgstyle4 : "flex flex-wrap w-full"}`}>
                            {props.Content}
                        </div>
                    </div>
                ) : (
                    <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : "flex flex-wrap justify-center items-center w-full bg-white "}`}>
                        <div className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "flex flex-row h-8 w-full items-center bg-[#c9e3ff] border border-blue-200 pl-1 rounded-sm"}`}>
                            <div className={`${params.vttstyle !== "" ? params.vttstyle : `flex flex-row h-full w-[calc(100vw-40px)] items-center px-1`}`}>
                                <p className={`${params.titlestyle !== "" ? params.titlestyle : "text-sm font-medium text-blue-800"}`}>{title}</p>
                            </div>
                            <div className={`${params.vttstyle !== "" ? params.vttstyle : "flex flex-row h-full w-10 items-center justify-center cursor-pointer"}`}
                                onClick={() => { setOpenFull(true); }}>
                                <div className="flex flex-row h-full w-10 items-center justify-center">
                                    <MdKeyboardDoubleArrowUp size={20} color="#000dc2" />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        ) : (
            type === 1 ? (
                <div className="flex-wrap justify-center items-center w-full">
                    {openFull === true ? (
                        <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : "flex flex-wrap justify-center items-center w-full bg-white pb-2"}`}>
                            <div className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "flex flex-row h-10 w-full items-center bg-[#ebf7ff]  border border-blue-200 pl-1 rounded-t-sm "}`}>
                                <div className={`${params.vttstyle !== "" ? params.vttstyle : "flex flex-row h-full w-10 items-center justify-center"}`}>
                                    <div className="flex flex-row h-10 w-10 items-center justify-center">
                                        {props.IconTab}
                                    </div>
                                </div>
                                <div className={`${params.vttstyle !== "" ? params.vttstyle : `flex flex-row h-full w-[calc(100vw-80px)] items-center px-1`}`}>
                                    <p className={`${params.titlestyle !== "" ? params.titlestyle : "text-sm font-medium text-blue-800"}`}>{title}</p>
                                </div>
                                <div className={`${params.vttstyle !== "" ? params.vttstyle : "flex flex-row h-full w-10 items-center justify-center cursor-pointer"}`}
                                    onClick={() => { setOpenFull(false); }}>
                                    <div className="flex flex-row h-full w-10 items-center justify-center">
                                        <MdKeyboardDoubleArrowUp size={20} color="#000dc2" />
                                    </div>
                                </div>
                            </div>
                            <div className={`${params.bgstyle4 !== "" ? params.bgstyle4 : "flex flex-wrap w-full"}`}>
                                {props.Content}
                            </div>
                        </div>
                    ) : (
                        <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : "flex flex-wrap justify-center items-center w-full bg-white"}`}>
                            <div className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "flex flex-row h-10 w-full items-center bg-[#ebf7ff] border border-blue-200 pl-1 rounded-sm"}`}>
                                <div className={`${params.vttstyle !== "" ? params.vttstyle : "flex flex-row h-full w-10 items-center justify-center"}`}>
                                    <div className="flex flex-row h-full w-10 items-center justify-center">
                                        {props.IconTab}
                                    </div>
                                </div>
                                <div className={`${params.vttstyle !== "" ? params.vttstyle : `flex flex-row h-full w-[calc(100vw-80px)] items-center px-1`}`}>
                                    <p className={`${params.titlestyle !== "" ? params.titlestyle : "text-sm font-medium text-blue-800"}`}>{title}</p>
                                </div>
                                <div className={`${params.vttstyle !== "" ? params.vttstyle : "flex flex-row h-full w-10 items-center justify-center cursor-pointer"}`}
                                    onClick={() => { setOpenFull(true); }}>
                                    <div className="flex flex-row h-full w-10 items-center justify-center">
                                        <MdKeyboardDoubleArrowDown size={20} color="#000dc2" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ) : (<></>)
        )
    );
}
