import { useState, useEffect } from "react";
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import { GrClose } from "react-icons/gr";
// import { FaSignOutAlt } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
//import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
import AccessData from "../../../AccessData/AccessData";
// import { BsBuildings } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate } from "react-router-dom";
import moment from "moment";
import { BsActivity, BsBarChartLine, BsLink, BsTable } from "react-icons/bs";
// import { Link } from "react-router-dom";

export default function RowMenu(props) {
    //const [OpenMN, setOpenMN] = useState(true);
    // const nagative = useNavigate();
    // const [OpenSubMN, setOpenSubMN] = useState(false);
    // const [VParMenu, setParVMenu]  = useState([]);
    //const [AcctMenu, setAcctMenu]  = useState('');
    // const [AcctMenuIcon, setAcctMenuIcon]  = useState('');
    // const [AcctMenuName, setAcctMenuName]  = useState('');
    // const [VMenu, setVMenu]  = useState([]);    
    // const [MenuAcct, setMenuAcct]  = useState([]);
    //const [idsql] = useState(props.data.id);
    // const [pwsql] = useState(props.data.tb[0].pw);
    const [userID] = useState(props.data.UserID);
    // const [UserRoles] = useState(props.data.UserRoles);
    // const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    // const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(props.data.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(props.data.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(props.data.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(props.data.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(props.data.tb[0].TicketFileUpload);
    const [Employee] = useState(props.data.EmployeeNo);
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

    const HandlerMenu = (val,c,co,n) => {
        props.handler(val,c,co,n);
    }
    const [type] = useState(props.type);
    const [itemmenu] = useState(props.itemmenu);

    const ReturnURL = (val) => {
        let path = AccessData.urlcheck;
        //WB6000/emp_99_dn_99_fd_99_td/0/
        let f=moment(new Date()).format('yyyy_02_MM_02_DD');
        let v = val.replaceAll('emp',Employee).replaceAll('fd',f).replaceAll('td',f).replaceAll('uid',userID);
        return path + v;
    }

    useEffect(() => {
        //GetMenu();
    }, []);
    return (
        type === 0 ? (
            <div className="flex flex-wrap items-center w-full border-b-[1px] border-gray-300" key={"k1"+itemmenu.RowID}>
                {parseInt(itemmenu.Parent) === 2 ? (
                    <div className={`flex w-full py-1 pl-1 items-center bg-gray-200`} key={itemmenu.RowID}>
                        <p className={`text-[12px] text-gray-500`}>{"------ " + itemmenu.Name + " ------"}</p>
                    </div>
                ) : (
                    parseInt(itemmenu.Parent) === 0 ? (
                        parseInt(itemmenu.Type) === 0 ? (
                            <div className={`flex w-full py-1 pl-6`} key={itemmenu.RowID}>
                                <div className={`flex flex-row flex-nowrap w-full`} title={itemmenu.Name} onClick={() => { HandlerMenu(itemmenu.Link,'',itemmenu.Code,itemmenu.Name); }}> {/*  setOpenMN(false); setOpenSubMN(false); */}
                                    <BsTable className="mr-2 self-center text-blue-800 font-bold" size={14} />
                                    <label className={`text-[12px] text-blue-900 hover:text-blue-700 cursor-pointer font-normal`}>{itemmenu.Name}</label>
                                </div>
                            </div>
                        ) : (
                                parseInt(itemmenu.Type) === 1 ? (
                                    <div className={`flex w-full py-1 pl-6`} key={itemmenu.RowID}>
                                        <div className={`flex flex-row flex-nowrap w-full`} title={itemmenu.Name} onClick={() => { HandlerMenu(itemmenu.Link, 900,itemmenu.Code,itemmenu.Name); }}> {/*  setOpenMN(false); setOpenSubMN(false); */}
                                            <BsActivity className="mr-2 self-center text-blue-800 font-bold" size={16} />
                                            <label className={`text-[12px] text-blue-900 hover:text-blue-700 cursor-pointer font-normal`}>{itemmenu.Name}</label>
                                        </div>
                                    </div>
                                ) : (
                                    parseInt(itemmenu.Type) === 2 ? (
                                        <div className={`flex w-full py-1 pl-6`} key={itemmenu.RowID}>
                                            <a target="_blank" href={ReturnURL(itemmenu.Link)}
                                                className={`flex flex-row flex-nowrap w-full`} title={itemmenu.Name}> 
                                                <BsLink className="mr-2 self-center text-blue-800 font-bold" size={20} />
                                                <label className={`text-[12px] text-blue-900 hover:text-blue-700 cursor-pointer font-normal`}>{itemmenu.Name}</label>
                                            </a>
                                        </div>
                                    ) : (
                                        parseInt(itemmenu.Type) === 3 ? (
                                            <div className={`flex w-full py-1 pl-6`} key={itemmenu.RowID}>
                                                <div className={`flex flex-row flex-nowrap w-full`} title={itemmenu.Name} onClick={() => { HandlerMenu(itemmenu.Link, 900, itemmenu.Code, itemmenu.Name); }}> {/*  setOpenMN(false); setOpenSubMN(false); */}
                                                    <BsBarChartLine className="mr-2 self-center text-blue-800 font-bold" size={16} />
                                                    <label className={`text-[12px] text-blue-900 hover:text-blue-700 cursor-pointer font-normal`}>{itemmenu.Name}</label>
                                                </div>
                                            </div>
                                        ) : (<></>)
                                    )
                                )
                        )
                    ) : (<></>)
                )}
            </div>
        ) : (<></>)
    );
}
