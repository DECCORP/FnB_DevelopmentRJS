import {useEffect, useState} from 'react';
import * as Icons from "react-icons/bs";
// import * as IconsFa from "react-icons/fa6";
// import * as IconsMd from "react-icons/md";//MdOutlineCheckBoxOutlineBlank, MdOutlineCheckBox
// import * as IconsRi from "react-icons/ri";
// import * as IconsTi from "react-icons/tfi";
import { AiOutlineClear } from "react-icons/ai";
import { IoIosTrash,IoMdCheckbox } from "react-icons/io";
import { GrClose } from "react-icons/gr";
import AccessData from '../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../Assets/Loading2.gif';
import { Select } from "antd";
import Pagination from '../Views/Pagination/Pagination';
import RowInput from '../Views/RowInput/RowInput';
import HeaderPage from '../Views/Menu/HeaderPage';
import { Loading } from '../Common';
import InputSearchList from '../Views/RowInput/InputSearchList';
import { FaCheck, FaPlus, FaUsers } from 'react-icons/fa';
import { RiEdit2Line } from 'react-icons/ri';
import { TfiFilter } from 'react-icons/tfi';
import { MdExpandMore, MdOutlineCheckBox, MdOutlineCheckBoxOutlineBlank } from 'react-icons/md';
//import axios from 'axios';

