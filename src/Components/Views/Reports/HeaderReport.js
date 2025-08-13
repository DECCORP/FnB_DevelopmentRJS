import { useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
//  import { TfiMenu } from "react-icons/tfi";
//  import { GrClose } from "react-icons/gr";
//  import { FaSignOutAlt } from "react-icons/fa";
//  import { MdOutlineLockReset } from "react-icons/md";
//import { MdKeyboardDoubleArrowUp } from "react-icons/md";
//import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import logocmp from '../../Assets/Logo.png';
import logocmpAVT from '../../Assets/LogoAVT.png';
import AccessData from "../../../AccessData/AccessData";
//  import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";

export default function MainReport(props) {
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
    const [namereport] = useState(props.namereport);
    const [codereport] = useState(props.codereport);

    //const [params] = useState(props.params);
    //console.log(openFull);
    useEffect(() => {
        (async () => {
        })();
    }, [props]);

    return (
        <>
            {type === 0 ? (
                <>
                    <div className='flex flex-row w-full h-[78px]'>
                        <div className='flex flex-row w-[380px] h-full justify-end items-center pt-1'>
                            {parseInt(AccessData.IsDBNULL(props.SourceType,0))===0?
                                <img src={logocmp} alt="Logo report" className="w-[150px] h-[55px]" />
                            :
                                <img src={logocmpAVT} alt="Logo report" className="w-[250px] h-[55px]" />
                            }
                        </div>
                        <div className='flex flex-row w-[450px] h-full pl-[2px]'>
                            <div className='flex flex-wrap w-full h-full content-start'>
                                <div className='flex w-full h-6'>
                                    <label className='text-xl font-bold'>{AccessData.CompanyName(AccessData.IsDBNULL(props.SourceType,0))}</label>
                                </div>
                                <div className='flex w-[450px] pt-[1px]'>
                                    <label className='text-xs'>{"Trụ sở: " + AccessData.CompanyAddress(AccessData.IsDBNULL(props.SourceType,0))}</label>
                                </div>
                                <div className='flex w-full pt-[1px]'>
                                    <label className='text-xs w-1/2'>{"Tel: " + AccessData.CompanyTel(AccessData.IsDBNULL(props.SourceType,0))}</label>
                                    <label className='text-xs w-1/2'>{"Fax: " + AccessData.CompanyFax(AccessData.IsDBNULL(props.SourceType,0))}</label>
                                </div>
                                <div className='flex flex-row flex-nowrap w-full pt-[1px]'>
                                    <label className='text-xs w-1/2'>{"Email: "}<span className="underline underline-offset-2 text-blue-800">{AccessData.CompanyEmailHeader(AccessData.IsDBNULL(props.SourceType,0))}</span></label>
                                    <label className='text-xs w-1/2'>{"Website: "}<span className="underline underline-offset-2 text-blue-800">{AccessData.CompanyWebsiteHeader(AccessData.IsDBNULL(props.SourceType,0))}</span></label>
                                </div>
                            </div>
                        </div>
                        {codereport ?
                            <div className='flex flex-row w-[200px] h-full items-end'>
                                <label className='text-xs font-bold mb-3'>{codereport}</label>
                            </div>
                        : <></>}
                        {props.formcodereport ?
                            props.formcodereport
                        : <></>}

                    </div>
                    <hr className='flex flex-row w-full h-[1px] border-t border-gray-400' />
                    <div className='flex flex-row w-full p-1 mt-2 justify-center items-center'>
                        <label className='text-xl font-bold'>{namereport}</label>
                    </div>
                </>
            ) : (<></>)}
        </>
    );
}
