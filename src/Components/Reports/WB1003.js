import React, {useEffect, useState} from 'react';
import { BsArrowLeft,BsSearch } from "react-icons/bs";
import { GrClose } from "react-icons/gr";
import {LuFilter } from "react-icons/lu";
import AccessData from '../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
//import Loading2 from '../Assets/Loading2.gif';
import Pagination from '../Views/Pagination/Pagination';
//import RowInput from '../Views/RowInput/RowInput';
//import Button from '../Views/Button/Button';
//import logocmp from '../Assets/Logo.png';
import HeaderReport from '../Views/Reports/HeaderReport';
import FunctionReport from '../Views/Reports/FunctionReport';
import RowInput from '../Views/RowInput/RowInput';
import HeaderPage from '../Views/Menu/HeaderPage';
import { Loading } from '../Common';
export default function WB1003(props) {
    const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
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
    //const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [Tabview] = useState('g');
    
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-MM-DD'));   
    const [ffEmployee, setFFEmployee] = useState('');   
    const [ffDepartment, setFFDepartment] = useState(''); 
    const [ffStatus, setFFStatus] = useState('');
    const [ffDocumentNo, setFFDocumentNo] = useState('');
    const [ffCate, setFFCate] = useState('');
    
    
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const OpenModal = (type,title,content,typeW,item) =>{
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        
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
                <div className="flex flex-col h-full w-full bg-white overflow-y-hidden">
                    <div className="flex flex-row w-full max-[1299px]:w-screen h-10 p-1 justify-between bg-black">
                        <FunctionReport type={0} CloseReport={CloseModal} ListItem={null}/>
                    </div>
                    <div className="flex flex-wrap justify-center w-screen h-[700px] overflow-y-auto">
                        <div className="flex flex-col flex-wrap w-[1080px] bg-gray-100 item-start">
                            <div className='flex flex-row flex-wrap w-full h-[130px] justify-center items-start'>
                                <HeaderReport type={0} codereport={"WB1001"} namereport={"THỐNG KÊ CÔNG VIỆC THỰC HIỆN THEO NHÂN VIÊN"} params={{}} />
                            </div>
                            <div className='flex flex-row w-full justify-center mt-1'>
                                
                            </div>
                        </div>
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
                    <div className="bodyModal2 flex items-center max-w-2xl flex-wrap max-[500px]:px-1">
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffFromDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 200, kind: "date", id: "FFRowInput01", mode: "",
                                title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffToDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 201, kind: "date", id: "FFRowInput02", mode: "",
                                title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffDepartment} List={listDepartment} type={0} params={{
                                readOnly: false, allowClear: true,showSearch: true, type: 0, kind: "select", id: "FFRowInput03", mode: "",
                                title: "Phòng ban", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffEmployee} List={listEmp} type={0} params={{
                                readOnly: false, allowClear: true,showSearch: true, type: 1, kind: "select", id: "FFRowInput04", mode: "",
                                title: "Nhân viên", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffCate} List={DataCate} type={0} params={{
                                readOnly: false, allowClear: true, type: 4, kind: "select", id: "FFRowInput09", mode: "",
                                title: "Phân loại", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffDocumentNo} List={null} type={0} params={{
                                readOnly: false, allowClear: false,showSearch: false, type: 2, kind: "input", id: "FFRowInput05", mode: "",
                                title: "Case", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffStatus} List={DataStatus} type={0} params={{
                                readOnly: false, allowClear: true,showSearch: true, type: 3, kind: "select", id: "FFRowInput06", mode: "",
                                title: "Trạng thái", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
                            <BsSearch size={16} color='#fff' className='mr-1'/>
                            Thực hiện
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
                    <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentNotic}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseNotic()}>
                            Close
                        </button>
                    </div>
                </div>
            );
        }
    }
    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);

    const [sumC, setSumC] = useState(null);
    const GetListDef = async (p) =>{
        setLoading(true);
        let strSQL = " ";
        strSQL += "EXECUTE [dbo].[WB1003] ";
        strSQL += "'" + ffFromDate + "'";
        strSQL += ",'" + ffToDate + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffEmployee,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffDepartment,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffDocumentNo,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffCate,"") + "'";
        if(ffStatus===""){
            strSQL += ",0" ; 
        }else{            
            strSQL += "," + AccessData.IsDBNULL(ffStatus,0) ;  
        }
        //console.log(strSQL);
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);  
        let res = ({ sumpd: [],sumad: [],sumper: [] }); 
        let pd = 0;
        let ad = 0;
        let per = 0;
        if(h){
            let list = h.value[0]; 
            if (list) {
                for (let i = 0; i < list.length; i++) {
                    let item = list[i];
                    pd += parseInt(AccessData.IsDBNULL(item.PlanDur, 0));
                    ad += parseInt(AccessData.IsDBNULL(item.ActDur, 0));
                }
                let spd = "";
                if (pd !== 0) { spd = AccessData.FormatCurrency(pd, 0, ','); }
                let sad = "";
                if (ad !== 0) { sad = AccessData.FormatCurrency(ad, 0, ','); }
                if(pd!==0){
                    if(ad>pd){
                        per = (((ad-pd)*100)/pd)*(-1);
                    }else{
                        per = (ad*100)/pd;
                    }
                }
                res.sumpd.push(spd);
                res.sumad.push(sad);
                res.sumper.push(AccessData.FormatCurrency(per, 2, ','));
                setSumC(res);
                let fp = 0;
                if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
                let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
                setListDef(list);
                setListDefFilter(list2);
                setListRecord(list.length);
                setFrRecord(parseInt((fp * PageRecord) + 1));
                let tr = parseInt(PageRecord * p);
                if (tr > list.length) { tr = list.length; }
                setToRecord(tr);
            }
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
  
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }

    const HandlerRowInputChange = (value,type) => {
        //console(type,value);
        if(parseInt(type)===0){
            setFFDepartment(value);
        } else if(parseInt(type)===1){
            setFFEmployee(value);
        } else if(parseInt(type)===2){
            setFFDocumentNo(value);
        } else if(parseInt(type)===3){
            setFFStatus(parseInt(value));
        }  else if(parseInt(type)===4){
            setFFCate(value);
        }        
        else if(parseInt(type)===200){
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        }
        else if(parseInt(type)===201){
            setffToDate(moment(value).format('yyyy-MM-DD'));
        }
    }

    const [listEmp, setListEmp] = useState([]);
    const getListEmp = async () => {
        let strSQL = " ";       
        strSQL += " SELECT e.[No_] [No],e.[Name],e.[E-Mail] [EMail],e.[Address] [Address],e.[Birth Date] [BirthDate],d.[Description] [genname],e.[Department],e.[Phone No_] [PhoneNo] FROM [Employee] e ";
        strSQL += " LEFT JOIN [DataIntLookup] d ON e.[Sex] = d.[Code] AND d.[YourReference] = N'gen'";
        strSQL += " WHERE e.[No_]!= '' AND e.[Name]!= '' AND e.[Blocked] = 0 ";
        strSQL += " ORDER BY e.[No_] ";
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    text: item.No + " " +item.Name + " " +item.EMail + " " +item.Address+ " " +item.Address,
                    label:  item.No + " " + item.Name+ " " +item.EMail,
                    value: item.No,
                    item:item
                }));
                setListEmp(ListData);
            }
        }
    }
    const [listDepartment, setListDepartment] = useState([]);
    const getListDepartment = async () => {
        let strSQL = " ";
        strSQL += " SELECT e.[Code],e.[Name] FROM [Department] e ";
        strSQL += " ORDER BY e.[Code] ";
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code,
                    item:item
                }));
                setListDepartment(ListData);
            }
        }
    }
    const [DataStatus, setDataStatus] = useState([]);
    const getListDataInt = async () => {
        let strSQL = " ";
        strSQL += " SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] ";
        strSQL += " FROM [DataIntLookup] d ";
        strSQL += " WHERE d.[YourReference] = N'workbase' AND d.[Type]=0 AND d.[Code] IN ('3','4','100','104','105')";
        strSQL += " ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID]";
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Description, 
                    value: parseInt(item.Code),
                    item:item
                }));
                setDataStatus(newdt2);
            }              
        }        
    }

    const [DataCate, setDataCate] = useState([]);
    const getListDataCate = async () => {
        let strSQL = " ";
        strSQL += " SELECT d.[RowID],d.[Code],d.[Description] ";
        strSQL += " FROM [WorkBaseCategory] d ";
        strSQL += " ORDER BY d.[Code],d.[Description]";
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);  
        if(h){
            let list = h.value[0];   
            if (list) {
                let newdt = list.map((item) => ({
                    label: item.Description,
                    value: item.Code,
                    item: item
                }));
                setDataCate(newdt);
            }
        }        
    } 



    
    useEffect(() => {   
        (async () => {
            await getListEmp();
            await getListDepartment();
            await getListDataInt();
            await getListDataCate();
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);

        })(); 
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1 relative'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
                {/* <BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }}/>
                <p className="self-center font-medium">{scrname}</p> */}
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
                                        <th>{"Công việc"}</th>
                                        <th className='w-40 max-w-40 text-center'>{"Nhân viên"}</th>
                                        <th className='w-28 max-w-28 text-center'>{"Bắt đầu"}</th>
                                        <th className='w-28 max-w-28 text-center'>{"Kết thúc"}</th>
                                        <th className='w-28 max-w-28 text-center'>{"Hoàn thành"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Kế hoạch(h)"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Thực hiện(h)"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"% Thời gian"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"Trạng thái"}</th>
                                    </tr>
                                    {sumC ? (
                                        <tr>
                                            <th className={`text-end font-bold text-sm bg-yellow-50`}>{"Tổng cộng"}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-50`}>{""}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-50`}>{""}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-50`}>{""}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-50`}>{""}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-50`}>{AccessData.IsDBNULL(sumC.sumpd, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-50`}>{AccessData.IsDBNULL(sumC.sumad, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-50`}>{AccessData.IsDBNULL(sumC.sumper, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-50`}>{""}</th>
                                        </tr>
                                    ) : (<></>)}
                                </thead>
                                <tbody>
                                    {listDefFilter.length > 0 && listDefFilter.map((item, i) => {
                                        let cs = "";
                                        let docno = AccessData.IsDBNULL(item.No, '');
                                        let docname = AccessData.IsDBNULL(item.Name, '');                                        
                                        let url = "WB6000/"+Employee+"_99_"+docno+"_99_" + moment(ffFromDate).format('yyyy_02_MM_02_DD').toString() + "_99_" + moment(ffToDate).format('yyyy_02_MM_02_DD').toString() + "/0/";
                                        let std = moment(item.StartingDate).format('DD-MM-yyyy HH:mm');
                                        let edd = moment(item.EndingDate).format('DD-MM-yyyy HH:mm');
                                        let cpd = "";
                                        if(parseInt(item.Status)===100){cpd= moment(item.CompletedDate).format('DD-MM-yyyy HH:mm');}
                                        let per = 0;
                                        if(parseInt(item.PlanDur)!==0){
                                            if(parseInt(item.ActDur)>parseInt(item.PlanDur)){
                                                per = ((parseInt(item.ActDur)-parseInt(item.PlanDur))*(-1)*100)/parseInt(item.PlanDur);
                                            }else{
                                                per = (parseInt(item.ActDur)*100)/parseInt(item.PlanDur);
                                            }
                                        }
                                        let spd = "";
                                        let sad = "";
                                        let spr = "";
                                        if(parseInt(item.PlanDur)!==0){spd=AccessData.FormatCurrency(item.PlanDur,0,0);}
                                        if(parseInt(item.ActDur)!==0){sad=AccessData.FormatCurrency(item.ActDur,0,0);}
                                        if(per!==0){spr=AccessData.FormatCurrency(per,2,0);}
                                        return (
                                            <tr className={`${cs} hover:bg-slate-200`} key={i + 1}>
                                                <td className='text-xs text-ellipsis'><a href={AccessData.urlcheck + url} target='_blank' className='font-bold cursor-pointer' title='Nhấn để mở chi tiết'>{"#" + docno}</a>{" " + docname}</td>
                                                <td className='w-40 max-w-40 text-nowrap text-ellipsis overflow-hidden'>{AccessData.IsDBNULL(item.EmpName, '') +" #" + AccessData.IsDBNULL(item.ENo, '')}</td>
                                                <td className='w-28 max-w-28 text-center text-xs'>{std}</td>
                                                <td className='w-28 max-w-28 text-center text-xs'>{edd}</td>
                                                <td className='w-28 max-w-28 text-center text-xs'>{cpd}</td>
                                                <td className='w-24 max-w-24 text-center text-sm hover:bg-slate-400 hover:text-white'>{spd}</td>
                                                <td className='w-24 max-w-24 text-center text-sm hover:bg-slate-400 hover:text-white'>{sad}</td>
                                                <td className='w-24 max-w-24 text-center text-sm hover:bg-slate-400 hover:text-white'>{spr}</td>
                                                <td className='w-24 max-w-24 text-center'>
                                                    <div className={`flex p-1 rounded-sm text-xs font-semibold ${parseInt(item.Status) === 404 ? "BoxSt404" :(parseInt(item.Status) === 100 ? "BoxSt100" : ((parseInt(item.Status) === 2 ? "BoxSt2" : 
                                                        ((parseInt(item.Status) === 3 ? "BoxSt3" :((parseInt(item.Status) === 4 ? "BoxSt4" : (parseInt(item.Status) === 104 ? "BoxSt404" : (parseInt(item.Status) === 105 ? "BoxSt105" : ("text-gray-600 bg-gray-200"))))))))))}`}>
                                                        {AccessData.IsDBNULL(item.StatusName, '')}
                                                    </div>
                                                </td>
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
            {showModal === true && showNotic === false ? (
                <>
                    {/* <div className=" flex flex-row overflow-x-auto outline-none focus:outline-none w-screen h-screen z-50 inset-0 fixed top-0 left-0" id="md1">
                        <div className="flex flex-row w-full max-[1299px]:w-[1300px]">
                            {ReturnModal()}
                        </div>                      
                    </div>                 */}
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
            {loading === true && showModal === false && showNotic === false ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

