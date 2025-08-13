import React, { useState, useEffect } from "react";
// import logocmp from '../Assets/Logo.png';
import AccessData from "../../AccessData/AccessData";
//import Loading2 from '../Assets/Loading2.gif';
//import RowReportEM from "../Views/Reports/RowReportEM";
import Pagination from "../Views/Pagination/Pagination";
import { GrClose } from "react-icons/gr";
import {BsSearch} from "react-icons/bs";
import {LuFilter } from "react-icons/lu";
import RowInput from "../Views/RowInput/RowInput";
// import Button from '../Views/Button/Button';
import moment from "moment";
import { debounce } from "lodash";
import HeaderPage from "../Views/Menu/HeaderPage";
import { Loading } from "../Common";


export default function EM1001(props) { 
    const codemenu = props.codemenu; 
    const scrname = props.codemenu + " - " + props.scrname;  
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userID] = useState(props.data.tb[0].UserID);
    const sql2 = "EM1001";
    //const [UserRoles] = useState(props.data.UserRoles);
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
    const [Tabview] = useState('g');

    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');

    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffLocationCode, setFFLocationCode] = useState('');
    const [ffUserID, setFFUserID] = useState('');
    const [ffType, setFFType] = useState('');
    const [ffBlocked, setFFBlocked] = useState('');
    const [ffRef, setFFRef] = useState('');

    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const OpenModal = (type,title,content,typeW,item) =>{
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);        
        if(type===100){      

        }else{
            setContentModal(content);
            setTypeWModal(typeW.toLowerCase());
        }   
        
    }
    const CloseModal = () =>{
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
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
                        <button className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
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
                    <div className="bodyModal2 flex items-center  max-w-2xl md:w-screen flex-wrap max-[500px]:px-1">
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffFromDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 200, kind: "date", id: "FFRowInput01", mode: "",
                                title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffToDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 201, kind: "date", id: "FFRowInput02", mode: "",
                                title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>                        
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffLocationCode} List={DataLocation} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 202, kind: "select", id: "FFRowInput03", mode: "",
                                title: "Địa điểm", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>                         
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffType} List={DataType} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 204, kind: "select", id: "FFRowInput04", mode: "",
                                title: "Phân loại", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffUserID} List={ListUser} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 206, kind: "select", id: "FFRowInput07", mode: "",
                                title: "User", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>                        
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffRef} List={listRef} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 205, kind: "select", id: "FFRowInput05", mode: "",
                                title: "Chỉ định TD", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>                     
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffBlocked} List={listBlocked} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 203, kind: "select", id: "FFRowInput06", mode: "",
                                title: "Khóa", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                                              
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);
                                GetListDef(1);
                            }}>
                            <BsSearch size={16} color='#fff' className='mr-1'/>
                            Thực hiện
                        </button>
                    </div>
                </div>
            );
        }
    }
    const NextPreviousList = (p) => {
        setLoading(true);
        let fp = p - 1;
        if (PageRecord * p > listDef.length) {
            fp = Math.ceil((listDef.length / PageRecord)) - 1;
            p = listDef.length / PageRecord;
        }
        if (fp < 0) {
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
    
    const [sumC, setSumC] = useState(null);
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        setListDef([]);
        let strSQL = " ";
        strSQL += "EXECUTE [dbo].[" + sql2 +"] ";
        strSQL += "'" + ffFromDate + "'";
        strSQL += ",'" + ffToDate + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffLocationCode,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffUserID,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffType,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffBlocked,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffRef,"") + "'";
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if(h){
            let list0 = h.value[0]; 
            if(list0){     
                let fp = 0;
                if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
                let list2 = list0.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
                setListDef(list0);
                setListDefFilter(list2);
                setListRecord(list0.length);
                setFrRecord(parseInt((fp * PageRecord) + 1));
                let tr = parseInt(PageRecord * p);
                if (tr > list0.length) { tr = list0.length; }
                setToRecord(tr);
                let res = ({ Sum: [],Aproved: [],Runing: [],Complete: [],Cancel: [],TotalHour:[],CountUser:[],CountUserCheckIn:[],CountVote:[],CountVoteComplete:[],perc:[] }); 
                let Sum = 0;
                let Aproved = 0;
                let Runing = 0;
                let Complete = 0;
                let Cancel = 0;
                let TotalHour = 0;
                let CountUser = 0;
                let CountUserCheckIn = 0;
                let CountVote = 0;
                let CountVoteComplete = 0;
                let perc = 0;
                for (let i = 0; i < list0.length; i++) {
                    let item = list0[i];
                    Aproved += parseInt(AccessData.IsDBNULL(item.Aproved, 0));
                    Runing += parseInt(AccessData.IsDBNULL(item.Runing, 0));
                    Complete += parseInt(AccessData.IsDBNULL(item.Complete, 0));
                    Cancel += parseInt(AccessData.IsDBNULL(item.Cancel, 0));
                    TotalHour += parseInt(AccessData.IsDBNULL(item.TotalHour, 0));
                    CountUser += parseInt(AccessData.IsDBNULL(item.CountUser, 0));
                    CountUserCheckIn += parseInt(AccessData.IsDBNULL(item.CountUserCheckIn, 0));
                    CountVote += parseInt(AccessData.IsDBNULL(item.CountVote, 0));
                    CountVoteComplete += parseInt(AccessData.IsDBNULL(item.CountVoteComplete, 0));
                }
                Sum = Aproved + Runing + Complete + Cancel;
                if(Sum!==0){
                    perc = (Complete*100)/Sum;
                }
                if (Aproved !== 0) { res.Aproved.push(AccessData.FormatCurrency(Aproved, 0, ',')); }else{ res.Aproved.push(''); }                
                if (Runing !== 0) { res.Runing.push(AccessData.FormatCurrency(Runing, 0, ',')); }else{ res.Runing.push(''); }
                if (Complete !== 0) { res.Complete.push(AccessData.FormatCurrency(Complete, 0, ',')); }else{ res.Complete.push(''); }                
                if (Cancel !== 0) { res.Cancel.push(AccessData.FormatCurrency(Cancel, 0, ',')); }else{ res.Cancel.push(''); }
                if (TotalHour !== 0) { res.TotalHour.push(AccessData.FormatCurrency(TotalHour, 0, ',')); }else{ res.TotalHour.push(''); }                
                if (CountUser !== 0) { res.CountUser.push(AccessData.FormatCurrency(CountUser, 0, ',')); }else{ res.CountUser.push(''); }
                if (CountUserCheckIn !== 0) { res.CountUserCheckIn.push(AccessData.FormatCurrency(CountUserCheckIn, 0, ',')); }else{ res.CountUserCheckIn.push(''); }                
                if (CountVote !== 0) { res.CountVote.push(AccessData.FormatCurrency(CountVote, 0, ',')); }else{ res.CountVote.push(''); }
                if (CountVoteComplete !== 0) { res.CountVoteComplete.push(AccessData.FormatCurrency(CountVoteComplete, 0, ',')); }else{ res.CountVoteComplete.push(''); } 
                if (Sum !== 0) { res.Sum.push(AccessData.FormatCurrency(Sum, 0, ',')); }else{ res.Sum.push(''); }
                if (perc !== 0) { res.perc.push(AccessData.FormatCurrency(perc, 2, ',')); }else{ res.perc.push(''); }
                setSumC(res);
            }            
        }
        setLoading(false);        
    }
    // const searchListDef2 = (text) => {
    //     setTextSearch(text);
    //     let fp = PageF - 1;
    //     if (text) {
    //         const newData = listDef.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).map(x => {
    //                 te += item[x] + ";";
    //             });
    //             te = te.toString().toLowerCase();
    //             const textData = text.replaceAll('%', '.*').toLowerCase();
    //             let regex = new RegExp(textData);
    //             return regex.test(te) === true;
    //         });
    //         setListDefFilter(newData);
    //         setListRecord(newData.length);
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if (tr > newData.length) { tr = newData.length; }
    //         setToRecord(tr);
    //     } else {
    //         setListDefFilter(listDef);
    //         setListRecord(listDef.length);
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if (tr > listDef.length) { tr = listDef.length; }
    //         setToRecord(tr);
    //     }
    // }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        }
    }
    const HandlerRowInputChange = (value,type) => { 
        if(parseInt(type)===200){
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        }else if(parseInt(type)===201){
            setffToDate(moment(value).format('yyyy-MM-DD'));
        }else if(parseInt(type)===202){
            setFFLocationCode(AccessData.IsDBNULL(value,""));
        }else if(parseInt(type)===203){
            setFFBlocked(AccessData.IsDBNULL(value,""));
        }else if(parseInt(type)===204){
            setFFType(AccessData.IsDBNULL(value,""));
        }else if(parseInt(type)===205){
            setFFRef(AccessData.IsDBNULL(value,""));
        }else if(parseInt(type)===206){
            setFFUserID(AccessData.IsDBNULL(value,""));
        }
    }
    // const [DataIntLK, setDataIntLK] = useState([]);
    const [DataType, setDataType] = useState([]);
    //const [DataStatus, setDataStatus] = useState([]);
    const [DataLocation, setDataLocation] = useState([]);
    const getListDataInt = async () => {
        let strSQL = " ";
        strSQL += " SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] ";
        strSQL += " FROM [DataIntLookup] d ";
        strSQL += " WHERE d.[YourReference] = N'DMeetType' AND d.[Type] = 68";
        strSQL += " ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID]";
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if(h){
            let list = h.value[0];   
            if(list){
                setDataType(list);
            }            
        }        
    }
    const getListLocation = async () => {
        let strSQL = " ";
        strSQL += " SELECT [RowID],[Code],[Name],[StructureCode],[Volume],[Area],[Contact],[PhoneNumber],[OrganizationCode],[Blocked],[BlockedReason],[Actived],[LastDateModified],[LastUserModified],[LoginID]";
        strSQL += " FROM [DMeetingDepartment] WHERE [Blocked]=0";
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let newdt = list.map((item) => ({
                    label: item.Name +" "+item.Code,
                    value: item.Code,
                    item: item
                }));
                setDataLocation(newdt);
            }
        }
    }  
    
    // const ReverseStringtoArrayObj = (str) => {
    //     let valuesArrObj = ([]);
    //     if(str!==""){
    //         let valuesArr = str.split(';');
    //         valuesArr.forEach((val) => {
    //             if(AccessData.IsDBNULL(val,"")!==""){
    //                 let [fn,fd] = val.split('|');
    //                 let an = AccessData.IsDBNULL(fn,"");
    //                 let ad = AccessData.IsDBNULL(fd,"");
    //                 if(ad==="0_"){
    //                     ad = "";
    //                 }
    //                 if(an!=="" && an !=="0_"){
    //                     valuesArrObj.push({
    //                         FileName: an,
    //                         Description:ad
    //                     })
    //                 }
    //             } 
    //         })
    //     }
    //     return valuesArrObj;

    const [loading, setLoading] = useState(false);
    const [listBlocked] = useState([{value:'',label:"Tất cả"},{value:0,label:"Không khóa"},{value:1,label:"Đã khóa"}]);
    const [listRef] = useState([{value:'',label:"Tất cả"},{value:0,label:"Không"},{value:1,label:"Có"}]);
    const [ListUser, setListUser] = useState([]);

    const getListUser = async () => {
        let strSQL = " ";
        strSQL += " select [User ID] [UserID], [User Setup].[Name] [Description], [Email], [Cell Phone] [PhoneNumber] ,";
        strSQL += " [MasterTable11] [QRCode], [OrganizationCode], [OrganizationLevel],e.[E-Mail] [eEmail],e.[Phone No_] [ePhoneNo]";
        strSQL += " from [User Setup] LEFT JOIN [Employee] e ON [User Setup].[Employee No_]=e.[No_]";
        strSQL += " WHERE [Active] = 1";
        strSQL += " ORDER BY UserID";
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if(h){
            let list = h.value[0];
            if (list) {
                let newdt = list.map((item) => ({
                    label: item.Description +" "+item.UserID+" "+item.PhoneNumber,
                    value: item.UserID,
                    item: item
                }));
                setListUser(newdt);
            }           
        }        
    }


    useEffect(() => {
        let t = AccessData.CheckRolesUser(UserRoles, codemenu);
        setMenuRoles(t[0]);
        (async () => {
            await getListDataInt();
            await getListLocation();
            await getListUser();
        })();
    }, []);

    return (
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1 relative p-1'>
                {/* <BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }}/>
                <p className="self-center font-medium">{scrname}</p> */}
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
                <div className='flex-row flex-wrap h-full w-20 absolute right-0 pr-2'>
                    <div className='flex flex-row ml-auto justify-center items-center h-6 w-6 bg-white hover:bg-blue-800 border-2 border-gray-400 hover:border-blue-400 rounded-sm cursor-pointer'
                        title="Lọc dữ liệu" onClick={debounce(() => { OpenModal(500, "Lọc dữ liệu", "", '', null); }, 500)}>
                        <LuFilter size={18} className='text-gray-600 text-center hover:text-blue-100' />
                    </div>
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className={`flex flex-wrap h-full w-full overflow-x-hidden py-1 px-1 ${listDef.length>0?"bg-white":""}`}>
                    {listDef.length > 0 ? (
                        <div className="h-[500px] max-[500px]:h-[400px] w-screen overflow-auto my-1">
                            <table className="table-auto w-full">
                                <thead className="sticky -top-[1px]">
                                    <tr>
                                        <th className='text-center'>{"Thời gian"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Tổng"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Đã duyệt"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Đang họp"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Hoàn thành"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Đã hủy"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Tỷ lệ"}<br/>{"hoàn thành"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"T.G họp(m)"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Tham dự"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"CheckIn"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Biểu quyết"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Biểu quyết"}<br/>{"hoàn thành"}</th>
                                    </tr>
                                    {sumC ? (
                                        <tr>
                                            <th className={`text-center font-bold text-sm bg-yellow-100`}>{"Tổng cộng"}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.Sum, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.Aproved, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.Runing, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.Complete, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.Cancel, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.perc, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.TotalHour, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.CountUser, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.CountUserCheckIn, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.CountVote, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.CountVoteComplete, '')}</th>
                                        </tr>
                                    ) : (<></>)}
                                </thead>
                                <tbody>
                                    {listDefFilter.length > 0 && listDefFilter.map((item, i) => {
                                        let cs = "";
                                        let d = moment(item.SYear+"-"+item.SMonth+"-01").format('yyyy, MMM');
                                        let Aproved = "";
                                        if (parseInt(AccessData.IsDBNULL(item.Aproved,0)) !== 0) { Aproved = AccessData.FormatCurrency(item.Aproved, 0, ','); }
                                        let Runing = "";
                                        if (parseInt(AccessData.IsDBNULL(item.Runing,0)) !== 0) { Runing = AccessData.FormatCurrency(item.Runing, 0, ','); }
                                        let Complete = "";
                                        if (parseInt(AccessData.IsDBNULL(item.Complete,0)) !== 0) { Complete = AccessData.FormatCurrency(item.Complete, 0, ','); }
                                        let Cancel = "";
                                        if (parseInt(AccessData.IsDBNULL(item.Cancel,0)) !== 0) { Cancel = AccessData.FormatCurrency(item.Cancel, 0, ','); }
                                        let Sum = "";
                                        if (parseInt(item.Aproved+item.Runing+item.Complete+item.Cancel) !== 0) { Sum = AccessData.FormatCurrency(parseInt(item.Aproved+item.Runing+item.Complete+item.Cancel), 0, ','); }
                                        let TotalHour = "";
                                        if (parseInt(AccessData.IsDBNULL(item.TotalHour,0)) !== 0) { TotalHour = AccessData.FormatCurrency(item.TotalHour, 0, ','); }
                                        let CountUser = "";
                                        if (parseInt(AccessData.IsDBNULL(item.CountUser,0)) !== 0) { CountUser = AccessData.FormatCurrency(item.CountUser, 0, ','); }
                                        let CountUserCheckIn = "";
                                        if (parseInt(AccessData.IsDBNULL(item.CountUserCheckIn,0)) !== 0) { CountUserCheckIn = AccessData.FormatCurrency(item.CountUserCheckIn, 0, ','); }
                                        let CountVote = "";
                                        if (parseInt(AccessData.IsDBNULL(item.CountVote,0)) !== 0) { CountVote = AccessData.FormatCurrency(item.CountVote, 0, ','); }
                                        let CountVoteComplete = "";
                                        if (parseInt(AccessData.IsDBNULL(item.CountVoteComplete,0)) !== 0) { CountVoteComplete = AccessData.FormatCurrency(item.CountVoteComplete, 0, ','); }                                        
                                        let perc = "";
                                        if (parseInt(item.Aproved+item.Runing+item.Complete+item.Cancel) !== 0 && (parseInt(item.Complete)*100)/parseInt(item.Aproved+item.Runing+item.Complete+item.Cancel)!==0) { perc = AccessData.FormatCurrency(((parseInt(item.Complete)*100)/parseInt(item.Aproved+item.Runing+item.Complete+item.Cancel)),2,","); }
                                        return (
                                            <tr className={`${cs} hover:bg-slate-200`} key={i + 1}>
                                                <td className={`w-24 max-w-24 text-center text-xs font-bold bg-blue-50`}>{d}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${Sum!==""?"":""}`}>{Sum}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${Aproved!==""?"":""}`}>{Aproved}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${Runing!==""?"":""}`}>{Runing}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${Complete!==""?"":""}`}>{Complete}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${Cancel!==""?"":""}`}>{Cancel}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${perc!==""?"":""}`}>{perc}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${TotalHour!==""?"":""}`}>{TotalHour}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${CountUser!==""?"":""}`}>{CountUser}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${CountUserCheckIn!==""?"":""}`}>{CountUserCheckIn}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${CountVote!==""?"":""}`}>{CountVote}</td>
                                                <td className={`w-24 max-w-24 text-center text-xs hover:bg-slate-400 hover:text-white ${CountVoteComplete!==""?"":""}`}>{CountVoteComplete}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (null)} 
                    <div className="flex flex-wrap w-full items-center justify-center">
                        <div className={`flex flex-row w-full items-center justify-center ${listDef.length > 0 ? "mt-2" : "h-80"}`}>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>            
            ) : (null)}   
            {showModal === true  ? (
                <>
                    <div className="modal" id="md1">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {loading === true && showModal === false ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}
