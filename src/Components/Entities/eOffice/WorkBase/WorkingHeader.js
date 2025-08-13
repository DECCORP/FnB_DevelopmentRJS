import React, {useEffect, useState} from 'react';
import * as Icons from "react-icons/bs";
// import * as IconsFa from "react-icons/fa6";
import {MdClose} from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
// import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
//import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import RowInput from '../../../Views/RowInput/RowInput';
import WorkBaseBox from '../../../Views/WorkBase/WorkBaseBox';
import TabContent from '../../../Views/TabContent/TabContent';
import WorkingLine from './WorkingLine';
import WorkingEntry from './WorkingEntry';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
export default function WorkingHeader(props) {
    const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const TableName = "[WorkingLine]";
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
    const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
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
    const [uDepartment] = useState(props.data.tb[0].Department);
    const [Tabview, setTabview] = useState('g');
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
        if (type === 1) {  
            ResetValueColumn();
        } else if (type === 2||type === 22 || type === 444 || type === 555) {
            setRowID(parseInt(item.RowID));
            setProjectNo(AccessData.IsDBNULL(item.ProjectNo, ''));
            setCategoryCode(AccessData.IsDBNULL(item.CategoryCode, ''));
            setNo(AccessData.IsDBNULL(item.No, ''));
            setName(AccessData.IsDBNULL(item.Name, ''));
            setLevel(parseInt(item.Level));
            setDescription(AccessData.IsDBNULL(item.Description, ''));
            setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD HH:mm:ss'));
            setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD HH:mm:ss'));
            setCompletedDate(moment(item.CompletedDate).format('yyyy-MM-DD HH:mm:ss'));
            setEmployeeNo(AccessData.IsDBNULL(item.EmployeeNo, ''));
            setEmployeeNoOld(AccessData.IsDBNULL(item.EmployeeNo, ''));
            setDepartment(AccessData.IsDBNULL(item.Department, ''));
            setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
            setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));            
            setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));
            setReasonDes(AccessData.IsDBNULL(item.ReasonDes, ''));
            setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD HH:mm:ss'));
            setStatus(parseInt(item.Status));
            setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm:ss'));
            setLastUserModified(AccessData.IsDBNULL(item.LastUserModified, ''));
            setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
            setNumberDayPushNoti(parseInt(item.NumberDayPushNoti));
            setItemSelect(item);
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
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={Name} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 2, kind: "input", id: "RowInput01", mode: "", 
                                title: "Tên",require:" (*)",bgstyle1: "div2 ", bgstyle2: "w-1/6 pl-2 max-[450px]:w-full", titlestyle: "", bgstyle3: "w-5/6 px-1 max-[450px]:w-full",borderfull:"border rounded-md", inputstyle: "inputstyle2 font-medium" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[799px]:w-full">
                            <RowInput valueinput={CategoryCode} List={DataCate} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false,showSearch:true, type: 1, kind: "select", id: "RowInput03", mode: "",  
                                title: "Phân loại",require:" (*)",bgstyle1: "div2 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-full pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-full pl-1", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[799px]:w-full">
                            <RowInput valueinput={parseInt(Level)} List={DataType} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false,showSearch:false, type: 3, kind: "select", id: "RowInput04", mode: "",
                               title: "Mức độ",require:" (*)",bgstyle1: "div2 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-full pl-2", titlestyle: "block text-[13px]", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-full px-1 max-[799px]:pl-1 max-[799px]:pr-0", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[799px]:w-full">
                            <RowInput valueinput={EmployeeNo} List={listEmp} type={0} params={{ readOnly: typeModal===2||typeModal===22?true:false, allowClear: false,showSearch:true, type: 8, kind: "select", id: "RowInput07", mode: "",  
                                title: "Leader",require:" (*)",bgstyle1: "div2 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-full pl-2", titlestyle: "block text-[13px]", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-full px-1 max-[799px]:pl-1 max-[799px]:pr-0", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[799px]:w-full">
                            <RowInput valueinput={Department} List={listDepartment} type={0} params={{readOnly: typeModal===22?true:false, allowClear: false, showSearch: true, type: 9, kind: "select", id: "RowInput08", mode: "",
                                title: "Phòng ban", require: " (*)", bgstyle1: "div2 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-full pl-2", titlestyle: "block text-[13px]", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-full px-1 max-[799px]:pl-1 max-[799px]:pr-0", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>     
                        <div className="flex items-center mb-2 w-1/2 max-[799px]:w-full">
                            <RowInput valueinput={StartingDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 6, kind: "datetime", id: "RowInput05", mode: "", 
                                title: "Bắt đầu",bgstyle1: "div2 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-full pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-full pl-1",borderfull:"border rounded-md", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>        
                        <div className="flex items-center mb-2 w-1/2 max-[799px]:w-full">
                            <RowInput valueinput={EndingDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 7, kind: "datetime", id: "RowInput06", mode: "",
                                title: "Kết thúc",bgstyle1: "div2 ", bgstyle2: " w-1/3 max-[799px]:w-1/6 max-[450px]:w-full pl-2", titlestyle: "block text-[13px]", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-full px-1 max-[799px]:pl-1 max-[799px]:pr-0",borderfull:"border rounded-md", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={ProjectNo} List={DataProj} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false,showSearch:true, type: 5, kind: "select", id: "RowInput06", mode: "", 
                                title: "Dự án",bgstyle1: "div2 ", bgstyle2: "w-1/6 max-[450px]:w-full pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[450px]:w-full px-1", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={Description} type={0} List={null} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 4, kind: "textarea", id: "RowInput02", mode: "", 
                                title: "Nội dung",bgstyle1: "div2 ", bgstyle2: "w-1/6 max-[450px]:w-full pl-2 self-start", titlestyle: "", bgstyle3: "w-5/6 max-[450px]:w-full px-1",borderfull:"border rounded-md", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-1/2 max-[799px]:w-full">
                            <RowInput valueinput={NumberDayPushNoti} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 1114, kind: "int", id: "RowInput06", mode: "",
                                title: "Hạn thông báo(d)",bgstyle1: "div2 ", bgstyle2: " w-1/3 max-[799px]:w-1/6 max-[450px]:w-full pl-2", titlestyle: "block text-[13px]", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-full px-1 max-[799px]:pl-1 max-[799px]:pr-0",borderfull:"border rounded-md", inputstyle: "" }}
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
                        {typeModal !== 22 ? (                      
                            <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => { CloseModal();ResetValueColumn(); }}>
                                Hủy bỏ
                            </button>
                        ) : (
                            <button className="flex font-semibold text-sm px-4 py-4 outline-none mr-1 mb-1 ease-linear transition-all" type="button">
                            </button>
                        )} 
                    </div>
                </div>
            );
        } else if(typeModal===404){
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
                            type="button" onClick={debounce(() => {Delete(itemSelect)},500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
                            No
                        </button>
                    </div>
                </div>
            );
        } else if(typeModal===444 || typeModal===555 ){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-center max-w-[600px] md:w-screen flex-wrap px-1"> 
                        <div className="flex items-center mb-2 w-full pl-2">
                            {contentModal}
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={ReasonCode} List={DataReason} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false,showSearch:true, type: 10, kind: "select", id: "RowInput63", mode: "",  
                                title: "Nguyên do",require:" (*)",bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/4 pl-2 self-center", titlestyle: "", bgstyle3: "w-3/4 px-1", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={ReasonDes} type={0} List={null} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 11, kind: "textarea", id: "RowInput42", mode: "", 
                                title: "Diễn giải",require:" (*)",bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/4 pl-2 self-center", titlestyle: "", bgstyle3: "w-3/4 px-1",borderfull:"border rounded-md", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>                         
                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) > 0 && typeModal === 444 ? (
                            <button className="flex bg-yellow-100 text-yellow-600 hover:bg-yellow-300 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { Trouble(); }, 500)}>
                                Trở ngại
                            </button>
                        ) : (null)}                          
                        {parseInt(RowID) > 0 &&  typeModal === 555 ? (
                            <button className="flex bg-orange-100 text-orange-600 hover:bg-orange-300 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { Pending(); }, 500)}>
                                Pending
                            </button>
                        ) : (null)}                      
                        <button className="flex bg-gray-300 text-gray-700 hover:bg-gray-500 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); }}>
                            Hủy bỏ
                        </button>
                    </div>
                </div>
            );
        }
               
        
        else if(typeModal===500){//Form filter
            let readonlyf = false;
            if(Adminstrator!==1){
                readonlyf = true;
            }
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffFromDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 200, kind: "date", id: "FFRowInput01", mode: "",
                                title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffToDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 201, kind: "date", id: "FFRowInput02", mode: "",
                                title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffCate} List={DataCate} type={0} params={{
                                readOnly: false, allowClear: true, type: 202, kind: "select", id: "FFRowInput03", mode: "",
                                title: "Phân loại", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffLevel} List={DataType} type={0} params={{
                                readOnly: false, allowClear: true, type: 203, kind: "select", id: "FFRowInput04", mode: "",
                                title: "Mức độ", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        {/* <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffDepartment} List={listDepartment} type={0} params={{
                                readOnly: readonlyf,showSearch:true, allowClear: true, type: 204, kind: "select", id: "FFRowInput05", mode: "",
                                title: "Phòng ban", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>                         */}
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffEmployeeNo} List={listEmp} type={0} params={{
                                readOnly: readonlyf,showSearch:true, allowClear: true, type: 205, kind: "select", id: "FFRowInput06", mode: "",
                                title: "Nhân sự", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>                       
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffProject} List={DataProj} type={0} params={{
                                readOnly: false,showSearch:true, allowClear: true, type: 206, kind: "select", id: "FFRowInput07", mode: "",
                                title: "Dự án", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffStatus} List={DataStatus} type={0} params={{
                                readOnly: false,showSearch:true, allowClear: true, type: 207, kind: "select", id: "FFRowInput08", mode: "",
                                title: "Trạng thái", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[600px]:w-full">
                            <RowInput valueinput={ffUserID} List={null} type={0} params={{
                                readOnly: false,showSearch:true, allowClear: true, type: 208, kind: "input", id: "FFRowInput09", mode: "",
                                title: "Người tạo", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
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
    const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState([]); 
    
    const ResetValueColumn = () => { 
        setRowID(0);
        setRowID(0);
        setProjectNo('');
        setCategoryCode('');
        setDescription('');
        setNo('');
        setName('');
        setLevel(1);
        setStartingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        setEndingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        setCompletedDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        setEmployeeNo('');
        setEmployeeNoOld('');
        setEmployeeEmail('');
        setEmployeePhoneNo('');
        setDepartment('');
        setSourceCode('');
        setReasonCode('');
        setReasonDes('');
        setResponsibilityCenter('');
        setPostingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        setStatus(0);
        setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        setLastUserModified(userID);
        setLoginID(userID);
        setNumberDayPushNoti(0);

        setItemSelect(null);
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        let strSQL = `SELECT a.[RowID] RowID,a.[ProjectNo] ProjectNo,a.[CategoryCode] CategoryCode,a.[No] No,a.[Name] Name,a.[Level] Level,a.[StartingDate] StartingDate,a.[EndingDate] EndingDate,a.Description,p.[Name] [ProjectName],a.[ReasonCode],a.[ReasonDes],r.[Description] ReasonName, 
            a.[CompletedDate] CompletedDate,a.[EmployeeNo] EmployeeNo,e.[Name] EmployeeName,a.[Department] Department,g.[Name] DepartmentName,a.[SourceCode] SourceCode,a.[ResponsibilityCenter] ResponsibilityCenter,a.[PostingDate] PostingDate,a.[NumberDayPushNoti], 
            a.[Status] Status,a.[LastDateModified] LastDateModified,a.[LastUserModified] LastUserModified,a.[LoginID] LoginID,c.[Description] CategoryName,d.[Description] LevelName,s.[Description] StatusName 
            FROM [WorkingHeader] a WITH(NOLOCK) LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] LEFT JOIN [WorkBaseCategory] c WITH(NOLOCK) ON a.[CategoryCode]=c.[Code] 
            LEFT JOIN [DataIntLookup] d WITH(NOLOCK) ON a.[Level]=d.[Code] AND d.[Type]=2 AND d.[YourReference] = 'workbase' 
            LEFT JOIN [DataIntLookup] s WITH(NOLOCK) ON a.[Status]=s.[Code] AND s.[Type]=0 AND s.[YourReference] = 'workbase' 
            LEFT JOIN [Department] g WITH(NOLOCK) ON a.[Department]=g.[Code] LEFT JOIN [Project] p WITH(NOLOCK) ON a.[ProjectNo]=p.[No_] 
            LEFT JOIN [Reason Code] r WITH(NOLOCK) ON a.[ReasonCode]=r.[Code] 
            WHERE 1=1 
            AND a.[EndingDate] BETWEEN '${moment(ffFromDate).format('yyyy-MM-DD')} 0:0:0' AND '${moment(ffToDate).format('yyyy-MM-DD')} 23:59:59:999'
            ${AccessData.IsDBNULL(ffStatus,"") !== ''?`AND a.[Status]=${ffStatus}`:``}
            ${AccessData.IsDBNULL(ffCate,"") !== ''?`AND a.[CategoryCode]=N'${ffCate}'`:``}
            ${AccessData.IsDBNULL(ffLevel,"") !== ''?`AND a.[Level]=${ffLevel}`:``}
            ${AccessData.IsDBNULL(ffEmployeeNo,"") !== ''?` AND a.[No] IN (SELECT [DocumentNo] FROM [WorkingLine] WHERE [EmployeeNo]=N'${ffEmployeeNo}')`:``}
            ${AccessData.IsDBNULL(ffProject,"") !== ''?`AND a.[ProjectNo]=N'${ffProject}'`:``}
            ${AccessData.IsDBNULL(ffUserID,"") !== ''?`AND a.[LoginID] LIKE N'${ffUserID}'`:``}           
            
            ORDER BY a.[EndingDate],a.[Status],a.[Level] DESC,a.[No]
            ;`;

        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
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
        setListDefFilter([]); 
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
    //     setListDefFilter([]);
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

    const [RowID, setRowID] = useState(0);
    const [ProjectNo, setProjectNo] = useState('');
    const [CategoryCode, setCategoryCode] = useState('');
    const [No, setNo] = useState('');
    const [Name, setName] = useState('');
    const [Level, setLevel] = useState(1);
    const [StartingDate, setStartingDate] = useState(moment(new Date().now));
    const [EndingDate, setEndingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [CompletedDate, setCompletedDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [EmployeeNo, setEmployeeNo] = useState('');
    const [EmployeeNoOld, setEmployeeNoOld] = useState('');
    const [Department, setDepartment] = useState('');
    const [SourceCode, setSourceCode] = useState('');
    const [ReasonCode, setReasonCode] = useState('');
    const [ReasonDes, setReasonDes] = useState('');
    const [Description, setDescription] = useState('');
    const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    const [PostingDate, setPostingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [Status, setStatus] = useState(0);
    const [NumberDayPushNoti, setNumberDayPushNoti] = useState(3);
    const [LastDateModified, setLastDateModified] = useState('');
    const [LastUserModified, setLastUserModified] = useState(userID);
    const [LoginID, setLoginID] = useState(userID);
    const [EmployeeEmail, setEmployeeEmail] = useState('');
    const [EmployeePhoneNo, setEmployeePhoneNo] = useState('');
    
    const [ffEmployeeNo, setFFEmployeeNo] = useState(Employee);
    const [ffUserID, setFFUserID] = useState(userID);
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-01'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffDepartment, setFFDepartment] = useState(uDepartment);
    const [ffStatus, setFFStatus] = useState('');
    const [ffLevel, setFFLevel] = useState('');
    const [ffCate, setFFCate] = useState('');
    const [ffProject, setFFProject] = useState('');

    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';        
        if (parseInt(Name.length) < 1) {
            check = 1;
            error += "Tên công việc không được rỗng.\r\n";
        }  
        if (parseInt(CategoryCode.length) < 1) {
            check = 1;
            error += "Phân loại công việc không được rỗng.\r\n";
        } 
        if (parseInt(Level) < 1) {
            check = 1;
            error += "Mức độ công việc chưa được khai báo.\r\n";
        }
        if (parseInt(EmployeeNo.length) < 1) {
            check = 1;
            error += "Leader công việc không được rỗng.\r\n";
        } 
        if (parseInt(Department.length) < 1) {
            check = 1;
            error += "Phòng ban công việc không được rỗng.\r\n";
        }  
        if (parseInt(Description.length) > 500) {
            check = 1;
            error += "Nội dung công việc không được vượt quá 500 ký tự.\r\n";
        }    
        let a = moment(EndingDate).diff(moment(StartingDate), 'minutes');         
        if (a < 60) {
            check = 1;
            error += "Thời gian hoàn thành công việc không thể nhỏ hơn thời gian bắt đầu công việc 60m.\r\n";
        }       
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let docno = "";
            docno = await AccessData.GenerateOrderNo(idsql, pwsql,"Todo","");
            if (parseInt(docno.length) < 1) {
                check = 1;
                OpenNotic(0,"Lỗi","Không thể lấy được số công việc!!!\r\n",'e',null);
            }else{
                let sql = CWK.value[0];
                sql = sql.replaceAll('_0ProjectNo0_', AccessData.IsDBNULL(ProjectNo, ''));
                sql = sql.replaceAll('_0CategoryCode0_', AccessData.IsDBNULL(CategoryCode, ''));
                sql = sql.replaceAll('_0No0_', AccessData.IsDBNULL(docno, ''));
                sql = sql.replaceAll('_0Name0_', AccessData.IsDBNULL(Name, ''));
                sql = sql.replaceAll('_0Level0_', parseInt(Level));
                sql = sql.replaceAll('_0StartingDate0_', StartingDate);
                sql = sql.replaceAll('_0EndingDate0_', EndingDate);
                sql = sql.replaceAll('_0CompletedDate0_', EndingDate);
                sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
                sql = sql.replaceAll('_0EmployeeNo0_', AccessData.IsDBNULL(EmployeeNo, ''));
                sql = sql.replaceAll('_0Department0_', AccessData.IsDBNULL(Department, ''));
                sql = sql.replaceAll('_0SourceCode0_', AccessData.IsDBNULL(SourceCode, ''));
                sql = sql.replaceAll('_0ResponsibilityCenter0_', AccessData.IsDBNULL(ResponsibilityCenter, ''));
                sql = sql.replaceAll('_0PostingDate0_', PostingDate);
                sql = sql.replaceAll('_0LastUserModified0_', AccessData.IsDBNULL(userID, ''));
                sql = sql.replaceAll('_0LoginID0_', AccessData.IsDBNULL(userID, ''));
                sql += ";";
                let sql2 = CWKL.value[0];
                sql2 = sql2.replaceAll('_0DocumentNo0_', AccessData.IsDBNULL(docno, ''));
                sql2 = sql2.replaceAll('_0Type0_', "0");
                sql2 = sql2.replaceAll('_0EmployeeNo0_', AccessData.IsDBNULL(EmployeeNo, ''));
                sql2 = sql2.replaceAll('_0Position0_', "5");
                sql2 = sql2.replaceAll('_0Email0_', AccessData.IsDBNULL(EmployeeEmail, ''));
                sql2 = sql2.replaceAll('_0PhoneNo0_', AccessData.IsDBNULL(EmployeePhoneNo, ''));
                sql2 = sql2.replaceAll('_0LastUserModified0_', AccessData.IsDBNULL(userID, ''));
                sql2 = sql2.replaceAll('_0LoginID0_', AccessData.IsDBNULL(userID, ''));                
                sql += sql2 + ";";
                let pC = await AccessData.SetDatabase(idsql, idsql, sql);
                if (pC.value[0].toString() === "success") {
                    OpenNotic(0, "Success", "Bạn đã thêm mới công việc [#" + docno + "] " + Name + " thành công!!!\r\n", 's', null);
                    ResetValueColumn();
                    await GetListDef(PageF);
                } else {
                    console.log(pC.value[0].toString());
                    OpenNotic(0, "Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
                }
            }             
        }
        setLoading(false);
    }
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';       
        if (parseInt(Name.length) < 1) {
            check = 1;
            error += "Tên công việc không được rỗng!!!.\r\n";
        }  
        if (parseInt(CategoryCode.length) < 1) {
            check = 1;
            error += "Phân loại công việc không được rỗng!!!.\r\n";
        }
        if (parseInt(Status) > 1 && parseInt(Status) !== 404) {
            check = 1;
            error += "Trạng thái công việc đã xác nhận không thể cập nhật!!!.\r\n";
        } 
        if (parseInt(Level) < 1) {
            check = 1;
            error += "Mức độ công việc chưa được khai báo!!!.\r\n";
        }
        if (parseInt(EmployeeNo.length) < 1) {
            check = 1;
            error += "Leader công việc không được rỗng!!!.\r\n";
        } 
        if (parseInt(Department.length) < 1) {
            check = 1;
            error += "Phòng ban công việc không được rỗng!!!.\r\n";
        } 
        let a = moment(EndingDate).diff(moment(StartingDate), 'minutes');         
        if (a < 60) {
            check = 1;
            error += "Thời gian hoàn thành công việc không thể nhỏ hơn thời gian bắt đầu công việc 60m.\r\n";
        }        
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            if(itemSelect){
                let sql = "";
                if(EmployeeNoOld !== EmployeeNo){
                    //Lỗi khi nhân sự EmployeeNo mới có tồn tại trong list nhân sự rồi
                    let strSQL = `SELECT a.[DocumentNo],a.[Type],a.[EmployeeNo],a.[Position] 
                            FROM [WorkingLine] a WITH(NOLOCK) 
                            WHERE a.[DocumentNo]=N'${No}' 
                            ORDER BY a.[EmployeeNo];`;
                    let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
                    if (k) {
                        let p = k.value[0];
                        if (p) {
                            const newdt = p.filter((item) =>{
                                return item.EmployeeNo === EmployeeNo;
                            });
                            if (parseInt(newdt.length)>0) {
                                check = 1;
                                error += "Nhân sự " + EmployeeNo + " đã tồn tại 1 vị trí khác không thể thay đổi sang vị trí 5.";
                            }
                        }
                    }
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingLine","[EmployeeNo]=N'"+AccessData.IsDBNULL(EmployeeNo, '')+"',[PhoneNo]=N'"+AccessData.IsDBNULL(EmployeePhoneNo, '')+"',[Email]=N'"+AccessData.IsDBNULL(EmployeeEmail, '')+"',[LastUserModified]=N'"+userID+"',[LastDateModified]=GETDATE()","[EmployeeNo]=N'"+EmployeeNoOld+"' AND [Position]=5 AND [DocumentNo]=N'"+No+"'")
                }
                if(check>0){
                    OpenNotic(0,"Lỗi",error,'e',null);
                }else{
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingHeader", "[ProjectNo]=N'" + AccessData.IsDBNULL(ProjectNo, '') + "',[CategoryCode]=N'" + AccessData.IsDBNULL(CategoryCode, '') + "',[Name]=N'" + AccessData.IsDBNULL(Name, '') + "',[Level]=" + parseInt(Level) + ",[StartingDate]='" + StartingDate + "',[EndingDate]='" + EndingDate + "',[CompletedDate]='" + CompletedDate + "',[Description]=N'" + AccessData.IsDBNULL(Description, '') + "',[Department]=N'" + AccessData.IsDBNULL(Department, '') + "',[EmployeeNo]=N'" + AccessData.IsDBNULL(EmployeeNo, '') + "',[LastUserModified]=N'" + userID + "',[LastDateModified]=GETDATE()", " [RowID]=" + RowID + " AND [No]=N'" + No + "'");  
                    let pC = await AccessData.SetDatabase(idsql, idsql, sql);
                    if (pC.value[0].toString() === "success") {
                        //CloseModal();
                        OpenNotic(0, "Success", "Bạn đã cập nhật công việc [#" + No + "] " + Name + " thành công!!!\r\n", 's', null);
                        //ResetValueColumn();
                        await GetListDef(PageF);
                    } else {
                        console.log(pC.value[0].toString());
                        OpenNotic(0, "Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
                    } 
                }
            }          
        }
        setLoading(false);
    }
    const Delete = async (item) => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let rid = 0;
        let dno = "";
        let dname = "";        
        if(!item){
            check = 1;
            error += "Chưa chọn công việc để xóa!!!.\r\n";
        }
        else{
            rid = AccessData.IsDBNULL(item.RowID,0); 
            dno = AccessData.IsDBNULL(item.No,''); 
            dname = AccessData.IsDBNULL(item.Name,'');
        }
        if (parseInt(Status) === 5 || parseInt(Status) === 100) {
            check = 1;
            error += "Trạng thái công việc đã hoàn thành không thể xóa!!!.\r\n";
        }       
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let now = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingHeader","[Status]=404,[LastUserModified]=N'"+userID+"',[LastDateModified]=GETDATE() "," [RowID]=" +rid +" AND [No]=N'"+dno+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingLine","[Status]=404,[LastUserModified]=N'"+userID+"',[LastDateModified]=GETDATE() "," [DocumentNo]=N'"+dno+"'");          
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                OpenNotic(0, "Success", "Bạn đã xóa công việc [#" + dno + "] " + dname + " thành công!!!\r\n", 's', null);
                //ResetValueColumn();
                await GetListDef(PageF);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }             
        }
        setLoading(false);
    }
    const Submit = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';  
        let docno = AccessData.IsDBNULL(No,""); 
        let leader = AccessData.IsDBNULL(EmployeeNo,"");  
        let row = AccessData.IsDBNULL(RowID,0);    
        if (docno === "") {
            check = 1;
            error += "Chưa chọn công việc để xác nhận.\r\n";
        }  
        if (leader === "") {
            check = 1;
            error += "Chưa chọn vị trí leader cho công việc.\r\n";
        }
        if (parseInt(Status) > 1) {
            check = 1;
            error += "Trạng thái công việc không thể xác nhận.\r\n";
        }    
        let strSQL = `SELECT a.[EmployeeNo],a.[Position],a.[Email],a.[PhoneNo],e.[Name] [EmployeeName] 
                FROM ${TableName} a WITH(NOLOCK) 
                LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] 
                WHERE a.[DocumentNo]=N'${No}' 
                ORDER BY a.[Position] DESC, a.[RowID];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if(p){
                for(let i=0;i<p.length;i++){
                    if(AccessData.IsDBNULL(p[i].Email,"")===""){
                        check = 1;
                        error += "Nhân viên "+ AccessData.IsDBNULL(p[i].EmployeeName,"") +" chưa được khai báo e-mail.\r\n";
                    }
                }
            }
        }                 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{            
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingHeader","[Status]=2,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [RowID]=" + row +" AND [No]=N'"+docno+"';");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingLine","[Status]=2,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [DocumentNo]=N'"+docno+"';");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingEntry","[Status]=2"," [Document No_]=N'"+docno+"';");
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {                
                //console.log(h.value[0]);
                OpenNotic(0, "Success", "Bạn đã xác nhận công việc [#" + docno + "] " + Name + " thành công!!!\r\n", 's', null);
                ResetValueColumn();
                //await GetListDef(PageF);
                await ReLoadTargetDocument(docno,row);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể xác nhận??? " + pC.value[0].toString(), 'e', null);
            }           
        }
        setLoading(false);
    }
    const ReOpen = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';  
        let docno = AccessData.IsDBNULL(No,""); 
        let row = AccessData.IsDBNULL(RowID,0); 
        if (docno === "") {
            check = 1;
            error += "Chưa chọn công việc để xác nhận.\r\n";
        } 
        if (parseInt(Status) <2) {
            check = 1;
            error += "Trạng thái công việc đã mở lại không thể thực hiện mở lại tiếp.\r\n";
        }  
        if (parseInt(Status) > 2 && parseInt(Status)!==105) {
            check = 1;
            error += "Trạng thái công việc không thể mở lại.\r\n";
        }           
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingHeader","[Status]=1,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [RowID]=" + row +" AND [No]=N'"+docno+"';");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingLine","[Status]=1,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [DocumentNo]=N'"+docno+"';");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingEntry","[Status]=1"," [Document No_]=N'"+docno+"';");
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã mở lại công việc [#" + docno + "] " + Name + " thành công!!!\r\n", 's', null);
                ResetValueColumn();
                //await GetListDef(PageF);
                await ReLoadTargetDocument(docno,row);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể mở lại??? " + pC.value[0].toString(), 'e', null);
            }           
        }
        setLoading(false);
    }
    const Release = async () => {
        setLoading(true);       
        let check = 0;
        let error = '';  
        if (No === "") {
            check = 1;
            error += "Chưa chọn công việc để giao việc.\r\n";
        }  
        if (parseInt(Status) !== 2) {
            check = 1;
            error += "Trạng thái công việc chưa xác nhận không thể giao việc.\r\n";
        } 
        
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let recipientsmail = "";
            let strSQL = `SELECT a.[RowID],a.[DocumentNo],a.[Type],a.[EmployeeNo],a.[Position],a.[Email],a.[PhoneNo],a.[Status],a.[Notification],a.[LastDateModified],a.[LastUserModified],a.[LoginID],e.[Name] [EmployeeName] 
                FROM ${TableName} a WITH(NOLOCK) 
                LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] 
                WHERE a.[DocumentNo]=N'${No}' 
                ORDER BY a.[Position] DESC, a.[RowID];`;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let p = h.value[0];
                if (p) {
                    for (let i = 0; i < p.length; i++) {
                        if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
                            if (recipientsmail !== "") {
                                recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
                            } else {
                                recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
                            }
                        }
                    }
                }
            }
            if (recipientsmail !== "") {
                let bodymail = "";
                let subjectmail = "[DDIOS]: Work Base Notification Automatic";
                let workname = Name.toString().toUpperCase();
                let projectname = AccessData.IsDBNULL(itemSelect.ProjectName, "");
                let catename = AccessData.IsDBNULL(itemSelect.CategoryName, "");
                let level = AccessData.IsDBNULL(itemSelect.LevelName, "");
                let leader = AccessData.IsDBNULL(itemSelect.EmployeeName, "").toUpperCase();
                let department = AccessData.IsDBNULL(itemSelect.DepartmentName, "");
                let startingdate = moment(StartingDate).format('DD/MM/yyyy HH:mm').toString();
                let endingdate = moment(EndingDate).format('DD/MM/yyyy HH:mm').toString();
                let description = AccessData.IsDBNULL(itemSelect.Description, "");
                let hstatus = 3;
                let hstatusname = "";
                let urlcheck = "WB6000/00000_99_"+No.replaceAll('_01_','/')+"_99_"+ moment(EndingDate).format('yyyy_02_MM_02_DD').toString()+"_99_"+ moment(EndingDate).format('yyyy_02_MM_02_DD').toString()+"/0/";

                let newdt2 = DataIntLK.filter((item) => {
                    return parseInt(item.Type)===0 && parseInt(item.Code)===hstatus;
                })
                if(newdt2){
                    hstatusname = AccessData.IsDBNULL(newdt2[0].Description, "")
                }
                let k = await AccessData.SendMailWorkBase(idsql,idsql,0,recipientsmail,bodymail,subjectmail,workname,projectname,catename,level,leader,department,startingdate,endingdate,description,hstatus,hstatusname,urlcheck);
                if (k.value[0].toString() === "success") { 
                    let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingHeader","[Status]=3,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [RowID]=" + RowID +" AND [No]=N'"+No+"';");
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingLine","[Status]=3,[Notification]=1,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [DocumentNo]=N'"+No+"';");
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingEntry","[Status]=3"," [Document No_]=N'"+No+"';");
                    let pC = await AccessData.SetDatabase(idsql, idsql, sql);
                    if (pC.value[0].toString() === "success") {                
                        CloseModal();
                        OpenNotic(0, "Success", "Bạn đã giao việc [#" + No + "] " + Name + " thành công!!!\r\n", 's', null);
                        ResetValueColumn();
                        await ReLoadTargetDocument(No,RowID);
                    } else {
                        console.log(pC.value[0].toString());
                        OpenNotic(0, "Error", "Lỗi không thể giao việc??? " + pC.value[0].toString(), 'e', null);
                    } 
                } else {
                    OpenNotic(0, "Lỗi", "Không thể gửi mail thông báo.\r\n", 'e', null);
                }
            }else{
                OpenNotic(0,"Lỗi","Chưa khai báo e-mail nhân sự công việc.\r\n",'e',null);
            } 
        }  
        setLoading(false);  
    }
    const Trouble = async () => {
        setLoading(true);       
        let check = 0;
        let error = '';  
        if (No === "") {
            check = 1;
            error += "Chưa chọn công việc để xác nhận.\r\n";
        }  
        if (parseInt(Status) !== 3) {
            check = 1;
            error += "Trạng thái công việc chưa xác nhận không thể cập nhật trở ngại.\r\n";
        } 
        if(parseInt(ReasonCode.length)<1 || parseInt(ReasonDes.length)<1){
            check = 1;
            error += "Bạn chưa nhập mã nguyên do hoặc ghi chú nguyên do.\r\n";
        }
        if(parseInt(ReasonDes.length)>500){
            check = 1;
            error += "Ghi chú nguyên do đã vượt 500 ký tự.\r\n";
        }        
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let recipientsmail = "";
            let strSQL = `SELECT a.[RowID],a.[DocumentNo],a.[Type],a.[EmployeeNo],a.[Position],a.[Email],a.[PhoneNo],a.[Status],a.[Notification],a.[LastDateModified],a.[LastUserModified],a.[LoginID],e.[Name] [EmployeeName] 
                FROM ${TableName} a WITH(NOLOCK) 
                LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] 
                WHERE a.[DocumentNo]=N'${No}' 
                ORDER BY a.[Position] DESC, a.[RowID];`;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let p = h.value[0];
                if (p) {
                    for (let i = 0; i < p.length; i++) {
                        if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
                            if (recipientsmail !== "") {
                                recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
                            } else {
                                recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
                            }
                        }
                    }
                }
            }
            if (recipientsmail !== "") {
                let bodymail = "";
                let subjectmail = "[DDIOS]:TROUBLE Work Base Notification Automatic";
                let workname = Name.toString().toUpperCase();
                let projectname = AccessData.IsDBNULL(itemSelect.ProjectName, "");
                let catename = AccessData.IsDBNULL(itemSelect.CategoryName, "");
                let level = AccessData.IsDBNULL(itemSelect.LevelName, "");
                let leader = AccessData.IsDBNULL(itemSelect.EmployeeName, "").toUpperCase();
                let department = AccessData.IsDBNULL(itemSelect.DepartmentName, "");
                let startingdate = moment(StartingDate).format('DD/MM/yyyy HH:mm').toString();
                let endingdate = moment(EndingDate).format('DD/MM/yyyy HH:mm').toString();
                let description = AccessData.IsDBNULL(itemSelect.Description, "");
                let hstatus = 104;
                let hstatusname = "";
                let urlcheck = "WB6000/00000_99_"+No.replaceAll('_01_','/')+"_99_"+ moment(EndingDate).format('yyyy_02_MM_02_DD').toString()+"_99_"+ moment(EndingDate).format('yyyy_02_MM_02_DD').toString()+"/0/";
                let newdt2 = DataIntLK.filter((item) => {
                    return parseInt(item.Type)===0 && parseInt(item.Code)===hstatus;
                })
                if(newdt2){
                    hstatusname = AccessData.IsDBNULL(newdt2[0].Description, "")
                }
                let k = await AccessData.SendMailWorkBase(idsql,idsql,0,recipientsmail,bodymail,subjectmail,workname,projectname,catename,level,leader,department,startingdate,endingdate,description,hstatus,hstatusname,urlcheck);
                if (k.value[0].toString() === "success") { 
                    let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingHeader", "[Status]=104,[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, "") + "',[ReasonCode]=N'" + AccessData.IsDBNULL(ReasonCode, "") + "',[ReasonDes]=N'" + AccessData.IsDBNULL(ReasonDes, "") + "' ", " [RowID]=" + RowID + " AND [No]=N'" + No + "';");
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingLine", "[Status]=104,[Notification]=1,[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, "") + "' ", " [DocumentNo]=N'" + No + "';");
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingEntry", "[Status]=104", " [Document No_]=N'" + No + "';");
                    let pC = await AccessData.SetDatabase(idsql, idsql, sql);
                    if (pC.value[0].toString() === "success") {
                        CloseModal();
                        OpenNotic(0, "Success", "Xác nhận công việc [#" + No + "] " + Name + " trở ngại!!!\r\n", 's', null);
                        ResetValueColumn();
                        await ReLoadTargetDocument(No, RowID);
                    } else {
                        console.log(pC.value[0].toString());
                        OpenNotic(0, "Error", "Lỗi không thể xác nhận công việc trở ngại??? " + pC.value[0].toString(), 'e', null);
                    } 
                } else {
                    OpenNotic(0, "Lỗi", "Không thể gửi mail thông báo.\r\n", 'e', null);
                }
            }else{
                OpenNotic(0,"Lỗi","Chưa khai báo e-mail nhân sự công việc.\r\n",'e',null);
            }             
            // let recipientsmail = "";
            // let strSQL = `SELECT a.[RowID],a.[DocumentNo],a.[Type],a.[EmployeeNo],a.[Position],a.[Email],a.[PhoneNo],a.[Status],a.[Notification],a.[LastDateModified],a.[LastUserModified],a.[LoginID],e.[Name] [EmployeeName] 
            // FROM " + TableName + " a WITH(NOLOCK) 
            //  LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] 
            //  WHERE a.[DocumentNo]=N'" + No + "' 
            //  ORDER BY a.[Position] DESC, a.[RowID] `;
            // let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            // if (h) {
            //     let p = h.value[0];
            //     if (p) {
            //         for (let i = 0; i < p.length; i++) {
            //             if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
            //                 if (recipientsmail !== "") {
            //                     recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
            //                 } else {
            //                     recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
            //                 }
            //             }
            //         }
            //     }
            // }
            // if (recipientsmail !== "") {
            //     let bodymail = "";
            //     let subjectmail = "[DWAPP]: Work Base Notification Automatic";
            //     let workname = Name.toString().toUpperCase();
            //     let projectname = AccessData.IsDBNULL(itemSelect.ProjectName, "");
            //     let catename = AccessData.IsDBNULL(itemSelect.CategoryName, "");
            //     let level = AccessData.IsDBNULL(itemSelect.LevelName, "");
            //     let leader = AccessData.IsDBNULL(itemSelect.EmployeeName, "").toUpperCase();
            //     let department = AccessData.IsDBNULL(itemSelect.DepartmentName, "");
            //     let startingdate = moment(StartingDate).format('DD/MM/yyyy HH:mm').toString();
            //     let endingdate = moment(EndingDate).format('DD/MM/yyyy HH:mm').toString();
            //     let description = AccessData.IsDBNULL(itemSelect.Description, "");
            //     let k = await AccessData.SendMailWorkBase(idsql,idsql,0,recipientsmail,bodymail,subjectmail,workname,projectname,catename,level,leader,department,startingdate,endingdate,description);
            //     if (k.value[0].toString() === "success") { 
            //         let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingHeader","[Status]=104,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [RowID]=" + RowID +" AND [No]=N'"+No+"';");
            //         sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingLine","[Status]=104,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [DocumentNo]=N'"+No+"';");
            //         sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingEntry","[Status]=104"," [Document No_]=N'"+No+"';");
            //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            //         if (pC.value[0].toString() === "success") {                
            //             //console.log(h.value[0]);
            //             OpenNotic(0, "Success", "Xác nhận công việc [#" + No + "] " + Name + " trở ngại!!!\r\n", 's', null);
            //             ResetValueColumn();
            //             await ReLoadTargetDocument(No,RowID);
            //         } else {
            //             console.log(pC.value[0].toString());
            //             OpenNotic(0, "Error", "Lỗi không thể xác nhận công việc trở ngại??? " + pC.value[0].toString(), 'e', null);
            //         } 
            //     } else {
            //         OpenNotic(0, "Lỗi", "Không thể gửi mail thông báo.\r\n", 'e', null);
            //     }
            // }else{
            //     OpenNotic(0,"Lỗi","Chưa khai báo e-mail nhân sự công việc.\r\n",'e',null);
            // } 
        }  
        setLoading(false);
    }
    const Pending = async () => {
        setLoading(true);       
        let check = 0;
        let error = '';  
        if (No === "") {
            check = 1;
            error += "Chưa chọn công việc để xác nhận.\r\n";
        }  
        if (parseInt(Status) !== 3) {
            check = 1;
            error += "Trạng thái công việc chưa xác nhận không thể cập nhật pending.\r\n";
        } 
        if(parseInt(ReasonCode.length)<1 || parseInt(ReasonDes.length)<1){
            check = 1;
            error += "Bạn chưa nhập mã nguyên do hoặc ghi chú nguyên do.\r\n";
        }
        if(parseInt(ReasonDes.length)>500){
            check = 1;
            error += "Ghi chú nguyên do đã vượt 500 ký tự.\r\n";
        }        
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let recipientsmail = "";
            let strSQL = `SELECT a.[RowID],a.[DocumentNo],a.[Type],a.[EmployeeNo],a.[Position],a.[Email],a.[PhoneNo],a.[Status],a.[Notification],a.[LastDateModified],a.[LastUserModified],a.[LoginID],e.[Name] [EmployeeName] 
                FROM ${TableName} a WITH(NOLOCK) 
                LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] 
                WHERE a.[DocumentNo]=N'${No}' 
                ORDER BY a.[Position] DESC, a.[RowID]`;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let p = h.value[0];
                if (p) {
                    for (let i = 0; i < p.length; i++) {
                        if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
                            if (recipientsmail !== "") {
                                recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
                            } else {
                                recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
                            }
                        }
                    }
                }
            }
            if (recipientsmail !== "") {
                let bodymail = "";
                let subjectmail = "[DDIOS]:PENDING Work Base Notification Automatic";
                let workname = Name.toString().toUpperCase();
                let projectname = AccessData.IsDBNULL(itemSelect.ProjectName, "");
                let catename = AccessData.IsDBNULL(itemSelect.CategoryName, "");
                let level = AccessData.IsDBNULL(itemSelect.LevelName, "");
                let leader = AccessData.IsDBNULL(itemSelect.EmployeeName, "").toUpperCase();
                let department = AccessData.IsDBNULL(itemSelect.DepartmentName, "");
                let startingdate = moment(StartingDate).format('DD/MM/yyyy HH:mm').toString();
                let endingdate = moment(EndingDate).format('DD/MM/yyyy HH:mm').toString();
                let description = AccessData.IsDBNULL(itemSelect.Description, "");
                let hstatus = 105;
                let hstatusname = "";
                let urlcheck = "WB6000/00000_99_"+No.replaceAll('_01_','/')+"_99_"+ moment(EndingDate).format('yyyy_02_MM_02_DD').toString()+"_99_"+ moment(EndingDate).format('yyyy_02_MM_02_DD').toString()+"/0/";
                let newdt2 = DataIntLK.filter((item) => {
                    return parseInt(item.Type)===0 && parseInt(item.Code)===hstatus;
                })
                if(newdt2){
                    hstatusname = AccessData.IsDBNULL(newdt2[0].Description, "")
                }
                let k = await AccessData.SendMailWorkBase(idsql,idsql,0,recipientsmail,bodymail,subjectmail,workname,projectname,catename,level,leader,department,startingdate,endingdate,description,hstatus,hstatusname,urlcheck);
                if (k.value[0].toString() === "success") { 
                    let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingHeader", "[Status]=105,[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, "") + "',[ReasonCode]=N'" + AccessData.IsDBNULL(ReasonCode, "") + "',[ReasonDes]=N'" + AccessData.IsDBNULL(ReasonDes, "") + "' ", " [RowID]=" + RowID + " AND [No]=N'" + No + "';");
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingLine", "[Status]=105,[Notification]=1,[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, "") + "' ", " [DocumentNo]=N'" + No + "';");
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingEntry", "[Status]=105", " [Document No_]=N'" + No + "';");
                    let pC = await AccessData.SetDatabase(idsql, idsql, sql);
                    if (pC.value[0].toString() === "success") {
                        //console.log(h.value[0]);
                        OpenNotic(0, "Success", "Xác nhận công việc [#" + No + "] " + Name + " pending!!!\r\n", 's', null);
                        CloseModal();
                        ResetValueColumn();
                        await ReLoadTargetDocument(No, RowID);
                    } else {
                        console.log(pC.value[0].toString());
                        OpenNotic(0, "Error", "Lỗi không thể xác nhận công việc pending??? " + pC.value[0].toString(), 'e', null);
                    } 
                } else {
                    OpenNotic(0, "Lỗi", "Không thể gửi mail thông báo.\r\n", 'e', null);
                }
            }else{
                OpenNotic(0,"Lỗi","Chưa khai báo e-mail nhân sự công việc.\r\n",'e',null);
            }  
            // let recipientsmail = "";
            // let strSQL = `SELECT a.[RowID],a.[DocumentNo],a.[Type],a.[EmployeeNo],a.[Position],a.[Email],a.[PhoneNo],a.[Status],a.[Notification],a.[LastDateModified],a.[LastUserModified],a.[LoginID],e.[Name] [EmployeeName] 
            //  FROM " + TableName + " a WITH(NOLOCK) 
            //  LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] 
            //  WHERE a.[DocumentNo]=N'" + No + "' 
            //  ORDER BY a.[Position] DESC, a.[RowID] `;
            // let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            // if (h) {
            //     let p = h.value[0];
            //     if (p) {
            //         for (let i = 0; i < p.length; i++) {
            //             if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
            //                 if (recipientsmail !== "") {
            //                     recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
            //                 } else {
            //                     recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
            //                 }
            //             }
            //         }
            //     }
            // }
            // if (recipientsmail !== "") {
            //     let bodymail = "";
            //     let subjectmail = "[DWAPP]: Work Base Notification Automatic";
            //     let workname = Name.toString().toUpperCase();
            //     let projectname = AccessData.IsDBNULL(itemSelect.ProjectName, "");
            //     let catename = AccessData.IsDBNULL(itemSelect.CategoryName, "");
            //     let level = AccessData.IsDBNULL(itemSelect.LevelName, "");
            //     let leader = AccessData.IsDBNULL(itemSelect.EmployeeName, "").toUpperCase();
            //     let department = AccessData.IsDBNULL(itemSelect.DepartmentName, "");
            //     let startingdate = moment(StartingDate).format('DD/MM/yyyy HH:mm').toString();
            //     let endingdate = moment(EndingDate).format('DD/MM/yyyy HH:mm').toString();
            //     let description = AccessData.IsDBNULL(itemSelect.Description, "");
            //     let k = await AccessData.SendMailWorkBase(idsql,idsql,0,recipientsmail,bodymail,subjectmail,workname,projectname,catename,level,leader,department,startingdate,endingdate,description);
            //     if (k.value[0].toString() === "success") { 
            //         let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingHeader","[Status]=104,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [RowID]=" + RowID +" AND [No]=N'"+No+"';");
            //         sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingLine","[Status]=104,[LastDateModified]=GETDATE(),[LastUserModified]=N'"+AccessData.IsDBNULL(userID,"")+"' "," [DocumentNo]=N'"+No+"';");
            //         sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"WorkingEntry","[Status]=104"," [Document No_]=N'"+No+"';");
            //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            //         if (pC.value[0].toString() === "success") {                
            //             //console.log(h.value[0]);
            //             OpenNotic(0, "Success", "Xác nhận công việc [#" + No + "] " + Name + " trở ngại!!!\r\n", 's', null);
            //             ResetValueColumn();
            //             await ReLoadTargetDocument(No,RowID);
            //         } else {
            //             console.log(pC.value[0].toString());
            //             OpenNotic(0, "Error", "Lỗi không thể xác nhận công việc trở ngại??? " + pC.value[0].toString(), 'e', null);
            //         } 
            //     } else {
            //         OpenNotic(0, "Lỗi", "Không thể gửi mail thông báo.\r\n", 'e', null);
            //     }
            // }else{
            //     OpenNotic(0,"Lỗi","Chưa khai báo e-mail nhân sự công việc.\r\n",'e',null);
            // } 
        }  
        setLoading(false);
    }
    const Complete = async () => {
        setLoading(true);       
        let check = 0;
        let error = '';  
        if (No === "") {
            check = 1;
            error += "Chưa chọn công việc để xác nhận hoàn thành.\r\n";
        }  
        if (parseInt(Status) !== 3) {
            check = 1;
            error += "Trạng thái công việc chưa giao việc không thể xác nhận hoàn thành.\r\n";
        }       
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let recipientsmail = "";
            let strSQL = `SELECT a.[RowID],a.[DocumentNo],a.[Type],a.[EmployeeNo],a.[Position],a.[Email],a.[PhoneNo],a.[Status],a.[Notification],a.[LastDateModified],a.[LastUserModified],a.[LoginID],e.[Name] [EmployeeName] 
                            FROM ${TableName} a WITH(NOLOCK) 
                            LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] 
                            WHERE a.[DocumentNo]=N'${No}' 
                            ORDER BY a.[Position] DESC, a.[RowID];`;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let p = h.value[0];
                if (p) {
                    for (let i = 0; i < p.length; i++) {
                        if (AccessData.IsDBNULL(p[i].Email, "") !== "") {
                            if (recipientsmail !== "") {
                                recipientsmail += ";" + AccessData.IsDBNULL(p[i].Email, "");
                            } else {
                                recipientsmail = AccessData.IsDBNULL(p[i].Email, "");
                            }
                        }
                    }
                }
            }
            if (recipientsmail !== "") {
                let bodymail = "";
                let subjectmail = "[DDIOS]:COMPLETED Work Base Notification Automatic";
                let workname = Name.toString().toUpperCase();
                let projectname = AccessData.IsDBNULL(itemSelect.ProjectName, "");
                let catename = AccessData.IsDBNULL(itemSelect.CategoryName, "");
                let level = AccessData.IsDBNULL(itemSelect.LevelName, "");
                let leader = AccessData.IsDBNULL(itemSelect.EmployeeName, "").toUpperCase();
                let department = AccessData.IsDBNULL(itemSelect.DepartmentName, "");
                let startingdate = moment(StartingDate).format('DD/MM/yyyy HH:mm').toString();
                let completedate = moment(new Date()).format('DD/MM/yyyy HH:mm').toString();
                let description = AccessData.IsDBNULL(itemSelect.Description, "");
                let hstatus = 100;
                let hstatusname = "";
                let urlcheck = "WB6000/00000_99_"+No.replaceAll('_01_','/')+"_99_"+ moment(EndingDate).format('yyyy_02_MM_02_DD').toString()+"_99_"+ moment(EndingDate).format('yyyy_02_MM_02_DD').toString()+"/0/";
                let newdt2 = DataIntLK.filter((item) => {
                    return parseInt(item.Type)===0 && parseInt(item.Code)===hstatus;
                })
                if(newdt2){
                    hstatusname = AccessData.IsDBNULL(newdt2[0].Description, "")
                }
                let k = await AccessData.SendMailWorkBase(idsql,idsql,0,recipientsmail,bodymail,subjectmail,workname,projectname,catename,level,leader,department,startingdate,completedate,description,hstatus,hstatusname,urlcheck);
                if (k.value[0].toString() === "success") { 
                    let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingHeader", "[Status]=100,[CompletedDate]=GETDATE(),[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, "") + "'", " [RowID]=" + RowID + " AND [No]=N'" + No + "';");
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingLine", "[Status]=100,[Notification]=1,[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, "") + "' ", " [DocumentNo]=N'" + No + "';");
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "WorkingEntry", "[Status]=100", " [Document No_]=N'" + No + "';");
                    let pC = await AccessData.SetDatabase(idsql, idsql, sql);
                    if (pC.value[0].toString() === "success") {
                        OpenNotic(0, "Success", "Xác nhận công việc [#" + No + "] " + Name + " đã hoàn thành!!!\r\n", 's', null);
                        CloseModal();
                        ResetValueColumn();
                        await ReLoadTargetDocument(No, RowID);
                    } else {
                        console.log(pC.value[0].toString());
                        OpenNotic(0, "Error", "Lỗi không thể xác nhận công việc hoàn thành??? " + pC.value[0].toString(), 'e', null);
                    } 
                } else {
                    OpenNotic(0, "Lỗi", "Không thể gửi mail thông báo.\r\n", 'e', null);
                }
            }else{
                OpenNotic(0,"Lỗi","Chưa khai báo e-mail nhân sự công việc.\r\n",'e',null);
            } 
        }  
        setLoading(false);
    }

    // const ClickRow = async (item) =>{
    //     if(Tabview==="g"){
    //         if(itemSelect===item){
    //             setItemSelect([]);
    //         }else{
    //             setItemSelect(item);
    //         }
    //     }
    //     // else if(Tabview==="d"){
    //     //     if(itemSelectSG===item){
    //     //         setItemSelectSG([]);
    //     //     }else{
    //     //         setItemSelectSG(item);
    //     //     }
    //     // }
    // }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    const HandlerRowInputChange = (value,type) => {
        if(parseInt(type)===1){
            setCategoryCode(value);
        } else if(parseInt(type)===2){
            setName(value);
        } else if(parseInt(type)===3){
            setLevel(parseInt(value));
        } else if(parseInt(type)===4){
            setDescription(value);
        } else if(parseInt(type)===5){
            setProjectNo(value);
        } else if(parseInt(type)===6){
            setStartingDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));
        } else if(parseInt(type)===7){
            setEndingDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));
        } else if(parseInt(type)===8){
            setEmployeeNo(value);
            //alert(value);
            setDepartment('');
            let dp = "";
            let email = "";
            let phoneno = "";
            if(parseInt(value.length) > 0){
                const ListData = listEmp.filter((item) => {
                    return item.value === value;
                });
                if(ListData && parseInt(ListData.length) > 0){
                    dp = AccessData.IsDBNULL(ListData[0].item.Department,'');
                    email = AccessData.IsDBNULL(ListData[0].item.EMail,'');
                    phoneno = AccessData.IsDBNULL(ListData[0].item.PhoneNo,'');
                    setDepartment(dp);
                    setEmployeeEmail(email);
                    setEmployeePhoneNo(phoneno);
                }
            }
        } else if(parseInt(type)===9){            
            setDepartment(value);
        } else if(parseInt(type)===10){            
            setReasonCode(value);
        } else if(parseInt(type)===11){            
            setReasonDes(value);
        } else if(parseInt(type)===1114){            
            setNumberDayPushNoti(value);
        }
        

        else if(parseInt(type)===200){
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        }
        else if(parseInt(type)===201){
            setffToDate(moment(value).format('yyyy-MM-DD'));
        }
        else if(parseInt(type)===202){
            setFFCate(AccessData.IsDBNULL(value,""));
        }
        else if(parseInt(type)===203){
            setFFLevel(AccessData.IsDBNULL(value,""));
        }
        else if(parseInt(type)===204){
            setFFDepartment(AccessData.IsDBNULL(value,""));
        }
        else if(parseInt(type)===205){
            setFFEmployeeNo(AccessData.IsDBNULL(value,""));
        }
        else if(parseInt(type)===206){
            setFFProject(AccessData.IsDBNULL(value,""));
        }        
        else if(parseInt(type)===207){
            setFFStatus(AccessData.IsDBNULL(value,""));
        }        
        else if(parseInt(type)===208){
            setFFUserID(AccessData.IsDBNULL(value,""));
        }
    }
    const HandlerWorkBase = (item,type) => {
        if(parseInt(type)===1){
            OpenModal(1,"Thêm mới công việc","","",null);
        } else if(parseInt(type)===2){
            if(item){
                let wname = "";
                let wno = "";
                wname = AccessData.IsDBNULL(item.Name,'');
                wno = AccessData.IsDBNULL(item.No,'');
                OpenModal(2,"Cập nhật công việc [#" + wno + "] "+ wname,"","",item);
            }
        } else if(parseInt(type)===22){
            if(item){
                setItemSelect(item);
                setRowID(parseInt(item.RowID));
                setProjectNo(AccessData.IsDBNULL(item.ProjectNo, ''));
                setCategoryCode(AccessData.IsDBNULL(item.CategoryCode, ''));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setName(AccessData.IsDBNULL(item.Name, ''));
                setLevel(parseInt(item.Level));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD HH:mm:ss'));
                setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD HH:mm:ss'));
                setCompletedDate(moment(item.CompletedDate).format('yyyy-MM-DD HH:mm:ss'));
                setEmployeeNo(AccessData.IsDBNULL(item.EmployeeNo, ''));
                setEmployeeNoOld(AccessData.IsDBNULL(item.EmployeeNo, ''));
                setDepartment(AccessData.IsDBNULL(item.Department, ''));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));
                setReasonDes(AccessData.IsDBNULL(item.ReasonDes, ''));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD HH:mm:ss'));
                setStatus(parseInt(item.Status));
                setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm:ss'));
                setLastUserModified(AccessData.IsDBNULL(item.LastUserModified, ''));
                setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                //let wname = "";
                //let wno = "";
                //wname = AccessData.IsDBNULL(item.Name,'');
                //wno = AccessData.IsDBNULL(item.No,'');
                //OpenModal(22,"Thông tin công việc [#" + wno + "] ","","",item);
                setTabview("d");
            }
        } else if(parseInt(type)===404){
            if(item){
                setItemSelect(item);
                let wname = "";
                let wno = "";
                wname = AccessData.IsDBNULL(item.Name,'');
                wno = AccessData.IsDBNULL(item.No,'');
                OpenModal(404,"Warning","Bạn có chắc chắn muốn xóa ???\r\n [#" + wno + "] "+ wname,"w",item);
            }
        }
    }
    const getListDataInt = async () => {
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                    FROM [DataIntLookup] d 
                    WHERE d.[YourReference] = N'workbase'
                    ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];   
            setDataIntLK(list);             
            let newdt = list.filter((item) => {
                return parseInt(item.Type)===2;
            }).map((item) => ({
                label: item.Description, 
                value: parseInt(item.Code),
                item:item
            }));
            setDataType(newdt);
            let newdt2 = list.filter((item) => {
                return parseInt(item.Type)===0;
            }).map((item) => ({
                label: item.Description, 
                value: parseInt(item.Code),
                item:item
            }));
            setDataStatus(newdt2);
        }        
    }
    const getListDataCate = async () => {
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description] 
                FROM [WorkBaseCategory] d 
                WHERE [Status] != 104 
                ORDER BY d.[Code],d.[Description];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];              
            let newdt = list.map((item) => ({
                label: item.Description, 
                value: item.Code,
                item:item
            }));
            setDataCate(newdt);
        }        
    }   
    const getListDataReason = async () => {
        let strSQL = `SELECT a.[RowID],a.[Code],a.[Description],a.[Posting Group Code] 
                    FROM [Reason Code] a WITH(NOLOCK) 
                    WHERE len(a.[Code])>0 AND len(a.[Description])>0 AND [Posting Group Code]=N'workbase' 
                    ORDER BY a.[Code],a.[Description];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];              
            let newdt = list.map((item) => ({
                label: item.Description, 
                value: item.Code,
                item:item
            }));
            setDataReason(newdt);
        }        
    } 
    const getListDataProject = async () => {
        let strSQL = ` SELECT a.[RowID] [RowID],a.[Project Posting Group] [ProjectPostingGroup],a.[No_] [No],a.[Name] [Name],a.[Account Type] [AccountType],a.[Totaling] [Totaling],c.[Currency Code] [CurCode],c.[VAT Bus_ Posting Group] [VATBPG], 
                a.[Description] [Description],a.[Search Description] [SearchDescription],a.[Bill-to Customer No_] [BilltoCustomerNo],a.[Creation Date] [CreationDate], 
                a.[Starting Date] [StartingDate],a.[Ending Date] [EndingDate],a.[Completion Date] [CompletionDate],a.[Deadline] [Deadline],a.[Status] [Status],a.[Blocked] [Blocked],a.[Profile Amount] [ProfileAmount], 
                a.[Last Date Modified] [LastDateModified],a.[Vendor No_] [VendorNo],a.[Investor] [Investor],c.[Name] [InvestorName],a.[Contact] [Contact],a.[Source Code] [SourceCode],a.[Comments],a.[Description 3] [Description3], 
                a.[Responsibility Center] [ResponsibilityCenter],a.[Login ID] [LoginID],a.[Type] [Type],a.[Bill-to Name] [BilltoName],a.[System Date] [SystemDate],a.[Open Date] [OpenDate], 
                a.[Duration],a.[VAT Base Amount] [VATBaseAmount],a.[VAT Amount] [VATAmount],c.[VAT Bus_ Posting Group] VATBusPostingGroup 
                FROM [Project] a WITH(NOLOCK) LEFT JOIN [Customer] c WITH(NOLOCK) ON a.[Investor]=c.[No_] 
                WHERE 1=1 AND a.[Status] IN (3,4,5);`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];              
            let newdt = list.map((item) => ({
                label: item.Name, 
                value: item.No,
                item:item
            }));
            setDataProj(newdt);
        }        
    }
    const [listEmp, setListEmp] = useState([]);
    const getListEmp = async () => {
        let strSQL = `SELECT e.[No_] [No],e.[Name],e.[E-Mail] [EMail],e.[Address] [Address],e.[Birth Date] [BirthDate],d.[Description] [genname],e.[Department],e.[Phone No_] [PhoneNo] FROM [Employee] e 
                LEFT JOIN [DataIntLookup] d ON e.[Sex] = d.[Code] AND d.[YourReference] = N'gen'
                WHERE e.[No_]!= '' AND e.[Name]!= '' AND e.[Blocked] = 0 
                ORDER BY e.[No_];`;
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
        let strSQL = `SELECT e.[Code],e.[Name] FROM [Department] e;`;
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
    const HandlerWorkingLine = (type) => {
        if(type===0){
            (async () => {
                await GetListDef(1);
                ResetValueColumn();
                setTabview("g");
            })(); 
        }
    }
    const HandlerWorkingEntry = (type) => {
        if(type===0){
            (async () => {
                // await GetListDef(1);
                // ResetValueColumn();
                // setTabview("g");
            })(); 
        }
    }
    const ReLoadTargetDocument = async (docno,row) =>{  
        setLoading(true);
        //await GetListDef(PageF);        
        let strSQL = `SELECT a.[RowID] RowID,a.[ProjectNo] ProjectNo,a.[CategoryCode] CategoryCode,a.[No] No,a.[Name] Name,a.[Level] Level,a.[StartingDate] StartingDate,a.[EndingDate] EndingDate,a.Description,p.[Name] [ProjectName],a.[ReasonCode],a.[ReasonDes],r.[Description] ReasonName, 
                a.[CompletedDate] CompletedDate,a.[EmployeeNo] EmployeeNo,e.[Name] EmployeeName,a.[Department] Department,g.[Name] DepartmentName,a.[SourceCode] SourceCode,a.[ResponsibilityCenter] ResponsibilityCenter,a.[PostingDate] PostingDate, 
                a.[Status] Status,a.[LastDateModified] LastDateModified,a.[LastUserModified] LastUserModified,a.[LoginID] LoginID,c.[Description] CategoryName,d.[Description] LevelName,s.[Description] StatusName 
                FROM [WorkingHeader] a WITH(NOLOCK) LEFT JOIN [Employee] e WITH(NOLOCK) ON a.[EmployeeNo]=e.[No_] LEFT JOIN [WorkBaseCategory] c WITH(NOLOCK) ON a.[CategoryCode]=c.[Code] 
                LEFT JOIN [DataIntLookup] d WITH(NOLOCK) ON a.[Level]=d.[Code] AND d.[Type]=2 AND d.[YourReference] = 'workbase' 
                LEFT JOIN [DataIntLookup] s WITH(NOLOCK) ON a.[Status]=s.[Code] AND s.[Type]=0 AND s.[YourReference] = 'workbase' 
                LEFT JOIN [Department] g WITH(NOLOCK) ON a.[Department]=g.[Code] LEFT JOIN [Project] p WITH(NOLOCK) ON a.[ProjectNo]=p.[No_] 
                LEFT JOIN [Reason Code] r WITH(NOLOCK) ON a.[ReasonCode]=r.[Code] 
                WHERE a.[No] = N'${docno}' AND a.[RowID]= ${row};`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);    
        if(h){
            let list = h.value[0]; 
            if (list) {             
                let item = list[0]; 
                setItemSelect(item);
                setRowID(parseInt(item.RowID));
                setProjectNo(AccessData.IsDBNULL(item.ProjectNo, ''));
                setCategoryCode(AccessData.IsDBNULL(item.CategoryCode, ''));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setName(AccessData.IsDBNULL(item.Name, ''));
                setLevel(parseInt(item.Level));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD HH:mm:ss'));
                setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD HH:mm:ss'));
                setCompletedDate(moment(item.CompletedDate).format('yyyy-MM-DD HH:mm:ss'));
                setEmployeeNo(AccessData.IsDBNULL(item.EmployeeNo, ''));
                setEmployeeNoOld(AccessData.IsDBNULL(item.EmployeeNo, ''));
                setDepartment(AccessData.IsDBNULL(item.Department, ''));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));
                setReasonDes(AccessData.IsDBNULL(item.ReasonDes, ''));                
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD HH:mm:ss'));
                setStatus(parseInt(item.Status));
                setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm:ss'));
                setLastUserModified(AccessData.IsDBNULL(item.LastUserModified, ''));
                setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
            }            
        }
        setLoading(false);       
    }

    const [CWK, setCWK] = useState([]);
    const [CWKU, setCWKU] = useState([]);
    const [CWKL, setCWKL] = useState([]);
    const [CWKLU, setCWKLU] = useState([]);
    const [DataIntLK, setDataIntLK] = useState([]);
    const [DataType, setDataType] = useState([]);
    const [DataCate, setDataCate] = useState([]);
    const [DataReason, setDataReason] = useState([]);
    const [DataStatus, setDataStatus] = useState([]);
    const [DataProj, setDataProj] = useState([]);

    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
        setTabview("g"); 
        ResetValueColumn();
    }
    const OpenTrouble = async () =>{
        OpenModal(444, "Warning", "Bạn chắc chắn muốn cập nhật trở ngại???\r\n" + AccessData.IsDBNULL(itemSelect.No, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', itemSelect);
    }
    const OpenPending = async () =>{
        OpenModal(555, "Warning", "Bạn chắc chắn muốn cập nhật pending???\r\n" + AccessData.IsDBNULL(itemSelect.No, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', itemSelect);
    }
    useEffect(() => {   
        (async () => {
            setLoading(true);
            await GetListDef(1);
            await getListDataInt();
            await getListDataCate();
            await getListDataProject();
            await getListEmp();
            await getListDepartment();
            await getListDataReason();
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            //console.log("UserRoles",t);
            setMenuRoles(t[0]);
            let strcolineI = "[ProjectNo],[CategoryCode],[No],[Name],[Level],[StartingDate],[EndingDate],[CompletedDate],[EmployeeNo],[Department],[SourceCode],[ResponsibilityCenter],[PostingDate],[LastUserModified],[LoginID],[Description]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "WorkingHeader", strcolineI);
            setCWK(I);
            strcolineI = "[ProjectNo],[CategoryCode],[Name],[Level],[StartingDate],[EndingDate],[CompletedDate],[EmployeeNo],[Department],[LastUserModified],[LastDateModified],[Description]";
            I = await AccessData.GetListColumnTableDatabaseUpdate(idsql, pwsql, "WorkingHeader", strcolineI);
            setCWKU(I);
            strcolineI = "[DocumentNo],[Type],[EmployeeNo],[Position],[Email],[PhoneNo],[LastUserModified],[LoginID]";
            I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "WorkingLine", strcolineI);
            setCWKL(I);
            strcolineI = "[Type],[EmployeeNo],[Position],[Email],[PhoneNo],[LastUserModified],[LastDateModified]";
            I = await AccessData.GetListColumnTableDatabaseUpdate(idsql, pwsql, "WorkingLine", strcolineI);
            setCWKLU(I);
            setLoading(false);
        })(); 
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return(
        <div className='flex flex-wrap h-full w-screen bg-transparent bg-cover py-1 px-1'>
            <div className='w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }}/>
                <p className="self-center font-medium">{scrname}</p> */}
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap w-full bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-full items-center cursor-pointer">
                        <>{/* <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <Icons.BsArrowClockwise size={18} color='#fff' />
                        </div> 
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1)? (
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={()=>{OpenModal(1,"Thêm mới dữ liệu","",'',null)}}>
                                <FaPlus size={18} color='#fff'/>
                            </div>     
                        ) : (null)} 
                        {parseInt(itemSelect.RowID) >0 && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(404, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.Code, '') + " - " + AccessData.IsDBNULL(itemSelect.Description, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div> 
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1)? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin'  onClick={() => { OpenModal(22, "Xem thông tin dữ liệu", "", '', itemSelect) }}>
                                <Icons.BsInfo size={20} color='#fff'/>
                            </div>      
                        ) : (null)} */} </>         
                        <div className='flex ml-auto'>
                        <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>                            
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e)=>{searchListDef(e.target.value)}} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..."/>
                            </div> */}
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <IconsTi.TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-wrap h-[500px] w-full overflow-auto mt-1 content-start'>
                        <div className='flex m-1 max-h-12 w-full'>
                            <WorkBaseBox {...props} type={0} data={null} Handler={HandlerWorkBase} title={""} params={{}} />
                        </div>                        
                        {listDef && parseInt(listDef.length) > 0 && listDefFilter.map((item, i) => {
                            return(
                                <div className='flex m-1 max-h-24' key={i+1}>
                                    <WorkBaseBox {...props} type={1} index={i + 1} data={item} Handler={HandlerWorkBase} title={""} params={{}} />
                                </div>
                            );
                        })}
                    </div>
                    <div className="flex flex-wrap w-full items-center">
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
                                <div className='flex flex-wrap w-1/12'>
                                    {/* <div className='divbutonH bg-[#fc0b03] hover:bg-[#c20600]' title='Đóng tab' onClick={() => { RollBackMainPage() }}>
                                        <MdClose size={16} color='#fff' />
                                    </div> */}
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/> 
                                </div>
                                <div className='flex flex-wrap w-11/12 px-1 justify-end items-center'>
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(Status) === 105 || parseInt(Status) === 2) && (userID === LoginID || Employee===EmployeeNo)  ? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{bgstyle1:"hover:bg-gray-200",titlestyle:""}}/>
                                    ) : (<></>)}
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(Status) === 0 || parseInt(Status) === 1 ) ? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Xác nhận"} HandleButtonClick={Submit} params={{bgstyle1:"hover:bg-gray-200",titlestyle:""}}/>
                                    ) : (<></>)}
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(Status)=== 2 && (userID === LoginID || Employee === EmployeeNo)? (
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
                                    ) : (<></>)}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + No + "] " + Name} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-2 border border-t-0 border-blue-200">
                                            <RowInput valueinput={itemSelect.CategoryName} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb01", mode: "",
                                                title: "Phân loại", require: " (*)", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 font-medium text-black py-1 border-[#d6d6d6] border-b pl-1"}} />
                                            <RowInput valueinput={itemSelect.LevelName} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb02", mode: "",
                                                title: "Mức độ", require: " (*)", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 font-medium text-black py-1 border-[#d6d6d6] border-b pl-1"}} />
                                            <RowInput valueinput={itemSelect.EmployeeNo + " " + itemSelect.EmployeeName} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb08", mode: "",
                                                title: "Leader", require: " (*)", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 font-medium text-black py-1 border-[#d6d6d6] border-b pl-1"}} />
                                            <RowInput valueinput={itemSelect.Department + " " + itemSelect.DepartmentName} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb03", mode: "",
                                                title: "Phòng ban", require: " (*)", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 font-medium text-black py-1 border-[#d6d6d6] border-b pl-1"}} />
                                            <RowInput valueinput={moment(itemSelect.StartingDate).format('DD/MM/yyyy HH:mm')} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb04", mode: "",
                                                title: "Bắt đầu", require: " (*)", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 font-medium text-black py-1 border-[#d6d6d6] border-b pl-1"}} />
                                            <RowInput valueinput={moment(itemSelect.EndingDate).format('DD/MM/yyyy HH:mm')} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb05", mode: "",
                                                title: "Kết thúc", require: " (*)", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 font-medium text-black py-1 border-[#d6d6d6] border-b"}} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.ProjectNo, "") + " " + AccessData.IsDBNULL(itemSelect.ProjectName, "")} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "textarea", id: "Rlb06", mode: "",
                                                title: "Dự án", bgstyle1: "flex md:items-end mb-2 w-1/2 max-[799px]:w-full", bgstyle2: "w-1/6 max-[799px]:w-1/6 max-[450px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: ""
                                            }} HandlerChange={() => { }} />
                                            {/* <RowInput valueinput={AccessData.IsDBNULL(itemSelect.Description, "")} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "textarea", id: "Rlb07", mode: "",
                                                title: "Nội dung", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 pl-1", inputstyle: ""
                                            }} HandlerChange={() => { }} /> */}
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.Description, "")} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "textarea", id: "Rlb07", mode: "",
                                                title: "Nội dung", bgstyle1: "flex md:items-end mb-2 w-1/2 max-[799px]:w-full", bgstyle2: "w-1/6 max-[799px]:w-1/6 max-[450px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-5/6 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: ""
                                            }} HandlerChange={() => { }} />
                                            <RowInput valueinput={NumberDayPushNoti} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb15", mode: "",
                                                title: "Hạn thông báo(d)", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 max-[450px]:w-1/4 pl-2", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 font-medium text-black py-1 border-[#d6d6d6] border-b text-right"}} />
                                            {parseInt(Status)===104 || parseInt(Status)===404 || parseInt(Status)===105?(
                                                <>
                                                    <RowInput valueinput={AccessData.IsDBNULL(itemSelect.ReasonName, "") +" "+ AccessData.IsDBNULL(itemSelect.ReasonCode, "")} List={null} type={0} params={{
                                                        readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb08", mode: "",
                                                        title: "Nguyên do", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 pl-2 max-[450px]:w-1/4", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: "block mb-1 md:mb-0 pr-3 font-medium text-black py-1 border-[#d6d6d6] border-b"}} />
                                                    <RowInput valueinput={AccessData.IsDBNULL(itemSelect.ReasonDes, "")} List={null} type={0} params={{
                                                        readOnly: true, allowClear: false, showSearch: true, type: 1, kind: "textarea", id: "Rlb07", mode: "",
                                                        title: "Diễn giải", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 pl-2 max-[450px]:w-1/4", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1", inputstyle: ""
                                                        }} HandlerChange={() => { }} />
                                                </>
                                            ):(<></>)}
                                            <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{
                                                readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb02", mode: "",
                                                title: "Trạng thái", bgstyle1: "div1 ", bgstyle2: "w-1/3 max-[799px]:w-1/6 pl-2 max-[450px]:w-1/4", titlestyle: "", bgstyle3: "w-2/3 max-[799px]:w-5/6 max-[450px]:w-3/4 pl-1",
                                                inputstyle: `text-center text-[13px] mb-1 md:mb-0 font-medium block px-2 py-1 w-auto rounded-sm ${parseInt(itemSelect.Status) === 104 ? "BoxSt104" :
                                                    (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ? "BoxSt2" : ((parseInt(itemSelect.Status) === 3 ? "BoxSt3" :
                                                        ((parseInt(itemSelect.Status) === 4 ? "BoxSt4" : (parseInt(itemSelect.Status) === 404 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : ("text-gray-600 bg-gray-200"))))))))))}`
                                            }} />

                                        </div>
                                    }
                                />
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Nhân sự công việc"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <WorkingLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} HandlerWorkingLine={HandlerWorkingLine} ReLoadTargetDocument={ReLoadTargetDocument} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Tài liệu công việc"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <WorkingEntry type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} HandlerWorkingEntry={HandlerWorkingEntry} />
                                        </div>
                                    }
                                />
                            ) : (<></>)}
                        </div>
                    </div>
                </>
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
            {loading === true && showModal === false && showNotic === false ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

