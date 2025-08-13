import React, { useState, useEffect } from "react";
import AccessData from "../../../AccessData/AccessData";
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import { GrClose } from "react-icons/gr";
// import { FaSignOutAlt } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
// import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
import { BsInfo } from "react-icons/bs";
import {RiEdit2Line} from "react-icons/ri";
import { FaPlus } from "react-icons/fa";
import { IoIosTrash } from "react-icons/io";
import moment from "moment";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";

export default function WorkBaseBox(props) {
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
    //console.log(type);
    const [title] = useState(props.title);
    const [params] = useState(props.params);
    const [item] = useState(props.data);
    const [onhover, setOnhover] = useState(false);
    const [hotdate] = useState(()=>{ 
        if(props.data){
            let item1 = props.data;
            return parseFloat(moment(item1.EndingDate).diff(moment(), 'days'));
        } else{
            return 0;
        } 
    });



    useEffect(() => {
        (async () => {
        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-14 h-12 border border-gray-200 rounded-md z-30 relative`} onMouseOver={()=>{setOnhover(true)}} onMouseLeave={()=>{setOnhover(false)}}>
                <div className={`flex flex-wrap w-full h-full items-center justify-center absolute z-40 rounded-md ${onhover===true?"bg-[#00000099] left-0":"left-[100%] hidden"}`}>
                    <div className='flex flex-wrap w-8 h-8 items-center justify-center rounded-full cursor-pointer bg-green-300 border-2 border-green-200 mr-1' title='Thêm mới công việc'
                        onClick={() => { props.Handler(null,1) }}>
                        <FaPlus size={16} color='#fff' />
                    </div>                    
                </div>
                <div className={`flex flex-wrap w-full h-full items-center justify-center absolute z-40 rounded-md ${onhover===false?"left-0":"left-[100%] hidden"}`}>
                    <div className='flex flex-wrap w-8 h-8 items-center justify-center rounded-full cursor-pointer bg-gray-200 border-2 border-gray-100 mr-1'>
                        <FaPlus size={16} color='#fff' />
                    </div>                    
                </div>
                <div className={`flex flex-wrap w-full h-4 bg-gray-50 border-b border-gray-100 rounded-t-md p-1 items-center`}>
                    <label className={`block text-[13px] font-medium text-ellipsis overflow-hidden bg-[#c0c0c0]`}>{""}</label>
                </div>               
            </div>
        ) : (
            type === 1 ? (
                <div className={`flex flex-wrap w-48 h-24 
                    ${parseFloat(hotdate)>-1 && parseFloat(hotdate)<3 && parseInt(item.Status)!==100 && parseInt(item.Status)!==404 && parseInt(item.Status)!==104 && parseInt(item.Status)!==105?"border-yellow-400 border-2":""}
                    ${parseInt(item.Status)===404?"border-red-500 border-2":(parseInt(item.Status)===100 ?"border-green-400 border-2":(parseInt(item.Status)===104 ?"border-gray-700 border-2":
                    (parseInt(item.Status)===105 ?"border-orange-400 border-2":("border-gray-400 border"))))} 
                    shadow-gray-500 shadow-md rounded-md z-30 relative`} onMouseOver={()=>{setOnhover(true)}} onMouseLeave={()=>{setOnhover(false)}}>
                    <div className={`flex flex-wrap w-48 h-24 items-center justify-around rounded-md absolute z-40 ${onhover===true?"bg-[#00000099] left-0":"left-[100%] hidden"}`}>
                        {parseInt(item.Status) === 0 || parseInt(item.Status) === 1 ? (
                            <div className='flex flex-wrap w-8 h-8 items-center justify-center rounded-full cursor-pointer bg-[#f6a32e] border-2 border-[#ffdfb2]' title='Chỉnh sửa công việc'
                                onClick={() => { props.Handler(item, 2) }}>
                                <RiEdit2Line size={16} color='#fff' />
                            </div>
                        ) : (<></>)}
                        {parseInt(item.Status) < 2 && parseInt(item.Status) !== 404 ? (
                            <div className='flex flex-wrap w-8 h-8 items-center justify-center rounded-full cursor-pointer bg-red-700 border-2 border-red-200' title='Xóa công việc'
                                onClick={() => { props.Handler(item, 104) }}>
                                <IoIosTrash size={16} color='#fff' />
                            </div>
                        ) : (<></>)}
                        <div className='flex flex-wrap w-8 h-8 items-center justify-center rounded-full cursor-pointer bg-blue-700 border-2 border-blue-200' title={AccessData.IsDBNULL(item.Name,"")}
                            onClick={() => { props.Handler(item,22) }}>
                            <BsInfo size={20} color='#fff' />
                        </div>
                    </div>
                    <div className={`flex flex-wrap w-full h-8 bg-gray-100 border-b border-gray-400 rounded-t-md p-1 items-center`}>
                        <label className={`block text-[13px] font-medium text-ellipsis overflow-hidden`} title={AccessData.IsDBNULL(item.Name,"")}>{AccessData.IsDBNULL(item.Name,"")}</label>
                    </div>
                    <div className={`flex flex-wrap w-full h-16 rounded-b-md`}>
                        <div className={`flex flex-wrap w-2/3 h-8 p-1 items-center`}>
                            <label className={`block text-[11px] font-medium text-ellipsis overflow-hidden`}>{ AccessData.IsDBNULL(item.EmployeeName,"")}</label>
                        </div>
                        <div className={`flex flex-wrap w-1/3 h-8 p-1 items-center justify-end`}>
                            <label className={`block text-[11px] text-wrap text-center leading-3 font-medium text-blue-800`}>{ AccessData.IsDBNULL(item.LevelName,"")}</label>
                        </div>
                        <div className={`flex flex-wrap w-1/2 h-8 py-1 pl-[2px] items-center`}>
                            <label className={`block text-[10px] text-wrap text-center leading-3 italic ${parseFloat(hotdate)>-1 && parseFloat(hotdate)<3 && parseInt(item.Status)!==100 && parseInt(item.Status)!==404?"text-white bg-yellow-400 rounded-md p-1":""}`}>
                                {moment(item.EndingDate).format('DD/MM/yyyy HH:mm')}</label>
                        </div>
                        <div className={`flex flex-wrap w-1/2 h-8 py-1 pr-[2px] items-center justify-end`}>
                            <div className={`flex flex-wrap items-center px-2 py-1 ${parseInt(item.Status) === 404 ? "BoxSt404" : 
                                    (parseInt(item.Status) === 100 ? "BoxSt100" : ((parseInt(item.Status) === 2 ? "BoxSt2" : ((parseInt(item.Status) === 3 ? "BoxSt3" : 
                                    ((parseInt(item.Status) === 4 ? "BoxSt4" : (parseInt(item.Status) === 104 ? "BoxSt404" : (parseInt(item.Status) === 105 ? "BoxSt105" : ("text-gray-600 bg-gray-200"))))))))))} rounded-sm`}>
                                <label className={`block text-[11px] text-wrap text-center leading-3 font-medium`}>{AccessData.IsDBNULL(item.StatusName,item.Status)}</label>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <></>
            )
        )        
    );
}
