import React,{ useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
//  import { TfiMenu } from "react-icons/tfi";
//import { GrClose } from "react-icons/gr";
//  import { FaSignOutAlt } from "react-icons/fa";
//  import { MdOutlineLockReset } from "react-icons/md";
//  import { MdKeyboardDoubleArrowUp } from "react-icons/md";
//  import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
import AccessData from "../../../AccessData/AccessData";
//import { useNavigate} from "react-router-dom";
import { debounce } from "lodash";
import { Select } from "antd";
import RowInput from "./RowInput";
import moment from "moment";
import {FaPlus} from "react-icons/fa6";
import {RiEdit2Line} from "react-icons/ri";
import { IoIosTrash } from "react-icons/io";
import Loading2 from '../../Assets/Loading2.gif';

export default function RowBuildingInfo(props) {
    //const nagative = useNavigate();    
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
    //     return <IconComponent className={`mr-3 self-center" size={14}/>;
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
    const [params] = useState(props.params);
    const [type] = useState(props.type);  
    const [itemList,setitemList] = useState(props.itemList);
    const [itemSelect] = useState(props.itemSelect);
    //const [data] = useState(props.propsdata);    
    // const [UserRoles] = useState(props.propsdata.UserRoles);  
    // const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.propsdata.tb[0].id);
    const [pwsql] = useState(props.propsdata.tb[0].pw);
    // const [PageRecord] = useState(props.propsdata.tb[0].PageRecord);
    const [userID] = useState(props.propsdata.tb[0].UserID);
    //const [UserRoles] = useState(props.propsdata.UserRoles);
    // const [userPWD] = useState(props.propsdata.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.propsdata.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.propsdata.tb[0].URLDownload);
    // const [URLUploadFile] = useState(props.propsdata.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(props.propsdata.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(props.propsdata.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(props.propsdata.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(props.propsdata.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(props.propsdata.tb[0].TicketFileUpload);
    // const [Employee] = useState(props.propsdata.tb[0].EmployeeNo);
    // const [srcOrder] = useState(props.propsdata.tb[0].SourceCode);
    // const [resOrder] = useState(props.propsdata.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.propsdata.tb[0].UserID+ "|" + props.propsdata.tb[0].Role);
    // const [Adminstrator] = useState(props.propsdata.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.propsdata.tb[0].sessionlog);
    // const [SRT] = useState(props.propsdata.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.propsdata.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.propsdata.tb[0].LocationCode);
    //const [employeeName] = useState(props.propsdata.tb[0].empName);
    // const [PathCopyFrom] = useState(props.propsdata.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.propsdata.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.propsdata.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.propsdata.tb[0].MobilePathExport); 

    
    const [ffRowID] = useState(AccessData.IsDBNULL(itemList.RowID,0));
    const [ffValue] = useState(AccessData.IsDBNULL(itemList.Value,""));
    const [ffValue2] = useState(()=>{
        if(AccessData.IsDBNULL(itemList.Value2,0)!==0){
            return AccessData.FormatCurrency(itemList.Value2,0,",");
        }else{
            return "";
        }
    });
    const [ffDescription1] = useState(AccessData.IsDBNULL(itemList.Description1,""));
    const [ffTitle] = useState(()=>{
        return "[#" + AccessData.IsDBNULL(itemList.dCode,"") + "] " + AccessData.IsDBNULL(itemList.Name,"");
    });


    



    useEffect(() => {  
        (async () => {
        })();
    }, []);

    return(
        type === 0 ? (
            itemList ? (
                <div className={`flex w-full p-1`} id={itemList.dCode}>
                    <div className={`${params.bgstyle1 !== "" ? params.bgstyle1 : `flex flex-wrap w-full pb-1 rounded-md relative z-20 ${parseInt(ffRowID) < 1 ? "border border-gray-200 bg-gray-50" : "border-2 border-sky-400 bg-sky-50"}`}`}>
                        {parseInt(ffRowID) < 1 ? (
                            <div className={`flex flex-row items-center justify-around w-full h-full absolute bg-[#ffffff99] z-30 rounded-md`}></div>
                        ) : (<></>)}
                        <div className={`${params.bgstyle2 !== "" ? params.bgstyle2 : `flex w-full px-1 h-8 justify-end rounded-t-md ${parseInt(ffRowID) < 1 ? "border-b border-gray-200 bg-gray-100" : " border-b-2 border-sky-400 bg-sky-100"}`}`}>
                            <RowInput type={0} params={{
                                readOnly: false, allowClear: false, type: 0, kind: "label", id: itemList.dCode, mode: "", value: "", List: null,
                                title: ffTitle, bgstyle1: "flex w-full z-10", bgstyle2: "flex flex-row w-1/2", titlestyle: "block md:text-left mb-1 md:mb-0 pr-4 text-[13px] font-bold self-center", bgstyle3: "w-0 hidden", inputstyle: "w-0 hidden "
                            }} />
                            <div className={`flex flex-row items-center justify-between px-1 h-8 absolute z-40`}>
                                {parseInt(ffRowID) < 1 ? (
                                    <div title="Thêm mới dữ liệu" className={`flex flex-row items-center justify-center w-5 h-5 bg-green-500 rounded-full cursor-pointer`}
                                        onClick={debounce(() => { props.Handler(0,itemList) }, 500)}>
                                        <FaPlus size={12} color='#fff' />
                                    </div>
                                ) : (<></>)}
                                {parseInt(ffRowID) > 0 ? (
                                    <div title="Điều chỉnh dữ liệu" className={`flex flex-row items-center justify-center w-5 h-5 ml-1 bg-yellow-500 rounded-full cursor-pointer`}
                                        onClick={debounce(() => { props.Handler(1,itemList) }, 500)}>
                                        <RiEdit2Line size={12} color='#fff' />
                                    </div>
                                ) : (<></>)}
                                {parseInt(ffRowID) > 0 ? (
                                    <div title="Xóa dữ liệu" className={`flex flex-row items-center justify-center w-5 h-5 ml-1 bg-red-500 rounded-full cursor-pointer`}
                                    onClick={debounce(() => { props.Handler(2,itemList) }, 500)}>
                                        <IoIosTrash size={12} color='#fff' />
                                    </div>
                                ) : (<></>)}
                            </div>
                        </div>
                        <div className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "flex w-1/2 max-[500px]:w-full px-1 py-1"}`}>
                            <RowInput type={1} params={{
                                readOnly: false, allowClear: false, type: 1, kind: "label", id: "RowInputparam01", mode: "", value: ffValue, List: null,
                                title: "Giá trị chữ:", bgstyle1: "flex w-full px-1", bgstyle2: "flex flex-row", titlestyle: "", bgstyle3: "", inputstyle: ""
                            }} />
                        </div>
                        <div className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "flex w-1/2 max-[500px]:w-full px-1 py-1"}`}>
                            <RowInput type={1} params={{
                                readOnly: false, allowClear: false, type: 2, kind: "label", id: "RowInputparam01", mode: "", value: ffValue2, List: null,
                                title: "Giá trị số:", bgstyle1: "flex w-full px-1", bgstyle2: "flex flex-row", titlestyle: "", bgstyle3: "", inputstyle: ""
                            }} />
                        </div>
                        <div className={`${params.bgstyle3 !== "" ? params.bgstyle3 : "flex w-full px-1 py-1"}`}>
                            <RowInput type={1} params={{
                                readOnly: false, allowClear: false, type: 3, kind: "label", id: "RowInputparam01", mode: "", value: ffDescription1,
                                List: null, title: "Ghi chú:", bgstyle1: "flex w-full px-1", bgstyle2: "flex flex-row", titlestyle: "", bgstyle3: "", inputstyle: ""
                            }} />
                        </div>
                    </div>
                    
                </div>
            ) : (<></>)
        ) : (<></>)
    );
}
