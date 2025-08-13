import React, { useEffect, useState } from 'react';
import { BsSearch, BsArrowClockwise, BsInfo } from "react-icons/bs";
// import {FaPlus} from "react-icons/fa6";
import { MdClose } from "react-icons/md";
// import {RiEdit2Line} from "react-icons/ri";
import { TfiFilter } from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoMdCheckbox } from "react-icons/io";//IoIosTrash
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import TabContent from '../../../Views/TabContent/TabContent';
import ProductionOrderLine from './ProductionOrderLine';
import MFGProductionOrderComponentPO from './MFGProductionOrderComponentPO';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';


export default function ProductionOrderHeader(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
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
    const OpenModal = (type, title, content, typeW, item) => {
        if (type !== "d") {
            setShowModal(true);
            setTypeModal(type);
            setTitleModal(title);
            setContentModal(content);
            setTypeWModal(typeW.toLowerCase());
        }
        if (type === 1) {
            // ResetValueColumn();
            // (async () => {
            //     //await GetListStandardTask("");
            // })();
        } else if (type === 2 || type === 22 || type === "d") {
            if (item) {
                let sc = AccessData.IsDBNULL(item.SourceCode, '');
                let rp = AccessData.IsDBNULL(item.ResponsibilityCenter, '');
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setLocationCode(AccessData.IsDBNULL(item.LocationCode, ''));
                setRMLocationCode(AccessData.IsDBNULL(item.RMLocationCode, ''));
                setTransferLocation(AccessData.IsDBNULL(item.TransferLocation, ''));
                setScrapLocation(AccessData.IsDBNULL(item.ScrapLocation, ''));
                setWorkCenterCode(AccessData.IsDBNULL(item.WorkCenterCode, ''));
                setSourceCode(sc);
                setResponsibilityCenter(rp);
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                setBlocked(AccessData.IsDBNULL(item.Blocked, 0));
                setTransfered(AccessData.IsDBNULL(item.Transfered, 0));
                setConsumed(AccessData.IsDBNULL(item.Consumed, 0));
                setFinished(AccessData.IsDBNULL(item.Finished, 0));

                // setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
                // setSearchDescription(AccessData.IsDBNULL(item.SearchDescription, ''));
                // setDescription2(AccessData.IsDBNULL(item.Description2, ''));
                // setCreationDate(moment(item.CreationDate).format('yyyy-MM-DD HH:mm'));
                // setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
                // setSourceType(AccessData.IsDBNULL(item.SourceType, 0));
                // setSourceNo(AccessData.IsDBNULL(item.SourceNo, ''));
                // setRoutingNo(AccessData.IsDBNULL(item.RoutingNo, ''));
                // setStartingTime(moment(item.StartingTime).format('yyyy-MM-DD HH:mm'));
                // setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD HH:mm'));
                // setEndingTime(moment(item.EndingTime).format('yyyy-MM-DD HH:mm'));
                // setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD HH:mm'));
                // setDueDate(moment(item.DueDate).format('yyyy-MM-DD HH:mm'));
                // setFinishedDate(moment(item.FinishedDate).format('yyyy-MM-DD HH:mm'));
                // setBlocked(AccessData.IsDBNULL(item.Blocked, 0));
                // setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                // setItemNo(AccessData.IsDBNULL(item.ItemNo, ''));
                // setLowLevelCode(AccessData.IsDBNULL(item.LowLevelCode, 0));
                // setQuantity(AccessData.IsDBNULL(item.Quantity, 0));
                // setUnitCost(AccessData.IsDBNULL(item.UnitCost, 0));
                // setCostAmount(AccessData.IsDBNULL(item.CostAmount, 0));
                // setPlannedOrderNo(AccessData.IsDBNULL(item.PlannedOrderNo, ''));
                // setSimulatedOrderNo(AccessData.IsDBNULL(item.SimulatedOrderNo, ''));
                // setStartingDateTime(AccessData.IsDBNULL(item.StartingDateTime, 0));
                // setEndingDateTime(AccessData.IsDBNULL(item.EndingDateTime, 0));
                // setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD HH:mm'));
                // setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD HH:mm'));
                // setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode, ''));
                // setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor, 0));
                // setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));
                // setWorkOrderNo(AccessData.IsDBNULL(item.WorkOrderNo, ''));
                // setBatch(AccessData.IsDBNULL(item.Batch, 0));
                // setPRLocationCode(AccessData.IsDBNULL(item.PRLocationCode, ''));
                // setDFLocationCode(AccessData.IsDBNULL(item.DFLocationCode, ''));
                // setWorkShiftCode(AccessData.IsDBNULL(item.WorkShiftCode, ''));
                // setOrderStatus(AccessData.IsDBNULL(item.OrderStatus, 0));
                // setUser1(AccessData.IsDBNULL(item.User1, ''));
                // setUser2(AccessData.IsDBNULL(item.User2, ''));
                // setUser3(AccessData.IsDBNULL(item.User3, ''));
                // setUser4(AccessData.IsDBNULL(item.User4, ''));
                // setUser5(AccessData.IsDBNULL(item.User5, ''));
                // setUser6(AccessData.IsDBNULL(item.User6, ''));
                // setUser7(AccessData.IsDBNULL(item.User7, ''));
                // setUser8(AccessData.IsDBNULL(item.User8, ''));
                // setUser9(AccessData.IsDBNULL(item.User9, ''));
                // setUser10(AccessData.IsDBNULL(item.User10), ''));
                // setUser1Date(moment(item.User1Date).format('yyyy-MM-DD HH:mm'));
                // setUser2Date(moment(item.User2Date).format('yyyy-MM-DD HH:mm'));
                // setUser3Date(moment(item.User3Date).format('yyyy-MM-DD HH:mm'));
                // setUser4Date(moment(item.User4Date).format('yyyy-MM-DD HH:mm'));
                // setUser5Date(moment(item.User5Date).format('yyyy-MM-DD HH:mm'));
                // setUser6Date(moment(item.User6Date).format('yyyy-MM-DD HH:mm'));
                // setUser7Date(moment(item.User7Date).format('yyyy-MM-DD HH:mm'));
                // setUser8Date(moment(item.User8Date).format('yyyy-MM-DD HH:mm'));
                // setUser9Date(moment(item.User9Date).format('yyyy-MM-DD HH:mm'));
                // setUser10Date(moment(item.User10Date).format('yyyy-MM-DD HH:mm'));
                // setTransfered(AccessData.IsDBNULL(item.Transfered, 0));
                // setConsumed(AccessData.IsDBNULL(item.Consumed, 0));
                // setFinished(AccessData.IsDBNULL(item.Finished, 0));
                // setVersionCode(AccessData.IsDBNULL(item.VersionCode, ''));
                // setConsumptionLocation(AccessData.IsDBNULL(item.ConsumptionLocation, ''));
                // setLocationError(AccessData.IsDBNULL(item.LocationError, ''));
                // setLotSize(AccessData.IsDBNULL(item.LotSize, 0));
                // setYourReference(AccessData.IsDBNULL(item.YourReference, ''));

                
                (async () => {
                    let h = await AccessData.GetListLocation(idsql, pwsql, "");
                    if (h) {
                        let l = h.value[0];
                        if(l){
                            let newdt3 = l.filter((item) => {
                                return sc === item.item.SourceCode && rp === item.item.ResponsibilityCenter;
                            });                        
                            setListLocation(newdt3);
                        }
                    }
                    h = await AccessData.GetListWorkCenter(idsql, pwsql, "");
                    if (h) {
                        let l = h.value[0];
                        if (l) {
                            let newdt3 = l.filter((item) => {
                                return sc === item.item.SourceCode;
                            });
                            setListWorkCenter(newdt3);
                        }
                    }
                })();
            }
        } else if (type === 3) {
            setFFPPostingDate(moment(new Date()).format('yyyy-MM-DD'));
            if (item) { 
                (async () => {
                    let h = await AccessData.GetListLocation(idsql, pwsql, "");
                    if (h) {
                        let l = h.value[0];
                        if(l){ 
                            let sc = AccessData.IsDBNULL(itemSelect.SourceCode, '');
                            let rp = AccessData.IsDBNULL(itemSelect.ResponsibilityCenter, '');      
                            let newdt3 = l.filter((item) => {
                                return sc === item.item.SourceCode && rp === item.item.ResponsibilityCenter;
                            });                        
                            setListLocation(newdt3);
                        }
                    }
                })();
            }
        } else if (type === 4) {
            if (item) { 
                setFFPPostingDate(moment(new Date()).format('yyyy-MM-DD'));
                (async () => {
                    let h = await AccessData.GetListLocation(idsql, pwsql, "");
                    if (h) {
                        let l = h.value[0];
                        if(l){ 
                            let sc = AccessData.IsDBNULL(itemSelect.SourceCode, '');
                            let rp = AccessData.IsDBNULL(itemSelect.ResponsibilityCenter, '');      
                            let newdt3 = l.filter((item) => {
                                return sc === item.item.SourceCode && rp === item.item.ResponsibilityCenter;
                            });                        
                            setListLocation(newdt3);
                        }
                    }
                })();
            }
        }
    }
    const CloseModal = () => {
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
    }
    const ReturnModal = () => {
        if (typeModal === 0) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
        } else if (typeModal === 1 || typeModal === 2) {
            //let bgro = "";
            //if(typeModal===2 || typeModal===22){bgro = "bg-gray-100 text-gray-500";}
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                     <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={TransferLocation} List={listLocation} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 27, kind: 'select', id: 'RowI27', mode: '', 
                                title: 'Kho vật tư',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={RMLocationCode} List={listLocation} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 39, kind: 'select', id: 'RowI39', mode: '', 
                                title: 'Kho chuyền sx',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={LocationCode} List={listLocation} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 20, kind: 'select', id: 'RowI20', mode: '',
                                title: 'Kho thành phẩm',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={ScrapLocation} List={listLocation} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 41, kind: 'select', id: 'RowI41', mode: '', 
                                title: 'Kho hàng lỗi',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={WorkCenterCode} List={listWorkCenter} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 33, kind: 'select', id: 'RowI33', mode: '', 
                                title: 'Tổ sản xuất', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={Description} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: 'textarea', id: 'RowI4', mode: '', 
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ResponsibilityCenter} List={ListRespon} type={0} params={{ readOnly: true, allowClear: false, type: 47, kind: 'select', id: 'RowI47', mode: '', 
                                title: 'TTPP', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={SourceCode} List={ListSourceCode} type={0} params={{ readOnly: true, allowClear: false, type: 32, kind: 'select', id: 'RowI32', mode: '', 
                                title: 'Chi nhánh', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} /></div>
                        <>
                            {/* <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'int', id: 'RowI2', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'input', id: 'RowI3', mode: '', title: 'No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ExternalDocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'input', id: 'RowI5', mode: '', title: 'External Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SearchDescription} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'input', id: 'RowI6', mode: '', title: 'Search Description', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Description2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'input', id: 'RowI7', mode: '', title: 'Description 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CreationDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'datetime', id: 'RowI8', mode: '', title: 'Creation Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LastDateModified} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'datetime', id: 'RowI9', mode: '', title: 'Last Date Modified', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SourceType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'int', id: 'RowI10', mode: '', title: 'Source Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SourceNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'input', id: 'RowI11', mode: '', title: 'Source No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RoutingNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'input', id: 'RowI12', mode: '', title: 'Routing No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StartingTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'datetime', id: 'RowI13', mode: '', title: 'Starting Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StartingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'datetime', id: 'RowI14', mode: '', title: 'Starting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={EndingTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'datetime', id: 'RowI15', mode: '', title: 'Ending Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={EndingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'datetime', id: 'RowI16', mode: '', title: 'Ending Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DueDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'datetime', id: 'RowI17', mode: '', title: 'Due Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={FinishedDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, kind: 'datetime', id: 'RowI18', mode: '', title: 'Finished Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Blocked} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'int', id: 'RowI19', mode: '', title: 'Blocked', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 21, kind: 'input', id: 'RowI21', mode: '', title: 'Login ID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ItemNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22, kind: 'input', id: 'RowI22', mode: '', title: 'Item No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LowLevelCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'int', id: 'RowI23', mode: '', title: 'Low-Level Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Quantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'decimal', id: 'RowI24', mode: '', title: 'Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={UnitCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'decimal', id: 'RowI25', mode: '', title: 'Unit Cost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CostAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'decimal', id: 'RowI26', mode: '', title: 'Cost Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PlannedOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'input', id: 'RowI28', mode: '', title: 'Planned Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SimulatedOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29, kind: 'input', id: 'RowI29', mode: '', title: 'Simulated Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StartingDateTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'decimal', id: 'RowI30', mode: '', title: 'Starting Date-Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={EndingDateTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'decimal', id: 'RowI31', mode: '', title: 'Ending Date-Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PostingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 34, kind: 'datetime', id: 'RowI34', mode: '', title: 'Posting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DocumentDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 35, kind: 'datetime', id: 'RowI35', mode: '', title: 'Document Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CurrencyCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 36, kind: 'input', id: 'RowI36', mode: '', title: 'Currency Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CurrencyFactor} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 37, kind: 'decimal', id: 'RowI37', mode: '', title: 'Currency Factor', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ReasonCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 38, kind: 'input', id: 'RowI38', mode: '', title: 'Reason Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={WorkOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 40, kind: 'input', id: 'RowI40', mode: '', title: 'Work Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Batch} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 42, kind: 'int', id: 'RowI42', mode: '', title: 'Batch', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PRLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 43, kind: 'input', id: 'RowI43', mode: '', title: 'PR Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DFLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 44, kind: 'input', id: 'RowI44', mode: '', title: 'DF Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={WorkShiftCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 45, kind: 'input', id: 'RowI45', mode: '', title: 'Work Shift Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={OrderStatus} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 46, kind: 'int', id: 'RowI46', mode: '', title: 'Order Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User1} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 48, kind: 'input', id: 'RowI48', mode: '', title: 'User1', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 49, kind: 'input', id: 'RowI49', mode: '', title: 'User2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User3} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 50, kind: 'input', id: 'RowI50', mode: '', title: 'User3', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User4} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 51, kind: 'input', id: 'RowI51', mode: '', title: 'User4', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User5} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 52, kind: 'input', id: 'RowI52', mode: '', title: 'User5', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User6} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 53, kind: 'input', id: 'RowI53', mode: '', title: 'User6', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User7} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 54, kind: 'input', id: 'RowI54', mode: '', title: 'User7', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User8} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 55, kind: 'input', id: 'RowI55', mode: '', title: 'User8', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User9} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 56, kind: 'input', id: 'RowI56', mode: '', title: 'User9', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User10} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 57, kind: 'input', id: 'RowI57', mode: '', title: 'User10', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User1Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 58, kind: 'datetime', id: 'RowI58', mode: '', title: 'User1 Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User2Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 59, kind: 'datetime', id: 'RowI59', mode: '', title: 'User2 Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User3Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 60, kind: 'datetime', id: 'RowI60', mode: '', title: 'User3 Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User4Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 61, kind: 'datetime', id: 'RowI61', mode: '', title: 'User4 Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User5Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 62, kind: 'datetime', id: 'RowI62', mode: '', title: 'User5 Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User6Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 63, kind: 'datetime', id: 'RowI63', mode: '', title: 'User6 Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User7Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 64, kind: 'datetime', id: 'RowI64', mode: '', title: 'User7 Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User8Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 65, kind: 'datetime', id: 'RowI65', mode: '', title: 'User8 Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User9Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 66, kind: 'datetime', id: 'RowI66', mode: '', title: 'User9 Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={User10Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 67, kind: 'datetime', id: 'RowI67', mode: '', title: 'User10 Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Transfered} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 68, kind: 'int', id: 'RowI68', mode: '', title: 'Transfered', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Consumed} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 69, kind: 'int', id: 'RowI69', mode: '', title: 'Consumed', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Finished} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 70, kind: 'int', id: 'RowI70', mode: '', title: 'Finished', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={VersionCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 71, kind: 'input', id: 'RowI71', mode: '', title: 'Version Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ConsumptionLocation} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 72, kind: 'varchar', id: 'RowI72', mode: '', title: 'Consumption Location', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LocationError} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 73, kind: 'input', id: 'RowI73', mode: '', title: 'Location Error', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LotSize} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 74, kind: 'decimal', id: 'RowI74', mode: '', title: 'Lot Size', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={YourReference} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 75, kind: 'input', id: 'RowI75', mode: '', title: 'Your Reference', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        */}
                        </>
                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}
                    </div>
                </div>
            );
        } else if (typeModal === 104) {
            return (
                <div className="modaldiv3">
                    {/* <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => { Delete(); CloseModal() }, 500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
                            No
                        </button>
                    </div> */}
                </div>
            );
        } else if (typeModal === 3) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex h-[calc(100vh-120px)] py-1 max-[700px]:py-1 items-center justify-start w-[calc(100vw-10px)] flex-wrap px-1">
                        <div className="flex flex-col h-full overflow-x-auto py-3 max-[700px]:py-1 items-start justify-start w-full">
                            <div className="flex flex-row flex-wrap w-full justify-start">
                                <div className="flex flex-row flex-wrap w-80 max-[500px]:w-full">
                                    <RowInput valueinput={ffPLocation} List={listLocation} type={0} params={{readOnly: false, allowClear: true, type: 93, kind: 'select', id: 'RowI39', mode: '',showSearch:true,
                                        title: 'Kho xuất', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: 'block text-sm text-wrap font-bold', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''}} HandlerChange={HandlerRowInputChange} />
                                </div>
                                <div className="flex flex-row flex-wrap w-80 max-[500px]:w-full">
                                    <RowInput valueinput={ffPPostingDate} List={null} type={0} params={{readOnly: false, allowClear: true, type: 94, kind: 'date', id: 'RowI390', mode: '',
                                        title: 'Ngày xuất', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: 'block text-sm text-wrap font-bold', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''}} HandlerChange={HandlerRowInputChange} />
                                </div>
                            </div>
                            <div className="flex flex-row flex-wrap w-full">
                                {listOpenPickItem.length < 1 ?
                                    <div className="flex flex-row flex-wrap h-20 w-full items-center justify-center">
                                        <label className='text-sm text-gray-500 font-semibold'>No record</label>
                                    </div>
                                    :
                                    <div className="h-[400px] w-full overflow-auto my-1">
                                        <table className="table-auto w-full">
                                            <thead className="sticky top-0">
                                                <tr>
                                                    <th className='whitespace-nowrap'>{''}</th>
                                                    <th className='whitespace-nowrap'>{'Mã'}</th>
                                                    <th className='whitespace-nowrap'>{'Tên - quy cách'}</th>
                                                    <th className='whitespace-nowrap'>{'Mã kho'}</th>
                                                    <th className='whitespace-nowrap'>{'ĐVT'}</th>
                                                    <th className='whitespace-nowrap'>{'Số lượng'}</th>
                                                    <th className='whitespace-nowrap'>{'Slg đã cấp'}</th>
                                                    <th className='whitespace-nowrap'>{'Slg tồn kho'}</th>{/* tồn kho đến thời điểm hiện tại */}
                                                    <th className='whitespace-nowrap'>{'Slg khả dụng'}</th>{/* = Slg tồn kho - đơn treo khác đơn đang làm */}
                                                    <th className='whitespace-nowrap'>{'Slg tồn khả dụng'}</th>{/* = Slg khả dụng - Slg cấp vật tư */}
                                                    <th className='whitespace-nowrap'>{'Slg cấp vật tư'}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {listOpenPickItem && listOpenPickItem.map((item, i) => {
                                                    let cs = "";
                                                    let stock = parseFloat(AccessData.IsDBNULL(item.ItemStockMinPer, 0));
                                                    let OrderQuantity = parseFloat(AccessData.IsDBNULL(item.OrderQuantity, 0));
                                                    let StockInOrder = stock - OrderQuantity;
                                                    let Q = parseFloat(AccessData.IsDBNULL(item.Quantity, 0));
                                                    let TQ = parseFloat(AccessData.IsDBNULL(item.TransferedQuantity, 0));
                                                    let Sign = parseFloat(AccessData.IsDBNULL(item.ItemPickQuantity, 0));
                                                    if (Sign > 0) { cs = "bg-green-200"; }
                                                    if (StockInOrder - Sign < 0) { cs = "bg-gray-500"; }
                                                    return (
                                                        <tr className={`${cs}`} key={i}>
                                                            <td className='whitespace-nowrap w-14 max-w-14'>{i + 1}</td>
                                                            <td className='whitespace-nowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.ItemNo, "")}</td>
                                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.ItemName, "")}</td>
                                                            <td className='whitespace-nowrap w-40 max-w-40'>
                                                                <RowInput valueinput={item.LocationCode} List={listLocation} type={0} params={{ readOnly: false, allowClear: false, type:91, kind: 'selectwitemrow', id: 'RowI227', mode: '',showSearch:true,itemparams:item, 
                                                                    title: '',require:"", bgstyle1: 'flex flex-row w-full', bgstyle2: 'w-0', titlestyle: '', bgstyle3: 'w-full h-8', borderfull: '', inputstyle: '' }} HandlerChange={HandlerRowInputChangeSelectInRow} />
                                                            </td>
                                                            <td className='whitespace-nowrap w-24 max-w-24'>{AccessData.IsDBNULL(item.UOMName, "")}</td>
                                                            <td className='whitespace-nowrap w-24 max-w-24 text-right'>{AccessData.FormatCurrency(Q, 2, ",")}</td>
                                                            <td className='whitespace-nowrap w-24 max-w-24 text-right'>{AccessData.FormatCurrency(TQ, 2, ",")}</td>
                                                            <td className='whitespace-nowrap w-24 max-w-24 text-right'>{AccessData.FormatCurrency(stock, 2, ",")}</td>
                                                            <td className='whitespace-nowrap w-24 max-w-24 text-right'>{AccessData.FormatCurrency(StockInOrder, 2, ",")}</td>
                                                            <td className='whitespace-nowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency((StockInOrder - Sign), 2, ",")}</td>
                                                            <td className='whitespace-nowrap w-36 max-w-36 text-right font-bold bg-yellow-100'>
                                                                <input className={`appearance-none w-full py-1 px-1 font-bold outline-0 text-right text-sm text-red-600 bg-transparent`}
                                                                    type="number" value={Sign} onChange={(e) => {
                                                                        let qty = parseFloat(e.target.value);
                                                                        //if(qty>StockInOrder){qty=0;}
                                                                        HandlerRowInputChange(qty, 90, item);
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
                    <div className="footerModal">
                        <div className="flex flex-row items-center justify-center w-full">
                            {parseInt(itemSelect.RowID) > 0 && typeModal === 3 ? (
                                <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                    type="button" onClick={debounce(() => { WorkOrderPickUpTransfer(); }, 500)}>
                                    Yêu cầu cấp VT
                                </button>
                            ) : (null)}
                        </div>
                    </div>
                </div>
            );
        } else if (typeModal === 4) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex h-[calc(100vh-120px)] py-1 max-[700px]:py-1 items-center justify-start w-[calc(100vw-10px)] flex-wrap px-1">
                        <div className="flex flex-col h-full overflow-x-auto py-3 max-[700px]:py-1 items-start justify-start w-full">
                            <div className="flex flex-row flex-wrap w-full justify-start">
                                <div className="flex flex-row flex-wrap w-80 max-[500px]:w-full">
                                    <RowInput valueinput={ffPLocation} List={listLocation} type={0} params={{readOnly: false, allowClear: true, type: 93, kind: 'select', id: 'RowI39', mode: '',showSearch:true,
                                        title: 'Kho nhập', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: 'block text-sm text-wrap font-bold', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''}} HandlerChange={HandlerRowInputChange} />
                                </div>
                                <div className="flex flex-row flex-wrap w-80 max-[500px]:w-full">
                                    <RowInput valueinput={ffPPostingDate} List={null} type={0} params={{readOnly: false, allowClear: true, type: 94, kind: 'date', id: 'RowI390', mode: '',
                                        title: 'Ngày nhập', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: 'block text-sm text-wrap font-bold', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''}} HandlerChange={HandlerRowInputChange} />
                                </div>
                            </div>
                            <div className="flex flex-row flex-wrap w-full">
                                {listOpenPickItem.length < 1 ?
                                    <div className="flex flex-row flex-wrap h-20 w-full items-center justify-center">
                                        <label className='text-sm text-gray-500 font-semibold'>No record</label>
                                    </div>
                                    :
                                    <div className="h-[400px] w-full overflow-auto my-1">
                                        <table className="table-auto w-full">
                                            <thead className="sticky top-0">
                                                <tr>
                                                    <th className='whitespace-nowrap'>{''}</th>
                                                    <th className='whitespace-nowrap'>{'Mã'}</th>
                                                    <th className='whitespace-nowrap'>{'Tên - quy cách'}</th>
                                                    <th className='whitespace-nowrap'>{'ĐVT'}</th>
                                                    <th className='whitespace-nowrap'>{'Số lượng'}</th>
                                                    <th className='whitespace-nowrap'>{'Slg đã nhập'}</th>
                                                    <th className='whitespace-nowrap'>{'Slg còn lại'}</th>
                                                    <th className='whitespace-nowrap'>{'Slg nhập kho'}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {listOpenPickItem && listOpenPickItem.map((item, i) => {
                                                    let cs = "";    
                                                    let Q = parseFloat(AccessData.IsDBNULL(item.Quantity, 0));      
                                                    let FQ = parseFloat(AccessData.IsDBNULL(item.FinishedQuantity, 0));
                                                    let remain = Q-FQ;                               
                                                    let Sign = parseFloat(AccessData.IsDBNULL(item.QtyToReceive2, 0));
                                                    if (Sign > 0) { cs = "bg-green-200"; }
                                                    return (
                                                        <tr className={`${cs}`} key={i}>
                                                            <td className='whitespace-nowrap w-14 max-w-14'>{i + 1}</td>
                                                            <td className='whitespace-nowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.ItemNo, "")}</td>
                                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.ItemName, "")}</td>                                                            
                                                            <td className='whitespace-nowrap w-24 max-w-24'>{AccessData.IsDBNULL(item.UOMName, "")}</td>
                                                            <td className='whitespace-nowrap w-24 max-w-24 text-right'>{AccessData.FormatCurrency(Q, 2, ",")}</td>
                                                            <td className='whitespace-nowrap w-24 max-w-24 text-right'>{AccessData.FormatCurrency(FQ, 2, ",")}</td>
                                                            <td className='whitespace-nowrap w-24 max-w-24 text-right'>{AccessData.FormatCurrency((remain), 2, ",")}</td>
                                                            <td className='whitespace-nowrap w-36 max-w-36 text-right font-bold bg-yellow-100'>
                                                                <input className={`appearance-none w-full py-1 px-1 font-bold outline-0 text-right text-sm text-red-600 bg-transparent`}
                                                                    type="number" value={Sign} onChange={(e) => {
                                                                        let qty = parseFloat(e.target.value);
                                                                        HandlerRowInputChange(qty, 95, item);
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
                    <div className="footerModal">
                        <div className="flex flex-row items-center justify-center w-full">
                            {parseInt(itemSelect.RowID) > 0 && typeModal === 4 ? (
                                <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                    type="button" onClick={debounce(() => { ApproveProductionFinshed(); }, 500)}>
                                    Yêu cầu nhập TP
                                </button>
                            ) : (null)}
                        </div>
                    </div>
                </div>
            );
        } 



        else if (typeModal === 500) {//Form filter
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
                        <RowInput valueinput={ffWorkCenter} List={listWorkCenterF} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 505, kind: "select", id: "FFRowInput504", mode: "multiple",
                            title: "Tổ sản xuất", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffWorkOrderNo} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 507, kind: "input", id: "FFRowInput504", mode: "",
                            title: "Số lệnh SX", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-lg", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffStatus} List={DataStatus} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 506, kind: "select", id: "FFRowInput506", mode: "",
                            title: "Trạng thái", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { setShowModal(false); GetListDef(1); }}>
                            <BsSearch size={16} color='#fff' className='mr-1' />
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
    const OpenNotic = (type, title, content, typeW, item) => {
        setShowNotic(true);
        setTypeNotic(type);
        setTitleNotic(title);
        setContentNotic(content);
        setTypeWNotic(typeW.toLowerCase());
    }
    const CloseNotic = () => {
        setShowNotic(false);
        setTypeNotic(0);
        setTitleNotic('');
        setContentNotic('');
        setTypeWNotic('');
    }
    const ReturnNotic = () => {
        if (typeNotic === 0) {
            return (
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
    const [ffWorkCenter, setFFWorkCenter] = useState('');
    const [ffWorkOrderNo, setFFWorkOrderNo] = useState('');
    const [ffSourceCode, setFFSourceCode] = useState(props.data.tb[0].SourceCode);
    const [ffRespon, setFFRespon] = useState(props.data.tb[0].ResponsibilityCenter);
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-01'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).endOf('month').format('yyyy-MM-DD'));
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);
    const ResetValueColumn = () => {//
        if (Tabview === "g") {
            setRowID(0);
            setNo('');
            setDescription('');
            setRMLocationCode('');
            setLocationCode('');
            setTransferLocation('');
            setScrapLocation('');
            setWorkCenterCode('');
            setSourceCode('');
            setResponsibilityCenter('');
            setStatus(0);
            setBlocked(0);
            setTransfered(0);
            setConsumed(0);
            setFinished(0);


            // setExternalDocumentNo('');
            // setSearchDescription('');
            // setDescription2('');
            // setCreationDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setSourceType(0);
            // setSourceNo('');
            // setRoutingNo('');
            // setStartingTime(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setStartingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setEndingTime(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setEndingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setDueDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setFinishedDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setBlocked(0);
            // setLoginID('');
            // setItemNo('');
            // setLowLevelCode(0);
            // setQuantity(0);
            // setUnitCost(0);
            // setCostAmount(0);
            // setPlannedOrderNo('');
            // setSimulatedOrderNo('');
            // setStartingDateTime(0);
            // setEndingDateTime(0);
            // setPostingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setDocumentDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setCurrencyCode('');
            // setCurrencyFactor(0);
            // setReasonCode('');
            // setWorkOrderNo('');
            // setBatch(0);
            // setPRLocationCode('');
            // setDFLocationCode('');
            // setWorkShiftCode('');
            // setOrderStatus(0);
            // setUser1('');
            // setUser2('');
            // setUser3('');
            // setUser4('');
            // setUser5('');
            // setUser6('');
            // setUser7('');
            // setUser8('');
            // setUser9('');
            // setUser10('');
            // setUser1Date(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setUser2Date(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setUser3Date(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setUser4Date(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setUser5Date(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setUser6Date(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setUser7Date(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setUser8Date(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setUser9Date(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setUser10Date(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setTransfered(0);
            // setConsumed(0);
            // setFinished(0);
            // setVersionCode('');
            // setConsumptionLocation('');
            // setLocationError('');
            // setLotSize(0);
            // setYourReference('');

            setItemSelect(null);
        }
    }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = " ";
        if (ffStatus !== "") {
            strSQL += " AND a.Status=" + parseInt(ffStatus);
        } else {
            strSQL += " AND (a.Status!=104)";
        }
        if (ffWorkOrderNo !== "") {
            strSQL += " AND a.WorkOrderNo=N'" + ffWorkOrderNo +"'";
        }
        if (ffSourceCode.toString().length > 0) { strSQL += AccessData.CheckRangeLike(" AND ", "a.SourceCode", ffSourceCode.toString(), 0); }
        if (ffRespon.toString().length > 0) { strSQL += AccessData.CheckRangeLike(" AND ", "a.ResponsibilityCenter", ffRespon.toString(), 0); }
        if (ffWorkCenter.toString().length > 0) { strSQL += AccessData.CheckRangeLike(" AND ", "a.WorkCenterCode", ffWorkCenter.toString(), 0); }
        
        let strSQL2 = `SELECT * 
         FROM [ViewProductionOrderHeader] a 
         WHERE a.StartingDate BETWEEN '${moment(ffFromDate).format("yyyy-MM-DD 0:0:0")}' AND '${moment(ffToDate).format("yyyy-MM-DD 23:59:59")}' 
            ${strSQL}
         ORDER BY a.StartingDate,a.EndingDate,a.No;`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL2);
        if (h) {
            let list = h.value[0];
            if (list) {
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
 
    const UpdateRow = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(No, "");
        let rid = AccessData.IsDBNULL(RowID, 0);
        if (n === "" || rid < 1) {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để cập nhật!!!\r\n';
        }
        if (Status > 1) {
            check = 1;
            error += 'Trạng thái dữ liệu không thể cập nhật???\r\n';
        }
        if (Transfered !== 0) {
            check = 1;
            error += 'Dữ liệu đã cấp vật tư không thể cập nhật???\r\n';
        }
        if (Consumed !== 0) {
            check = 1;
            error += 'Dữ liệu đã xuất tiêu hao vật tư không thể cập nhật???\r\n';
        }
        if (Finished !== 0) {
            check = 1;
            error += 'Dữ liệu đã nhập thành phẩm không thể cập nhật???\r\n';
        }
        let lc = AccessData.IsDBNULL(LocationCode,"");        
        let tc = AccessData.IsDBNULL(TransferLocation,"");
        let rmlc = AccessData.IsDBNULL(RMLocationCode,"");
        let slc = AccessData.IsDBNULL(ScrapLocation,"");
        if(lc===""){
            check = 1;
            error += 'Kho nhập thành phẩm trống\r\n';
        }
        if(rmlc===""){
            check = 1;
            error += 'Kho xuất vật tư trống\r\n';
        }
        if(tc===""){
            check = 1;
            error += 'Kho chuyền sản xuất trống\r\n';
        }
        if(slc===""){
            check = 1;
            error += 'Kho hàng lỗi trống\r\n';
        }
        if (parseInt(Description.length) > 150) {
            check = 1;
            error += "Ghi chú không được vượt quá 150 ký tự.\r\n";
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Header",
                "[Description]=N'" + AccessData.IsDBNULL(Description, '') + "',[Scrap Location]=N'" + AccessData.IsDBNULL(ScrapLocation, '') + "'" +
                ",[Location Code]=N'" + AccessData.IsDBNULL(LocationCode, '') + "'" +
                ",[RM Location Code]=N'" + AccessData.IsDBNULL(RMLocationCode, '') + "'" +
                ",[Transfer Location]=N'" + AccessData.IsDBNULL(TransferLocation, '') + "',[User10]=N'" + AccessData.IsDBNULL(userID, '') + "'" +
                ",[Last Date Modified]=GETDATE()", " [RowID]=" + rid + " AND [No_]=N'" + n + "'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Line", "[Location Code]=N'" + AccessData.IsDBNULL(LocationCode, '') + "'" +
                ",[RM Location Code]=N'" + AccessData.IsDBNULL(RMLocationCode, '') + "',[Scrap Location]=N'" + AccessData.IsDBNULL(ScrapLocation, '') + "'" +
                ",[Transfer Location]=N'" + AccessData.IsDBNULL(TransferLocation, '') + "'"
                , "[Prod_ Order No_]=N'" + n + "'");
            // sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Component", 
            //     "[Location Code]=N'" + AccessData.IsDBNULL(TransferLocation, '') + "'" 
            //     , "[Prod_ Order No_]=N'" + n + "'");
            //     console.log(sql);
            let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+ n +" thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                ResetValueColumn();
                CloseModal();
                await ReloadDataSelected(n);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    // const Delete = async () => {
    //     setLoading(true);
    //     let check = 0;
    //     let error = '';
    //     let n = AccessData.IsDBNULL(itemSelect.No, "");
    //     //let na  = AccessData.IsDBNULL(itemSelect.Description,"");
    //     let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
    //     if (!itemSelect || rid < 1) {
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ liệu cần hủy!!!\r\n';
    //     }
    //     if (itemSelect.Status > 1) {
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể hủy???\r\n';
    //     }
    //     if (check > 0) {
    //         OpenNotic(0, "Lỗi", error, 'e', null);
    //     } else {
    //         // let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Work Order Header", "[Status]=104,[User10]=N'" + userID + "',[Last Date Modified]=GETDATE() ", " [RowID]=" + rid + " AND [No_]=N'" + n + "'");
    //         // sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Work Order Line", "[Status]=104", "[Prod_ Order No_]=N'" + n + "'");
    //         // sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Component", "[Status]=104", "[Prod_ Order No_]=N'" + n + "'");
    //         // sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Routing Line", "[Status]=104", "[Prod_ Order No_]=N'" + n + "'");
    //         // let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
    //         // if (pC.value[0].toString() === "success") {
    //         //     OpenNotic(0, "Success", "Bạn đã hủy " + n + " thành công!!!", 's', null);
    //         //     //await GetListDef(PageF);                
    //         //     ResetValueColumn();
    //         //     CloseModal();
    //         //     await ReloadDataSelected(n);
    //         //     //setStatus(104);
    //         // } else {
    //         //     console.log(pC.value[0].toString());
    //         //     OpenNotic(0, "Error", "Lỗi không thể hủy??? " + pC.value[0].toString(), 'e', null);
    //         // }
    //     }
    //     setLoading(false);
    // }
    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect(null);
        let strSQL = `SELECT * FROM [ViewProductionOrderHeader] a WHERE a.[No] =N'${docno}';`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let item = list[0];
                setItemSelect(item);                

            }
        }
        setLoading(false);
    }
    const ReOpen = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (!itemSelect || rid < 1 || n === "") {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu mở lại.\r\n';
        }
        if (itemSelect.Status !== 2) {
            check = 1;
            error += 'Trạng thái dữ liệu không thể mở lại.\r\n';
        }
        if (AccessData.IsDBNULL(itemSelect.Transfered, 0) !== 0) {
            check = 1;
            error += 'Chứng từ đã xuất vật tư không thể mở lại.\r\n';
        }
        if (AccessData.IsDBNULL(itemSelect.Finished, 0) !== 0) {
            check = 1;
            error += 'Chứng từ đã nhập thành phẩm không thể mở lại.\r\n';
        }
        if (AccessData.IsDBNULL(itemSelect.Consumed, 0) !== 0) {
            check = 1;
            error += 'Chứng từ đã xuất tiêu ho vật tư không thể mở lại.\r\n';
        }
        if (check === 0) {
            let strSQL = `SELECT * FROM [ViewProductionOrderLine] a WHERE a.[ProdOrderNo]=N'${n}' ORDER BY a.RowID;`;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let list = h.value[0];
                if (list) {                    
                    for(let i=0;i<list.length;i++){
                        if(AccessData.IsDBNULL(list[i].FinishedQuantity,0)!==0){
                            check = 1;
                            error += 'Mã ' +AccessData.IsDBNULL(list[i].ItemNo,"")+ ' đã nhập thành phẩm không thể mở lại.\r\n';
                        }

                    }
                }else{
                    check = 1;
                    error += '1.Bạn chưa nhập dữ liệu chi tiết sản phẩm. Reload dữ liệu để xem chi tiết???\r\n';
                }
            }else{
                check = 1;
                error += '2.Bạn chưa nhập dữ liệu chi tiết sản phẩm. Reload dữ liệu để xem chi tiết???\r\n';
            }
        }
        if (check === 0) {
            let strSQL = `SELECT 
            a.[RowID],
            a.[Status],
            a.[Production BOM No_] AS ProductionBOMNo,
            a.[Prod_ Order No_] AS ProdOrderNo,
            a.[Prod_ Order Line No_] AS ProdOrderLineNo,
            a.[Item No_] AS ItemNo,
            a.[Variant Code] AS VariantCode,
            a.[Description],
            a.[Unit of Measure Code] AS UnitofMeasureCode,
            a.[Quantity],
            a.[Consumed Quantity] AS ConsumedQuantity,
            a.[Remaining Quantity] AS RemainingQuantity,
            a.[Position],
            a.[Position 2] AS Position2,
            a.[Position 3] AS Position3,
            a.[Production Lead Time] AS ProductionLeadTime,
            a.[Routing Link Code] AS RoutingLinkCode,
            a.[Scrap %] AS ScrapPer,
            a.[Usage %] AS UsagePer,
            a.[Flushing Method] AS FlushingMethod,
            a.[Location Code] AS LocationCode,
            a.[Source Code] AS SourceCode,
            a.[Supplied-by Line No_] AS SuppliedbyLineNo,
            a.[Planning Level Code] AS PlanningLevelCode,
            a.[Item Low-Level Code] AS ItemLowLevelCode,
            a.[Length],
            a.[Width],
            a.[Weight],
            a.[Depth],
            a.[Unit Cost] AS UnitCost,
            a.[Cost Amount] AS CostAmount,
            a.[Due Date],
            a.[Parent Item No_] AS ParentItemNo,
            a.[Shipment No_] AS ShipmentNo,
            a.[Direct Unit Cost] AS DirectUnitCost,
            a.[Indirect Cost %] AS IndirectCostPer,
            a.[Overhead Rate] AS OverheadRate,
            a.[Direct Cost Amount] AS DirectCostAmount,
            a.[Overhead Amount] AS OverheadAmount,
            a.[Qty_ per Unit of Measure] AS QtyperUnitofMeasure,
            a.[Lot No_] AS LotNo,
            a.[Indentation],
            a.[Total Quantity] AS TotalQuantity,
            a.[Item Production BOM No_] AS ItemProductionBOMNo,
            a.[Item Substitution] AS ItemSubstitution,
            a.[Item Consumption] AS ItemConsumption,
            a.[Inventory Posting Group] AS InventoryPostingGroup,
            a.[Qty_ to Receive] AS QtytoReceive,
            a.[Qty_ to Use] AS QtytoUse,
            a.[Transfered Quantity] AS TransferedQuantity,
            a.[Shipped Quantity] AS ShippedQuantity,
            a.[Quantity Transfered] AS QuantityTransfered,
            a.[Qty_ to Transfer] AS QtytoTransfer,
            a.[Qty_ Ship] AS QtyShip,
            a.[Quantity Shiped] AS QuantityShiped,
            a.[Lot Size] AS LotSize,
            a.[Work Center] AS WorkCenter,
            a.[Work Center No_] AS WorkCenterNo,
            a.[BOM Version Code] AS BOMVersionCode,
            i.[Name] AS ItemName,
            u.[Description] AS UOMName,
            i.[Item Group 7] AS ItemGroup7
            FROM [Production Order Component] a LEFT JOIN [Item] i ON a.[Item No_]=i.[No_] LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure Code]=u.[Code]
            WHERE a.[Prod_ Order No_]=N'${n}' 
            ORDER BY a.RowID `;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let list = h.value[0];
                if (list) {                    
                    for(let i=0;i<list.length;i++){
                        if(AccessData.IsDBNULL(list[i].ConsumedQuantity,0)!==0){
                            check = 1;
                            error += 'Mã ' +AccessData.IsDBNULL(list[i].ItemNo,"")+ ' đã nhập xuất tiêu hao không thể mở lại.\r\n';
                        }

                    }
                }else{
                    check = 1;
                    error += '1.Bạn chưa nhập dữ liệu chi tiết vật tư. Reload dữ liệu để xem chi tiết???\r\n';
                }
            }else{
                check = 1;
                error += '2.Bạn chưa nhập dữ liệu chi tiết vật tư. Reload dữ liệu để xem chi tiết???\r\n';
            }
        }        
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Header", "[Status]=1,[User10]=N'" + userID + "',[Last Date Modified]=GETDATE() ", " [RowID]=" + rid + " AND [No_]=N'" + n + "'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Line", "[Status]=1", "[Prod_ Order No_]=N'" + n + "'");
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql, pwsql, "Production Order Component", "[Prod_ Order No_]=N'" + n + "'");
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql, pwsql, "Production Order Routing Line", "[Prod_ Order No_]=N'" + n + "'");
            let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0, "Success", "Bạn đã mở lại " + n + " thành công!!!", 's', null);
                //await GetListDef(PageF);
                await ReloadDataSelected(n);
                //setStatus(1);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể mở lại??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Approve = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (!itemSelect || rid < 1 || n === "") {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu duyệt.\r\n';
        }
        if (itemSelect.Status > 1) {
            check = 1;
            error += 'Trạng thái dữ liệu không thể duyệt.\r\n';
        }
        if (parseInt(itemSelect.LocationCode.length) < 1) {
            check = 1;
            error += 'Bạn chưa chọn kho nhập thành phẩm, không thể duyệt.\r\n';
        }
        if (parseInt(itemSelect.TransferLocation.length) < 1) {
            check = 1;
            error += 'Bạn chưa chọn kho xuất vật tư, không thể duyệt.\r\n';
        }
        if (parseInt(itemSelect.RMLocationCode.length) < 1) {
            check = 1;
            error += 'Bạn chưa chọn kho chuyền sản xuất, không thể duyệt.\r\n';
        }
        if (parseInt(itemSelect.ScrapLocation.length) < 1) {
            check = 1;
            error += 'Bạn chưa chọn kho hàng lỗi, không thể duyệt.\r\n';
        }
        if (AccessData.IsDBNULL(itemSelect.Transfered, 0) !== 0) {
            check = 1;
            error += 'Chứng từ đã xuất vật tư không thể duyệt.\r\n';
        }
        if (AccessData.IsDBNULL(itemSelect.Finished, 0) !== 0) {
            check = 1;
            error += 'Chứng từ đã nhập thành phẩm không thể duyệt.\r\n';
        }
        if (AccessData.IsDBNULL(itemSelect.Consumed, 0) !== 0) {
            check = 1;
            error += 'Chứng từ đã xuất tiêu ho vật tư không thể duyệt.\r\n';
        }
        if (check === 0) {
            let strSQL = `SELECT *,b.[Status] [BOMStatus],b.[Blocked] [BOMBlocked] 
                FROM [ViewProductionOrderLine] a LEFT JOIN [Production BOM Header] b ON a.[ProductionBOMNo]=b.[No_] AND a.[ProductionBOMVersionCode]=b.[Version] 
                WHERE a.[ProdOrderNo]=N'${n}' 
                ORDER BY a.RowID;`;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let list = h.value[0];
                if (list) {                    
                    for(let i=0;i<list.length;i++){
                        if((AccessData.IsDBNULL(list[i].ProductionBOMNo,"")==="" && AccessData.IsDBNULL(list[i].RoutingNo,"")==="") || AccessData.IsDBNULL(list[i].ProductionBOMVersionCode,0) < 1){
                            check = 1;
                            error += 'Mã ' +AccessData.IsDBNULL(list[i].ItemNo,"")+ ' chưa chọn mã BOM/Routing hoặc phiên bản BOM\r\n';
                        }
                        if(AccessData.IsDBNULL(list[i].BOMStatus,0)!==4 && AccessData.IsDBNULL(list[i].BOMStatus,0)!==100){
                            check = 1;
                            error += 'Mã ' +AccessData.IsDBNULL(list[i].ItemNo,"")+ ' chọn mã BOM '+AccessData.IsDBNULL(list[i].ProductionBOMNo,"")+' ver '+AccessData.IsDBNULL(list[i].ProductionBOMVersionCode,0)+' chưa được phê duyệt\r\n';
                        }
                        if(AccessData.IsDBNULL(list[i].BOMBlocked,0)===1){
                            check = 1;
                            error += 'Mã ' +AccessData.IsDBNULL(list[i].ItemNo,"")+ ' chọn mã BOM '+AccessData.IsDBNULL(list[i].ProductionBOMNo,"")+' ver '+AccessData.IsDBNULL(list[i].ProductionBOMVersionCode,0)+' đã khóa\r\n';
                        }

                    }
                }else{
                    check = 1;
                    error += '1.Bạn chưa nhập dữ liệu chi tiết. Reload dữ liệu để xem chi tiết???\r\n';
                }
            }else{
                check = 1;
                error += '2.Bạn chưa nhập dữ liệu chi tiết. Reload dữ liệu để xem chi tiết???\r\n';
            }
        }        
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let pC = await AccessData.APIReleaseProductionOrder(idsql, pwsql, n, "Production Order Header", userID.toUpperCase());
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0, "Success", "Bạn đã duyệt " + n + " thành công!!!", 's', null);
                await GetListDef(PageF);
                await ReloadDataSelected(n);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể duyệt??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    // const GenerateProductionOrderByBatch = async () => {
    //     setLoading(true);
    //     let check = 0;
    //     let error = '';
    //     let n = AccessData.IsDBNULL(itemSelect.No, "");
    //     let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
    //     if (!itemSelect || rid < 1 || n === "") {
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ liệu tạo thẻ công đoạn sản xuất.\r\n';
    //     }
    //     if (itemSelect.Status !== 2 || itemSelect.Open !== 0) {
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể tạo thẻ công đoạn sản xuất (y.c: duyệt).\r\n';
    //     }
    //     if (parseInt(itemSelect.LocationCode.length) < 1) {
    //         check = 1;
    //         error += 'Bạn chưa chọn kho nhập sản xuất, không thể duyệt.\r\n';
    //     }
    //     if (parseInt(itemSelect.TransferLocation.length) < 1) {
    //         check = 1;
    //         error += 'Bạn chưa chọn kho xuất vật tư sản xuất, không thể duyệt.\r\n';
    //     }
    //     if (parseInt(itemSelect.RMLocationCode.length) < 1) {
    //         check = 1;
    //         error += 'Bạn chưa chọn kho chuyền vật tư sản xuất, không thể duyệt.\r\n';
    //     }
    //     if (check > 0) {
    //         OpenNotic(0, "Lỗi", error, 'e', null);
    //     } else {
    //         //console.log(check);      
    //         let pC = await AccessData.APIGenerateProductionOrderByBatch(idsql, pwsql, n, "Work Order Header", userID.toUpperCase());
    //         if (pC && pC.value[0].toString() === "success") {
    //             OpenNotic(0, "Success", "Bạn đã tạo thẻ sản xuất công đoạn của " + n + " thành công!!!", 's', null);
    //             await GetListDef(PageF);
    //             await ReloadDataSelected(n);
    //             //setStatus(2);
    //         } else {
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0, "Error", "Lỗi không thể tạo thẻ sản xuất công đoạn??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }
    
    const [listOpenPickItem, setListOpenPickItem] = useState([]);
    const WorkOrderPickupOpenItem = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (!itemSelect || rid < 1 || n === "") {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để điều chỉnh vật tư.\r\n';
        }
        if (itemSelect.Status <2 ||  itemSelect.Status === 7 || itemSelect.Status > 8) {
            check = 1;
            error += 'Trạng thái dữ liệu không thể điều chỉnh số lượng vật tư.\r\n';
        } 
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let grby = ",.[Location Code]";
            let dnow = moment(new Date()).format('yyyy-MM-DD');
            let strSTOCKORDER = await AccessData.ReturnSQLTableQuantityInOrder(idsql,pwsql,1,grby,"","","","","","","",dnow,0,-1,"",-1);
            let strSQL = `SELECT a.*,(a.Quantity - a.[Transfered Quantity]) ItemPickQuantity,v.[Stock] ItemStockMinPer,v.[OrderQuantity] [OrderQuantityBuffer]
            FROM [Production Order Component] a 
            LEFT JOIN (
                ${strSTOCKORDER}
            ) v ON a.[Item No_]=v.[ItemNo] AND a.[LocationCode]=v.[Location Code]
            WHERE a.[Prod_ Order No_]=N'${AccessData.IsDBNULL(n)}' AND a.Quantity > a.[Transfered Quantity]
            ORDER BY a.RowID`;
            //console.log(strSQL);
            let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
            if(h){
                let list = h.value[0]; 
                if(list && list.length >0){
                    setListOpenPickItem(list);
                    setFFPLocation("");
                    OpenModal(3,"Điều chỉnh yêu cầu cấp vật tư [#" + n +"]","","",itemSelect);
                }else{
                    OpenNotic(0, "Thông báo", "Vui lòng kiểm tra lại số lượng vật tư của thẻ sản xuất", 'w', null);
                }
            }
        }
        setLoading(false);

    }
    const WorkOrderPickUpTransfer = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (!itemSelect || rid < 1 || n === "") {
            check = 1;
            error += 'Bạn chưa chọn dữ để điều chỉnh số lượng xuất vật tư.\r\n';
        }
        if (itemSelect.Status <2 ||  itemSelect.Status === 7 || itemSelect.Status > 8) {
            check = 1;
            error += 'Trạng thái dữ liệu không thể điều chỉnh số lượng vật tư.\r\n';
        } 
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            // let listE = listOpenPickItem.filter((item) => {
            //     return parseFloat(item.ItemPickQuantity) > 0;
            // });
            // if(listE && parseInt(listE.length)>0){
                
            // }
            let sql = "";
            for(let i=0; i < listOpenPickItem.length;i++){
                let lc = AccessData.IsDBNULL(ffPLocation,"");
                let r = listOpenPickItem[i];
                if(lc===""){lc=AccessData.IsDBNULL(r.LocationCode,"");}
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Component",
                    "[Qty_ to Transfer]="+AccessData.IsDBNULL(r.ItemPickQuantity,0)+",[Location Code]=N'"+lc+"'"
                    , "[RowID]=" + AccessData.IsDBNULL(r.RowID)+" AND [Prod_ Order No_]=N'"+n+"'");
            }
            if (sql !== "") {
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Header",
                    "[Transfered]=1,[Status]=3,[Posting Date]='"+ffPPostingDate+"'" , "[RowID]=" +rid +" AND [No_]=N'"+n+"'");
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Line",
                        "[Status]=3" , " [Prod_ Order No_]=N'"+n+"'");
                //console.log(sql);
                let pC = await AccessData.SetDatabase(idsql, pwsql,sql);
                if (pC.value[0].toString() === "success") {
                    ResetValueColumn();
                    setFFPLocation("");
                    CloseModal();
                    OpenNotic(0, "Success", "Bạn đã yêu cầu xuất vật tư " + n + " thành công!!!", 's', null);
                    //await GetListDef(PageF);
                    await ReloadDataSelected(n);
                } else {
                    console.log(pC.value[0].toString());
                    OpenNotic(0, "Error", "Lỗi không thể yêu cầu xuất vật tư??? " + pC.value[0].toString(), 'e', null);
                }
            }
            // else{
            //     OpenNotic(0, "Warning", "Bạn chưa nhập số lượng vật tư cần điều chỉnh!!!", 'w', null);
            //     CloseModal();
            //     ResetValueColumn();
            // }  
        }
        setLoading(false);
    }

    const ClickRow = async (item) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect([]);
            } else {
                setItemSelect(item);
            }
        }
    }

    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    }

    const RollBackMainPage = async () => {
        //await GetListDef(PageF);
        setTabview("g");
        ResetValueColumn();
        setItemSelect([]);
    }
    // const OpenModalAdd = async () =>{
    //     OpenModal(1,"Thêm mới dữ liệu","",'',null);
    // }
    const OpenModalEdit = async () => {
        OpenModal(2, "Chỉnh sửa dữ liệu [#" + AccessData.IsDBNULL(itemSelect.No, '') + "]", "", '', itemSelect);
    }
    // const OpenModalDelete = async () => {
    //     OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, ''), 'w', null);
    // }

    const [RowID,setRowID]=useState(0);
    const [No,setNo]=useState('');
    const [LocationCode,setLocationCode]=useState('');
    const [RMLocationCode,setRMLocationCode]=useState('');
    const [TransferLocation,setTransferLocation]=useState('');
    const [ScrapLocation,setScrapLocation]=useState('');
    const [WorkCenterCode,setWorkCenterCode]=useState('');
    const [Description,setDescription]=useState('');
    const [SourceCode,setSourceCode]=useState('');
    const [ResponsibilityCenter,setResponsibilityCenter]=useState('');
    const [Status,setStatus]=useState(0);
    const [Blocked,setBlocked]=useState(0);  
    const [Transfered,setTransfered]=useState(0);
    const [Consumed,setConsumed]=useState(0);
    const [Finished,setFinished]=useState(0);

    // const [ExternalDocumentNo,setExternalDocumentNo]=useState('');
    // const [SearchDescription,setSearchDescription]=useState('');
    // const [Description2,setDescription2]=useState('');
    // const [CreationDate,setCreationDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [LastDateModified,setLastDateModified]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [SourceType,setSourceType]=useState(0);
    // const [SourceNo,setSourceNo]=useState('');
    // const [RoutingNo,setRoutingNo]=useState('');
    // const [StartingTime,setStartingTime]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [StartingDate,setStartingDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [EndingTime,setEndingTime]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [EndingDate,setEndingDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [DueDate,setDueDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [FinishedDate,setFinishedDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [LoginID,setLoginID]=useState('');
    // const [ItemNo,setItemNo]=useState('');
    // const [LowLevelCode,setLowLevelCode]=useState(0);
    // const [Quantity,setQuantity]=useState(0);
    // const [UnitCost,setUnitCost]=useState(0);
    // const [CostAmount,setCostAmount]=useState(0);
    // const [PlannedOrderNo,setPlannedOrderNo]=useState('');
    // const [SimulatedOrderNo,setSimulatedOrderNo]=useState('');
    // const [StartingDateTime,setStartingDateTime]=useState(0);
    // const [EndingDateTime,setEndingDateTime]=useState(0);
    // const [PostingDate,setPostingDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [DocumentDate,setDocumentDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [CurrencyCode,setCurrencyCode]=useState('');
    // const [CurrencyFactor,setCurrencyFactor]=useState(0);
    // const [ReasonCode,setReasonCode]=useState('');
    // const [WorkOrderNo,setWorkOrderNo]=useState('');
    // const [Batch,setBatch]=useState(0);
    // const [PRLocationCode,setPRLocationCode]=useState('');
    // const [DFLocationCode,setDFLocationCode]=useState('');
    // const [WorkShiftCode,setWorkShiftCode]=useState('');
    // const [OrderStatus,setOrderStatus]=useState(0);
    // const [User1,setUser1]=useState('');
    // const [User2,setUser2]=useState('');
    // const [User3,setUser3]=useState('');
    // const [User4,setUser4]=useState('');
    // const [User5,setUser5]=useState('');
    // const [User6,setUser6]=useState('');
    // const [User7,setUser7]=useState('');
    // const [User8,setUser8]=useState('');
    // const [User9,setUser9]=useState('');
    // const [User10,setUser10]=useState('');
    // const [User1Date,setUser1Date]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [User2Date,setUser2Date]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [User3Date,setUser3Date]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [User4Date,setUser4Date]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [User5Date,setUser5Date]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [User6Date,setUser6Date]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [User7Date,setUser7Date]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [User8Date,setUser8Date]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [User9Date,setUser9Date]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [User10Date,setUser10Date]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));  
    // const [VersionCode,setVersionCode]=useState('');
    // const [ConsumptionLocation,setConsumptionLocation]=useState('');
    // const [LocationError,setLocationError]=useState('');
    // const [LotSize,setLotSize]=useState(0);
    // const [YourReference,setYourReference]=useState('');
    
    const CopyPOHItemConsumption4VNP = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (!itemSelect || rid < 1 || n === "") {
            check = 1;
            error += 'Bạn chưa chọn dữ để xuất tiêu hao vật tư.\r\n';
        }
        if (itemSelect.Status <2 ) {
            check = 1;
            error += 'Trạng thái dữ liệu không thể xuất tiêu hao vật tư.\r\n';
        } 
        if (check === 0) {
            let strSQL = `SELECT TOP 1 a.[Document No_] DocumentNo
                FROM [Item Journal Line] a 
                WHERE a.[Originally Ordered No_]=N'${n}' AND a.[Document Type]=7;`;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let list = h.value[0];
                if (list && list.length >0) {                    
                    check = 1;
                    error += 'Phiếu đã yêu cầu xuất tiêu hao tại phiếu '+AccessData.IsDBNULL(list[0].DocumentNo,"")+'\r\n';
                }
            }
        }
        if (check === 0) {
            let strSQL = `SELECT TOP 1 a.[Document No_] DocumentNo
                    FROM [Value Entry] a 
                    WHERE a.[Originally Ordered No_]=N'${n}' AND a.[Document Type]=4`;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let list = h.value[0];
                if (list && parseInt(list.length)<1) {                    
                    check = 1;
                    error += 'Phiếu chưa xuất vật tư\r\n';
                }
            }else{
                check = 1;
                error += 'Phiếu chưa xuất vật tư\r\n';
            }
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let pC = await AccessData.APICopyPOHItemConsumption4VNP(idsql, pwsql, n, "Production Order Header", userID.toUpperCase());
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0, "Success", "Bạn đã yêu cầu xuất tiêu hao vật tư " + n + " thành công!!!", 's', null);
                await GetListDef(PageF);
                await ReloadDataSelected(n);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể yêu cầu xuất tiêu hao vật tư??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }   
    const [ffPLocation, setFFPLocation] = useState('');
    const [ffPPostingDate, setFFPPostingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));

    const HandlerRowInputChange = (value, type , item) => { 
        if (type === 501) {
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        } else if (type === 502) {
            setffToDate(moment(value).format('yyyy-MM-DD'));
        } else if (type === 503) {
            setFFSourceCode(AccessData.IsDBNULL(value, ""));
        } else if (type === 504) {
            setFFRespon(AccessData.IsDBNULL(value, ""));
        }
        else if(type === 505){
            setFFWorkCenter(AccessData.IsDBNULL(value,""));
        }
        else if (type === 506) {
            setFFStatus(AccessData.IsDBNULL(value, ""));
        }
        else if (type === 507) {
            setFFWorkOrderNo(AccessData.IsDBNULL(value, ""));
        }
        else if(parseInt(type)===4){setDescription(AccessData.IsDBNULL(value,''));}
        else if(parseInt(type)===27){            
            let lc = AccessData.IsDBNULL(value,'');
            if(lc===TransferLocation){
                lc = "";
            }
            setTransferLocation(lc);
        }
        else if(parseInt(type)===39){
            let lc = AccessData.IsDBNULL(value,'');
            if(lc===RMLocationCode){
                lc = "";
            }
            setRMLocationCode(lc);
        }
        else if(parseInt(type)===41){
            let lc = AccessData.IsDBNULL(value,'');
            if(lc===LocationCode){
                lc = "";
            }
            setScrapLocation(lc);
        }
        else if(parseInt(type)===33){
            setWorkCenterCode(AccessData.IsDBNULL(value,''));
        }
        else if(parseInt(type)===20){
            let lc = AccessData.IsDBNULL(value,'');
            if(lc===ScrapLocation){
                lc = "";
            }
            setLocationCode(lc);
        }
        else if(parseInt(type)===90){
            let t = item;
            if(t){
                if(listOpenPickItem){
                    let list = listOpenPickItem;
                    setListOpenPickItem(list.map((item) =>
                        item.RowID === t.RowID ? { ...item, ItemPickQuantity: parseFloat(value) } : item       
                    ));
                }
            } 
        }   
        else if(parseInt(type)===93){            
            let lc = AccessData.IsDBNULL(value,'');
            setFFPLocation(lc); 
        }
        else if(parseInt(type)===94){            
            setFFPPostingDate(moment(value).format('yyyy-MM-DD')); 
        }  
        else if(parseInt(type)===95){
            let t = item;
            if(t){
                if(listOpenPickItem){
                    let list = listOpenPickItem;
                    setListOpenPickItem(list.map((item) =>
                        item.RowID === t.RowID ? { ...item, QtyToReceive2: parseFloat(value) } : item       
                    ));
                }
            } 
        }
        // else if(parseInt(type)===1){setRowID(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===2){setStatus(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===3){setNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===5){setExternalDocumentNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===6){setSearchDescription(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===7){setDescription2(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===8){setCreationDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===9){setLastDateModified(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===10){setSourceType(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===11){setSourceNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===12){setRoutingNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===13){setStartingTime(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===14){setStartingDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===15){setEndingTime(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===16){setEndingDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===17){setDueDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===18){setFinishedDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===19){setBlocked(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===21){setLoginID(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===22){setItemNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===23){setLowLevelCode(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===24){setQuantity(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===25){setUnitCost(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===26){setCostAmount(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===28){setPlannedOrderNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===29){setSimulatedOrderNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===30){setStartingDateTime(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===31){setEndingDateTime(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===32){setSourceCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===34){setPostingDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===35){setDocumentDate(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===36){setCurrencyCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===37){setCurrencyFactor(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===38){setReasonCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===40){setWorkOrderNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===42){setBatch(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===43){setPRLocationCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===44){setDFLocationCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===45){setWorkShiftCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===46){setOrderStatus(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===47){setResponsibilityCenter(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===48){setUser1(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===49){setUser2(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===50){setUser3(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===51){setUser4(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===52){setUser5(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===53){setUser6(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===54){setUser7(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===55){setUser8(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===56){setUser9(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===57){setUser10(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===58){setUser1Date(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===59){setUser2Date(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===60){setUser3Date(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===61){setUser4Date(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===62){setUser5Date(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===63){setUser6Date(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===64){setUser7Date(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===65){setUser8Date(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===66){setUser9Date(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===67){setUser10Date(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===68){setTransfered(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===69){setConsumed(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===70){setFinished(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===71){setVersionCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===72){setConsumptionLocation(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===73){setLocationError(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===74){setLotSize(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===75){setYourReference(AccessData.IsDBNULL(value,''));}
        



    }    
    const HandlerRowInputChangeSelectInRow = (value, type , itemparams, item) => {
        if(parseInt(type)===91){
            //let t = item;
            if(itemparams){
                if(listOpenPickItem){
                    let list = listOpenPickItem;
                    setListOpenPickItem(list.map((item) =>
                        itemparams.RowID === item.RowID ? { ...item, LocationCode: value.toString() } : item       
                    ));
                }
            } 

        }
    }

    const OpenInfoDetail = (item, type) => {
        ResetValueColumn();
        setItemSelect(item);
        setTabview(type);
    }
    const [DataStatus, setDataStatus] = useState([]);
    const GetListDataInt = async () => {
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                FROM [DataIntLookup] d 
                WHERE d.[YourReference] = N'mfg'
                ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];`;
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                // let newdt = list.filter((item) => {
                //     return parseInt(item.Type) === 2;
                // }).map((item) => ({
                //     label: item.Description,
                //     value: parseInt(item.Code),
                //     item: item
                // }));
                // setDataType(newdt);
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
    const [listLocation, setListLocation] = useState([]);
    const [listWorkCenterF, setListWorkCenterF] = useState([]);
    const [listWorkCenter, setListWorkCenter] = useState([]);
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const WorkOrderEditOpen= async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (!itemSelect || rid < 1 || n === "") {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để điều chỉnh nhập thành phẩm.\r\n';
        }
        if (itemSelect.Status <2 || itemSelect.Status > 8) {
            check = 1;
            error += 'Trạng thái dữ liệu không thể điều chỉnh nhập thành phẩm.\r\n';
        } 
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {

            let strSQL = `SELECT a.*,(a.[Quantity] - a.[FinishedQuantity]) QtyToReceive2 FROM [ViewProductionOrderLine] a
            WHERE a.ProdOrderNo=N'${AccessData.IsDBNULL(n)}'  
            ORDER BY a.RowID`;
            //console.log(strSQL);
            let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
            if(h){
                let list = h.value[0]; 
                if(list){
                    setListOpenPickItem(list);
                    setFFPLocation("");
                    OpenModal(4,"Điều chỉnh nhập thành phẩm [#" + n +"]","","",itemSelect);
                }
            }
        }
        setLoading(false);

    }   
    const ApproveProductionFinshed = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (!itemSelect || rid < 1 || n === "") {
            check = 1;
            error += 'Bạn chưa chọn dữ để yêu cầu nhập thành phẩm.\r\n';
        }
        if (itemSelect.Status <2) {
            check = 1;
            error += 'Trạng thái dữ liệu không thể yêu cầu nhập thành phẩm.\r\n';
        } 
        // if (itemSelect.Finished > 0) {
        //     check = 1;
        //     error += 'Phiếu đã yêu cầu nhập thành phẩm, không thể yêu cầu tiếp.\r\n';
        // } 
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let sql = "";
            let lc = AccessData.IsDBNULL(ffPLocation,"");
            for(let i=0; i < listOpenPickItem.length;i++){                
                let r = listOpenPickItem[i];
                if(lc===""){lc=AccessData.IsDBNULL(itemSelect.LocationCode,"");}
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Line",
                    "[Remaining Quantity]="+AccessData.IsDBNULL(r.QtyToReceive2,0)+",[Location Code]=N'"+lc+"'"
                    , "[RowID]=" + AccessData.IsDBNULL(r.RowID)+" AND [Prod_ Order No_]=N'"+n+"'");
            }
            if (sql !== "") {
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Header",
                    "[Finished]=3,[Posting Date]='"+ffPPostingDate+"',[Location Code]=N'"+lc+"'" , "[RowID]=" +rid +" AND [No_]=N'"+n+"'");
                //console.log(sql);
                let pC = await AccessData.SetDatabase(idsql, pwsql,sql);
                if (pC.value[0].toString() === "success") {
                    ResetValueColumn();
                    setFFPLocation("");
                    CloseModal();
                    OpenNotic(0, "Success", "Bạn đã yêu cầu nhập thành phẩm " + n + " thành công!!!", 's', null);
                    //await GetListDef(PageF);
                    await ReloadDataSelected(n);
                } else {
                    console.log(pC.value[0].toString());
                    OpenNotic(0, "Error", "Lỗi không thể điều chỉnh số lượng xuất vật tư??? " + pC.value[0].toString(), 'e', null);
                }
            } 
        }
        setLoading(false);
    }




    // const [colI,setColI]=useState([]);
    useEffect(() => {
        (async () => {
            await GetListDef(1);
            await GetListDataInt();
            let OSc = "";
            if (props.data.tb[0].SourceCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].SourceCode.toString(), 0); }
            let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListSourceCode(l);
            }
            OSc = "";
            if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
            h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListRespon(l);
            }
            OSc = "";
            if (props.data.tb[0].SourceCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "a.[Source Code]", props.data.tb[0].SourceCode.toString(), 0); }
            h = await AccessData.GetListWorkCenter(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                if (l) {
                    setListWorkCenterF(l);
                }
            }
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            // let strI = "";
            // let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "", strI);
            // setColI(I);

        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return (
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
                        {/* {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                       <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Chỉnh sửa dữ liệu"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "bg-yellow-500 hover:bg-yellow-300", wh: "" }}
                                icon={<RiEdit2Line size={18} color='#fff' />} />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Xóa dữ liệu"} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "bg-red-700 hover:bg-red-600", wh: "" }}
                                icon={<IoIosTrash size={18} color='#fff' />} />
                        ) : (null)} */}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin' onClick={() => { OpenInfoDetail(itemSelect, "d"); }}>
                                <BsInfo size={20} color='#fff' />
                            </div>
                        ) : (null)}
                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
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
                            FixColumn={2}
                            ArrayColumn={{
                                Title: ['Số','Sản phẩm cuối','Lệnh sản xuất','Kho vật tư','Kho chuyền sx','Kho thành phẩm','Kho hàng lỗi','Ngày bắt đầu','Ngày kết thúc','Ghi chú','Cấp VT','Nhập TP','Tiêu hao VT','Hạn cuối','Khóa','Chi nhánh','TTPP','Tổ sản xuất','Ngày ghi sổ','Ngày chứng từ','Login ID','Trạng thái'],
                                Column: ['No','ItemNo','WorkOrderNo','TransferLocation','RMLocationCode','LocationCode','ScrapLocation','StartingDate','EndingDate','Description','Transfered','Finished','Consumed','DueDate','Blocked','SourceCode','ResponsibilityCenter','WorkCenterCode','PostingDate','DocumentDate','LoginID','StatusName'],
                                ColumnType: ['','','','','','','','d','d','','checkbox|1','checkbox|1','checkbox|1','d','checkbox|1','','','','d','d','',''],
                                ColumnClass: ['left-0 min-w-20 max-w-20','left-20','','','','','','','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100']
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
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />

                                    <div className="flex w-5 max-[599px]:w-0"></div>
                                    {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && parseInt(itemSelect.Transfered) === 0 && parseInt(itemSelect.Finished) === 0 && parseInt(itemSelect.Consumed) === 0 && parseInt(itemSelect.Blocked) === 0
                                        && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}}/>
                                    ) : (<></>)}
                                    {/* {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}}/>
                                    ) : (<></>)} */}    
                                </div>
                                {itemSelect ? (
                                    <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                        {/* {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Hủy(LSX)"} showTitle={"Hủy theo lệnh sản xuất"} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "hover:bg-red-200", titlestyle: "text-red-500 font-medium" }} />
                                        ) : (<></>)} */}
                                        
                                        {/* parseInt(itemSelect.Transfered) === 1  parseInt(itemSelect.Finished) === 1  parseInt(itemSelect.Consumed) === 1 parseInt(itemSelect.Blocked) === 1 */}
                                                

                                        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 && parseInt(itemSelect.Transfered) === 0 && parseInt(itemSelect.Finished) === 0 && parseInt(itemSelect.Consumed) === 0 && parseInt(itemSelect.Blocked) === 0
                                        && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{ bgstyle1: "hover:bg-gray-300", titlestyle: "text-gray-600 font-medium" }} />
                                        ) : (<></>)}
                                        {/* {itemSelect && parseInt(itemSelect.Status) === 0  && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Mở(LSX)"} showTitle={"Mở lại theo lệnh sản xuất"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)} */}
                                        {itemSelect && parseInt(itemSelect.Status) < 2 && parseInt(itemSelect.Transfered) === 0 && parseInt(itemSelect.Finished) === 0 && parseInt(itemSelect.Consumed) === 0 && parseInt(itemSelect.Blocked) === 0 
                                            && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Phê duyệt"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {/* {itemSelect && parseInt(itemSelect.Status) === 0  && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Duyệt(LSX)"} showTitle={"Duyệt theo lệnh sản xuất"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)} */}


                                        {itemSelect && parseInt(itemSelect.Status) > 1  && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Y.C CấpVT"} showTitle={"Yêu cầu cấp vật tư"} HandleButtonClick={WorkOrderPickupOpenItem} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {itemSelect && parseInt(itemSelect.Status) > 1  && parseInt(itemSelect.Transfered)===1 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Tiêu haoVT"} showTitle={"Xuất tiêu hao vật tư đã sản xuất"} HandleButtonClick={CopyPOHItemConsumption4VNP} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {itemSelect && parseInt(itemSelect.Status) > 1 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Y.C nhậpTP"} showTitle={"Yêu cầu nhập thành phẩm"} HandleButtonClick={WorkOrderEditOpen} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {/* {itemSelect && parseInt(itemSelect.Status) > 1  && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Y.C CấpVT"} showTitle={"Yêu cầu cấp vật tư"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}                                        
                                        {itemSelect && parseInt(itemSelect.Status) > 1  && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Đ.C nhậpTP"} showTitle={"Điều chỉnh số lượng nhập thành phẩm"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}                                        
                                        {itemSelect && parseInt(itemSelect.Status) > 1 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Xóa NVPS"} showTitle={"Xóa tất cả nghiệp vụ phát sinh"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)} */}
                                    </div>
                                ) : (<></>)}
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + itemSelect.No + "] "} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-1 border border-t-0 border-blue-200">
                                            <RowInput valueinput={itemSelect.ItemNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 22, kind: 'lable', id: 'RowI22', mode: '', 
                                                title: 'Sản phẩm cuối', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.WorkOrderNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 40, kind: 'lable', id: 'RowI40', mode: '', 
                                                title: 'Lệnh sản xuất', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.TransferLocation} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 27, kind: 'lable', id: 'RowI27', mode: '', 
                                                title: 'Kho vật tư', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.RMLocationCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 39, kind: 'lable', id: 'RowI39', mode: '', 
                                                title: 'Kho chuyền sx', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.LocationCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 20, kind: 'lable', id: 'RowI20', mode: '', 
                                                title: 'Kho thành phẩm', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ScrapLocation} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 41, kind: 'lable', id: 'RowI41', mode: '', 
                                                title: 'Kho hàng lỗi', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={moment(itemSelect.StartingDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 14, kind: 'lable', id: 'RowI14', mode: '', 
                                                title: 'Ngày bắt đầu', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={moment(itemSelect.EndingDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', 
                                                title: 'Ngày kết thúc', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Description} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 4, kind: 'textarea', id: 'RowI4', mode: '', 
                                                title: 'Ghi chú', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ExternalDocumentNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 5, kind: 'lable', id: 'RowI5', mode: '', 
                                                title: 'Chứng từ ngoại', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            {parseInt(itemSelect.Transfered) === 1 ?
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'checkboxed', id: 'RowI68', mode: '',
                                                    title: 'Cấp VT', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: '', cbcolor: ""
                                                }} />
                                                :
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI68', mode: '',
                                                    title: 'Cấp VT', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1'
                                                }} />
                                            }
                                            {parseInt(itemSelect.Finished) !==0 ?
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'checkboxed', id: 'RowI70', mode: '',
                                                    title: 'Nhập TP', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: '', cbcolor: ""
                                                }} />
                                                :
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI70', mode: '',
                                                    title: 'Nhập TP', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1'
                                                }} />
                                            }
                                            {parseInt(itemSelect.Consumed) === 1 ?
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'checkboxed', id: 'RowI69', mode: '',
                                                    title: 'Tiêu hao VT', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: '', cbcolor: ""
                                                }} />
                                                :
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI69', mode: '',
                                                    title: 'Tiêu hao VT', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1'
                                                }} />
                                            }
                                            <RowInput valueinput={moment(itemSelect.DueDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 17, kind: 'lable', id: 'RowI17', mode: '', 
                                                title: 'Hạn cuối', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            {parseInt(itemSelect.Blocked) === 1 ?
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'checkboxed', id: 'RowI19', mode: '',
                                                    title: 'Khóa', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: '', cbcolor: ""
                                                }} />
                                                :
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI19', mode: '',
                                                    title: 'Khóa', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1'
                                                }} />
                                            }
                                            <RowInput valueinput={itemSelect.SourceCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 32, kind: 'lable', id: 'RowI32', mode: '', 
                                                title: 'Chi nhánh', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ResponsibilityCenter} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 47, kind: 'lable', id: 'RowI47', mode: '', 
                                                title: 'TTPP', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.WorkCenterCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 33, kind: 'lable', id: 'RowI33', mode: '', 
                                                title: 'Tổ sản xuất', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 34, kind: 'lable', id: 'RowI34', mode: '', 
                                                title: 'Ngày ghi sổ', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 35, kind: 'lable', id: 'RowI35', mode: '', 
                                                title: 'Ngày chứng từ', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.LoginID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 21, kind: 'lable', id: 'RowI21', mode: '', 
                                                title: 'Login ID', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            {itemSelect ?
                                                <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{
                                                    readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb02", mode: "",
                                                    title: "Trạng thái", bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-1", titlestyle: "", bgstyle3: "divinputstyle1 px-1",
                                                    inputstyle: `text-[13px] mb-1 md:mb-0 font-medium block px-2 py-1 w-auto rounded-sm border-[#d6d6d6] border-b ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                        (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ? "BoxSt2" : ((parseInt(itemSelect.Status) === 3 ? "BoxSt3" :
                                                            ((parseInt(itemSelect.Status) === 4 ? "BoxSt4" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (parseInt(itemSelect.Status) < 2 ? "" : ("BoxSt2")))))))))))}`
                                                }} />:<></>}
                                                
                                            <>
                                                {/* <RowInput valueinput={itemSelect.RowID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 1, kind: 'int', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.No} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 3, kind: 'input', id: 'RowI3', mode: '', title: 'No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.SearchDescription} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 6, kind: 'input', id: 'RowI6', mode: '', title: 'Search Description', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Description2} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 7, kind: 'input', id: 'RowI7', mode: '', title: 'Description 2', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.CreationDate} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 8, kind: 'datetime', id: 'RowI8', mode: '', title: 'Creation Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.LastDateModified} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 9, kind: 'datetime', id: 'RowI9', mode: '', title: 'Last Date Modified', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.SourceType} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 10, kind: 'int', id: 'RowI10', mode: '', title: 'Source Type', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.SourceNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 11, kind: 'input', id: 'RowI11', mode: '', title: 'Source No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.RoutingNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 12, kind: 'input', id: 'RowI12', mode: '', title: 'Routing No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.StartingTime} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 13, kind: 'datetime', id: 'RowI13', mode: '', title: 'Starting Time', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.EndingTime} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 15, kind: 'datetime', id: 'RowI15', mode: '', title: 'Ending Time', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.FinishedDate} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 18, kind: 'datetime', id: 'RowI18', mode: '', title: 'Finished Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.LowLevelCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 23, kind: 'int', id: 'RowI23', mode: '', title: 'Low-Level Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Quantity} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 24, kind: 'decimal', id: 'RowI24', mode: '', title: 'Quantity', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.UnitCost} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 25, kind: 'decimal', id: 'RowI25', mode: '', title: 'Unit Cost', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.CostAmount} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 26, kind: 'decimal', id: 'RowI26', mode: '', title: 'Cost Amount', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.PlannedOrderNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 28, kind: 'input', id: 'RowI28', mode: '', title: 'Planned Order No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.SimulatedOrderNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 29, kind: 'input', id: 'RowI29', mode: '', title: 'Simulated Order No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.StartingDateTime} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 30, kind: 'decimal', id: 'RowI30', mode: '', title: 'Starting Date-Time', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.EndingDateTime} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 31, kind: 'decimal', id: 'RowI31', mode: '', title: 'Ending Date-Time', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.CurrencyCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 36, kind: 'input', id: 'RowI36', mode: '', title: 'Currency Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.CurrencyFactor} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 37, kind: 'decimal', id: 'RowI37', mode: '', title: 'Currency Factor', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ReasonCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 38, kind: 'input', id: 'RowI38', mode: '', title: 'Reason Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.Batch} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 42, kind: 'int', id: 'RowI42', mode: '', title: 'Batch', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.PRLocationCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 43, kind: 'input', id: 'RowI43', mode: '', title: 'PR Location Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.DFLocationCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 44, kind: 'input', id: 'RowI44', mode: '', title: 'DF Location Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.WorkShiftCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 45, kind: 'input', id: 'RowI45', mode: '', title: 'Work Shift Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.OrderStatus} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 46, kind: 'int', id: 'RowI46', mode: '', title: 'Order Status', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User1} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 48, kind: 'input', id: 'RowI48', mode: '', title: 'User1', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User2} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 49, kind: 'input', id: 'RowI49', mode: '', title: 'User2', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User3} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 50, kind: 'input', id: 'RowI50', mode: '', title: 'User3', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User4} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 51, kind: 'input', id: 'RowI51', mode: '', title: 'User4', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User5} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 52, kind: 'input', id: 'RowI52', mode: '', title: 'User5', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User6} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 53, kind: 'input', id: 'RowI53', mode: '', title: 'User6', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User7} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 54, kind: 'input', id: 'RowI54', mode: '', title: 'User7', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User8} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 55, kind: 'input', id: 'RowI55', mode: '', title: 'User8', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User9} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 56, kind: 'input', id: 'RowI56', mode: '', title: 'User9', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User10} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 57, kind: 'input', id: 'RowI57', mode: '', title: 'User10', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User1Date} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 58, kind: 'datetime', id: 'RowI58', mode: '', title: 'User1 Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User2Date} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 59, kind: 'datetime', id: 'RowI59', mode: '', title: 'User2 Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User3Date} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 60, kind: 'datetime', id: 'RowI60', mode: '', title: 'User3 Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User4Date} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 61, kind: 'datetime', id: 'RowI61', mode: '', title: 'User4 Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User5Date} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 62, kind: 'datetime', id: 'RowI62', mode: '', title: 'User5 Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User6Date} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 63, kind: 'datetime', id: 'RowI63', mode: '', title: 'User6 Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User7Date} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 64, kind: 'datetime', id: 'RowI64', mode: '', title: 'User7 Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User8Date} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 65, kind: 'datetime', id: 'RowI65', mode: '', title: 'User8 Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User9Date} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 66, kind: 'datetime', id: 'RowI66', mode: '', title: 'User9 Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.User10Date} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 67, kind: 'datetime', id: 'RowI67', mode: '', title: 'User10 Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.VersionCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 71, kind: 'input', id: 'RowI71', mode: '', title: 'Version Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ConsumptionLocation} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 72, kind: 'varchar', id: 'RowI72', mode: '', title: 'Consumption Location', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.LocationError} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 73, kind: 'input', id: 'RowI73', mode: '', title: 'Location Error', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.LotSize} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 74, kind: 'decimal', id: 'RowI74', mode: '', title: 'Lot Size', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.YourReference} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 75, kind: 'input', id: 'RowI75', mode: '', title: 'Your Reference', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} /> */}
                                            </>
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
                                            <ProductionOrderLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    } />
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Danh sách vật tư"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <MFGProductionOrderComponentPO type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} headerOpen={itemSelect.Open} />
                                        </div>
                                    } />
                            ) : (<></>)}
                        </div>
                        {/* <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Routing"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <MFGProductionOrderRoutingLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} headerOpen={itemSelect.Open} />
                                        </div>
                                    } />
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
                <Loading />
            ) : (null)}
        </div>
    );
}

