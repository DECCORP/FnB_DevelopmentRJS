import React, { useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
//  import { TfiMenu } from "react-icons/tfi";
//  import { GrClose } from "react-icons/gr";
//  import { FaSignOutAlt } from "react-icons/fa";
//  import { MdOutlineLockReset } from "react-icons/md";
//import { MdKeyboardDoubleArrowUp } from "react-icons/md";
//import { MdKeyboardDoubleArrowDown } from "react-icons/md";
//import logocmp from '../../Assets/Logo.png';
import { BsFillPrinterFill} from "react-icons/bs";
import { GrClose } from "react-icons/gr";
import { RiFileExcel2Fill } from "react-icons/ri";
import AccessData from "../../../AccessData/AccessData";
//  import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";

export default function FunctionReport(props) {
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
    const [params] = useState(props.params);
    //console.log(openFull);

    const Handler = (type,value) => {
        if(parseInt(type)===0){
            props.CloseReport(0);
        } else if(parseInt(type)===1){
        }
    }


    useEffect(() => {
        (async () => {
        })();
    }, []);

    return (
        type === 0 ? (//Portrait
            <>
                <div className="flex flex-row w-full max-[1299px]:h-full max-[1299px]:w-20">
                    <div className="flex flex-row w-8 h-8 justify-center items-center rounded-sm p-1 hover:bg-gray-500 cursor-pointer" title='close'
                        onClick={() => { Handler(0,null); }}>
                        <GrClose size={26} className='text-white' />
                    </div>
                </div>
                <div className="flex flex-row w-full justify-between max-[1299px]:h-full max-[1299px]:w-auto max-[1299px]:px-2 ">
                    <div className="flex flex-row w-8 h-8 justify-center items-center rounded-sm p-1 hover:bg-gray-500 cursor-pointer" title='print'
                        onClick={() => { }}>
                        <BsFillPrinterFill size={26} className='text-white' />
                    </div>
                    <div className="flex flex-row w-8 h-8 justify-center items-center rounded-sm p-1 hover:bg-gray-500 cursor-pointer" title='export excel'
                        onClick={() => { }}>
                        <RiFileExcel2Fill size={26} className='text-white' />
                    </div>
                </div>
                {/* <div className="flex flex-row w-full items-end justify-center pb-4">
                            <Pagination type={1} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>                      */}
            </>
        ) : (<></>)
    );
}