export default function SystemMenu(props) { 
    const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);    
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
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
    const [Tabview] = useState('g');//, setTabview
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState(0);
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');

    const [ffParentArr] = useState([{value:"",label:"All"},{value:"1",label:"Tổng bậc 1"},{value:"2",label:"Tổng bậc 2"},{value:"0",label:"Con"}]);
    const [ffHideArr] = useState([{value:"",label:"All"},{value:"0",label:"Show"},{value:"1",label:"Hide"}]);
    const [ffType] = useState([{value:"0",label:"0.Entities"},{value:"1",label:"1.Report"},{value:"2",label:"2.Link"},{value:"3",label:"3.Dashboard"}]);

    const OpenModal = (type,title,content,typeW,item) =>{
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        if(parseInt(type)===1){
            setItemSelect([]);
            ResetValueColumn();
            (async () => {
                if(InsertTable.length<1){
                    let strcoli = "[Code],[Name],[Hide],[Parent],[ParentMenu],[Link],[Icon],[Sort],[Type],[LoginID]";
                    let H = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "SystemMenu", strcoli);
                    setInsertTable(H);
                }
            })();
        }else if(parseInt(type)===2){
            if(item){
                setRowID(parseInt(item.RowID));
                setCode(item.Code);
                setName(item.Name);
                setHide(parseInt(item.Hide));
                setParent(parseInt(item.Parent));
                setParentMenu(item.ParentMenu);
                setLink(item.Link);
                setIcon(item.Icon);
                setSort(parseInt(item.Sort));             
                setType(parseInt(item.Type));
            }
        }else if(parseInt(type)===3){
            setLoading(true);
            if(item){
                setRowID(parseInt(item.RowID));
                setCode(item.Code);
                setName(item.Name);
                setHide(parseInt(item.Hide));
                setParent(parseInt(item.Parent));
                setParentMenu(item.ParentMenu);
                setLink(item.Link);
                setIcon(item.Icon);
                setSort(parseInt(item.Sort));                
                setType(parseInt(item.Type));
                setFFAll(0);
                setFFAdd(0);
                setFFRead(0);
                setFFEdit(0);
                setFFDelete(0);
                setFFUserSelect([]);
                setFFItemRolesSelect([]);
                if(AccessData.IsDBNULL(item.ParentMenu,'')!==''){
                    let re = "";
                    let pm = AccessData.IsDBNULL(item.ParentMenu,'');
                    re = pm;
                    (async () => {
                        let strSQL =`SELECT a.[RowID],a.[Code],a.[Name],a.[Hide],a.[Parent],a.[ParentMenu],a.[Link],a.[Icon],a.[Sort],a.[Last Date Modified] [LastDateModified],a.[LoginID] 
                            FROM [SystemMenu] a WITH(NOLOCK) 
                            WHERE a.[Parent] != 0 AND a.[Code] != N'${item.Code}' AND a.[RowID] != ${item.RowID} 
                            ORDER BY a.[Code],a.[Sort],a.[Name];`;
                        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
                        if (h) {
                            let p = h.value[0];                            
                            while (pm !== "") {
                                if (p) {   
                                    let a = "";
                                    for(let i=0;i<p.length;i++){
                                        if(AccessData.IsDBNULL(p[i].Code,'')===pm && AccessData.IsDBNULL(p[i].ParentMenu,'')!==''){
                                            a = AccessData.IsDBNULL(p[i].ParentMenu,'');
                                            re = a + "|"+ re;
                                        }else{
                                            a = "";
                                        }
                                    }                             
                                    pm = a;
                                }else{
                                    pm = "";
                                }
                            }
                        }
                        if(re!==""){   
                            let tt = re + "|"+ item.Code;
                            tt = tt.replaceAll("|",">");   
                            title = title + " " +tt + " " +item.Name;                       
                            setTitleModal(title);
                        }else{
                            title = title + " " +item.Code;                       
                            setTitleModal(title);
                        }
                        setFFParentMenu(re);               
                    })();
                }
                (async () => {
                    let strSQL = `SELECT [UserID],[Name],[Type] FROM (
                            SELECT g.[Code] [UserID],g.[Description] [Name],0 as [Type]
                            FROM [GroupRoleUser] g WITH(NOLOCK) 
                            UNION ALL
                            SELECT u.[User ID] [UserID],u.[Name] [Name],1 as [Type]
                            FROM [User Setup] u WITH(NOLOCK) WHERE [Status] != 104                     
                            ) A ORDER BY A.[Type],[Name],[UserID]`;
                    let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
                    if (k) {
                        let p = k.value[0];
                        if(p){                                
                            const userData = p.map((item) => ({
                                label: item.UserID + " " + item.Name, // <-- input values you are matching
                                value: item.UserID+"|"+item.Type
                            }));
                            setFFListUserF(userData);
                        }
                    }
                    await GetListRolesMenu(item.Code);
                })();
            }
            setLoading(false);
        }
    }
    const CloseModal = () =>{
        setShowModal(false);
        setTypeModal(0);
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
        setItemSelect([]);
        setFFItemRolesSelect([]);
        (async () => {
            await GetListDef(PageF);
        })();
    }
    const ReturnModal = () =>{
        if(typeModal===0){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal0 ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal0">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal0">
                        <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseModal()}>
                            Close
                        </button>
                        {/* <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => setShowModal(false)}>
                            Save Changes
                        </button> */}
                    </div>
                </div>
            );
        } else if(typeModal===1 || typeModal===2){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="flex flex-row w-1/4 max-[599px]:w-full pl-2">
                                <div className="flex flex-row flex-nowrap md:text-left mb-1 md:mb-0 pr-4 text-[13px] self-center">
                                    Mã: <span className="block text-red-600">(*)</span>
                                </div>
                            </div>
                           <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline0" type="text"  placeholder='' value={Code} onChange={(e) => { setCode(e.target.value) }} />
                            </div>
                        </div>
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="flex flex-row w-1/4 max-[599px]:w-full pl-2">
                                <div className="flex flex-row flex-nowrap md:text-left mb-1 md:mb-0 pr-4 text-[13px] self-center">
                                    Tên: <span className="block text-red-600">(*)</span>
                                </div>
                            </div>
                           <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline00" type="text"  placeholder='' value={Name} onChange={(e) => { setName(e.target.value) }} />
                            </div>
                        </div>
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                    Hide:
                                </label>
                            </div>
                           <div className="w-3/4">
                                {Hide===1?(
                                    <IoMdCheckbox size={20} color='#07008a' className="cursor-pointer" onClick={()=>{setHide(0);}}/>
                                ):(
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={()=>{setHide(1);}}/>
                                )}                               
                            </div>
                        </div>
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[599px]:w-full pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                    Parent:
                                </label>
                            </div>
                           <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px] text-right" id="inline5" type="number" value={Parent} onChange={(e) => { CaseParent(parseInt(e.target.value)) }} />                               
                            </div>
                        </div>                        
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4 max-[599px]:w-full pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                    Parent menu:
                                </label>
                            </div>
                           <div className="w-3/4 max-[599px]:w-full">
                                {Parent === 1 ? (null) : (
                                    <div className="relative mt-auto">
                                        <select className="block appearance-none w-full bg-gray-200 border border-gray-200 text-gray-700 py-2 px-2 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-[#8ad3fb]" id="select1"
                                            value={ParentMenu} onChange={(e) => { CaseParentMenu(e.target.value) }}>
                                            <option value="">{"Chọn giá trị"}</option>
                                            {listDefFilter.map((item) => {
                                                if (item.Hide === 0 && item.Parent > 0) {
                                                    return (
                                                        <option selected={item.ParentMenu === ParentMenu ? (true) : (false)} key={item.RowID} value={item.Code}>{item.Code + " " + item.Name}</option>
                                                    );
                                                }
                                            })}
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                            <MdExpandMore size={18} color='#000' />
                                        </div>
                                    </div>
                                )}                                                         
                            </div>
                        </div> 
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4  max-[599px]:w-full pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                    Loại:
                                </label>
                            </div>
                           <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                {ffType === 1 ? (null) : (
                                    <div className="relative mt-auto">
                                        <select className="block appearance-none w-full bg-gray-200 border border-gray-200 text-gray-700 py-2 px-2 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-[#8ad3fb]" id="select1"
                                            value={Type} onChange={(e) => { setType(parseInt(e.target.value)) }}>
                                            {ffType.map((item) => {
                                                return (
                                                    <option selected={item.value === Type ? (true) : (false)} key={item.value} value={item.value}>{item.label}</option>
                                                );
                                            })}
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                            <MdExpandMore size={18} color='#000' />
                                        </div>
                                    </div>
                                )}                                                         
                            </div>
                        </div>               
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4  max-[599px]:w-full pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                    Link:
                                </label>
                            </div>
                           <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline3" type="text"  placeholder='' value={Link} onChange={(e) => { setLink(e.target.value) }} />
                            </div>
                        </div>   
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4  max-[599px]:w-full pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                    Icon:
                                </label>
                            </div>
                           <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline4" type="text"  placeholder='' value={Icon} onChange={(e) => { setIcon(e.target.value) }} />
                            </div>
                        </div>
                        <div className="flex flex-row flex-wrap mb-4 w-full">
                            <div className="w-1/4  max-[599px]:w-full pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                    Sort:
                                </label>
                            </div>
                           <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px] text-right" id="inline5" type="number"  placeholder='' value={Sort} onChange={(e) => { setSort(parseInt(e.target.value)) }} />
                            </div>
                        </div>
                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && Code.toString().length > 0 &&  Name.toString().length > 0 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                          
                        {parseInt(RowID) > 0 && Code.toString().length > 0 &&  Name.toString().length > 0 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}                       
                        <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal();ResetValueColumn(); }}>
                            Hủy bỏ
                        </button>
                    </div>
                </div>
            );
        } else if(typeModal===3){ //Roles user
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 items-center justify-center max-w-screen md:max-w-screen flex-wrap pr-2">
                        <div className="flex flex-wrap items-center justify-center mb-2 w-full">
                            <div className="flex flex-wrap items-center px-2 py-1">
                                <div className="w-20">
                                    <div className="flex flex-row flex-nowrap md:text-left mb-1 md:mb-0 pr-4 text-[13px] self-center">
                                        User: <span className="block text-red-600">(*)</span>
                                    </div>
                                </div>
                                <div className="min-w-[250px] max-w-[250px]">
                                    <div className="relative mt-auto">
                                        <Select mode="multiple" maxTagCount={0} className="w-full flex-wrap" id="select1" allowClear value={FFUserSelect} onChange={(value) => {setFFUserSelect(value)}} >
                                            {FFListUserF.map(({ label, value, text}) => (
                                                <Select.Option value={value} key={label} >{label}</Select.Option>
                                            ))}
                                        </Select >
                                    </div>
                                </div>
                            </div>    
                            <div className="flex flex-wrap items-center px-1 py-1 bg cursor-pointer">
                                <div className="w-7 ">
                                    {parseInt(FFAll) === 0 ? (<MdOutlineCheckBoxOutlineBlank className="m-auto" size={18} color='#07008a' onClick={() => { CaseAll(1) }} />) : (<MdOutlineCheckBox className="m-auto" size={18} color='#07008a' onClick={() => { CaseAll(0) }} />)}
                                </div>
                                <div>
                                    <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                        All
                                    </label>
                                </div>
                            </div>       
                            <div className="flex flex-wrap items-center px-1 py-1 cursor-pointer">
                                <div className="w-7 ">
                                    {parseInt(FFRead)===0?(<MdOutlineCheckBoxOutlineBlank className="m-auto" size={18} color='#07008a'  onClick={() => { CaseRead(1)}}/>):(<MdOutlineCheckBox className="m-auto" size={18} color='#07008a' onClick={() => { CaseRead(0)}}/>)}
                                </div>
                                <div>
                                    <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                       Read
                                    </label>
                                </div>
                            </div>     
                            <div className="flex flex-wrap items-center px-1 py-1 cursor-pointer">
                                <div className="w-7 ">
                                    {parseInt(FFAdd)===0?(<MdOutlineCheckBoxOutlineBlank className="m-auto" size={18} color='#07008a' onClick={() => { CaseADD(1)}}/>):(<MdOutlineCheckBox className="m-auto" size={18} color='#07008a' onClick={() => { CaseADD(0)}}/>)}
                                </div>
                                <div>
                                    <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                       Add
                                    </label>
                                </div>
                            </div>      
                            <div className="flex flex-wrap items-center px-1 py-1 cursor-pointer">
                                <div className="w-7 ">
                                    {parseInt(FFEdit)===0?(<MdOutlineCheckBoxOutlineBlank className="m-auto" size={18} color='#07008a' onClick={() => { CaseEdit(1)}}/>):(<MdOutlineCheckBox className="m-auto" size={18} color='#07008a' onClick={() => { CaseEdit(0)}}/>)}
                                </div>
                                <div>
                                    <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                       Edit
                                    </label>
                                </div>
                            </div>     
                            <div className="flex flex-wrap items-center px-1 py-1 cursor-pointer">                                
                                <div className="w-7 ">
                                    {parseInt(FFDelete)===0?(<MdOutlineCheckBoxOutlineBlank className="m-auto" size={18} color='#07008a'  onClick={() => { CaseDelete(1)}}/>):(<MdOutlineCheckBox className="m-auto" size={18} color='#07008a' onClick={() => { CaseDelete(0)}}/>)}
                                </div>
                                <div>
                                    <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                       Delete
                                    </label>
                                </div>
                            </div>       
                            <div className="flex items-center px-1 py-1 cursor-pointer" onClick={() => { CaseClear()}}> 
                                <AiOutlineClear size={16} color='#ff0d00' />
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] text-[#ff0d00] underline underline-offset-1">
                                    Clear
                                </label>
                            </div>                        
                        </div>  
                        <div className="flex flex-wrap items-center px-1 mb-2 w-full">
                            {(FFUserSelect.length > 0 || parseInt(FFItemRolesSelect.RowID) > 0) && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1)? (
                                <div className='divbutonH bg-[#02c41c]' title='Thực hiện thêm dữ liệu' onClick={debounce(() => { ModifiedRoles() },500)}>
                                    <Icons.BsForwardFill size={18} color='#fff' />
                                </div>
                            ) : (null)}   
                            {parseInt(FFItemRolesSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                                <div className='divbutonH bg-[#ff0d00]' title='Xóa phân quyền' onClick={() => { DeleteRoles()}}>
                                    <IoIosTrash size={18} color='#fff' />
                                </div>
                            ) : (null)} 
                        </div>
                        <div className="flex flex-wrap items-center justify-center px-1 mb-4 w-full">
                            <div className="h-96 w-full overflow-auto border-b border-l border-r border-[#e2e2e2]">
                                <table className="table-auto w-full">
                                    <thead className="sticky top-0">
                                        <tr>
                                            <th className='w-9 max-w-9'></th>
                                            <th className='w-24 max-w-24'>User ID</th>
                                            <th>Name</th>
                                            <th className='w-14 max-w-14'>All</th>
                                            <th className='w-14 max-w-14'>Read</th>
                                            <th className='w-14 max-w-14'>Add</th>
                                            <th className='w-14 max-w-14'>Edit</th>
                                            <th className='w-14 max-w-14'>Delete</th>
                                        </tr>
                                    </thead>
                                    <tbody>    
                                        {FFListRolesMenuF.map((item, i) => {
                                            let all = 0;
                                            let add = 0;
                                            let ed = 0;
                                            let re = 0;
                                            let de = 0;
                                            all = parseInt(item.All);
                                            add = parseInt(item.Add);
                                            ed = parseInt(item.Edit);
                                            re = parseInt(item.Read);
                                            de = parseInt(item.Delete);
                                            let colorcb = "#0b00d4";
                                            let cs = "";         
                                            if(item.RowID === FFItemRolesSelect.RowID){cs = "trSelect";colorcb = "#fff";}
                                            return (
                                                <tr key={item.RowID} className={`${cs}`} onClick={()=>{setFFItemRolesSelect(item);setFFUserSelect(item.UserID);setFFAll(all);setFFAdd(add);setFFRead(re);setFFEdit(ed);setFFDelete(de);}}>
                                                    <td className='w-9 max-w-9'>{i+1}</td>
                                                    <td className='w-24 max-w-24'>{item.UserID}</td>
                                                    <td>{item.Name}</td>
                                                    <td className='w-14 max-w-14'>{all!==0?(<FaCheck className="m-auto" size={14} color={colorcb}/>):(null)}</td>
                                                    <td className='w-14 max-w-14'>{add!==0?(<FaCheck className="m-auto" size={14} color={colorcb}/>):(null)}</td>
                                                    <td className='w-14 max-w-14'>{ed!==0?(<FaCheck className="m-auto" size={14} color={colorcb}/>):(null)}</td>
                                                    <td className='w-14 max-w-14'>{re!==0?(<FaCheck className="m-auto" size={14} color={colorcb}/>):(null)}</td>
                                                    <td className='w-14 max-w-14'>{de!==0?(<FaCheck className="m-auto" size={14} color={colorcb}/>):(null)}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                            <div className="flex w-full overflow-auto justify-end">
                                <div className='flex ml-auto'>
                                    <div className='divPagination border-l border-r'>
                                        <p className='pPagination'>{AccessData.FormatCurrency(FFListRolesMenuF.length, 0, ',')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>                    
                    </div>
                    <div className="footerModal">
                        {/* {parseInt(RowID) < 1 && Code.toString().length > 0 &&  Name.toString().length > 0 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                          
                        {parseInt(RowID) > 0 && Code.toString().length > 0 &&  Name.toString().length > 0 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}                        */}
                        <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal();ResetValueColumn(); }}>
                            Hủy bỏ
                        </button>
                    </div>
                </div>
            );
        } else if(typeModal===104){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => {Delete()},500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
                            No
                        </button>
                    </div>
                </div>
            );
        }     
        
        else if(typeModal===500){//Form filter
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex justify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        <div className="md:flex md:items-center mb-4 w-80">
                            <RowInput valueinput={FFHide} List={ffHideArr} type={0} params={{ readOnly: false, allowClear: false, type: 0, kind: "select", id: "RowInputparam01", 
                            mode: "", title: "Hide:", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-1/3 seft-center justify-center", titlestyle: "", bgstyle3: "w-2/3 seft-center bg-white", inputstyle: "" }} 
                                HandlerChange={HandlerRowInputChange}/>
                        </div>
                        <div className="md:flex items-center md:items-center mb-4 w-80">
                            <RowInput valueinput={FFParent} List={ffParentArr} type={0} params={{ readOnly: false, allowClear: false, type: 1, kind: "select", id: "RowInputparam02", 
                            mode: "", title: "Parent:", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-1/3 seft-center justify-center", titlestyle: "", bgstyle3: "w-2/3 seft-center bg-white", inputstyle: "" }} 
                                HandlerChange={HandlerRowInputChange}/>
                        </div>
                        <div className="md:flex md:items-center mb-4 w-80">
                            <RowInput valueinput={FFParent2} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 4, kind: "input", id: "RowInputparam03", 
                            mode: "", title: "Parent Menu:", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-1/3 seft-center justify-center", titlestyle: "", bgstyle3: "w-2/3 seft-center bg-white",borderfull:"border rounded-md", inputstyle: "" }} 
                                HandlerChange={HandlerRowInputChange}/>
                        </div>
                        <div className="md:flex md:items-center mb-4 w-80">
                            <RowInput valueinput={FFMenu} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 3, kind: "input", id: "RowInputparam04", 
                            mode: "", title: "Code:", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-1/3 seft-center justify-center", titlestyle: "", bgstyle3: "w-2/3 seft-center bg-white",borderfull:"border rounded-md", inputstyle: "" }} 
                                HandlerChange={HandlerRowInputChange}/>
                        </div>
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
                            <Icons.BsSearch size={16} color='#fff' className='mr-1'/>
                            Tìm kiếm
                        </button>
                    </div>
                </div>
            );
        }
    }
    const [showNotic, setShowNotic] = useState(false);
    const [typeNotic, setTypeNotic] = useState(0);
    const [typeWNotic, setTypeWNotic] = useState('');
    const [titleNotic, setTitleNotic] = useState('');
    const [contentNotic, setContentNotic] = useState('');
    const OpenNotic = (type,title,content,typeW,item) =>{
        setShowNotic(true);
        setTypeNotic(type);
        setTitleNotic(title);
        setContentNotic(content);
        setTypeWNotic(typeW.toLowerCase());
    }
    const CloseNotic = () =>{
        setShowNotic(false);
        setTypeNotic(0);
        setTitleNotic('');
        setContentNotic('');
        setTypeWNotic('');
    }
    const ReturnNotic = () =>{
        if(typeNotic===0){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal0 ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal0">
                        <p className="leading-relaxed text-wrap">
                            {contentNotic}
                        </p>
                    </div>
                    <div className="footerModal0">
                        <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseNotic()}>
                            Close
                        </button>
                    </div>
                </div>
            );
        }
    }

    
    const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT a.* FROM [ViewSystemMenu] a WHERE 1=1
            ${FFHide!==""?` AND a.[Hide] =${parseInt(FFHide)}`:``}
            ${FFParent!==""?`AND a.[Parent] =${parseInt(FFParent)}`:``}
            ${FFParent2!==""?`AND a.[ParentMenu] LIKE N'${FFParent2}'`:``}
            ${FFMenu!==""?`AND a.[Code] LIKE N'${FFMenu}'`:``}
            ORDER BY a.[Code],a.[Sort],a.[Name];
        `;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            let fp = 0;
            if (p <= 1) { fp = 0;setPageF(1); } else { fp = p - 1;setPageF(p);}            
            let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
            setListDef(list);
            setListDefFilter(list2);
            setListRecord(list.length);            
            setFrRecord(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * p);
            if(tr > list.length){tr=list.length;}
            setToRecord(tr);
        }
        setLoading(false);        
    }
    const NextPreviousList = (p) =>{
        setLoading(true); 
        let fp = p - 1;
        if(PageRecord * p > listDef.length){
            fp = Math.ceil((listDef.length/PageRecord))-1;
            p=listDef.length/PageRecord;
        }        
        if(fp<0){
            fp = 0;
            p = 1;
        }
        setPageF(p);
        let list2 = listDef.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
        setListDefFilter(list2);
        setFrRecord(parseInt((fp * PageRecord) + 1));
        let tr = parseInt(PageRecord * p);
        if (tr > listDef.length) { tr = listDef.length; }
        setToRecord(tr);    
        setLoading(false); 
    }
    // const searchListDef2 = (text) => {
    //     setTextSearch(text);  
    //     let fp = PageF -1; 
    //     if (text) {
    //         const newData = listDef.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).map(x => {
    //                 te += item[x] + ";";
    //             });    
    //             te = te.toString().toLowerCase();
    //             const textData = text.replaceAll('%','.*').toLowerCase();                
    //             let regex = new RegExp(textData);
    //             return regex.test(te)===true;
    //         });
    //         setListDefFilter(newData);
    //         setListRecord(newData.length);                     
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if(tr > newData.length){tr=newData.length;}
    //         setToRecord(tr);
    //     }else{
    //         setListDefFilter(listDef);
    //         setListRecord(listDef.length);            
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if(tr > listDef.length){tr=listDef.length;}
    //         setToRecord(tr);
    //     }
    // }
    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (!CodePattern.test(Code)) {
            check = 1;
            error += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }        
        else if(Code.toString().trim().length < 1){
            check = 1;
            error += 'Bạn chưa nhập mã menu!!!\r\n';
        } else {
            const newData = listDef.filter((item) => {
                return item.Code===Code.toString();
            });
            if(newData.length >0){
                if(newData[0].RowID > 0){                    
                    check = 1;
                    error += 'Mã menu '+ Code +' đã tồn tại!!!\r\n';
                }
            }
        }
        if(Name.toString().length < 1){
            check = 1;
            error += 'Bạn chưa nhập tên menu!!!\r\n';
        } 
        //let pmenu = ParentMenu.toString();
        if(parseInt(Parent)===1){
            setParentMenu('');
            //pmenu = '';
        }
        // if(parseInt(Parent)===0 && Link.toString().length < 1){
        //     check = 1;
        //     error += 'Bạn chưa nhập đường dẫn cho menu!!! ';
        // }        
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = InsertTable.value[0];
            strSql = strSql.replaceAll("_0Code0_", Code.toString().toLocaleUpperCase(0));
            strSql = strSql.replaceAll("_0Name0_", Name.toString());
            strSql = strSql.replaceAll("_0Hide0_", parseInt(Hide));
            strSql = strSql.replaceAll("_0Parent0_", parseInt(Parent));
            strSql = strSql.replaceAll("_0Type0_", parseInt(Type));
            strSql = strSql.replaceAll("_0ParentMenu0_",ParentMenu.toString());
            strSql = strSql.replaceAll("_0Link0_", Link.toString());
            strSql = strSql.replaceAll("_0Icon0_", Icon.toString());
            strSql = strSql.replaceAll("_0Sort0_", parseInt(Sort));
            strSql = strSql.replaceAll("_0LoginID0_", userID.toString());
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã thêm mới "+Code.toString() +" - "+Name.toString()+" thành công!!!", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (!CodePattern.test(Code)) {
            check = 1;
            error += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }        
        else if(Code.toString().trim().length < 1){
            check = 1;
            error += 'Bạn chưa nhập mã menu!!!\r\n';
        } else {
            const newData = listDef.filter((item) => {
                return item.Code===Code.toString() && parseInt(item.RowID) !== parseInt(RowID);
            });
            if(newData.length >0){
                if(newData[0].RowID > 0){                    
                    check = 1;
                    error += 'Mã menu '+ Code +' đã tồn tại!!!\r\n';
                }
            }
        }
        if(Name.toString().length < 1){
            check = 1;
            error += 'Bạn chưa nhập tên menu!!!\r\n';
        } 
        let pmenu =  ParentMenu.toString();
        if(parseInt(Parent)===1){
            setParentMenu('');
            pmenu = '';
        }
        // if(parseInt(Parent)===0 && Link.toString().length < 1){
        //     check = 1;
        //     error += 'Bạn chưa nhập đường dẫn cho menu!!!\r\n';
        // }        
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `UPDATE [SystemMenu] set
                [Code]=N'${AccessData.IsDBNULL(Code,'')}',[Name]=N'${AccessData.IsDBNULL(Name,'')}',[ParentMenu]=N'${AccessData.IsDBNULL(pmenu,'')}',   
                [Link]=N'${AccessData.IsDBNULL(Link,'')}',[Icon]=N'${AccessData.IsDBNULL(Icon,'')}',[LoginID]=N'${userID}',    
                [Hide]=${parseInt(Hide)},[Parent]=${parseInt(Parent)},[Sort]=${parseInt(Sort)},[Type]=${parseInt(Type)},   
                [Last Date Modified]=GETDATE()
                WHERE [RowID] =${parseInt(RowID)};`;    
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+Code.toString() +" - "+Name.toString()+" thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Delete = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        if(!itemSelect){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần xóa!!!\r\n';
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `DELETE FROM [SystemMenu] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID,0)};`;
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                OpenNotic(0,"Success", "Bạn đã xóa "+AccessData.IsDBNULL(itemSelect.Code,'') +" - "+AccessData.IsDBNULL(itemSelect.Name,'')+" thành công!!!", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const CaseParent = (val) => {
        setParent(val);
        if(val===1){
            setParentMenu('');           
        }
    }
    const CaseParentMenu = (code) => {     
        if(parseInt(Parent)===1){
            setParentMenu(''); 
            OpenNotic(0,"Warning","Giá trị Parent đang là 1.",'w',null);           
        } else{
            setParentMenu(code); 
        }
    }
    
    const [RowID, setRowID] = useState(0);
    const [Code, setCode] = useState('');
    const [Name, setName] = useState('');
    const [Hide, setHide] = useState(0);
    const [Parent, setParent] = useState(0);
    const [ParentMenu, setParentMenu] = useState('');
    const [Link, setLink] = useState('');
    const [Icon, setIcon] = useState('');
    const [Sort, setSort] = useState(0);
    const [Type, setType] = useState(0);
    const [FFHide, setFFHide] = useState("");
    const [FFParent, setFFParent] = useState('');
    const [FFParent2, setFFParent2] = useState('');
    const [FFParentMenu, setFFParentMenu] = useState("");
    const [FFMenu, setFFMenu] = useState("");
    
    const [FFAll, setFFAll] = useState(0);
    const [FFRead, setFFRead] = useState(0);
    const [FFAdd, setFFAdd] = useState(0);
    const [FFEdit, setFFEdit] = useState(0);
    const [FFDelete, setFFDelete] = useState(0);
    const [FFUserSelect, setFFUserSelect] = useState([]);
    const [FFListUserF, setFFListUserF] = useState([]);
    // const [FFRolesSelect, setFFRolesSelect] = useState(null);
    // const [FFListRolesMenu, setFFListRolesMenu] = useState([]);
    const [FFListRolesMenuF, setFFListRolesMenuF] = useState([]);
    const [FFItemRolesSelect, setFFItemRolesSelect] = useState([]);
    
    const CaseAll = (v) => { 
        setFFAll(parseInt(v));
        if(parseInt(v)===1){
            setFFAdd(parseInt(v));
            setFFRead(parseInt(v));
            setFFEdit(parseInt(v));
            setFFDelete(parseInt(v));
        }
    }
    const CaseADD = (v) => { 
        setFFAdd(parseInt(v));
        if(parseInt(v)===0){
            setFFAll(parseInt(0));
        }
    }
    const CaseEdit = (v) => { 
        setFFEdit(parseInt(v));
        if(parseInt(v)===0){
            setFFAll(parseInt(0));
        }
    }
    const CaseDelete = (v) => { 
        setFFDelete(parseInt(v));
        if(parseInt(v)===0){
            setFFAll(parseInt(0));
        }
    }
    const CaseRead = (v) => { 
        setFFRead(parseInt(v));
        if(parseInt(v)===0){
            setFFAll(parseInt(0));
        }
    }
    const CaseClear = () => {
        setFFAll(parseInt(0));
        setFFAdd(parseInt(0));
        setFFRead(parseInt(0));
        setFFEdit(parseInt(0));
        setFFDelete(parseInt(0));
        setFFUserSelect([]);
        setFFItemRolesSelect([]);
    }
    const GetListRolesMenu = async (code) =>{
        setLoading(true);
        let strSQL = `SELECT a.[RowID],a.[Code],a.[UserID],a.[All],a.[Read],a.[Add],a.[Edit],a.[Delete],a.[Blocked],a.[Last Date Modified] [LastDateModified],a.[LoginID],u.[Name] 
            FROM [SystemMenuGrand] a WITH(NOLOCK) LEFT JOIN [User Setup] u WITH(NOLOCK) ON a.[UserID]=u.[User ID]  
            WHERE a.[Code]=N'${AccessData.IsDBNULL(code, '')}' 
            ORDER BY a.[Code],u.[Name],a.[UserID]`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if (h) {
            let list = h.value[0];
            // setFFListRolesMenu(list);
            setFFListRolesMenuF(list);
        }
        setLoading(false);        
    }
    const ModifiedRoles = () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let c = AccessData.IsDBNULL(Code,'');
        if(parseInt(RowID)<1 || c===''){
            check = 1;
            error += 'Chưa chọn menu cần phân quyền!!!\r\n';
        }
        if(FFUserSelect.length<1){
            check = 1;
            error += 'Chưa chọn user cần phân quyền!!!\r\n';
        }
        if(parseInt(FFAll)===0 && parseInt(FFAdd)===0 && parseInt(FFEdit)===0 && parseInt(FFDelete)===0 && parseInt(FFDelete)===0){ 
            check = 1;
            error += 'Chưa chọn mức phân quyền!!!\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            if(AccessData.IsDBNULL(FFItemRolesSelect.RowID,0)<1){//Add
                let group = "";
                let user = "";
                for(let i=0;i<FFUserSelect.length;i++){                      
                    let [no,t] = FFUserSelect[i].toString().split("|");
                    if(AccessData.IsDBNULL(t,0)==="0"){//Group
                        if(group===""){
                            group= AccessData.IsDBNULL(no,"");
                        }else{
                            group += "|" + AccessData.IsDBNULL(no,"");
                        }
                    }else if(AccessData.IsDBNULL(t,0)==="1"){//User
                        let u = AccessData.IsDBNULL(no,"");
                        if(user===""){
                            user= u;
                        }else{                        
                            user += "|" + u;
                        }
                    }                         
                }
                (async () => {                   
                    let strSQL = `SELECT [UserID] FROM (
                        SELECT g.[RowID],g.[Code],g.[UserID] FROM [GroupUserDetail] g WITH(NOLOCK) ${AccessData.CheckRange(" WHERE ", "g.[Code]", group, 0)}
                        UNION ALL
                        SELECT u.[RowID],'' [Code],u.[User ID] [UserID] FROM [User Setup] u WITH(NOLOCK) ${AccessData.CheckRange(" WHERE ", "u.[User ID]", user, 0)}
                    ) t
                    WHERE [UserID] NOT IN (SELECT [UserID] FROM [SystemMenuGrand] WITH(NOLOCK) WHERE [Code] = N'${c}')
                    GROUP BY [UserID] ORDER BY [UserID];
                    `;
                    let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
                    strSQL = `SELECT [Code],[UserID] FROM [SystemMenuGrand] ${AccessData.CheckRange(" WHERE ", "[Code]", c +"|"+ AccessData.IsDBNULL(FFParentMenu,''), 0)}
                    ORDER BY [UserID],[Code];
                    `;
                    let o = await AccessData.GetDataTable(idsql, pwsql, strSQL);
                    if (k) {
                        let p = k.value[0];
                        let q = o.value[0];
                        if (p) {
                            strSQL =`INSERT INTO [SystemMenuGrand]([Code],[UserID],[All],[Read],[Add],[Edit],[Delete],[Blocked],[Last Date Modified],[LoginID]) VALUES `;
                            let v = "";
                            let d = moment(new Date()).format('yyyy/MM/DD HH:mm:ss');
                            for (let i = 0; i < p.length; i++) {
                                let u = AccessData.IsDBNULL(p[i].UserID, "");
                                let ch = 0;
                                if(q){
                                    for (let j = 0; j < q.length; j++) {
                                        if(AccessData.IsDBNULL(q[j].UserID, "")===u && AccessData.IsDBNULL(q[j].Code, '')===c){
                                            ch = 1;
                                            break;
                                        }
                                    }
                                }  
                                if(ch===0){
                                    if (v === "") {
                                        v="(N'"+c+"',N'"+u+"',"+parseInt(FFAll)+","+parseInt(FFRead)+","+parseInt(FFAdd)+","+parseInt(FFEdit)+","+parseInt(FFDelete)+",0,'"+d+"',N'"+userID+"')";   
                                    } else {
                                        v+=",(N'"+c+"',N'"+u+"',"+parseInt(FFAll)+","+parseInt(FFRead)+","+parseInt(FFAdd)+","+parseInt(FFEdit)+","+parseInt(FFDelete)+",0,'"+d+"',N'"+userID+"')";
                                    }
                                }    
                                //Parent Menu                            
                                // let pmm = AccessData.IsDBNULL(FFParentMenu,'');
                                // if(pmm!==''){
                                //     let cru = pmm.split('|');
                                //     if (cru.length > 0) {
                                //         let rlenght = cru.length;
                                //         for (let j = 0; j < rlenght; j++) {
                                //             let pm = pmm.split('|')[j];
                                //             if(pm!==c){
                                //                 let ck = 0;
                                //                 for (let j = 0; j < q.length; j++) {
                                //                     if(AccessData.IsDBNULL(q[j].UserID, "")===u && AccessData.IsDBNULL(q[j].Code, pm)){
                                //                         ck = 1;
                                //                         break;
                                //                     }
                                //                 }
                                //                 if(ck===0){
                                //                     if (v === "") {
                                //                         v="(N'"+pm+"',N'"+u+"',1,1,1,1,1,0,'"+d+"',N'"+userID+"')";   
                                //                     } else {                                                    
                                //                         v+=",(N'"+pm+"',N'"+u+"',1,1,1,1,1,0,'"+d+"',N'"+userID+"')"; 
                                //                     }
                                //                 }                                                
                                //             }
                                //         }
                                //     }
                                // }
                            }
                            if (v !== "") {
                                strSQL += v + ";";
                                let pC = await AccessData.SetDatabase(idsql,pwsql, strSQL);
                                if (pC.value[0].toString() === "success") {
                                    OpenNotic(0, "Success", "Cập nhật thành công!!!", 's', null);
                                    await GetListDef(PageF);
                                    CaseClear();
                                    await GetListRolesMenu(c);
                                } else {
                                    console.log(pC.value[0].toString());
                                    OpenNotic(0, "Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
                                }
                            }
                        }
                    }    
                })();
            }else{//Edit 
                (async () => {
                    let d = moment(new Date()).format('yyyy/MM/DD HH:mm:ss');
                    let sql = `UPDATE [SystemMenuGrand] set 
                        [All]=${parseInt(FFAll)},[Read]=${parseInt(FFRead)},[Add]=${parseInt(FFAdd)},[Edit]=${parseInt(FFEdit)},[Delete]=${parseInt(FFDelete)},
                        [Blocked]=0,[Last Date Modified]='${d}',[LoginID]=N'${userID}' 
                        WHERE [Code]=N'${AccessData.IsDBNULL(FFItemRolesSelect.Code, "")}' AND [UserID]=N'${AccessData.IsDBNULL(FFItemRolesSelect.UserID, "")}' AND [RowID]= ${AccessData.IsDBNULL(FFItemRolesSelect.RowID, 0)};`;
                    let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
                    if (pC.value[0].toString() === "success") {
                        OpenNotic(0, "Success", "Cập nhật thành công!!!", 's', null);
                        await GetListDef(PageF);
                        CaseClear();
                        await GetListRolesMenu(c);
                    } else {
                        console.log(pC.value[0].toString());
                        OpenNotic(0, "Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
                    }
                })();
            }
            
        }        
        setLoading(false);
    }
    const DeleteRoles = () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let c = AccessData.IsDBNULL(FFItemRolesSelect.Code,'');
        let user = AccessData.IsDBNULL(FFItemRolesSelect.UserID, "");
        let rowidr = AccessData.IsDBNULL(FFItemRolesSelect.RowID, 0);
        if(parseInt(rowidr)<1 || c===''){
            check = 1;
            error += 'Chưa chọn dòng cần xóa phân quyền!!!\r\n';
        }
        if(user.length<1){
            check = 1;
            error += 'Chưa chọn dòng user cần xóa phân quyền!!!\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            (async () => {
                let sql = `DELETE FROM [SystemMenuGrand] 
                    WHERE [Code]=N'${c}' AND [UserID]=N'${user}' AND [RowID]= ${rowidr};`;
                let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
                if (pC.value[0].toString() === "success") {
                    OpenNotic(0, "Success", "Xóa phân quyền thành công!!!", 's', null);
                    await GetListDef(PageF);
                    CaseClear();
                    await GetListRolesMenu(c);
                } else {
                    console.log(pC.value[0].toString());
                    OpenNotic(0, "Error", "Lỗi không thể xóa phân quyền??? " + pC.value[0].toString(), 'e', null);
                }
            })();
        }
        setLoading(false);
    }



    const ResetValueColumn = () => { 
        setRowID(0);
        setCode('');
        setName('');
        setHide(0);
        setParent(0);
        setParentMenu('');
        setLink('');
        setIcon('');
        setSort(0);
        setType(0);
        setItemSelect([]);
    }
    const DynamicIconMenu = ({ name }) => {
        const IconComponent = Icons[name];
        if (!IconComponent) {
            return null;
        }
        return <IconComponent className="m-auto" size={14} color='#1c00d4'/>;
    };
    
    const ClickRow = async (item) =>{
        if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
                setFFItemRolesSelect([]);
                setFFUserSelect([]);
            }else{
                setItemSelect(item);
            }
        }
        // else if(Tabview==="d"){
        //     if(itemSelectSG===item){
        //         setItemSelectSG([]);
        //     }else{
        //         setItemSelectSG(item);
        //     }
        // }
    }
    const HandlerRowInputChange = (value,type) => {
        if(type===0){
            setFFHide(value);
        } else if(type===1){
            setFFParent(value);
        } else if(type===2){
            setFFParentMenu(value);
        } else if(type===3){
            setFFMenu(value);
        } else if(type===4){
            setFFParent2(value);
        }
    }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }

    useEffect(() => {     
        (async () => {
            await GetListDef(1);
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
        })();
        window.addEventListener('keydown', e => {
            // if (e.key === 'Escape') {
            //     setItemSelect([]);
            //     setFFItemRolesSelect([]);
            //     setFFUserSelect([]);
            // }
        });
    }, []);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
            <div className="w-full h-7 flex">
                <HeaderPage type={0} scrname={scrname} handler={props.handler} />
            </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <Icons.BsArrowClockwise size={18} color='#fff' />
                        </div>
                        {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={() => { OpenModal(1, "Thêm mới dữ liệu", "", '', null) }}>
                                <FaPlus size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.Code, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 ? (//&& parseInt(itemSelect.Parent) === 0 
                            <div className='divbutonH bg-[#0F3ED5]' title='Phân quyền user' onClick={() => { OpenModal(3, "Phân quyền menu", "", "", itemSelect) }}>
                                <Icons.BsDiagram3Fill size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <table className="table-auto w-full">
                            <thead className="sticky top-0">
                                <tr>
                                    <th>Code</th>
                                    <th>Name</th>
                                    <th>Hide</th>
                                    <th>Parent</th>
                                    <th>Parent Menu</th>
                                    <th>Loại</th>
                                    <th>Link</th>
                                    <th>Icon</th>
                                    <th>Sort</th>
                                    <th>Roles</th>
                                    <th>Login</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter.length >0 && listDefFilter.map((item, i) => {
                                    let cs = "";
                                    let csp = "";
                                    let lenpar = "";
                                    let valp = "";//label
                                    let typename = "";
                                    let rtype = AccessData.IsDBNULL(item.Type, 0);
                                    let isRoles = AccessData.IsDBNULL(item.isRoles, '');
                                    if (item.Parent > 0) { csp = "trparentmenu"; valp = item.Parent } else { csp = ""; valp = ''; }
                                    for(let i=0;i<ffType.length;i++){
                                        if(parseInt(ffType[i].value)===parseInt(rtype)){
                                            if(valp === ""){typename=AccessData.IsDBNULL(ffType[i].label, "");};
                                        }
                                    }
                                    if (item.RowID === itemSelect.RowID) { cs = "trSelect"; }
                                    if (item.ParentMenu.length > 0 && item.ParentMenu.length < 4) { lenpar = "tdchilmenu3"; } else if (item.ParentMenu.length > 4) { lenpar = "tdchilmenu4"; }
                                    return (
                                        <tr className={`${cs} ${csp}`} key={i} onClick={() => { ClickRow(item) }}>
                                            <td className={`${lenpar}`}>{item.Code}</td>
                                            <td className={`${lenpar}`}>{item.Name}</td> 
                                            <td>{parseInt(item.Hide) === 1 ? (<IoMdCheckbox className="m-auto" size={16} color='#1c00d4' />) : (null)}</td>
                                            <td className={`${lenpar}`}>{valp}</td>
                                            <td className={`${lenpar}`}>{item.ParentMenu}</td>
                                            <td className={`${lenpar}`}>{typename}</td>
                                            <td>{item.Link}</td>
                                            <td>{item.Icon !== '' ? (<DynamicIconMenu name={item.Icon} />) : (null)}</td>
                                            <td className={`${lenpar}`}>{item.Sort}</td>
                                            <td>{isRoles !== "" ? (<FaUsers className="m-auto" size={16} color='#1c00d4' />) : (null)}</td>
                                            <td>{item.LoginID}</td>
                                            <td>{moment(item.LastDateModified).format('DD/MM/yyyy HH:mm:ss')}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
            ) : (null)}
            {showModal === true && showNotic === false ? (
                <>
                    <div className="modal" id="md1">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {showNotic === true ? (
                <>
                    <div className="modal" id="md2">
                        <div className="modaldiv2">
                            {ReturnNotic()}
                        </div>
                    </div>
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {loading === true? (// && showModal === false && showNotic === false 
                <Loading />
            ) : (null)}
        </div>
    );
}

