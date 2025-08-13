import React, {useEffect, useState} from 'react';
import {BsSearch,BsArrowClockwise,BsInfo,BsPrinterFill } from "react-icons/bs";
// import {FaPlus} from "react-icons/fa6";
// import {MdClose} from "react-icons/md";
// import {RiEdit2Line} from "react-icons/ri";
import {TfiFilter} from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoPaperPlaneOutline } from "react-icons/io5";
// import { IoMdCheckbox  } from "react-icons/io";//IoIosTrash
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
//import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import TabContent from '../../../Views/TabContent/TabContent';
import SuggestedProductionPlanLine from './SuggestedProductionPlanLine';
//import Report from '../../../Views/Reports/Report';
import PrintingEx from '../../../Reports/PrintingEx';
import FrameReport from '../../../Views/Reports/FrameReport';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';



export default function SuggestedProductionPlanHeader(props) {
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
    //const [srcOrder] = useState(props.data.tb[0].SourceCode);
    //const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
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
                await GetListSOH("");
            })();
        }else if(type===2 || type===22){
            if(item){
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setFinishedDate(moment(item.FinishedDate).format('yyyy-MM-DD'));
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                setSalesOrderNo(AccessData.IsDBNULL(item.SalesOrderNo, ''));

                // setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD HH:mm'));
                // setFromDate(moment(item.FromDate).format('yyyy-MM-DD HH:mm'));
                // setToDate(moment(item.ToDate).format('yyyy-MM-DD HH:mm'));
                // setSuggestedPlace(AccessData.IsDBNULL(item.SuggestedPlace, 0));
                // setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                // setType(AccessData.IsDBNULL(item.Type, 0));
                // setSuggestedDepartment(AccessData.IsDBNULL(item.SuggestedDepartment, ''));
                // setHandlingDepartment(AccessData.IsDBNULL(item.HandlingDepartment, ''));
                // setCheck(AccessData.IsDBNULL(item.Check, 0));
                // setJobNo(AccessData.IsDBNULL(item.JobNo, ''));
                // setOrderDate(moment(item.OrderDate).format('yyyy-MM-DD HH:mm'));
                // setContract(AccessData.IsDBNULL(item.Contract, ''));
                // setOriginallyOrderedNo(AccessData.IsDBNULL(item.OriginallyOrderedNo, ''));
                // setReturnDescription(AccessData.IsDBNULL(item.ReturnDescription, ''));
                // setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor, 0));
                // setSelltoCustomerNo(AccessData.IsDBNULL(item.SelltoCustomerNo, ''));
                // setBilltoCustomerNo(AccessData.IsDBNULL(item.BilltoCustomerNo, ''));
                // setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode, ''));
                // setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));
                // setPostingDescription(AccessData.IsDBNULL(item.PostingDescription, ''));
                // setReceivedDate(moment(item.ReceivedDate).format('yyyy-MM-DD HH:mm'));
                // setShipmentDate(moment(item.ShipmentDate).format('yyyy-MM-DD HH:mm'));
                // setPlannedOrderNo(AccessData.IsDBNULL(item.PlannedOrderNo, ''));
                // setYourReference(AccessData.IsDBNULL(item.YourReference, ''));
                // setSourceType(AccessData.IsDBNULL(item.SourceType, 0));
                // setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD HH:mm'));
                // setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD HH:mm'));
                // setDueDate(moment(item.DueDate).format('yyyy-MM-DD HH:mm'));
                // setWorkCenterCode(AccessData.IsDBNULL(item.WorkCenterCode, ''));
                // setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
                // setProductNo(AccessData.IsDBNULL(item.ProductNo, ''));         
                (async () => {
                    await GetListSOH("");
                })();
            }
        }if(type===3){
            ResetValueColumn();
            (async () => {
                await GetListItem();
                let strI = "[No_],[Source Type],[Starting Date],[Ending Date],[Finished Date],[Login ID],[Source Code],[Responsibility Center],[Sales Order No_],[Original Suggest Plan No_]";
                let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Planning WO Header", strI);
                setColPWH(I);
                strI = "[Prod_ Order No_],[Line No_],[Item No_],[Production BOM No_],[Production BOM Version Code],[Routing No_],[Unit of Measure Code],[Due Date],[Description],[Source Code],[Quantity],[Remaining Quantity],[Qty_ per Unit of Measure],[Starting Date],[Ending Date],[OrderNo],[YourReference]";
                I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Planning WO Line", strI);
                setColPWL(I);
            })();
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
        } else if(typeModal===1 || typeModal===2){
            //let bgro = "";
            //if(typeModal===2 || typeModal===22){bgro = "bg-gray-100 text-gray-500";}
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                   <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1"> 
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={FinishedDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 35, kind: 'date', id: 'RowI35', mode: '', 
                                title: 'Ngày h.thành',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={SourceCode} List={ListSourceCode} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'selectwitem', id: 'RowI9', mode: '',showSearch:true, 
                                title: 'Chi nhánh',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={ResponsibilityCenter} List={ListRespon} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'selectwitem', id: 'RowI10', mode: '',showSearch:true, 
                                title: 'TTPP',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={SalesOrderNo} List={ListSOH} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 17, kind: 'selectwitem', id: 'RowI17', mode: '',showSearch:true, 
                                title: 'Số đơn hàng', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={Description} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'input', id: 'RowI7', mode: '', 
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <>
                            {/* <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'input', id: 'RowI2', mode: '', title: 'No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PostingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'datetime', id: 'RowI3', mode: '', title: 'Posting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={FromDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: 'datetime', id: 'RowI4', mode: '', title: 'From Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ToDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'datetime', id: 'RowI5', mode: '', title: 'To Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SuggestedPlace} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'int', id: 'RowI6', mode: '', title: 'Suggested Place', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'input', id: 'RowI8', mode: '', title: 'Login ID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'int', id: 'RowI11', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Type} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'int', id: 'RowI12', mode: '', title: 'Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SuggestedDepartment} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'input', id: 'RowI13', mode: '', title: 'Suggested Department', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={HandlingDepartment} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'input', id: 'RowI14', mode: '', title: 'Handling Department', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Check} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'int', id: 'RowI15', mode: '', title: 'Check', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={JobNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'input', id: 'RowI16', mode: '', title: 'Job No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={OrderDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, kind: 'datetime', id: 'RowI18', mode: '', title: 'Order Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Contract} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'input', id: 'RowI19', mode: '', title: 'Contract', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={OriginallyOrderedNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'input', id: 'RowI20', mode: '', title: 'Originally Ordered No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ReturnDescription} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 21, kind: 'input', id: 'RowI21', mode: '', title: 'Return Description', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CurrencyFactor} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22, kind: 'decimal', id: 'RowI22', mode: '', title: 'Currency Factor', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SelltoCustomerNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'input', id: 'RowI23', mode: '', title: 'Sell-to Customer No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={BilltoCustomerNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'input', id: 'RowI24', mode: '', title: 'Bill-to Customer No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CurrencyCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'input', id: 'RowI25', mode: '', title: 'Currency Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ReasonCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'input', id: 'RowI26', mode: '', title: 'Reason Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PostingDescription} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 27, kind: 'input', id: 'RowI27', mode: '', title: 'Posting Description', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ReceivedDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'datetime', id: 'RowI28', mode: '', title: 'Received Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ShipmentDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29, kind: 'datetime', id: 'RowI29', mode: '', title: 'Shipment Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PlannedOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'input', id: 'RowI30', mode: '', title: 'Planned Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={YourReference} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'input', id: 'RowI31', mode: '', title: 'Your Reference', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SourceType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'int', id: 'RowI32', mode: '', title: 'Source Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StartingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 33, kind: 'datetime', id: 'RowI33', mode: '', title: 'Starting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={EndingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 34, kind: 'datetime', id: 'RowI34', mode: '', title: 'Ending Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DueDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 36, kind: 'datetime', id: 'RowI36', mode: '', title: 'Due Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={WorkCenterCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 37, kind: 'input', id: 'RowI37', mode: '', title: 'Work Center Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LastDateModified} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 38, kind: 'datetime', id: 'RowI38', mode: '', title: 'Last Date Modified', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ProductNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 39, kind: 'input', id: 'RowI39', mode: '', title: 'Product No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div> */}
                        </>
                           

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
        } else if(typeModal===104){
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
        } else if(typeModal===3){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex h-[calc(100vh-120px)] py-3 max-[700px]:py-1 items-center justify-start w-[calc(100vw-10px)] flex-wrap px-2"> 
                        <div className="flex flex-col h-full overflow-x-auto py-3 max-[700px]:py-1 items-center justify-start w-full">
                            <div className="flex flex-row flex-wrap w-full">
                                <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
                                    <RowInput valueinput={ffFromDate2} List={null} type={0} params={{readOnly: false, allowClear: false, type: 991, kind: 'date', id: 'P1', mode: '',
                                        title: 'Từ ngày', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
                                    <RowInput valueinput={ffToDate2} List={null} type={0} params={{readOnly: false, allowClear: false, type: 992, kind: 'date', id: 'P2', mode: '',
                                        title: 'Đến ngày', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
                                    <RowInput valueinput={ffSourceCode2} List={ListSourceCode} type={0} params={{readOnly: false, allowClear: true, type: 993, kind: 'select', id: 'P3', mode: 'multiple',
                                        title: 'Chi nhánh', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
                                    <RowInput valueinput={ffRespon2} List={ListRespon} type={0} params={{readOnly: false, allowClear: true, type: 994, kind: 'select', id: 'P4', mode: 'multiple',
                                        title: 'TTPP', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
                                    <RowInput valueinput={ffItem} List={ListItem} type={0} params={{readOnly: false, allowClear: true, type: 995, kind: 'select', id: 'P5', mode: '',showSearch:true,
                                        title: 'Sản phẩm', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                {/* <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
                                    <RowInput valueinput={ffStatus} List={DataStatus} type={0} params={{ readOnly: true, showSearch: true, allowClear: true, type: 506, kind: "select", id: "P5", mode: "",
                                        title: "Trạng thái", bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: ''}} HandlerChange={HandlerRowInputChange} /></div> */}
                                <div className='flex ml-2 mt-[2px] mb-2 max-[700px]:mb-1 w-1/6 max-[500px]:w-full'>
                                    <Button type={0} {...props} item={null} hide={false} title={"Lấy dữ liệu"} HandleButtonClick={GetListCreatePlanningWO} params={{ bgstyle1: "bg-blue-800 hover:bg-blue-700", wh: "" }}
                                        icon={<BsArrowClockwise size={18} color='#fff' />} />
                                </div>
                            </div>
                            <div className="flex flex-row flex-wrap w-full h-[1px] bg-gray-200"></div>
                            <div className="flex flex-row flex-wrap w-full">
                                {ListCreatePWO.length < 1 ? 
                                    <div className="flex flex-row flex-wrap h-20 w-full items-center justify-center">
                                        <label className='text-sm text-gray-500 font-semibold'>No record</label>
                                    </div>
                                :
                                    <div className="h-[400px] w-full overflow-auto my-1">
                                        <table className="table-auto w-full">
                                            <thead className="sticky top-0">
                                                <tr>
                                                    <th className='whitespace-nowrap w-10 max-w-10'>{''}</th>
                                                    <th className='whitespace-nowrap w-28 max-w-28'>{'Số yêu cầu'}</th>
                                                    <th className='whitespace-nowrap'>{'Sản phẩm'}</th>
                                                    <th className='whitespace-nowrap w-28 max-w-28'>{'ĐVT'}</th>
                                                    <th className='whitespace-nowrap w-28 max-w-28'>{'Ngày h.thành'}</th>
                                                    <th className='whitespace-nowrap w-28 max-w-28'>{'Ngày bắt đầu'}</th>
                                                    <th className='whitespace-nowrap w-28 max-w-28'>{'Ngày kết thúc'}</th>
                                                    <th className='whitespace-nowrap w-28 max-w-28'>{'Slg còn lại'}</th>
                                                    <th className='whitespace-nowrap w-28 max-w-28'>{'Slg tạo kh'}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {ListCreatePWO && ListCreatePWO.map((item,i) => {
                                                    let cs = "";
                                                    let qty = parseFloat(AccessData.IsDBNULL(item.QuantiyShip,0));
                                                    if(qty > 0 ){
                                                        cs = "bg-green-200";
                                                    }
                                                    return(
                                                        <tr className={`${cs}`} key={i}>                       
                                                            <td className='whitespace-nowrap w-10 max-w-10 text-center'>{i+1}</td>                     
                                                            <td className='whitespace-nowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.DocumentNo,"")}</td>
                                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.ItemNo,"") +" "+ AccessData.IsDBNULL(item.ItemName,"")}</td>
                                                            <td className='whitespace-nowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.UOMName,"")}</td>
                                                            <td className='whitespace-nowrap w-28 max-w-28'>
                                                                <div className='flex items-center w-full'>
                                                                    <input className={`appearance-none w-full py-1 px-1 outline-0 text-xs bg-transparent`}
                                                                        type="date" value={moment(item.FinishedDate).format('yyyy-MM-DD')} readOnly />
                                                                </div>
                                                            </td>
                                                            <td className='whitespace-nowrap w-36 max-w-36 bg-yellow-50'>
                                                                <div className='flex items-center w-full'>
                                                                    <input className={`appearance-none w-full py-1 px-1 font-bold outline-0 text-xs text-red-600 bg-transparent`}
                                                                        type="date" value={moment(item.StartingDate).format('yyyy-MM-DD')} 
                                                                        onChange={(e) => { 
                                                                            let a = moment(e.target.value);
                                                                            if( moment(e.target.value) > moment(item.EndingDate)){a = moment(item.EndingDate);}
                                                                            HandlerRowInputChange(a,50,item); 
                                                                        }} />
                                                                </div>
                                                            </td>
                                                            <td className='whitespace-nowrap w-36 max-w-36 bg-yellow-50'>
                                                                <div className='flex items-center w-full'>
                                                                    <input className={`appearance-none w-full py-1 px-1 font-bold outline-0 text-xs text-red-600 bg-transparent`}
                                                                        type="date" value={moment(item.EndingDate).format('yyyy-MM-DD')} 
                                                                        onChange={(e) => { 
                                                                            let a = moment(e.target.value);
                                                                            if( moment(e.target.value) < moment(item.StartingDate)){a = moment(item.StartingDate);}
                                                                            HandlerRowInputChange(a,51,item);  
                                                                        }} />
                                                                </div>
                                                            </td>
                                                            <td className='whitespace-nowrap w-28 max-w-28 text-right font-bold'>{AccessData.FormatCurrency(item.RemainingQuantity,2,",")}</td>
                                                            <td className='whitespace-nowrap w-28 max-w-28 text-right font-bold bg-yellow-100'>
                                                                <input className={`appearance-none w-full py-1 px-1 font-bold outline-0 text-right text-sm text-red-600 bg-transparent`}
                                                                    type="number" value={qty} onChange={(e) => { 
                                                                        if(parseFloat(item.RemainingQuantity)<parseFloat(e.target.value)){qty=0;}else{qty=parseFloat(e.target.value)}
                                                                        HandlerRowInputChange(qty, 52, item);
                                                                    }} />
                                                            </td>
                                                        </tr>
                                                    );                                
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                }
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center px-4 py-2 border-t border-solid border-[#dddeeb] rounded-t">
                        {ListCreatePWO.length >0 && typeModal === 3 ? (
                            <button className="flex bg-blue-700 text-white hover:bg-blue-500 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { CreatePlanningWO(); }, 500)}>
                                Tạo kế hoạch
                            </button>
                        ) : (null)}                          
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
                    <div className="bodyModal2 flex items-center max-w-2xl md:w-screen flex-wrap">
                        <RowInput valueinput={ffFromDate} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 501, kind: "date", id: "FFRowInput501", mode: "",
                            title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffToDate} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 502, kind: "date", id: "FFRowInput502", mode: "",
                            title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffSourceCode} List={ListSourceCode} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 503, kind: "select", id: "FFRowInput503", mode: "multiple",
                            title: "Chi nhánh", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffRespon} List={ListRespon} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 504, kind: "select", id: "FFRowInput504", mode: "multiple",
                            title: "TTPP", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        {/* <RowInput valueinput={ffType} List={ListType} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 505, kind: "select", id: "FFRowInput505", mode: "",
                            title: "Loại", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} /> */}
                        <RowInput valueinput={ffStatus} List={DataStatus} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 506, kind: "select", id: "FFRowInput506", mode: "",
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
        else if(typeModal===1000){//Print monitor
            return(
                <div className="modaldiv3">
                    <PrintingEx itemSelect={itemSelect} Close={CloseModal}/>
                </div>
            );
        }
        // else if(typeModal===2000){//Print frame 
        //     return(
        //         <FrameReport type={0} Close={CloseModal} Title={titleModal} src={AccessData.LinkReports +"ERPReports/Test/Index"}  params={{}} />
        //     );
        // }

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
    const [ffItem, setFFItem] = useState(''); 
    const [ffSourceCode2, setFFSourceCode2] = useState(props.data.tb[0].SourceCode);
    const [ffRespon2, setFFRespon2] = useState(props.data.tb[0].ResponsibilityCenter);
    const [ffFromDate2, setffFromDate2] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffToDate2, setffToDate2] = useState(moment(new Date()).format('yyyy-MM-DD'));
    
    //console.log(props.data.tb[0].ResponsibilityCenter);

    const [ffStatus, setFFStatus] = useState('');
    //const [ffType, setFFType] = useState('');
    const [ffSourceCode, setFFSourceCode] = useState(props.data.tb[0].SourceCode);
    const [ffRespon, setFFRespon] = useState(props.data.tb[0].ResponsibilityCenter);
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-01'));
    const [ffToDate, setffToDate] = useState(moment().endOf('month').format('yyyy-MM-DD'));
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const ResetValueColumn = () => { 
        if (Tabview === "g") {
            setRowID(0);
            setNo('');
            setDescription('');
            setSourceCode('');
            setResponsibilityCenter('');
            setSalesOrderNo('');
            setFinishedDate(moment(new Date()).format('yyyy-MM-DD'));
            setStatus(0);
            // setPostingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setFromDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setToDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setSuggestedPlace(0);            
            // setLoginID('');
            // setStatus(0);
            // setType(0);
            // setSuggestedDepartment('');
            // setHandlingDepartment('');
            // setCheck(0);
            // setJobNo('');
            // setOrderDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setContract('');
            // setOriginallyOrderedNo('');
            // setReturnDescription('');
            // setCurrencyFactor(0);
            // setSelltoCustomerNo('');
            // setBilltoCustomerNo('');
            // setCurrencyCode('');
            // setReasonCode('');
            // setPostingDescription('');
            // setReceivedDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setShipmentDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setPlannedOrderNo('');
            // setYourReference('');
            // setSourceType(0);
            // setStartingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setEndingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setDueDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setWorkCenterCode('');
            // setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setProductNo('');

            setffFromDate2(moment(new Date()).format('yyyy-MM-DD'));
            setffToDate2(moment(new Date()).format('yyyy-MM-DD'));
            setFFSourceCode2(props.data.tb[0].SourceCode);
            setFFRespon2(props.data.tb[0].ResponsibilityCenter);
            setFFItem('');
            setItemSelect(null);
        }
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        let strSQL = "";
        if(ffStatus!==""){
            strSQL += " AND a.Status=" + parseInt(ffStatus);
        }  else{
            strSQL += " AND (a.Status!=104)";
        }    
        if (ffSourceCode.toString().length > 0) { strSQL += AccessData.CheckRangeLike(" AND ", "a.SourceCode", ffSourceCode.toString(), 0); }
        if (ffRespon.toString().length > 0) { strSQL += AccessData.CheckRangeLike(" AND ", "a.ResponsibilityCenter", ffRespon.toString(), 0); }  
        
        let strSQL2 = `SELECT * 
            FROM [ViewSuggestedProductionPlanHeader] a 
            WHERE a.FinishedDate BETWEEN '${moment(ffFromDate).format("yyyy-MM-DD 0:0:0") }' AND '${moment(ffToDate).format("yyyy-MM-DD 23:59:59")}'
            ${strSQL}
            ORDER BY a.FinishedDate,a.RowID;`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL2);      
        if(h){
            let list = h.value[0]; 
            if(list){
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
        if(parseInt(SourceCode.length) < 1){
            check = 1;
            error += 'Bạn chưa chọn chi nhánh\r\n';
        }
        if(parseInt(ResponsibilityCenter.length) < 1){
            check = 1;
            error += 'Bạn chưa chọn trung tâm phân phối\r\n';
        }
        if(parseInt(Description.length) >100){
            check = 1;
            error += 'Bạn đã nhập ghi chú vượt quá 100 ký tự\r\n';
        }
        let now = moment(new Date()).format('yyyy-MM-DD');
        let fn = moment(FinishedDate).format('yyyy-MM-DD');
        if(fn < now){
            check = 1;
            error += 'Bạn chưa chọn ngày yêu cầu hoàn thành\r\n';
        }
        let dno = "";
        if(check===0){
            let colsq = "SuggestPlanningWO";
            let opt = "";
            //opt += " AND a.[Source Code] = N'" + AccessData.IsDBNULL(SourceCode,"")+"' ";
            //opt += " AND a.[Responsibility Center] = N'" + AccessData.IsDBNULL(ResponsibilityCenter,"")+"' ";
            dno = await AccessData.GenerateOrderNo(idsql, pwsql,colsq,opt);
            if(dno==="" || parseInt(dno.length)<1){
                check = 1;
                error += 'Chưa cài đặt số chứng từ '+scrname.toLowerCase()+', hoặc lỗi không lấy được số chứng từ '+scrname.toLowerCase()+'\r\n';
            }
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = colI.value[0];
            sql = sql.replaceAll('_0No_0_', dno);
            sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
            sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(SourceCode, ''));
            sql = sql.replaceAll('_0Type0_', '1');
            sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(ResponsibilityCenter, ''));
            sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(userID, ''));
            sql = sql.replaceAll('_0Finished Date0_', moment(FinishedDate).format('yyyy-MM-DD'));
            sql = sql.replaceAll('_0Sales Order No_0_', AccessData.IsDBNULL(SalesOrderNo, ''));

            // sql = sql.replaceAll('_0RowID0_', AccessData.IsDBNULL(RowID, 0));
            // sql = sql.replaceAll('_0Posting Date0_', moment(PostingDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0From Date0_', moment(FromDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0To Date0_', moment(ToDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Suggested Place0_', AccessData.IsDBNULL(SuggestedPlace, 0));
            // sql = sql.replaceAll('_0Status0_', AccessData.IsDBNULL(Status, 0));
            // sql = sql.replaceAll('_0Type0_', AccessData.IsDBNULL(Type, 0));
            // sql = sql.replaceAll('_0Suggested Department0_', AccessData.IsDBNULL(SuggestedDepartment, ''));
            // sql = sql.replaceAll('_0Handling Department0_', AccessData.IsDBNULL(HandlingDepartment, ''));
            // sql = sql.replaceAll('_0Check0_', AccessData.IsDBNULL(Check, 0));
            // sql = sql.replaceAll('_0Job No_0_', AccessData.IsDBNULL(JobNo, ''));
            // sql = sql.replaceAll('_0Order Date0_', moment(OrderDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Contract0_', AccessData.IsDBNULL(Contract, ''));
            // sql = sql.replaceAll('_0Originally Ordered No_0_', AccessData.IsDBNULL(OriginallyOrderedNo, ''));
            // sql = sql.replaceAll('_0Return Description0_', AccessData.IsDBNULL(ReturnDescription, ''));
            // sql = sql.replaceAll('_0Currency Factor0_', AccessData.IsDBNULL(CurrencyFactor, 0));
            // sql = sql.replaceAll('_0Sell-to Customer No_0_', AccessData.IsDBNULL(SelltoCustomerNo, ''));
            // sql = sql.replaceAll('_0Bill-to Customer No_0_', AccessData.IsDBNULL(BilltoCustomerNo, ''));
            // sql = sql.replaceAll('_0Currency Code0_', AccessData.IsDBNULL(CurrencyCode, ''));
            // sql = sql.replaceAll('_0Reason Code0_', AccessData.IsDBNULL(ReasonCode, ''));
            // sql = sql.replaceAll('_0Posting Description0_', AccessData.IsDBNULL(PostingDescription, ''));
            // sql = sql.replaceAll('_0Received Date0_', moment(ReceivedDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Shipment Date0_', moment(ShipmentDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Planned Order No_0_', AccessData.IsDBNULL(PlannedOrderNo, ''));
            // sql = sql.replaceAll('_0Your Reference0_', AccessData.IsDBNULL(YourReference, ''));
            // sql = sql.replaceAll('_0Source Type0_', AccessData.IsDBNULL(SourceType, 0));
            // sql = sql.replaceAll('_0Starting Date0_', moment(StartingDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Ending Date0_', moment(EndingDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Due Date0_', moment(DueDate).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Work Center Code0_', AccessData.IsDBNULL(WorkCenterCode, ''));
            // sql = sql.replaceAll('_0Last Date Modified0_', moment(LastDateModified).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0Product No_0_', AccessData.IsDBNULL(ProductNo, ''));

            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                //OpenNotic(0,"Success", "Bạn đã thêm mới "+ dno +" thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
                await ReloadDataSelected(dno);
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
        let n = AccessData.IsDBNULL(No,"");
        let rid  = AccessData.IsDBNULL(RowID,0);
        if(n === "" || rid < 1){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để cập nhật!!!\r\n';
        }    
        if(Status > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể cập nhật???\r\n';
        }   
        if(parseInt(SourceCode.length) < 1){
            check = 1;
            error += 'Bạn chưa chọn chi nhánh\r\n';
        }
        if(parseInt(ResponsibilityCenter.length) < 1){
            check = 1;
            error += 'Bạn chưa chọn trung tâm phân phối\r\n';
        }
        if(parseInt(Description.length) >100){
            check = 1;
            error += 'Bạn đã nhập ghi chú vượt quá 100 ký tự\r\n';
        }
        let now = moment(new Date()).format('yyyy-MM-DD');
        let fn = moment(FinishedDate).format('yyyy-MM-DD');
        if(fn < now){
            check = 1;
            error += 'Bạn chưa chọn ngày yêu cầu hoàn thành\r\n';
        }         
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{   
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Header",                
                "[Description]=N'" + AccessData.IsDBNULL(Description, '') + "'" +
                ",[Source Code]=N'" + AccessData.IsDBNULL(SourceCode, '') + "'" +
                ",[Responsibility Center]=N'" + AccessData.IsDBNULL(ResponsibilityCenter, '') + "'" +
                ",[Finished Date]='" + moment(FinishedDate).format('yyyy-MM-DD') + "'" +
                ",[Last Date Modified]='" + moment(new Date()).format('yyyy-MM-DD HH:mm') + "'" +
                ",[Login ID]=N'" + AccessData.IsDBNULL(userID, '') + "'" +
                ",[Sales Order No_]=N'" + AccessData.IsDBNULL(SalesOrderNo, '') + "'"
                //                 ",[RowID]="+AccessData.IsDBNULL(RowID,0)
                // ",[No_]=N'"+AccessData.IsDBNULL(No,'')+"'"
                // ",[Posting Date]='"+moment(PostingDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[From Date]='"+moment(FromDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[To Date]='"+moment(ToDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Suggested Place]="+AccessData.IsDBNULL(SuggestedPlace,0)
                // ",[Status]="+AccessData.IsDBNULL(Status,0)
                // ",[Type]="+AccessData.IsDBNULL(Type,0)
                // ",[Suggested Department]=N'"+AccessData.IsDBNULL(SuggestedDepartment,'')+"'"
                // ",[Handling Department]=N'"+AccessData.IsDBNULL(HandlingDepartment,'')+"'"
                // ",[Check]="+AccessData.IsDBNULL(Check,0)
                // ",[Job No_]=N'"+AccessData.IsDBNULL(JobNo,'')+"'"
                // ",[Order Date]='"+moment(OrderDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Contract]=N'"+AccessData.IsDBNULL(Contract,'')+"'"
                // ",[Originally Ordered No_]=N'"+AccessData.IsDBNULL(OriginallyOrderedNo,'')+"'"
                // ",[Return Description]=N'"+AccessData.IsDBNULL(ReturnDescription,'')+"'"
                // ",[Currency Factor]="+AccessData.IsDBNULL(CurrencyFactor,0)
                // ",[Sell-to Customer No_]=N'"+AccessData.IsDBNULL(SelltoCustomerNo,'')+"'"
                // ",[Bill-to Customer No_]=N'"+AccessData.IsDBNULL(BilltoCustomerNo,'')+"'"
                // ",[Currency Code]=N'"+AccessData.IsDBNULL(CurrencyCode,'')+"'"
                // ",[Reason Code]=N'"+AccessData.IsDBNULL(ReasonCode,'')+"'"
                // ",[Posting Description]=N'"+AccessData.IsDBNULL(PostingDescription,'')+"'"
                // ",[Received Date]='"+moment(ReceivedDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Shipment Date]='"+moment(ShipmentDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Planned Order No_]=N'"+AccessData.IsDBNULL(PlannedOrderNo,'')+"'"
                // ",[Your Reference]=N'"+AccessData.IsDBNULL(YourReference,'')+"'"
                // ",[Source Type]="+AccessData.IsDBNULL(SourceType,0)
                // ",[Starting Date]='"+moment(StartingDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Ending Date]='"+moment(EndingDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Due Date]='"+moment(DueDate).format('yyyy-MM-DD HH:mm')+"'"
                // ",[Work Center Code]=N'"+AccessData.IsDBNULL(WorkCenterCode,'')+"'"
                // ",[Product No_]=N'"+AccessData.IsDBNULL(ProductNo,'')+"'"
                ," [RowID]=" +rid +" AND [No_]=N'"+n+"'");  
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
               // OpenNotic(0,"Success", "Bạn đã cập nhật "+ n +" thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                ResetValueColumn();
                CloseModal();
                await ReloadDataSelected(n);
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
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu xóa???\r\n';
        } 
        if(itemSelect.Status > 1){
            check = 1;
            error += 'Trạng thái dữ liệu đã khóa không thể xóa???\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Header","[Status]=104,[Last Date Modified]=GETDATE(),[Login ID]=N'"+userID+"' "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Line","[Status]=104","[Document No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã xóa "+ n +" thành công!!!", 's', null);
                await GetListDef(PageF);
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect(null);

        let strSQL = `SELECT * FROM [ViewSuggestedProductionPlanHeader] a WHERE a.[No] =N'${docno}';`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];
            if (list) {             
                let item = list[0]; 
                setItemSelect(item);
                // setRowID(AccessData.IsDBNULL(item.RowID, 0));
                // setNo(AccessData.IsDBNULL(item.No, ''));
                // setDescription(AccessData.IsDBNULL(item.Description, ''));
                // setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                // setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                // setFinishedDate(moment(item.FinishedDate).format('yyyy-MM-DD'));
                // setStatus(AccessData.IsDBNULL(item.Status, 0));

            }
        }
        setLoading(false);
    }
    const ReOpen = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1 || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu mở lại???\r\n';
        } 
        if(itemSelect.Status !== 2){
            check = 1;
            error += 'Trạng thái dữ liệu không thể mở lại???\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Header","[Status]=1,[Last Date Modified]=GETDATE(),[Login ID]=N'"+userID+"' "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Line","[Status]=1","[Document No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã mở lại "+ n +" thành công!!!", 's', null);
                await GetListDef(PageF);
                //CloseModal();
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể mở lại??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Approve = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1 || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu phê duyệt???\r\n';
        } 
        if(itemSelect.Status > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể phê duyệt???\r\n';
        }

        if (check === 0) {
            let strSQL = `SELECT * 
                FROM [ViewSuggestedProductionPlanLine] a 
                WHERE a.[DocumentNo]=N'${n}' 
                ORDER BY a.RowID;`;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                
            }else{
                check = 1;
                error += '2.Bạn chưa nhập dữ liệu chi tiết. Reload dữ liệu để xem chi tiết???\r\n';
            }
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Header","[Status]=2,[Last Date Modified]=GETDATE(),[Login ID]=N'"+userID+"' "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Line","[Status]=2","[Document No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã phê duyệt "+ n +" thành công!!!", 's', null);
                await GetListDef(PageF);
                //CloseModal();
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể phê duyệt??? " + pC.value[0].toString(), 'e', null);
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
        setItemSelect([]);
    }
    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới dữ liệu","",'',null);
    }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa dữ liệu [#" +  AccessData.IsDBNULL(itemSelect.No, '') +"]", "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, '') , 'w', null);
    }
    const OpenModalPlanning = async () =>{
        OpenModal(3,"Tạo kế hoạch sản xuất","",'',null);
    }
    const HandlerRowInputChange = (value,type, item) => {        
        if(parseInt(type)===35){
            let now = moment(new Date()).format('yyyy-MM-DD');
            let fn = moment(value).format('yyyy-MM-DD');
            if (fn < now) {
                fn = now;
            }
            setFinishedDate(fn);
        }
        else if(parseInt(type)===9){
            if(item){  
                let t=item.item; 
                let sc = AccessData.IsDBNULL(t.Code,'');
                setSourceCode(sc);
                const newData = ListRespon.filter((item) => {                    
                    return item.item.SourceCode===sc;
                });
                setListRespon(newData);
            }
        }
        else if(parseInt(type)===10){            
            if(item){  
                let t=item.item; 
                setResponsibilityCenter(AccessData.IsDBNULL(t.Code,''));
            }
        }
        else if(parseInt(type)===7){setDescription(AccessData.IsDBNULL(value,''));}
        else if(parseInt(type)===17){
            setSalesOrderNo(AccessData.IsDBNULL(value,''));
            if(item){  
                let t=item; 
                let no = AccessData.IsDBNULL(t.value,'');
                setSalesOrderNo(no);
            }
        }


        // if (parseInt(type) === 1) { setRowID(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 2) { setNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 3) { setPostingDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 4) { setFromDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 5) { setToDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 6) { setSuggestedPlace(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 8) { setLoginID(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 11) { setStatus(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 12) { setType(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 13) { setSuggestedDepartment(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 14) { setHandlingDepartment(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 15) { setCheck(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 16) { setJobNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 18) { setOrderDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 19) { setContract(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 20) { setOriginallyOrderedNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 21) { setReturnDescription(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 22) { setCurrencyFactor(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 23) { setSelltoCustomerNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 24) { setBilltoCustomerNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 25) { setCurrencyCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 26) { setReasonCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 27) { setPostingDescription(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 28) { setReceivedDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 29) { setShipmentDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 30) { setPlannedOrderNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 31) { setYourReference(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 32) { setSourceType(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 33) { setStartingDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 34) { setEndingDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 36) { setDueDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 37) { setWorkCenterCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 38) { setLastDateModified(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 39) { setProductNo(AccessData.IsDBNULL(value, '')); }

        else if(type === 991){
            setffFromDate2(moment(value).format('yyyy-MM-DD'));
        }
        else if(type === 992){
            setffToDate2(moment(value).format('yyyy-MM-DD'));
        }
        else if(type === 993){
            setFFSourceCode2(AccessData.IsDBNULL(value,""));
        }else if(type === 994){
            setFFRespon2(AccessData.IsDBNULL(value,""));
        }
        else if(type === 995){
            setFFItem(AccessData.IsDBNULL(value,""));
        }
        else if(type === 501){
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        }else if(type === 502){
            setffToDate(moment(value).format('yyyy-MM-DD'));
        }else if(type === 503){
            setFFSourceCode(AccessData.IsDBNULL(value,""));
        }else if(type === 504){
            setFFRespon(AccessData.IsDBNULL(value,""));
        }
        else if(type === 506){
            setFFStatus(AccessData.IsDBNULL(value,""));
        }
        else if(parseInt(type)===50){
            let t = item;
            if(t){
                if(ListCreatePWO){
                    let list = ListCreatePWO;
                    setListCreatePWO(list.map((item) =>
                        item.RowID === t.RowID ? { ...item, StartingDate: moment(value).format('yyyy-MM-DD') } : item
                    ));
                }
            }            
        }
        else if(parseInt(type)===51){
            let t = item;
            if(t){
                if(ListCreatePWO){
                    let list = ListCreatePWO;
                    setListCreatePWO(list.map((item) =>
                        item.RowID === t.RowID ? { ...item, EndingDate: moment(value).format('yyyy-MM-DD') } : item
                    ));
                }
            } 
        }
        else if(parseInt(type)===52){
            let t = item;
            if(t){
                if(ListCreatePWO){
                    let list = ListCreatePWO;
                    setListCreatePWO(list.map((item) =>
                        item.RowID === t.RowID ? { ...item, QuantiyShip: parseFloat(value) } : item       
                    ));
                }
            } 
        }
       
    }

    const [RowID, setRowID] = useState(0);
    const [Status, setStatus] = useState(0);
    const [No, setNo] = useState('');
    const [SalesOrderNo, setSalesOrderNo] = useState('');
    const [Description, setDescription] = useState('');
    const [FinishedDate, setFinishedDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [SourceCode, setSourceCode] = useState('');
    const [ResponsibilityCenter, setResponsibilityCenter] = useState('');

    // const [PostingDate, setPostingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [FromDate, setFromDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [ToDate, setToDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [SuggestedPlace, setSuggestedPlace] = useState(0);
    // const [LoginID, setLoginID] = useState('');
    // const [Type, setType] = useState(0);
    // const [SuggestedDepartment, setSuggestedDepartment] = useState('');
    // const [HandlingDepartment, setHandlingDepartment] = useState('');
    // const [Check, setCheck] = useState(0);
    // const [JobNo, setJobNo] = useState('');
    // const [OrderDate, setOrderDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [Contract, setContract] = useState('');
    // const [OriginallyOrderedNo, setOriginallyOrderedNo] = useState('');
    // const [ReturnDescription, setReturnDescription] = useState('');
    // const [CurrencyFactor, setCurrencyFactor] = useState(0);
    // const [SelltoCustomerNo, setSelltoCustomerNo] = useState('');
    // const [BilltoCustomerNo, setBilltoCustomerNo] = useState('');
    // const [CurrencyCode, setCurrencyCode] = useState('');
    // const [ReasonCode, setReasonCode] = useState('');
    // const [PostingDescription, setPostingDescription] = useState('');
    // const [ReceivedDate, setReceivedDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [ShipmentDate, setShipmentDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [PlannedOrderNo, setPlannedOrderNo] = useState('');
    // const [YourReference, setYourReference] = useState('');
    // const [SourceType, setSourceType] = useState(0);
    // const [StartingDate, setStartingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [EndingDate, setEndingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [DueDate, setDueDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [WorkCenterCode, setWorkCenterCode] = useState('');
    // const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [ProductNo, setProductNo] = useState('');
    
    const [ListCreatePWO, setListCreatePWO] = useState([]);
    const GetListCreatePlanningWO = async () =>{
        setLoading(true);
        setListCreatePWO([]);
        let strSQL = `EXECUTE [dbo].[GetListSuggestProductionPlan] 
                '${ffFromDate2}'
                ,'${ffToDate2}'
                ,N'${ffSourceCode2.toString().replace(/,/g, "|")}'
                ,N'${ffRespon2.toString().replace(/,/g, "|")}'
                ,N'${ffItem.toString().replace(/,/g, "|")}'
                ,0;`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            setListCreatePWO(list);
        }
        setLoading(false);        
    }    

    const CreatePlanningWO = async () =>{
        setLoading(true);
        let check = 0;
        let error = '';
        let listE = ([]);
        let Adocno = ([]);
        let Adn = "";
        if(ListCreatePWO.length < 1){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần tạo kế hoạch sản xuất???\r\n';
        }else{
            listE = ListCreatePWO.filter((item) => {
                return parseFloat(item.QuantiyShip) > 0;
            });
        }
        if(listE.length < 1){
            check = 1;
            error += 'Bạn chưa nhập số lượng sản phẩm cần tạo kế hoạch sản xuất???\r\n';
        }else{
            Adocno = await AccessData.GenerateArrayDocumentNoAndRowRecord(idsql,pwsql,"PlanningWO","",parseInt(listE.length));
            if(Adocno.length < 1){
                check = 1;
                error += 'Chưa cài đặt số series chứng từ kế hoạch sản xuất???\r\n';
            }else{
                Adn = AccessData.IsDBNULL(Adocno.value[0][0].DocNo,"");
                if(Adn === ""){
                    check = 1;
                    error += 'Không thể tạo số chứng từ kế hoạch sản xuất???\r\n';
                }
            }
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let A = Adn.split("|");
            let sqlE ="";
            for(let i=0;i<listE.length;i++){
                let dno = A[i];
                let sql = colPWH.value[0];
                sql = sql.replaceAll('_0No_0_', dno);
                sql = sql.replaceAll('_0Source Type0_', AccessData.IsDBNULL(listE[i].Type, 0));
                sql = sql.replaceAll('_0Starting Date0_', moment(listE[i].StartingDate).format('yyyy-MM-DD'));
                sql = sql.replaceAll('_0Ending Date0_', moment(listE[i].EndingDate).format('yyyy-MM-DD'));
                sql = sql.replaceAll('_0Finished Date0_', moment(listE[i].FinishedDate).format('yyyy-MM-DD'));
                sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(userID, ''));
                sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(listE[i].SourceCode, ''));
                sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(listE[i].ResponsibilityCenter, ''));
                sql = sql.replaceAll('_0Original Suggest Plan No_0_', AccessData.IsDBNULL(listE[i].DocumentNo, ''));
                sql = sql.replaceAll('_0Sales Order No_0_', AccessData.IsDBNULL(listE[i].SalesOrderNo, ''));
                sqlE += sql+";";
                sql = colPWL.value[0];                
                sql = sql.replaceAll('_0Prod_ Order No_0_',dno);
                sql = sql.replaceAll('_0Line No_0_',AccessData.IsDBNULL(listE[i].LineNo,0));
                sql = sql.replaceAll('_0Item No_0_',AccessData.IsDBNULL(listE[i].ItemNo,''));
                sql = sql.replaceAll('_0Production BOM No_0_',AccessData.IsDBNULL(listE[i].ProductionBOMNo,''));
                sql = sql.replaceAll('_0Production BOM Version Code0_',AccessData.IsDBNULL(listE[i].ProductionBomVersionCode,''));
                sql = sql.replaceAll('_0Routing No_0_',AccessData.IsDBNULL(listE[i].RoutingNo,''));
                sql = sql.replaceAll('_0Unit of Measure Code0_',AccessData.IsDBNULL(listE[i].UnitofMeasureCode,''));
                sql = sql.replaceAll('_0Description0_',AccessData.IsDBNULL(listE[i].Description,''));
                sql = sql.replaceAll('_0Source Code0_',AccessData.IsDBNULL(listE[i].SourceCode,''));
                sql = sql.replaceAll('_0Quantity0_',AccessData.IsDBNULL(listE[i].QuantiyShip,0));
                sql = sql.replaceAll('_0Remaining Quantity0_',AccessData.IsDBNULL(listE[i].QuantiyShip,0));
                sql = sql.replaceAll('_0Qty_ per Unit of Measure0_',AccessData.IsDBNULL(listE[i].QtyperUnitofMeasure,0));
                sql = sql.replaceAll('_0Due Date0_',moment(listE[i].FinishedDate).format('yyyy-MM-DD'));
                sql = sql.replaceAll('_0Starting Date0_',moment(listE[i].StartingDate).format('yyyy-MM-DD'));
                sql = sql.replaceAll('_0Ending Date0_',moment(listE[i].EndingDate).format('yyyy-MM-DD'));
                sql = sql.replaceAll('_0OrderNo0_',AccessData.IsDBNULL(listE[i].SalesOrderNo,''));
                sql = sql.replaceAll('_0YourReference0_',AccessData.IsDBNULL(listE[i].DocumentNo,''));
                sqlE += sql+";";
                let st = 0;
                let rmquantity = parseFloat(listE[i].Quantity) - (parseFloat(listE[i].QuantityPrepared) + parseFloat(listE[i].QuantiyShip));
                if(rmquantity > 0){
                    st = 3;
                }else{
                    st = 4;
                }
                sqlE += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Header","[Status]="+st," [No_]=N'"+AccessData.IsDBNULL(listE[i].DocumentNo,'')+"'");
                sqlE += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Line",                
                    "[Status]="+st + ", [Quantity Approved]="+parseFloat(listE[i].QuantiyShip)+ ", [Quantity Prepared]="+parseFloat(listE[i].QuantiyShip)+ ",[Remaining Quantity]="+rmquantity
                    ," [RowID]=" +AccessData.IsDBNULL(listE[i].RowID,0) +" AND [Document No_]=N'"+AccessData.IsDBNULL(listE[i].DocumentNo,'')+"'");
            }
            if (sqlE !== "") {
                //console.log(sqlE);
                let pC = await AccessData.SetDatabase(idsql, pwsql, sqlE);
                if (pC.value[0].toString() === "success") {
                    OpenNotic(0, "Success", "Bạn đã tạo kế hoạch sản xuất thành công!!!", 's', null);
                    await GetListCreatePlanningWO();
                    await GetListDef(PageF);
                } else {
                    console.log(pC.value[0].toString());
                    OpenNotic(0, "Error", "Lỗi không thể tạo kế hoạch sản xuất??? " + pC.value[0].toString(), 'e', null);
                }
            }
        }
        setLoading(false);
    }

    const OpenInfoDetail = (item,type) => {
        ResetValueColumn();
        setItemSelect(item);
        setTabview(type);
    }
    const [DataStatus, setDataStatus] = useState([]);
    //const [ListType, setListType] = useState([]);
    const GetListDataInt = async () => {
        let strSQL = ` SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                    FROM [DataIntLookup] d 
                    WHERE d.[YourReference] = N'mfg'
                    ORDER BY d.[YourReference],d.[Type],convert(int,d.[Code]),d.[RowID];`;
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);     
        if(h){
            let list = h.value[0];   
            if(list){
                // let newdt = list.filter((item) => {
                //     return parseInt(item.Type) === 1;
                // }).map((item) => ({
                //     label: item.Description,
                //     value: parseInt(item.Code),
                //     item: item
                // }));
                // setListType(newdt);
                let newdt2 = list.filter((item) => {
                    return parseInt(item.Type) === 0;
                }).map((item) => ({
                    label: item.Description,
                    value: parseInt(item.Code),
                    item: item
                }));
                setDataStatus(newdt2);
            }            
        }        
    }
    const [ListSOH, setListSOH] = useState([]);
    const GetListSOH = async (custno) => {
        setLoading(true);
        let strSQL = `
            SELECT a.[RowID] RowID
            ,a.[Document Type] DocumentType
            ,a.[No_] No
            ,a.[Sell-to Customer No_] SelltoCustomerNo
            -- ,a.[Bill-to Customer No_] BilltoCustomerNo
            ,a.[Bill-to Name] BilltoName
            -- ,a.[Bill-to Name 2] BilltoName2
            -- ,a.[Bill-to Address] BilltoAddress
            -- ,a.[Bill-to Address 2] BilltoAddress2
            -- ,a.[Bill-to City] BilltoCity
            -- ,a.[Bill-to Contact] BilltoContact
            ,a.[Your Reference] YourReference
            -- ,a.[Ship-to Code] ShiptoCode
            -- ,a.[Ship-to Name] ShiptoName
            -- ,a.[Ship-to Name 2] ShiptoName2
            ,a.[Ship-to Address] ShiptoAddress
            -- ,a.[Ship-to Address 2] ShiptoAddress2
            -- ,a.[Ship-to City] ShiptoCity
            -- ,a.[Ship-to Contact] ShiptoContact
            -- ,a.[Order Date] OrderDate
            ,a.[Posting Date] PostingDate
            -- ,a.[Shipment Date] ShipmentDate
            ,a.[Posting Description] PostingDescription
            ,a.[Payment Terms Code] PaymentTermsCode
            ,a.[Due Date] DueDate
            -- ,a.[Payment Discount %] PaymentDiscountPer
            -- ,a.[Pmt_ Discount Date] PmtDiscountDate
            -- ,a.[Shipment Method Code] ShipmentMethodCode
            ,a.[Location Code] LocationCode
            -- ,a.[Customer Posting Group] CustomerPostingGroup
            ,a.[Currency Code] CurrencyCode
            ,a.[Currency Factor] CurrencyFactor
            ,a.[Customer Price Group] CustomerPriceGroup
            -- ,a.[Prices Including VAT] PricesIncludingVAT
            ,a.[Invoice Customer Code] InvoiceCustomerCode
            -- ,a.[Customer Disc_ Group] CustomerDiscGroup
            -- ,a.[Language Code] LanguageCode
            ,a.[Salesperson Code] SalespersonCode
            -- ,a.[Order Class] OrderClass
            -- ,a.[No_ Printed] NoPrinted
            -- ,a.[On Hold] OnHold
            -- ,a.[Applies-to Doc_ Type] AppliestoDocType
            -- ,a.[Applies-to Doc_ No_] AppliestoDocNo
            -- ,a.[Bal_ Account No_] BalAccountNo
            -- ,a.[Job No_] JobNo
            ,a.[Ship] Ship
            ,a.[Invoice] Invoice
            -- ,a.[Shipping No_] ShippingNo
            -- ,a.[Posting No_] PostingNo
            -- ,a.[Last Shipping No_] LastShippingNo
            -- ,a.[Last Posting No_] LastPostingNo
            -- ,a.[VAT Registration No_] VATRegistrationNo
            -- ,a.[Combine Shipments] CombineShipments
            -- ,a.[Reason Code] ReasonCode
            -- ,a.[EU 3-Party Trade] EU3PartyTrade
            -- ,a.[Transaction Type] TransactionType
            -- ,a.[Transport Method] TransportMethod
            -- ,a.[VAT Country Code] VATCountryCode
            ,a.[Sell-to Customer Name] SelltoCustomerName
            -- ,a.[Sell-to Customer Name 2] SelltoCustomerName2
            -- ,a.[Sell-to Address] SelltoAddress
            -- ,a.[Sell-to Address 2] SelltoAddress2
            -- ,a.[Sell-to City] SelltoCity
            ,a.[Sell-to Contact] SelltoContact
            -- ,a.[Bill-to Post Code] BilltoPostCode
            -- ,a.[Bill-to County] BilltoCounty
            -- ,a.[Bill-to Country Code] BilltoCountryCode
            -- ,a.[Sell-to Post Code] SelltoPostCode
            -- ,a.[Sell-to County] SelltoCounty
            -- ,a.[Sell-to Country Code] SelltoCountryCode
            ,a.[Ship-to Post Code] ShiptoPostCode
            -- ,a.[Ship-to County] ShiptoCounty
            -- ,a.[Ship-to Country Code] ShiptoCountryCode
            -- ,a.[Bal_ Account Type] BalAccountType
            -- ,a.[Exit Point] ExitPoint
            ,a.[Correction] Correction
            -- ,a.[Document Date] DocumentDate
            -- ,a.[External Document No_] ExternalDocumentNo
            ,a.[Area] Area
            -- ,a.[Transaction Specification] TransactionSpecification
            ,a.[Payment Method Code] PaymentMethodCode
            -- ,a.[Shipping Agent Code] ShippingAgentCode
            -- ,a.[Package Tracking No_] PackageTrackingNo
            ,a.[Source Code] SourceCode
            -- ,a.[Posting No_ Series] PostingNoSeries
            -- ,a.[Shipping No_ Series] ShippingNoSeries
            -- ,a.[Tax Area Code] TaxAreaCode
            -- ,a.[Tax Liable] TaxLiable
            -- ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
            -- ,a.[Reserve] Reserve
            -- ,a.[Applies-to ID] AppliestoID
            -- ,a.[VAT Base Discount %] VATBaseDiscountPer
            ,a.[Status] Status
            -- ,a.[Invoice Discount Calculation] InvoiceDiscountCalculation
            -- ,a.[Invoice Discount Value] InvoiceDiscountValue
            -- ,a.[Send IC Document] SendICDocument
            -- ,a.[IC Status] ICStatus
            -- ,a.[Sell-to IC Partner Code] SelltoICPartnerCode
            -- ,a.[Bill-to IC Partner Code] BilltoICPartnerCode
            -- ,a.[IC Direction] ICDirection
            -- ,a.[Doc_ No_ Occurrence] DocNoOccurrence
            -- ,a.[Campaign No_] CampaignNo
            -- ,a.[Sell-to Customer Template Code] SelltoCustomerTemplateCode
            -- ,a.[Sell-to Contact No_] SelltoContactNo
            -- ,a.[Bill-to Contact No_] BilltoContactNo
            -- ,a.[Bill-to Customer Template Code] BilltoCustomerTemplateCode
            -- ,a.[Opportunity No_] OpportunityNo
            ,a.[Responsibility Center] ResponsibilityCenter
            -- ,a.[Shipping Advice] ShippingAdvice
            -- ,a.[Posting from Whse_ Ref_] PostingfromWhseRef
            -- ,a.[Requested Delivery Date] RequestedDeliveryDate
            -- ,a.[Promised Delivery Date] PromisedDeliveryDate
            -- ,a.[Shipping Time] ShippingTime
            -- ,a.[Outbound Whse_ Handling Time] OutboundWhseHandlingTime
            -- ,a.[Shipping Agent Service Code] ShippingAgentServiceCode
            -- ,a.[Receive] Receive
            -- ,a.[Return Receipt No_] ReturnReceiptNo
            -- ,a.[Return Receipt No_ Series] ReturnReceiptNoSeries
            -- ,a.[Last Return Receipt No_] LastReturnReceiptNo
            ,a.[Service Mgt_ Document] ServiceMgtDocument
            -- ,a.[Expiration Date] ExpirationDate
            -- ,a.[CP Status] CPStatus
            -- ,a.[Auto Created] AutoCreated
            ,a.[Login ID] LoginID
            -- ,a.[Web Site Code] WebSiteCode
            -- ,a.[Allow Line Disc_] AllowLineDisc
            -- ,a.[Get Shipment Used] GetShipmentUsed
            -- ,a.[VAT Description] VATDescription
            -- ,a.[Date Received] DateReceived
            -- ,a.[Time Received] TimeReceived
            -- ,a.[Date Sent] DateSent
            -- ,a.[Time Sent] TimeSent
            -- ,a.[Customer Quote No_] CustomerQuoteNo
            -- ,a.[Customer Order No_] CustomerOrderNo
            -- ,a.[MCP] MCP
            -- ,a.[Driver Name] DriverName
            -- ,a.[Transport ID] TransportID
            -- ,a.[Ordering User] OrderingUser
            -- ,a.[Delivery User] DeliveryUser
            -- ,a.[Invoicing User] InvoicingUser
            -- ,a.[Warehouse User] WarehouseUser
            -- ,a.[Picking User] PickingUser
            -- ,a.[Packing User] PackingUser
            -- ,a.[Recipient No_] RecipientNo
            -- ,a.[Line Discount %] LineDiscountPer
            -- ,a.[Line Discount Amount] LineDiscountAmount
            -- ,a.[Inv_ Temp_ Type] InvTempType
            -- ,a.[Inv_ Currency Type] InvCurrencyType
            -- ,a.[Inv_ Line Type] InvLineType
            -- ,a.[Custom Date] CustomDate
            -- ,a.[Custom No_] CustomNo
            -- ,a.[Bank Account Code] BankAccountCode
            -- ,a.[Bank Name] BankName
            -- ,a.[Bank Branch] BankBranch
            -- ,a.[Bank Address] BankAddress
            -- ,a.[Free of Purchase Account] FreeofPurchaseAccount
            -- ,a.[Day Of Grace] DayOfGrace
            -- ,a.[Error] Error
            -- ,a.[Scrap Percent] ScrapPercent
            -- ,a.[Tolerance %] TolerancePer
            -- ,a.[Delivery Employee No_] DeliveryEmployeeNo
            -- ,a.[Customer Destination] CustomerDestination
            ,a.[System Date] SystemDate
            -- ,a.[Other Terms] OtherTerms
            -- ,a.[External Document Days] ExternalDocumentDays
            -- ,a.[Require Adjustment] RequireAdjustment
            -- ,a.[Requested Ship Date] RequestedShipDate
            -- ,a.[Shipment Days] ShipmentDays
            -- ,a.[FFShippedNo] FFShippedNo
            -- ,a.[FFShippedDate] FFShippedDate
            -- ,a.[Days of Debt] DaysofDebt
            -- ,a.[Amend Date] AmendDate
            -- ,a.[Number of Amendment] NumberofAmendment
            -- ,a.[Quantity Sale Tolerant Percent] QuantitySaleTolerantPercent
            ,a.[Invoice Type] InvoiceType
            -- ,a.[DDLM] DDLM
            -- ,a.[TPLM] TPLM
            -- ,a.[Percent Discount] PercentDiscount
            -- ,a.[Percent Discount 2] PercentDiscount2
            -- ,a.[Amount Campaign] AmountCampaign
            -- ,a.[CARD_NUM] CARDNUM
            -- ,a.[PASSCODE] PASSCODE
            -- ,a.[SI_TR_ID] SITRID
            -- ,a.[BALANCE] BALANCE
            -- ,a.[DB_POINTS] DBPOINTS
            ,a.[Amount TE] AmountTE
            -- ,a.[Amount PointTE] AmountPointTE
            WHERE a.[Status] > 1 AND a.[Status] != 104 AND a.[Invoice] != 1 AND a.[Ship] != 1
            ${custno!==""?`AND a.[Sell-to Customer No_] = N'${custno}'`:``}
            ORDER BY a.[RowID] DESC`;
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);     
        if(h){
            let list = h.value[0];   
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.No + " " + item.SelltoCustomerNo + " " + item.SelltoCustomerName + " " + item.SelltoContact,
                    value: item.No,
                    item: item
                }));
                setListSOH(newdt2);
            }            
        }  
        setLoading(false);      
    }
    const [ListItem, setListItem] = useState([]);
    const GetListItem = async () =>{
        setLoading(true);
        let ffItemNo = "";
        let VATBusPostingGroup = "";
        let ffBlock = "0";
        let strSQL = " ";
        let Case = 0;
        strSQL = `EXECUTE [dbo].[GetListInfoItem] 
                N'${ffItemNo}'
                ,N'${VATBusPostingGroup}'
                ,N'${ffBlock}'
                ,${Case};`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Name + " " + item.No, 
                    value: item.No,
                    item:item
                }));
                setListItem(newdt2);
            }  
        }
        setLoading(false); 
    }
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);

    const Printing = async () =>{
        OpenModal(1000, "Printing", "", '', null);
    }

    const [colI,setColI]=useState([]);
    const [colPWH,setColPWH]=useState([]);
    const [colPWL,setColPWL]=useState([]);
    useEffect(() => {   
        (async () => {
            await GetListDef(1);
            await GetListDataInt();
            let OSc = "";
            if (props.data.tb[0].SourceCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].SourceCode.toString(), 0); }
            let h = await AccessData.GetListSourceCode(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListSourceCode(l);
            }
            OSc = "";
            if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
            h =await AccessData.GetListResponsibilityCenter(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListRespon(l);
            }
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            let strI = "[No_],[Description],[Source Code],[Responsibility Center],[Finished Date],[Sales Order No_],[Type],[Login ID]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Suggested Production Plan Header", strI);
            setColI(I);

        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1 overflow-x-hidden'>
            <div className='w-screen h-7 flex hover:underline hover:underline-offset-1'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center">
                        <Button type={5} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                        {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
                           <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
                        ) : (null)}
                        {itemSelect && itemSelect.RowID > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1)? (
                            <div className='divbutonH bg-[#0F3ED5] hover:bg-blue-500' title='Xem thông tin'  onClick={() => { OpenInfoDetail(itemSelect,"d"); }}>
                                <BsInfo size={20} color='#fff'/>
                            </div>      
                        ) : (null)}
                        {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Tạo kế hoạch sản xuất"} HandleButtonClick={OpenModalPlanning} params={{ bgstyle1: "bg-green-900 hover:bg-green-700", wh: "" }}
                                icon={<IoPaperPlaneOutline size={20} color='#fff' />} />
                        ) : (null)}
                        {itemSelect && itemSelect.RowID > 0 ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Printing"} HandleButtonClick={Printing} params={{ bgstyle1: "bg-blue-800 hover:bg-blue-700", wh: "" }}
                                icon={<BsPrinterFill size={16} color='#fff' />} />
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
                            ArrayColumn={{   
                                Title: ['Số','Số đơn hàng','Ngày h.thành','Ghi chú','Ngày ghi sổ','TTPP','Chi nhánh','Loại','Trạng thái','Login ID','Ngày'],
                                Column: ['No','SalesOrderNo','FinishedDate','Description','PostingDate','ResponsibilityCenter','SourceCode','TypeName','StatusName','LoginID','LastDateModified'],
                                ColumnType: ['','','d','','d','','','','','','dt'],
                                ColumnClass: ['','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','']
                            }}
                            ArrayStyleRow={{
                                Column: ["Status","Status","Status","Status","Status","Status"],
                                Logic: ["=","=","=","=","=","="],
                                ValueLogic: [2,3,4,104,404,100],
                                Style: ["trSt2","trSt3","trSt100","trDeleted","trDeleted","trSt100"]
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
                        <div className="flex flex-wrap w-screen items-center py-2">
                            <div className='flex w-full'>
                                <div className='flex flex-wrap w-3/12'>
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/> 
                                    <div className="flex w-5 max-[599px]:w-0"></div>
                                    {itemSelect && itemSelect.RowID > 0 ? (
                                        <Button type={0} {...props} item={null} hide={false} title={"Printing"} HandleButtonClick={Printing} params={{ bgstyle1: "bg-blue-800 hover:bg-blue-700", wh: "" }}
                                            icon={<BsPrinterFill size={16} color='#fff' />} />
                                    ) : (null)}
                                </div>                                
                                {itemSelect ? (
                                    <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Chỉnh sửa"} HandleButtonClick={OpenModalEdit} params={{bgstyle1:"hover:bg-yellow-100",titlestyle:"text-yellow-600 font-medium"}}/>
                                        ) : (<></>)}
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"  Xóa  "} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "hover:bg-red-200", titlestyle: "text-red-500 font-medium" }} />
                                        ) : (<></>)}
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Duyệt"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {/* {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(itemSelect.Status) === 2) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Tạo kế hoạch"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-orange-100", titlestyle: "text-orange-800 font-medium" }} />
                                        ) : (<></>)} */}
                                    </div>
                                ) : (<></>)}
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + itemSelect.No + "] " } params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-2 border border-t-0 border-blue-200">
                                            {/* <RowInput valueinput={itemSelect.TypeName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', 
                                                title: 'Loại', bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} /> */}
                                            <RowInput valueinput={itemSelect.SourceCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'lable', id: 'RowI32', mode: '', 
                                                title: 'Chi nhánh', bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.ResponsibilityCenter} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 46, kind: 'lable', id: 'RowI46', mode: '', 
                                                title: 'TTPP', bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={moment(itemSelect.FinishedDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', 
                                                title: 'Ngày h.thành', bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.SalesOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'lable', id: 'RowI14', mode: '', 
                                                title: 'Số đơn hàng', bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.Description} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 4, kind: 'textarea', id: 'RowI4', mode: '', 
                                                title: 'Ghi chú', bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1 w-full"}} />
                                            <RowInput valueinput={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', 
                                                title: 'Ngày ghi sổ', bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'lable', id: 'RowI33', mode: '', 
                                                title: 'Trạng thái', bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 border-[#d6d6d6] border-b", 
                                                    inputstyle: `text-[13px] mb-1 md:mb-0 font-medium block px-2 py-1 w-auto rounded-sm ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                    (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3|| parseInt(itemSelect.Status) === 4|| parseInt(itemSelect.Status) === 5|| parseInt(itemSelect.Status) === 6|| parseInt(itemSelect.Status) === 7|| parseInt(itemSelect.Status) === 8|| parseInt(itemSelect.Status) === 9 ? "BoxSt2" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))}`}} />
                                            <RowInput valueinput={itemSelect.LoginID + " " + moment(itemSelect.LastDateModified).format('DD/MM/yyyy HH:mm')} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'lable', id: 'RowI32', mode: '', 
                                                title: 'Cập nhật', bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                        </div>
                                    }
                                />
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Danh sách sản phẩm"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <SuggestedProductionPlanLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                        {/* <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Danh sách vật tư LSX"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <ProductionOrderComponent type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div> */}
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
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {loading === true ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

