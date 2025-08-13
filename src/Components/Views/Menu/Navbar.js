import React,{ useState, useEffect } from "react";
import logocmp from '../../Assets/Logo.png';
import { TfiMenu } from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { FaSignOutAlt } from "react-icons/fa";
import { MdOutlineLockReset,MdCircleNotifications  } from "react-icons/md";
//import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
import AccessData from "../../../AccessData/AccessData";
import RowNotification from "../RowInput/RowNotification";
import { useNavigate} from "react-router-dom";
import TabMenu from "./TabMenu";
import { BsChevronDown, BsFillPersonLinesFill } from "react-icons/bs";
// import { debounce } from "lodash";


export default function Navbar(props) {
    const [OpenMN, setOpenMN] = useState(true);
    const [OpenNotiF, setOpenNotiF] = useState(false);
    const nagative = useNavigate();
    //const [OpenSubMN, setOpenSubMN] = useState(false);
    const [VParMenu, setParVMenu]  = useState([]);
    //const [AcctMenu, setAcctMenu]  = useState('');
    //const [AcctMenuIcon, setAcctMenuIcon]  = useState('');
    //const [AcctMenuName, setAcctMenuName]  = useState('');
    //const [VMenu, setVMenu]  = useState([]);    
    //const [MenuAcct, setMenuAcct]  = useState([]);
    // const [idsql] = useState(props.data.tb[0].id);
    // const [pwsql] = useState(props.data.tb[0].pw);
    //console.log("props.data",props.data)
    const [userID] = useState(props.data.tb[0].UserID);
    const [UserRoles] = useState(props.data.UserRoles);
    //const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    // const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(props.data.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(props.data.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(props.data.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(props.data.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(props.data.tb[0].TicketFileUpload);
    const [Employee] = useState(props.data.tb[0].EmployeeNo);
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.data.tb[0].UserID+ "|" + props.data.tb[0].Role);
    // const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.data.tb[0].sessionlog);
    // const [SRT] = useState(props.data.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.data.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.data.tb[0].LocationCode);
    const [employeeName] = useState(props.data.tb[0].EmployeeName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport);
    const [MenuUserSetting, setMenuUserSetting]  = useState(false);
    //console.log(props.data);
    const GetParMenu = async () =>{
        //setVMenu(UserRoles);
        let list = UserRoles.filter((item) => {
            return parseInt(item.Parent) === 1;
        });
        setParVMenu(list);        
    }    
    const HandlerMenu = (val,c,co,n) => {
        props.handler(val,c,co,n);
        setOpenMN(false);
        setOpenNotiF(false);
        
        document.getElementById("html_root").classList.remove("overflow-y-hidden");
    }
    const HandlerNotification = (type,value) => {
        if(type===666){
            props.handler(value,666);
        }
    }
    useEffect(() => { 
        (async () => {
            await GetParMenu();
            // setListNotification([]);
            // setCountNotification(0);
            // if(props.ListNotification){
            //     setCountNotification(parseInt(props.ListNoti.length));
            //     setListNotification(props.ListNoti);
            // }
        })();   
        
    }, []);
    return(
        // max-md:bg-[#fff]
        <nav className={`bg-blue-800`}>
            <div className="flex items-center font-medium justify-around max-h-[40px]">
                <div className={`mr-auto relative items-center w-screen h-[40px] flex justify-between`}>
                    <img src={logocmp} alt="Logo menu" title="You are using DWAPP" className="cursor-pointer w-[80px] h-[25px] ml-1"/>
                    <div className="flex h-full justify-center items-center">
                        {props.type===0 && props.ListNoti && props.ListNoti?.length > 0 ? (
                            <div className="flex justify-center items-center p-[2px] relative rounded-md cursor-pointer"
                                onClick={() => { setOpenMN(false);setOpenNotiF(!OpenNotiF); }} >
                                <div className="flex justify-center items-center absolute w-5 h-5 -right-1 -top-[2px] z-40 rounded-full bg-red-600">
                                    <label className="flex items-center justify-center">
                                        <span className="text-white font-medium text-[10px]">{parseInt(props.ListNoti.length)>5?"5+":parseInt(props.ListNoti.length)}</span>
                                    </label>  
                                </div>
                                <MdCircleNotifications size={30} className="z-30 text-white" />                                
                            </div>
                        ) : (<></>)}
                    </div>
                    {props.type === 0 ?
                        <div className="btnmenuhome border-[1px] rounded border-white cursor-pointer" onClick={() => {
                            setOpenMN(!OpenMN); setOpenNotiF(false); setMenuUserSetting('');
                            if (OpenMN === false) {
                                document.getElementById("html_root").classList.add("overflow-y-hidden");
                            } else {
                                document.getElementById("html_root").classList.remove("overflow-y-hidden");
                            }
                        }}>
                            {OpenMN === false ? (
                                <TfiMenu size={20} color="#ffffff" />
                            ) : (
                                <GrClose size={20} color="#ffffff" />
                            )}
                        </div>
                        : <></>}
                </div> 
                {props.type === 0 ?
                    <div className={`flex z-40 absolute top-[40px] bottom-0 py-0 duration-200 overflow-y-auto w-screen ${OpenMN ? "right-0" : "left-[100%] hidden"}`}>
                        <div className={`ulmenu z-40 ${OpenMN ? "right-0" : "left-[100%] hidden"}`}>
                            {VParMenu.map((item) => {
                                return (
                                    <TabMenu handler={HandlerMenu} key={item.RowID} data={props.data.tb[0]} type={0} ParentMenu={item.Code} title={item.Name} Iconmenu={item.Icon} UserRoles={UserRoles} itemmenu={item} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }} />
                                )
                            })}
                            <div className="limenu">
                                <a className="amenu" title="Thông tin tài khoản" onClick={() => { setMenuUserSetting(!MenuUserSetting); }}>
                                    <BsFillPersonLinesFill className="mr-3 self-center" size={14} />
                                    {AccessData.IsDBNULL(employeeName, '') !== '' ? (employeeName + " (" + Employee + ")") : (userID)}
                                    <BsChevronDown className="ml-auto self-center" size={14} />
                                </a>
                                {MenuUserSetting === true ? (
                                    <div className="py-1 w-full flex flex-wrap items-center">
                                        <div className="flex w-full py-1 items-center pl-8 text-[13px] text-[#000d85] hover:text-[#0019ff] hover:bg-[#f5f5f5] cursor-pointer border-t-[1px] border-[#ededed]"
                                            onClick={() => { HandlerMenu('[ResetPassword]'); setOpenMN(false); setOpenNotiF(false); }}>
                                            <MdOutlineLockReset className="mr-1 self-center" size={18} />
                                            Đổi mật khẩu
                                        </div>
                                    </div>
                                ) : (null)}
                            </div>
                            <div className="limenu">
                                <a className="amenu" title="Đăng xuất tài khoản" onClick={() => { setMenuUserSetting(!MenuUserSetting); nagative("/"); }}>
                                    <FaSignOutAlt className="mr-3 self-center" size={14} />
                                    Thoát
                                </a>
                            </div>
                            <div className="mt-10 w-full flex justify-center pb-2">
                                <p className="text-[9px]">©Copyright 2022 DERP TEST Solution is designed by DEC</p>
                                {/* <p className="text-[9px]">©Copyright 2025 DEC ERP Solution is designed by DEC</p> */}
                            </div>
                        </div>
                    </div>

                    : <></>}
                {props.type === 0 ?
                    <div className={`flex z-40 absolute top-[40px] bottom-0 py-0 duration-200 overflow-y-auto w-screen ${OpenNotiF && parseInt(props.ListNoti.length) > 0 ? "right-0" : "left-[100%] hidden"}`}>
                        <div className={`ulmenu z-40 ${OpenNotiF ? "right-0" : "left-[100%] hidden"}`}>
                            <RowNotification {...props} type={0} typehandle={666} data={props.data} ListNoti={props.ListNoti} HandlerNotification={HandlerNotification} params={{}} />
                        </div>
                    </div>
                    : <></>}
            </div>
        </nav>
    );
}
