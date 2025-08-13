import React,{ useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
//import { TfiMenu } from "react-icons/tfi";
//import { GrClose } from "react-icons/gr";
//import { FaSignOutAlt } from "react-icons/fa";
//import { MdOutlineLockReset } from "react-icons/md";
//import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
//import { BsBuildings } from "react-icons/bs";
import AccessData from "../../../AccessData/AccessData";
//import { useNavigate} from "react-router-dom";
//import TabMenu from "./TabMenu";
//import { debounce } from "lodash";
import moment from "moment";
import RowInput from '../../Views/RowInput/RowInput';


export default function ProjectDetail(props) {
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
    const HandlerChange = (val,c) => {
        //props.handler(val,c);
    }
    const [type] = useState(props.type);
    const [item] = useState(props.item.itemSelect);
    const [listStatus] = useState(props.item.listStatus);
    useEffect(() => { 
        (async () => {
        })();
    }, []);

    return(
        type === 0 ? (
            <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200">
                <RowInput valueinput={item.No} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:false, allowClear:false, type:0, kind:"lable",id:"RowInput0",mode:"", title:"Số:",bgstyle1 : "", bgstyle2: "", titlestyle:"", bgstyle3:"", inputstyle:""}} />
                <RowInput valueinput={item.Name} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:false, allowClear:false, type:0, kind:"lable",id:"RowInput1",mode:"", title:"Tên/Nội dung:",bgstyle1 : "", bgstyle2: "", titlestyle:"", bgstyle3:"", inputstyle:""}} />
                <RowInput valueinput={item.Investor + " " + item.InvestorName} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:false, allowClear:false, type:0, kind:"lable",id:"RowInput2",mode:"", title:"Nhà đầu tư:",bgstyle1 : "", bgstyle2: "", titlestyle:"", bgstyle3:"", inputstyle:""}} />
                <RowInput valueinput={AccessData.FormatCurrency(item.Duration, 0, ",")} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:false, allowClear:false, type:0, kind:"lable",id:"RowInput3",mode:"",title:"Thời gian TH:",bgstyle1 : "", bgstyle2: "", titlestyle:"", bgstyle3:"", inputstyle:""}} />
                <RowInput valueinput={moment(item.StartingDate).format("DD/MM/yyyy")} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:false, allowClear:false, type:0, kind:"lable",id:"RowInput4",mode:"",title:"Bắt đầu TH:",bgstyle1 : "", bgstyle2: "", titlestyle:"", bgstyle3:"", inputstyle:""}} />
                <RowInput valueinput={moment(item.EndingDate).format("DD/MM/yyyy")} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:false, allowClear:false, type:0, kind:"lable",id:"RowInput5",mode:"",title:"Kết thúc TH:",bgstyle1 : "", bgstyle2: "", titlestyle:"", bgstyle3:"", inputstyle:""}} />
                <RowInput valueinput={item.SearchDescription} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:false, allowClear:false, type:0, kind:"lable",id:"RowInput6",mode:"",title:"Tìm kiếm:",bgstyle1 : "", bgstyle2: "", titlestyle:"", bgstyle3:"", inputstyle:""}} />
                <RowInput valueinput={item.LoginID} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:false, allowClear:false, type:0, kind:"lable",id:"RowInput7",mode:"",title:"LoginID:",bgstyle1 : "", bgstyle2: "", titlestyle:"", bgstyle3:"", inputstyle:""}} />
                <RowInput valueinput={moment(item.LastDateModified).format("DD/MM/yyyy")} List={null} type={0} HandlerChange={HandlerChange} params={{ readOnly:false, allowClear:false, type:0, kind:"lable",id:"RowInput8",mode:"",title:"Ngày chỉnh sửa:",bgstyle1 : "", bgstyle2: "", titlestyle:"", bgstyle3:"", inputstyle:""}} />
                <RowInput valueinput={item.Status} List={listStatus} type={0} HandlerChange={HandlerChange} params={{ readOnly:false, allowClear:false, type:0, kind:"select",id:"RowInput9",mode:"combobox", title:"Trạng thái:",bgstyle1 : "", bgstyle2: "", titlestyle:"", bgstyle3:"w-3/4 bg-white", inputstyle:""}} />
            </div>
        ) : (<></>)
    );
}
