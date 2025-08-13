import { useState, useEffect } from "react";
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import { GrClose } from "react-icons/gr";
// import { FaSignOutAlt } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
import { MdKeyboardDoubleArrowUp } from "react-icons/md";
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate } from "react-router-dom";
import RowMenu from "./RowMenu";


export default function TabMenu(props) {
    //const [OpenMN, setOpenMN] = useState(true);
    // const nagative = useNavigate();
    // const [OpenSubMN, setOpenSubMN] = useState(false);
    //const [ActMenu, setActMenu]  = useState('');
    // const [AcctMenuIcon, setAcctMenuIcon]  = useState('');
    // const [AcctMenuName, setAcctMenuName]  = useState('');
    //const [VMenu, setVMenu]  = useState([]);    
    const [MenuAct, setMenuAct]  = useState([]);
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

    // const [MenuUserSetting, setMenuUserSetting]  = useState(false);
    // const GetMenu = async () =>{
    //     //setVMenu(UserRoles);
    //     let list = UserRoles.filter((item) => {
    //         return parseInt(item.Parent) === 1;
    //     });
    //     setParVMenu(list);
    // }
    const DynamicIconMenu = ({ name , s , c }) => {
        const IconComponent = Icons[name];
        if (!IconComponent) {
            return <Icons.BsArrowLeft size={s} color={c}/>;
        }
        return <IconComponent size={s} color={c}/>;
    };
    const GetMenuContent = async () =>{
        if(VParMenu.length > 0){
            let result = ({ value: [] });
            for (let i = 0; i < UserRoles.length; i++) {
                if (UserRoles[i].ParentMenu === VParMenu) {
                    if (UserRoles[i].Parent !== 1 || UserRoles[i].Parent !== 0) {
                        result.value.push(UserRoles[i]);
                        for (let j = 0; j < UserRoles.length; j++) {
                            if (UserRoles[j].ParentMenu === UserRoles[i].Code) {
                                result.value.push(UserRoles[j]);
                            }
                        }
                    } else {
                        result.value.push(UserRoles[i]);
                    }
                }
            }
            setMenuAct(result.value);
        }        
    }
    const [UserRoles] = useState(props.UserRoles);
    const [VParMenu]  = useState(props.ParentMenu);
    const [params] = useState(props.params);
    const [title] = useState(props.title);
    const [Iconmenu] = useState(props.Iconmenu);
    const [openFull, setOpenFull] = useState();//props.params.opentab
    const [type] = useState(props.type);
    // const [itemmenu] = useState(props.itemmenu);
    // const HandlerMenu = (val,c,n) => {
    //     props.handler(val,c,n);
    // }
    //console.log(openFull);
    
    useEffect(() => {
        setOpenFull(false);
        (async () => {
            await GetMenuContent();
        })(); 
    }, []);
    return (
        type === 0 ? (
            <div className="flex-wrap justify-center items-center w-full">
                {openFull !== false ? (
                    <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : "flex flex-wrap justify-center items-center w-full bg-white  pb-2"}`}>
                        <div className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "flex flex-row h-10 w-full items-center bg-[#e0f2fe] border-b border-blue-200 pl-1 py-1"}`}>
                            {Iconmenu !== "" ? (
                                <div className={`${params.vttstyleic !== "" ? params.vttstyleic : "flex flex-row h-8 w-8 justify-center items-center px-1 bg-blue-100 rounded-[20px]"}`}>
                                    <DynamicIconMenu name={Iconmenu} s={18} c={"#000dc2"} />
                                </div>
                            ) : ( <></>)}
                            <div className={`${params.vttstyle !== "" ? params.vttstyle : `flex flex-row h-full ${Iconmenu !== "" ? "w-[calc(100%-70px)]" : "w-[calc(100vw-40px)]"} items-center px-1`}`}>
                                <p className={`${params.titlestyle !== "" ? params.titlestyle : "text-sm font-medium text-blue-800"}`}>{title}</p>
                            </div>
                            <div className={`${params.vttstyle !== "" ? params.vttstyle : "flex flex-row h-10 w-10 items-center justify-center cursor-pointer"}`}  
                                onClick={() => { setOpenFull(false); }}>
                                <div className="flex flex-row p-1 items-center justify-center hover:bg-blue-100 rounded-sm">
                                    <MdKeyboardDoubleArrowDown size={20} color="#000dc2" />
                                </div>
                            </div>
                        </div>
                        <div className={`${params.bgstyle4 !== "" ? params.bgstyle4 : "flex flex-wrap w-full"}`}>
                            {MenuAct.map((item) => {
                                return (
                                    <RowMenu handler = {props.handler} data = {props.data} type={0} itemmenu={item} key={"t1"+item.RowID} params={{}} />
                                )
                            })}
                        </div>
                    </div>
                ) : (
                    <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : "flex flex-wrap justify-center items-center w-full bg-white "}`}>
                        <div className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "flex flex-row h-10 w-full items-center bg-[#fff] border-b border-blue-200 pl-1 py-1"}`}>
                            {Iconmenu !== "" ? (
                                <div className={`${params.vttstyleic !== "" ? params.vttstyleic : "flex flex-row h-8 w-8 justify-center items-center px-1 bg-blue-100 rounded-[20px]"}`}>
                                    <DynamicIconMenu name={Iconmenu} s={18} c={"#000dc2"} />
                                </div>
                            ) : ( <></>)}
                            <div className={`${params.vttstyle !== "" ? params.vttstyle : `flex flex-row h-full ${Iconmenu !== "" ? "w-[calc(100%-70px)]" : "w-[calc(100vw-40px)]"} items-center px-1`}`}>
                                <p className={`${params.titlestyle !== "" ? params.titlestyle : "text-sm font-medium text-blue-800"}`}>{title}</p>
                            </div>
                            <div className={`${params.vttstyle !== "" ? params.vttstyle : "flex flex-row h-10 w-10 items-center justify-center cursor-pointer"}`}
                                onClick={() => { setOpenFull(true); }}>
                                <div className="flex flex-row p-1 items-center justify-center hover:bg-blue-100 rounded-sm">
                                    <MdKeyboardDoubleArrowUp size={20} color="#000dc2" />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        ) : ( <></>)
    );
}
