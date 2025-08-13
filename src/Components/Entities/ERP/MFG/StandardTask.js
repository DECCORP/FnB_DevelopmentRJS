import {useEffect, useState} from 'react';
import {BsSearch,BsInfo} from "react-icons/bs";
// import {FaPlus} from "react-icons/fa6";
// import {MdClose} from "react-icons/md";
// import {RiEdit2Line} from "react-icons/ri";
import {TfiFilter} from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
// import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import TabContent from '../../../Views/TabContent/TabContent';

import StandardTaskItem from './StandardTaskItem';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';

export default function StandardTask(props) {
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
    //const [employeeName] = useState(props.data.tb[0].EmployeeName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [Tabview, setTabview] = useState('g');
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const OpenModal = (type,title,content,typeW,item) =>{
        if (type !== "d") {
            setShowModal(true);
            setTypeModal(type);
            setTitleModal(title);
            setContentModal(content);
            setTypeWModal(typeW.toLowerCase());
        }
        if(type===1){
            ResetValueColumn();
            (async () => {
                await GetListStandardTask("");
            })();
        }else if(type===2 || type===22 || type === "d"){
            if(item){
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setCode(AccessData.IsDBNULL(item.Code, ''));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setWorkBy(AccessData.IsDBNULL(item.WorkBy, 0));
                setType(AccessData.IsDBNULL(item.Type, 0));
                setSalaryGroup(AccessData.IsDBNULL(item.SalaryGroup, ''));
                setDescription1(AccessData.IsDBNULL(item.Description1, ''));
                setTotaling(AccessData.IsDBNULL(item.Totaling, ''));
                setNextOperationNo(AccessData.IsDBNULL(item.NextOperationNo, ''));
                setOperationNo(AccessData.IsDBNULL(item.OperationNo, 0));
                setRunTime(AccessData.IsDBNULL(item.RunTime, 0));
                setRunTime1(AccessData.IsDBNULL(item.RunTime1, 0));
                setRunTime2(AccessData.IsDBNULL(item.RunTime2, 0));
                setMethodCapacity(AccessData.IsDBNULL(item.MethodCapacity, 0));
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                //setWorkType(AccessData.IsDBNULL(item.WorkType, 0));
                // setRate(AccessData.IsDBNULL(item.Rate, 0));
                // setShortName(AccessData.IsDBNULL(item.ShortName, ''));
                // setTaskGroup(AccessData.IsDBNULL(item.TaskGroup, ''));
                // setPreviousOperationNo(AccessData.IsDBNULL(item.PreviousOperationNo, ''));
                // setTimeMachine(AccessData.IsDBNULL(item.TimeMachine, 0));
                // setTypeStandardTask(AccessData.IsDBNULL(item.TypeStandardTask, 0));
                // setDepartment(AccessData.IsDBNULL(item.Department, ''));
                // setCalNetweight(AccessData.IsDBNULL(item.CalNetweight, 0));
                // setField4(AccessData.IsDBNULL(item.Field4, ''));
                // setQuota(AccessData.IsDBNULL(item.Quota, ''));
                // setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                // setLastDateModified(AccessData.IsDBNULL(item.LastDateModified, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setLastUserModified(AccessData.IsDBNULL(item.LastUserModified, ''));
                // setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                
                (async () => {
                    await GetListStandardTask(AccessData.IsDBNULL(item.Code, ''));
                })();
            }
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
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
        }else if(typeModal===1 || typeModal===2){
            let bgro = "";
            if(typeModal===2 || typeModal===22){bgro = "bg-gray-100 text-gray-500";}
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={Code} List={null} type={0} params={{ readOnly: typeModal===2 || typeModal===22?true:false, allowClear: false, type: 0, kind: "input", id: "RowInput01", mode: "", 
                                title: "Mã",require:" (*)",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: `inputstyle2 font-medium ${bgro}` }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={Description} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 1, kind: "input", id: "RowInput02", mode: "", 
                                title: "Diễn giải",require:" (*)",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>      
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={Type} List={ListType} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false,showSearch:true, type: 3, kind: "select", id: "RowInput03", mode: "",  
                                title: "Loại",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={Totaling} List={ListTotalling} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: true, type: 6, kind: "select", id: "RowInput04", mode: "multiple", 
                                title: "Tổng gộp",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={WorkBy} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 2, kind: "int", id: "RowInput05", mode: "", 
                                title: "Cách thức",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={Description1} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 5, kind: "input", id: "RowInput06", mode: "", 
                                title: "Ghi chú",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>   
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={MethodCapacity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 12, kind: "int", id: "RowInput07", mode: "", 
                                title: "PP tính c.suất",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={NextOperationNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 7, kind: "input", id: "RowInput08", mode: "", 
                                title: "QT tiếp theo",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>    
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={OperationNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 8, kind: "int", id: "RowInput09", mode: "", 
                                title: "Quy trình",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>    
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={RunTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 9, kind: "decimal", id: "RowInput10", mode: "", 
                                title: "TG chạy",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>     
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={RunTime1} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 10, kind: "decimal", id: "RowInput11", mode: "", 
                                title: "TG chạy 1",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>    
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={RunTime2} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 11, kind: "decimal", id: "RowInput12", mode: "", 
                                title: "TG chạy 2",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>      
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={SalaryGroup} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 4, kind: "input", id: "RowInput13", mode: "", 
                                title: "Nhóm lương",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>           
                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                          
                        {parseInt(RowID) > 0 &&  typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)} 
                    </div>
                </div>
            );
        }else if(typeModal===104){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => {Delete();CloseModal()},500)}>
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
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        <RowInput valueinput={ffStatus} List={ListStatus} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 501, kind: "select", id: "FFRowInput099", mode: "",
                                title: "Trạng thái", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
                            <BsSearch size={16} color='#fff' className='mr-1'/>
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
                    <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg max-[700px]:text-sm font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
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
    //const [listBlocked] = useState([{value:'',label:"Tất cả"},{value:"0",label:"Không khóa"},{value:'1',label:"Đã khóa"}]);    
    const [ffStatus, setFFStatus] = useState('');
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    // const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const ResetValueColumn = () => { 
        setRowID(0);
        setCode('');
        setDescription('');
        setWorkBy(0);
        setType(0);
        setSalaryGroup('');
        setDescription1('');
        setTotaling('');
        setNextOperationNo('');
        setStatus(0);
        setOperationNo(0);
        setRunTime(0);
        setRunTime1(0);
        setRunTime2(0);
        setMethodCapacity(0);
        //setWorkType(0);
        //setRate(0);
        //setPreviousOperationNo('');
        //setTimeMachine(0);
        // setTypeStandardTask(0);
        // setDepartment('');
        // setCalNetweight(0);
        // setField4('');
        // setQuota('');
        //setTaskGroup('');
        //setShortName('');
        // setLoginID('');
        // setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setLastUserModified('');
        // setSourceCode('');

        setItemSelect([]);
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        // setTextSearch('');
        let strSQL = `
        SELECT a.[RowID] RowID
,a.[Code] Code
,a.[Description] Description
,a.[Work By] WorkBy
,a.[Type] Type
,a.[Salary Group] SalaryGroup
,a.[Rate] Rate
,a.[Description1] Description1
,a.[Totaling] Totaling
,a.[Task Group] TaskGroup
,a.[Short Name] ShortName
,a.[Next Operation No_] NextOperationNo
,a.[Previous Operation No_] PreviousOperationNo
,a.[Operation No_] OperationNo
,a.[Run Time] RunTime
,a.[Run Time 1] RunTime1
,a.[Run Time 2] RunTime2
,a.[Time Machine] TimeMachine
,a.[Work Type] WorkType
,a.[Method Capacity] MethodCapacity
,a.[Type Standard Task] TypeStandardTask
,a.[Department] Department
,a.[Cal Netweight] CalNetweight
,a.[Field4] Field4
,a.[Quota] Quota
,a.[Status] Status
,a.[Login ID] LoginID
,a.[Last Date Modified] LastDateModified
,a.[Last User Modified] LastUserModified
,a.[Source Code] SourceCode
,d.[Description] TypeName
,s.[Description] StatusName
    FROM [Standard Task] a LEFT JOIN [DataIntLookup] d ON a.[Type]=d.[Code]
    LEFT JOIN [DataIntLookup] s ON a.[Status]=s.[Code]
    WHERE d.[YourReference]='StandardTask' AND d.[Type]=1 AND s.[YourReference]='master' AND s.[Type]=0
    ${ffStatus!==""?`WHERE a.[Status]=${ffStatus}`:``}
         ORDER BY a.[RowID]`;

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
            if (tr > list.length) { tr = list.length; }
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
        let n = AccessData.IsDBNULL(Code,"");
        let na  = AccessData.IsDBNULL(Description,"");
        if(n === ''){
            check = 1;
            error += 'Bạn chưa nhập mã!!! ';
        } 
        else {
            const newData = listDef.filter((item) => {
                return item.Code.toString().trim().toLowerCase()===n.trim().toLowerCase();
            });
            if(newData.length >0){
                if(newData[0].RowID > 0){                    
                    check = 1;
                    error += 'Mã '+ n +' đã tồn tại!!!\r\n';
                }
            }
        }
        if(na === ""){
            check = 1;
            error += 'Bạn chưa nhập diễn giải!!!\r\n';
        } 
        else{
            const newData = listDef.filter((item) => {
                return item.Description.toString().trim().toLowerCase()===na.trim().toLowerCase();
            });
            if(newData.length >0){
                if(newData[0].RowID > 0){                    
                    check = 1;
                    error += 'Diễn giải '+ na +' đã tồn tại!!!\r\n';
                }
            }
        }     
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = colI.value[0];
            sql = sql.replaceAll('_0Code0_', AccessData.IsDBNULL(Code, ''));
            sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
            sql = sql.replaceAll('_0Work By0_', AccessData.IsDBNULL(WorkBy, 0));
            sql = sql.replaceAll('_0Type0_', AccessData.IsDBNULL(Type, 0));
            sql = sql.replaceAll('_0Salary Group0_', AccessData.IsDBNULL(SalaryGroup, ''));
            sql = sql.replaceAll('_0Description10_', AccessData.IsDBNULL(Description1, ''));
            sql = sql.replaceAll('_0Totaling0_', AccessData.IsDBNULL(Totaling, ''));
            sql = sql.replaceAll('_0Next Operation No_0_', AccessData.IsDBNULL(NextOperationNo, ''));
            sql = sql.replaceAll('_0Operation No_0_', AccessData.IsDBNULL(OperationNo, 0));
            sql = sql.replaceAll('_0Run Time0_', AccessData.IsDBNULL(RunTime, 0));
            sql = sql.replaceAll('_0Run Time 10_', AccessData.IsDBNULL(RunTime1, 0));
            sql = sql.replaceAll('_0Run Time 20_', AccessData.IsDBNULL(RunTime2, 0));
            sql = sql.replaceAll('_0Method Capacity0_', AccessData.IsDBNULL(MethodCapacity, 0));
            sql = sql.replaceAll('_0Status0_', AccessData.IsDBNULL(Status, 0));
            sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(userID, ''));
            // sql = sql.replaceAll('_0Last User Modified0_',AccessData.IsDBNULL(LastUserModified,''));
            // sql = sql.replaceAll('_0Source Code0_',AccessData.IsDBNULL(SourceCode,''));
            // sql = sql.replaceAll('_0Last Date Modified0_',moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // sql = sql.replaceAll('_0Type Standard Task0_',AccessData.IsDBNULL(TypeStandardTask,0));
            // sql = sql.replaceAll('_0Department0_',AccessData.IsDBNULL(Department,''));
            // sql = sql.replaceAll('_0Cal Netweight0_',AccessData.IsDBNULL(CalNetweight,0));
            // sql = sql.replaceAll('_0Field40_',AccessData.IsDBNULL(Field4,''));
            // sql = sql.replaceAll('_0Quota0_',AccessData.IsDBNULL(Quota,''));
            // sql = sql.replaceAll('_0Time Machine0_',AccessData.IsDBNULL(TimeMachine,0));
            // sql = sql.replaceAll('_0Work Type0_',AccessData.IsDBNULL(WorkType,0));
            // sql = sql.replaceAll('_0Previous Operation No_0_',AccessData.IsDBNULL(PreviousOperationNo,''));
            // sql = sql.replaceAll('_0Task Group0_',AccessData.IsDBNULL(TaskGroup,''));
            // sql = sql.replaceAll('_0Short Name0_',AccessData.IsDBNULL(ShortName,''));
            // sql = sql.replaceAll('_0RowID0_',AccessData.IsDBNULL(RowID,0));
            // sql = sql.replaceAll('_0Rate0_', AccessData.IsDBNULL(Rate, 0));
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã thêm mới "+n.toString() +" - "+na.toString()+" thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
                await ReloadDataSelected(AccessData.IsDBNULL(Code, ''));
                CloseModal();
                setTabview("d");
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
        let n = AccessData.IsDBNULL(Code,"");
        let na  = AccessData.IsDBNULL(Description,"");
        let rid  = AccessData.IsDBNULL(RowID,0);
        if(na === ""){
            check = 1;
            error += 'Bạn chưa nhập diễn giải!!!\r\n';
        } 
        else{
            const newData = listDef.filter((item) => {
                return item.Description.toString().trim().toLowerCase()===na.trim().toLowerCase() && item.RowID !== rid;
            });
            if(newData.length >0){
                if(newData[0].RowID > 0){                    
                    check = 1;
                    error += 'Diễn giải '+ na +' đã tồn tại!!!\r\n';
                }
            }
        }          
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{   
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Standard Task",
                "[Description] = N'"+AccessData.IsDBNULL(Description,'')+"',[Work By] = "+AccessData.IsDBNULL(WorkBy, 0)+",[Type] = "+AccessData.IsDBNULL(Type, 0)+",[Salary Group] = N'"+AccessData.IsDBNULL(SalaryGroup,'')+"',[Description1] = N'"+AccessData.IsDBNULL(Description1,'')+"',[Totaling] = N'"+AccessData.IsDBNULL(Totaling,'')+"',[Next Operation No_] = N'"+AccessData.IsDBNULL(NextOperationNo,'')+"',[Operation No_] = "+AccessData.IsDBNULL(OperationNo, 0)+",[Run Time] = "+AccessData.IsDBNULL(RunTime, 0)+",[Run Time 1] = "+AccessData.IsDBNULL(RunTime1, 0)+",[Run Time 2] = "+AccessData.IsDBNULL(RunTime2, 0)+",[Method Capacity] = "+AccessData.IsDBNULL(MethodCapacity, 0)+",[Last Date Modified] = '"+moment(new Date()).format('yyyy-MM-DD HH: mm:ss')+"',[Last User Modified] = N'"+AccessData.IsDBNULL(userID,'')+"'"
                ," [RowID]=" +rid +" AND [Code]=N'"+n+"'");              
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+n +" - "+na+" thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
                await ReloadDataSelected(AccessData.IsDBNULL(itemSelect.Code, ''));
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Delete = async () => { 
        CloseNotic();     
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.Code,"");
        let na  = AccessData.IsDBNULL(itemSelect.Description,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1 || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần hủy!!!\r\n';
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Standard Task","[Status]=104,[Last User Modified]=N'"+userID+"',[Last Date Modified]=GETDATE() "," [RowID]=" +rid +" AND [Code]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã hủy "+n +" - "+na+" thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
                await ReloadDataSelected(AccessData.IsDBNULL(itemSelect.Code, ''));
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể hủy??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const ClickRow = async (item) =>{
        if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
            }else{
                setItemSelect(item);
            }
        }
    }

    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }

    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
        setTabview("g"); 
        ResetValueColumn();
    }
    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới dữ liệu","",'',null);
    }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.Code, '') + " - " + AccessData.IsDBNULL(itemSelect.Description, ''), 'w', null);
    }
    // const OpenModalInfo = async () =>{
    //     OpenModal(22, "Xem thông tin dữ liệu", "", '', itemSelect);
    // }

    const HandlerRowInputChange = (value,type) => {
        if(parseInt(type)===0){
            setCode(AccessData.IsDBNULL(value,""));
        } else if(parseInt(type)===1){
            setDescription(AccessData.IsDBNULL(value,""));
        } else if(parseInt(type)===2){
            setWorkBy(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===3){
            setType(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===4){
            setSalaryGroup(AccessData.IsDBNULL(value,""));
        } else if(parseInt(type)===5){
            setDescription1(AccessData.IsDBNULL(value,""));
        } else if(parseInt(type)===6){
            setTotaling(AccessData.IsDBNULL(value,""));
        } else if(parseInt(type)===7){
            setNextOperationNo(AccessData.IsDBNULL(value,""));
        } else if(parseInt(type)===8){
            setOperationNo(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===9){
            setRunTime(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===10){
            setRunTime1(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===11){
            setRunTime2(AccessData.IsDBNULL(value,0));
        }else if(parseInt(type)===12){
            setMethodCapacity(AccessData.IsDBNULL(value,0));
        }else if(parseInt(type)===501){
            setFFStatus(AccessData.IsDBNULL(value,''));
        }
    }

    const [RowID, setRowID] = useState(0);
    const [Code, setCode] = useState('');
    const [Description, setDescription] = useState('');
    const [WorkBy, setWorkBy] = useState(0);
    const [Type, setType] = useState(0);
    const [SalaryGroup, setSalaryGroup] = useState('');
    const [Description1, setDescription1] = useState('');
    const [Totaling, setTotaling] = useState('');
    const [NextOperationNo, setNextOperationNo] = useState('');
    const [OperationNo, setOperationNo] = useState(0);
    const [RunTime, setRunTime] = useState(0);
    const [RunTime1, setRunTime1] = useState(0);
    const [RunTime2, setRunTime2] = useState(0);    
    const [MethodCapacity, setMethodCapacity] = useState(0);
    const [Status, setStatus] = useState(0);
    //const [WorkType, setWorkType] = useState(0);
    //const [Rate, setRate] = useState(0);
    //const [TaskGroup, setTaskGroup] = useState('');
    //const [ShortName, setShortName] = useState('');
    //const [PreviousOperationNo, setPreviousOperationNo] = useState('');
    //const [TimeMachine, setTimeMachine] = useState(0);
    //const [TypeStandardTask, setTypeStandardTask] = useState(0);
    //const [Department, setDepartment] = useState('');
    //const [CalNetweight, setCalNetweight] = useState(0);
    //const [Field4, setField4] = useState('');
    //const [Quota, setQuota] = useState('');
    // const [LoginID, setLoginID] = useState('');
    // const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [LastUserModified, setLastUserModified] = useState('');
    // const [SourceCode, setSourceCode] = useState('');

    

    const [ListType, setListType] = useState([]);
    const [ListStatus, setListStatus] = useState([]);
    const [ListTotalling, setListTotalling] = useState([]);
    const GetListDataInt = async () => {
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                    FROM [DataIntLookup] d 
                    WHERE d.[YourReference] = N'StandardTask' AND d.[Type]=1 
                    UNION ALL SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                    FROM [DataIntLookup] d 
                    WHERE d.[YourReference] = N'master' AND d.[Type]=0;`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];
            if(list){
                let newdt2 = list.filter((item) => {
                    return item.YourReference==="StandardTask";
                }).map((item) => ({
                    label: item.Description, 
                    value: parseInt(item.Code),
                    item:item
                }));
                setListType(newdt2);
                let newdt3 = list.filter((item) => {
                    return item.YourReference==="master";
                }).map((item) => ({
                    label: item.Description, 
                    value: parseInt(item.Code),
                    item:item
                }));
                setListStatus(newdt3);

            }              
        }        
    }
    const GetListStandardTask = async (CodeOn) =>{
        setLoading(true);
        // setTextSearch('');
        let strSQL = `SELECT a.[RowID] RowID
,a.[Code] Code
,a.[Description] Description
,a.[Work By] WorkBy
,a.[Type] Type
,a.[Salary Group] SalaryGroup
,a.[Rate] Rate
,a.[Description1] Description1
,a.[Totaling] Totaling
,a.[Task Group] TaskGroup
,a.[Short Name] ShortName
,a.[Next Operation No_] NextOperationNo
,a.[Previous Operation No_] PreviousOperationNo
,a.[Operation No_] OperationNo
,a.[Run Time] RunTime
,a.[Run Time 1] RunTime1
,a.[Run Time 2] RunTime2
,a.[Time Machine] TimeMachine
,a.[Work Type] WorkType
,a.[Method Capacity] MethodCapacity
,a.[Type Standard Task] TypeStandardTask
,a.[Department] Department
,a.[Cal Netweight] CalNetweight
,a.[Field4] Field4
,a.[Quota] Quota
,a.[Status] Status
,a.[Login ID] LoginID
,a.[Last Date Modified] LastDateModified
,a.[Last User Modified] LastUserModified
,a.[Source Code] SourceCode
,d.[Description] TypeName
,s.[Description] StatusName
    FROM [Standard Task] a LEFT JOIN [DataIntLookup] d ON a.[Type]=d.[Code]
    LEFT JOIN [DataIntLookup] s ON a.[Status]=s.[Code]
    WHERE d.[YourReference]='StandardTask' AND d.[Type]=1 AND s.[YourReference]='master' AND s.[Type]=0
    WHERE a.[Status] != 104  ORDER BY a.[RowID]`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.filter((item) => {
                    return item.Code!==CodeOn;
                }).map((item) => ({
                    label: item.Description + " " + item.Code, 
                    value: item.Code,
                    item:item
                }));
                setListTotalling(newdt2);
            }  
        }
        setLoading(false);        
    }

    const OpenInfoDetail = (item,type) => {
        OpenModal("d","","","",item);
        setTabview(type);
    }

    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect(null);
        let strSQL = `SELECT a.[RowID] RowID
,a.[Code] Code
,a.[Description] Description
,a.[Work By] WorkBy
,a.[Type] Type
,a.[Salary Group] SalaryGroup
,a.[Rate] Rate
,a.[Description1] Description1
,a.[Totaling] Totaling
,a.[Task Group] TaskGroup
,a.[Short Name] ShortName
,a.[Next Operation No_] NextOperationNo
,a.[Previous Operation No_] PreviousOperationNo
,a.[Operation No_] OperationNo
,a.[Run Time] RunTime
,a.[Run Time 1] RunTime1
,a.[Run Time 2] RunTime2
,a.[Time Machine] TimeMachine
,a.[Work Type] WorkType
,a.[Method Capacity] MethodCapacity
,a.[Type Standard Task] TypeStandardTask
,a.[Department] Department
,a.[Cal Netweight] CalNetweight
,a.[Field4] Field4
,a.[Quota] Quota
,a.[Status] Status
,a.[Login ID] LoginID
,a.[Last Date Modified] LastDateModified
,a.[Last User Modified] LastUserModified
,a.[Source Code] SourceCode
,d.[Description] TypeName
,s.[Description] StatusName
    FROM [Standard Task] a LEFT JOIN [DataIntLookup] d ON a.[Type]=d.[Code]
    LEFT JOIN [DataIntLookup] s ON a.[Status]=s.[Code]
    WHERE d.[YourReference]='StandardTask' AND d.[Type]=1 AND s.[YourReference]='master' AND s.[Type]=0
    WHERE a.[Code] =N'${docno}'`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];
            if (list) {             
                let item = list[0]; 
                setItemSelect(item);
            }
        }
        setLoading(false);
    }



    const [colI,setColI]=useState([]);
    useEffect(() => {   
        (async () => {
            await GetListDef(1);
            await GetListDataInt();
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            let strI = "[Code],[Description],[Work By],[Type],[Salary Group],[Description1],[Totaling],[Next Operation No_],[Operation No_],[Run Time],[Run Time 1],[Run Time 2],[Method Capacity],[Last User Modified],[Login ID]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Standard Task", strI);
            setColI(I);

        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <Button type={5} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                       <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
                        ) : (null)}
                        
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1)? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin'  onClick={() => { OpenInfoDetail(itemSelect,"d"); }}>
                                <BsInfo size={20} color='#fff'/>
                            </div>      
                        ) : (null)}
                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>                            
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e)=>{searchListDef(e.target.value)}} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..."/>
                            </div> */}
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={false}
                            indexCol={false}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Mã','Diễn giải','Loại','Tổng gộp','Cách thức','Ghi chú','PP tính công suất','QT tiếp theo','Quy trình','Thời gian chạy','Thời gian chạy 1','Thời gian chạy 2','Nhóm lương','Trạng thái','LoginID','Người cập nhật','Ngày cập nhật'],
                                Column: ['Code','Description','TypeName','Totaling','WorkBy','Description1','MethodCapacity','NextOperationNo','OperationNo','RunTime','RunTime1','RunTime2','SalaryGroup','StatusName','LoginID','LastUserModified','LastDateModified'],
                                ColumnType: ['','','','','n|2','','n|2','','n|2','n|2','n|2','n|2','','','','','dt'],
                                ColumnClass: ['','','','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status'],
                                Logic: ['='],
                                ValueLogic: [104],
                                Style: ['trDeleted']
                            }}
                        />

                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>                        
                    </div>
                </div>            
            ) : (null)} 

            {Tabview === "d" && itemSelect ? (
                <>
                    <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                        <div className="flex flex-wrap w-screen items-center cursor-pointer py-2">
                            <div className='flex w-full'>
                                <div className='flex flex-wrap w-3/12'>
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />

                                    <div className="flex w-5 max-[599px]:w-0"></div>

                                    {/* {itemSelect && parseInt(itemSelect.RowID) > 0  ? ( */}
                                        <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}}/>
                                    {/* ) : (null)} */}

                                    {itemSelect && parseInt(itemSelect.RowID) > 0 ? (
                                        <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}}/>
                                    ) : (null)}

                                </div>
                                <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                    {/* {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(Status) === 105 || parseInt(Status) === 2) && (userID === LoginID || Employee===EmployeeNo)  ? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{bgstyle1:"hover:bg-gray-200",titlestyle:""}}/>
                                    ) : (<></>)}
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(Status) === 0 || parseInt(Status) === 1 ) ? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Xác nhận"} HandleButtonClick={Submit} params={{bgstyle1:"hover:bg-gray-200",titlestyle:""}}/>
                                    ) : (<></>)}
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(Status)=== 2 && userID === LoginID? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Giao việc"} HandleButtonClick={Release} params={{bgstyle1:"hover:bg-gray-200",titlestyle:""}}/>
                                    ) : (<></>)}
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(Status) === 3 && Employee===EmployeeNo ? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Trở ngại"} HandleButtonClick={OpenTrouble} params={{bgstyle1:"hover:bg-yellow-100",titlestyle:"block text-yellow-600 hover:text-yellow-500 hover:font-semibold hover:underline hover:underline-offset-1"}}/>
                                    ) : (<></>)}                                    
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(Status) === 3 && Employee===EmployeeNo ? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Pending"} HandleButtonClick={OpenPending} params={{bgstyle1:"hover:bg-orange-100",titlestyle:"block text-orange-600 hover:text-orange-500 hover:font-semibold hover:underline hover:underline-offset-1"}}/>
                                    ) : (<></>)}
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(Status) === 3 && Employee===EmployeeNo ? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Hoàn thành"} HandleButtonClick={Complete} params={{bgstyle1:"hover:bg-green-50",titlestyle:"block text-green-600 hover:text-green-400 hover:font-semibold hover:underline hover:underline-offset-1"}}/>
                                    ) : (<></>)} */}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + itemSelect.Code + "] " + itemSelect.Description} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-2 border border-t-0 border-blue-200">
                                            <RowInput valueinput={itemSelect.TypeName} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb01", mode: "",
                                                title: "Loại", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={itemSelect.Totaling} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb02", mode: "",
                                                title: "Tổng gộp", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={itemSelect.WorkBy} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb02", mode: "",
                                                title: "Cách thức", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.Description1, "")} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "textarea", id: "Rlb07", mode: "",
                                                title: "Ghi chú", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: ""}} />
                                            <RowInput valueinput={itemSelect.MethodCapacity} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "PP tính c.s", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={itemSelect.NextOperationNo} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "QT tiếp theo", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={itemSelect.OperationNo} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "Quy trình", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={AccessData.FormatCurrency(itemSelect.RunTime, 2, ',')} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "TG Chạy", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={AccessData.FormatCurrency(itemSelect.RunTime1, 2, ',')} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "TG Chạy 1", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={AccessData.FormatCurrency(itemSelect.RunTime2, 2, ',')} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "TG Chạy 2", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={itemSelect.SalaryGroup} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "Nhóm lương", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "Trạng thái", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={itemSelect.LoginID} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "LoginID", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={itemSelect.LastUserModified} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "Người cập nhật", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                            <RowInput valueinput={moment(itemSelect.LastDateModified).format('DD/MM/yyyy HH:mm')} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb04", mode: "",
                                                title: "Ngày cập nhật", bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end"}} />
                                        </div>
                                    }
                                />
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Lương theo công đoạn"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <StandardTaskItem type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                    </div>
                </>
            ) : (null)} 
                {showModal === true && showNotic === false && loading === false ? (
                <>
                    <div className="modal py-2" id="md1">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
                ) : (null)}
                {showNotic === true && loading === false ? (
                    <>
                        <div className="modal" id="md2">
                            <div className="modaldiv2">
                                {ReturnNotic()}
                            </div>
                        </div>
                        <div className="opacity-80 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)}
                {loading === true ? (
                    <Loading />
                ) : (null)}
        </div>
    );
}

