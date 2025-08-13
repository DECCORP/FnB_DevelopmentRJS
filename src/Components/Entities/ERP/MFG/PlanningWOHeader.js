import React, {useEffect, useState} from 'react';
import {BsSearch,BsArrowClockwise,BsInfo} from "react-icons/bs";
// import {FaPlus} from "react-icons/fa6";
// import {MdClose} from "react-icons/md";
// import {RiEdit2Line} from "react-icons/ri";
import { IoPaperPlaneOutline } from "react-icons/io5";
import {TfiFilter} from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoMdCheckbox  } from "react-icons/io";//IoIosTrash
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import TabContent from '../../../Views/TabContent/TabContent';
import PlanningWOLine from './PlanningWOLine';
import MFGProductionOrderComponent from './MFGProductionOrderComponent';
import MFGProductionOrderRoutingLine from './MFGProductionOrderRoutingLine';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';




export default function PlanningWOHeader(props) {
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
            // (async () => {
            //     //await GetListStandardTask("");
            // })();
        }else if(type===2 || type===22 || type === "d"){
            if(item){
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                //setStatusName(AccessData.IsDBNULL(item.StatusName, 0));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                //setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
                setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD'));
                setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD'));
                //setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                //setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));


// setSearchDescription(AccessData.IsDBNULL(item.SearchDescription,''));
// setDescription2(AccessData.IsDBNULL(item.Description2,''));
// setCreationDate(moment(item.CreationDate).format('yyyy-MM-DD HH:mm'));
// setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
// setSourceType(AccessData.IsDBNULL(item.SourceType,0));
// setSourceNo(AccessData.IsDBNULL(item.SourceNo,''));
// setRoutingNo(AccessData.IsDBNULL(item.RoutingNo,''));
// setStartingTime(moment(item.StartingTime).format('yyyy-MM-DD HH:mm'));
// setEndingTime(moment(item.EndingTime).format('yyyy-MM-DD HH:mm'));
// setDueDate(moment(item.DueDate).format('yyyy-MM-DD HH:mm'));
// setFinishedDate(moment(item.FinishedDate).format('yyyy-MM-DD HH:mm'));
// setBlocked(AccessData.IsDBNULL(item.Blocked,0));
// setLocationCode(AccessData.IsDBNULL(item.LocationCode,''));
// setLoginID(AccessData.IsDBNULL(item.LoginID,''));
// setLowLevelCode(AccessData.IsDBNULL(item.LowLevelCode,0));
// setQuantity(AccessData.IsDBNULL(item.Quantity,0));
// setUnitCost(AccessData.IsDBNULL(item.UnitCost,0));
// setCostAmount(AccessData.IsDBNULL(item.CostAmount,0));
// setRMLocationCode(AccessData.IsDBNULL(item.RMLocationCode,''));
// setPlannedOrderNo(AccessData.IsDBNULL(item.PlannedOrderNo,''));
// setItemNo(AccessData.IsDBNULL(item.ItemNo,''));
// setSimulatedOrderNo(AccessData.IsDBNULL(item.SimulatedOrderNo,''));
// setStartingDateTime(AccessData.IsDBNULL(item.StartingDateTime,0));
// setEndingDateTime(AccessData.IsDBNULL(item.EndingDateTime,0));
// setWorkCenterCode(AccessData.IsDBNULL(item.WorkCenterCode,''));
// setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD HH:mm'));
// setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD HH:mm'));
// setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode,''));
// setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor,0));
// setReasonCode(AccessData.IsDBNULL(item.ReasonCode,''));
// setTransferLocation(AccessData.IsDBNULL(item.TransferLocation,''));
// setScrapLocation(AccessData.IsDBNULL(item.ScrapLocation,''));
// setBatch(AccessData.IsDBNULL(item.Batch,0));
// setPRLocationCode(AccessData.IsDBNULL(item.PRLocationCode,''));
// setDFLocationCode(AccessData.IsDBNULL(item.DFLocationCode,''));
// setWorkShiftCode(AccessData.IsDBNULL(item.WorkShiftCode,''));
// setOrderStatus(AccessData.IsDBNULL(item.OrderStatus,0));
// setConsumptionLocation(AccessData.IsDBNULL(item.ConsumptionLocation,''));
// setFirmPlannedOrderNo(AccessData.IsDBNULL(item.FirmPlannedOrderNo,''));
// setReplanRefStatus(AccessData.IsDBNULL(item.ReplanRefStatus,0));
// setInterval(AccessData.IsDBNULL(item.Interval,0));
// setWorkOrderNo(AccessData.IsDBNULL(item.WorkOrderNo,''));
// setSuggestedPlace(AccessData.IsDBNULL(item.SuggestedPlace,0));
// setSystemDate(moment(item.SystemDate).format('yyyy-MM-DD'));
// setMaterialLocationCode(AccessData.IsDBNULL(item.MaterialLocationCode,''));
// setProductLocationCode(AccessData.IsDBNULL(item.ProductLocationCode,''));
// setSalesLocationCode(AccessData.IsDBNULL(item.SalesLocationCode,''));
// setDecidenumber(AccessData.IsDBNULL(item.Decidenumber,''));
// setProductionDepartment(AccessData.IsDBNULL(item.ProductionDepartment,''));
// setOriginalSuggestPlanNo(AccessData.IsDBNULL(item.OriginalSuggestPlanNo,''));
// setJobNo(AccessData.IsDBNULL(item.JobNo,''));
// setSalesOrderNo(AccessData.IsDBNULL(item.SalesOrderNo,''));
// setOrderDate(moment(item.OrderDate).format('yyyy-MM-DD HH:mm'));


                (async () => {
                    //await GetListStandardTask(AccessData.IsDBNULL(item.Code, ''));
                })();
            }
        }else if (type===3){
            ResetValueColumn();
            setListCreateWO([]);
            (async () => {
                let strI = "[No_],[Finished Date],[Starting Date],[Source Type],[External Document No_],[Sales Order No_],[Login ID],[User10],[Your Reference],[Ending Date],[Due Date],[Location Code],[RM Location Code],[Planned Order No_],[Description],[Source Code],[Responsibility Center],[Quantity],[Unit Cost],[Cost Amount],[Low-Level Code],[Item No_]";
                let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Work Order Header", strI);
                setColPWH(I);
                strI = "[Prod_ Order No_],[Line No_],[Item No_],[Variant Code],[Location Code],[Quantity],[Finished Quantity],[Remaining Quantity],[Scrap %],[Due Date],[Starting Date],[Ending Date],[Production BOM No_],[Routing No_],[Unit Cost],[Cost Amount],[Unit of Measure Code],[Production BOM Version Code],[BOR Version Code],[Qty_ per Unit of Measure],[Des 1],[Des 2],[Des 3]";
                I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Work Order Line", strI);
                setColPWL(I);
                await GetListItem();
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
                            <RowInput valueinput={StartingDate} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'date', id: 'RowI14', mode: '',
                                title: 'Ngày bắt đầu', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={EndingDate} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'date', id: 'RowI16', mode: '',
                                title: 'Ngày kết thúc', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Description} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: 'textarea', id: 'RowI4', mode: '',
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>

                            <>
                                                    {/* <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'int', id: 'RowI2', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'input', id: 'RowI3', mode: '', title: 'No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ExternalDocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'input', id: 'RowI5', mode: '', title: 'External Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SearchDescription} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'input', id: 'RowI6', mode: '', title: 'Search Description', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Description2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'input', id: 'RowI7', mode: '', title: 'Description 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CreationDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'datetime', id: 'RowI8', mode: '', title: 'Creation Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LastDateModified} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'datetime', id: 'RowI9', mode: '', title: 'Last Date Modified', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SourceType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'int', id: 'RowI10', mode: '', title: 'Source Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SourceNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'input', id: 'RowI11', mode: '', title: 'Source No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RoutingNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'input', id: 'RowI12', mode: '', title: 'Routing No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StartingTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'datetime', id: 'RowI13', mode: '', title: 'Starting Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DueDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'datetime', id: 'RowI17', mode: '', title: 'Due Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={FinishedDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, kind: 'datetime', id: 'RowI18', mode: '', title: 'Finished Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Blocked} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'int', id: 'RowI19', mode: '', title: 'Blocked', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'input', id: 'RowI20', mode: '', title: 'Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 21, kind: 'input', id: 'RowI21', mode: '', title: 'Login ID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LowLevelCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22, kind: 'int', id: 'RowI22', mode: '', title: 'Low-Level Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Quantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'decimal', id: 'RowI23', mode: '', title: 'Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={UnitCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'decimal', id: 'RowI24', mode: '', title: 'Unit Cost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CostAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'decimal', id: 'RowI25', mode: '', title: 'Cost Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RMLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'input', id: 'RowI26', mode: '', title: 'RM Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PlannedOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 27, kind: 'input', id: 'RowI27', mode: '', title: 'Planned Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ItemNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'input', id: 'RowI28', mode: '', title: 'Item No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SimulatedOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29, kind: 'input', id: 'RowI29', mode: '', title: 'Simulated Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StartingDateTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'decimal', id: 'RowI30', mode: '', title: 'Starting Date-Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={EndingDateTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'decimal', id: 'RowI31', mode: '', title: 'Ending Date-Time', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SourceCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'input', id: 'RowI32', mode: '', title: 'Source Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={WorkCenterCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 33, kind: 'input', id: 'RowI33', mode: '', title: 'Work Center Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PostingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 34, kind: 'datetime', id: 'RowI34', mode: '', title: 'Posting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DocumentDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 35, kind: 'datetime', id: 'RowI35', mode: '', title: 'Document Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CurrencyCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 36, kind: 'input', id: 'RowI36', mode: '', title: 'Currency Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CurrencyFactor} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 37, kind: 'decimal', id: 'RowI37', mode: '', title: 'Currency Factor', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ReasonCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 38, kind: 'input', id: 'RowI38', mode: '', title: 'Reason Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={TransferLocation} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 39, kind: 'varchar', id: 'RowI39', mode: '', title: 'Transfer Location', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ScrapLocation} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 40, kind: 'input', id: 'RowI40', mode: '', title: 'Scrap Location', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Batch} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 41, kind: 'int', id: 'RowI41', mode: '', title: 'Batch', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={PRLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 42, kind: 'input', id: 'RowI42', mode: '', title: 'PR Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DFLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 43, kind: 'input', id: 'RowI43', mode: '', title: 'DF Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={WorkShiftCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 44, kind: 'input', id: 'RowI44', mode: '', title: 'Work Shift Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={OrderStatus} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 45, kind: 'int', id: 'RowI45', mode: '', title: 'Order Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ResponsibilityCenter} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 46, kind: 'input', id: 'RowI46', mode: '', title: 'Responsibility Center', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ConsumptionLocation} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 47, kind: 'varchar', id: 'RowI47', mode: '', title: 'Consumption Location', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={FirmPlannedOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 48, kind: 'input', id: 'RowI48', mode: '', title: 'Firm Planned Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ReplanRefStatus} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 49, kind: 'int', id: 'RowI49', mode: '', title: 'Replan Ref_ Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Interval} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 50, kind: 'int', id: 'RowI50', mode: '', title: 'Interval', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={WorkOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 51, kind: 'input', id: 'RowI51', mode: '', title: 'Work Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SuggestedPlace} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 52, kind: 'int', id: 'RowI52', mode: '', title: 'Suggested Place', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SystemDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 53, kind: 'date', id: 'RowI53', mode: '', title: 'System Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={MaterialLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 54, kind: 'input', id: 'RowI54', mode: '', title: 'Material Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ProductLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 55, kind: 'input', id: 'RowI55', mode: '', title: 'Product Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SalesLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 56, kind: 'input', id: 'RowI56', mode: '', title: 'Sales Location Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Decidenumber} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 57, kind: 'input', id: 'RowI57', mode: '', title: 'Decide number', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ProductionDepartment} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 58, kind: 'input', id: 'RowI58', mode: '', title: 'Production Department', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={OriginalSuggestPlanNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 59, kind: 'input', id: 'RowI59', mode: '', title: 'Original Suggest Plan No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={JobNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 60, kind: 'input', id: 'RowI60', mode: '', title: 'Job No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SalesOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 61, kind: 'input', id: 'RowI61', mode: '', title: 'Sales Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                                    <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={OrderDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 62, kind: 'datetime', id: 'RowI62', mode: '', title: 'Order Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div> */}
                            </>

                    </div>
                    <div className="footerModal">
                        {/* {parseInt(RowID) < 1 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                           */}
                        {parseInt(RowID) > 0 &&  typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)} 
                    </div>
                </div>
            );
        } else if(typeModal===3){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
                                <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
                                    <RowInput valueinput={ffDocno} List={null} type={0} params={{readOnly: false, allowClear: true, type: 996, kind: 'input', id: 'P6', mode: '',showSearch:true,
                                        title: 'Số kế hoạch', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                <div className='flex ml-2 mt-[2px] mb-2 max-[700px]:mb-1 w-1/6 max-[500px]:w-full'>
                                    <Button type={0} {...props} item={null} hide={false} title={"Lấy dữ liệu"} HandleButtonClick={GetListCreateWO} params={{ bgstyle1: "bg-blue-800 hover:bg-blue-700", wh: "" }}
                                        icon={<BsArrowClockwise size={18} color='#fff' />} />
                                </div>
                            </div>
                            <div className="flex flex-row flex-wrap w-full h-[1px] bg-gray-200"></div>
                            <div className="flex flex-row flex-wrap w-full">
                                {ListCreateWO.length < 1 ? 
                                    <div className="flex flex-row flex-wrap h-20 w-full items-center justify-center">
                                        <label className='text-sm text-gray-500 font-semibold'>No record</label>
                                    </div>
                                :
                                    <div className="h-[400px] w-full overflow-auto my-1">
                                        <table className="table-auto w-full">
                                            <thead className="sticky top-0">
                                                <tr>
                                                    <th className='whitespace-nowrap'>{'Tạo'}</th>
                                                    <th className='whitespace-nowrap'>{'Số kế hoạch'}</th>
                                                    <th className='whitespace-nowrap'>{'Sản phẩm'}</th>
                                                    <th className='whitespace-nowrap'>{'ĐVT'}</th>
                                                    <th className='whitespace-nowrap'>{'Ngày bắt đầu'}</th>
                                                    <th className='whitespace-nowrap'>{'Ngày kết thúc'}</th>
                                                    <th className='whitespace-nowrap'>{'Slg tạo LSX'}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                            {ListCreateWO && ListCreateWO.map((item,i) => {
                                                    let cs = "";
                                                    let Sign = parseFloat(AccessData.IsDBNULL(item.Sign,0));
                                                    if(Sign > 0 ){
                                                        cs = "bg-green-200";
                                                    }
                                                    return(
                                                        <tr className={`${cs}`} key={i}>                       
                                                            <td className='whitespace-nowrap w-16 max-w-16 text-center'>{Sign === 1 ? <IoMdCheckbox className="m-auto cursor-pointer text-[#1c00d4]" size={20} color='#1c00d4' onClick={()=>{CheckRowCreateWO(item,0);}}/> : <MdOutlineCheckBoxOutlineBlank className="m-auto cursor-pointer text-[#1c00d4]" size={20} onClick={()=>{CheckRowCreateWO(item,1);}}/>}</td>                     
                                                            <td className='whitespace-nowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.ProdOrderNo,"")}</td>
                                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.ItemNo,"") +" "+ AccessData.IsDBNULL(item.ItemName,"")}</td>
                                                            <td className='whitespace-nowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.UOMName,"")}</td>
                                                            <td className='whitespace-nowrap w-36 max-w-36 bg-yellow-50'>
                                                                <div className='flex items-center w-full'>
                                                                    <input className={`appearance-none w-full py-1 px-1 font-bold outline-0 text-xs text-red-600 bg-transparent`}
                                                                        type="date" value={moment(item.HStartingDate).format('yyyy-MM-DD')} readOnly />
                                                                </div>
                                                            </td>
                                                            <td className='whitespace-nowrap w-36 max-w-36 bg-yellow-50'>
                                                                <div className='flex items-center w-full'>
                                                                    <input className={`appearance-none w-full py-1 px-1 font-bold outline-0 text-xs text-red-600 bg-transparent`}
                                                                        type="date" value={moment(item.HEndingDate).format('yyyy-MM-DD')} readOnly />
                                                                </div>
                                                            </td>
                                                            <td className='whitespace-nowrap w-36 max-w-36 text-right font-bold bg-yellow-100 text-red-600'>{AccessData.FormatCurrency(item.RemainingQuantity,2,",")}</td>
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
                        {ListCreateWO.length >0 && typeModal === 3 ? (
                            <button className="flex bg-blue-700 text-white hover:bg-blue-500 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { CreateWO(); }, 500)}>
                                Tạo lệnh sx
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
                        {/* <RowInput valueinput={ffSourceType} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 505, kind: "select", id: "FFRowInput505", mode: "",
                            title: "Loại đơn hàng", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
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
    // const [ffSourceType, setFFSourceType] = useState('');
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
    // const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const ResetValueColumn = () => { 
        if (Tabview === "g") {
            setRowID(0);
            setStatus(0);
            //setStatusName('');
            setNo('');
            setDescription('');
            //setExternalDocumentNo('');
            setStartingDate(moment(new Date()).format('yyyy-MM-01'));
            setEndingDate(moment().endOf('month').format('yyyy-MM-DD'));
            //setSourceCode('');
            //setResponsibilityCenter('');

            // setSearchDescription('');
            // setDescription2('');
            // setCreationDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setSourceType(0);
            // setSourceNo('');
            // setRoutingNo('');
            // setStartingTime(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setEndingTime(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setDueDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setFinishedDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setBlocked(0);
            // setLocationCode('');
            // setLoginID('');
            // setLowLevelCode(0);
            // setQuantity(0);
            // setUnitCost(0);
            // setCostAmount(0);
            // setRMLocationCode('');
            // setPlannedOrderNo('');
            // setItemNo('');
            // setSimulatedOrderNo('');
            // setStartingDateTime(0);
            // setEndingDateTime(0);
            // setWorkCenterCode('');
            // setPostingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setDocumentDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setCurrencyCode('');
            // setCurrencyFactor(0);
            // setReasonCode('');
            // setTransferLocation('');
            // setScrapLocation('');
            // setBatch(0);
            // setPRLocationCode('');
            // setDFLocationCode('');
            // setWorkShiftCode('');
            // setOrderStatus(0);
            // setConsumptionLocation('');
            // setFirmPlannedOrderNo('');
            // setReplanRefStatus(0);
            // setInterval(0);
            // setWorkOrderNo('');
            // setSuggestedPlace(0);
            // setSystemDate(moment(new Date()).format('yyyy-MM-DD'));
            // setMaterialLocationCode('');
            // setProductLocationCode('');
            // setSalesLocationCode('');
            // setDecidenumber('');
            // setProductionDepartment('');
            // setOriginalSuggestPlanNo('');
            // setJobNo('');
            // setSalesOrderNo('');
            // setOrderDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));

            setffFromDate2(moment(new Date()).format('yyyy-MM-01'));
            setffToDate2(moment().endOf('month').format('yyyy-MM-DD'));
            setFFSourceCode2(props.data.tb[0].SourceCode);
            setFFRespon2(props.data.tb[0].ResponsibilityCenter);
            setFFItem('');
            setFFDocno('');
            setItemSelect(null);
        }
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT 
            a.[RowID],
            a.[No_] No,
            a.[Sales Order No_] AS SalesOrderNo,
            a.[Original Suggest Plan No_] AS OriginalSuggestPlanNo,
            a.[Starting Date] AS StartingDate,
            a.[Ending Date] AS EndingDate,
            a.[Description],
            a.[Posting Date] AS PostingDate,
            a.[Responsibility Center] AS ResponsibilityCenter,
            a.[Source Code] AS SourceCode,
            a.[Login ID] AS LoginID,
            a.[Creation Date] AS CreationDate,
            a.[Last Date Modified] AS LastDateModified,
            a.[Search Description] AS SearchDescription,
            a.[Description 2] AS Description2,
            a.[Source Type] AS SourceType,
            a.[Source No_] AS SourceNo,
            a.[Routing No_] AS RoutingNo,
            a.[Starting Time] AS StartingTime,
            a.[Ending Time] AS EndingTime,
            a.[Due Date] AS DueDate,
            a.[Finished Date] AS FinishedDate,
            a.[Blocked],
            a.[Location Code] AS LocationCode,
            a.[Low-Level Code] AS LowLevelCode,
            a.[Quantity],
            a.[Unit Cost] AS UnitCost,
            a.[Cost Amount] AS CostAmount,
            a.[RM Location Code] AS RMLocationCode,
            a.[Planned Order No_] AS PlannedOrderNo,
            a.[Item No_] AS ItemNo,
            a.[Simulated Order No_] AS SimulatedOrderNo,
            a.[Starting Date-Time] AS StartingDateTime,
            a.[Ending Date-Time] AS EndingDateTime,
            a.[Work Center Code] AS WorkCenterCode,
            a.[Document Date] AS DocumentDate,
            a.[Currency Code] AS CurrencyCode,
            a.[Currency Factor] AS CurrencyFactor,
            a.[Reason Code] AS ReasonCode,
            a.[Transfer Location] AS TransferLocation,
            a.[Scrap Location] AS ScrapLocation,
            a.[Batch],
            a.[PR Location Code] AS PRLocationCode,
            a.[DF Location Code] AS DFLocationCode,
            a.[Work Shift Code] AS WorkShiftCode,
            a.[Order Status] AS OrderStatus,
            a.[Consumption Location] AS ConsumptionLocation,
            a.[Firm Planned Order No_] AS FirmPlannedOrderNo,
            a.[Replan Ref_ Status] AS ReplanRefStatus,
            a.[Interval],
            a.Status,
            a.[Work Order No_] AS WorkOrderNo,
            a.[Suggested Place] AS SuggestedPlace,
            a.[System Date] AS SystemDate,
            a.[Material Location Code] AS MaterialLocationCode,
            a.[Product Location Code] AS ProductLocationCode,
            a.[Sales Location Code] AS SalesLocationCode,
            a.[Decide number] AS Decidenumber,
            a.[Production Department] AS ProductionDepartment,
            a.[Job No_] AS JobNo,
            a.[Order Date] AS OrderDate,
            s.[Description] AS StatusName
        FROM [Planning WO Header] a 
        LEFT JOIN [DataIntLookup] s ON a.[Status] = s.[Code] AND s.[YourReference] = 'mfgpl' AND s.[Type] = 0
        WHERE a.[Starting Date] BETWEEN '${moment(ffFromDate).format("yyyy-MM-DD 0:0:0")}' AND '${moment(ffToDate).format("yyyy-MM-DD 23:59:59")}'
        ${ffStatus!==""?` AND a.Status= ${parseInt(ffStatus)}`:`AND (a.Status!=104)`}
        ${ffSourceCode.toString().length > 0?`${AccessData.CheckRangeLike(" AND ", "a.[Source Code]", ffSourceCode.toString(), 0)}`:``}
        ${ffRespon.toString().length > 0?`${AccessData.CheckRangeLike(" AND ", "a.[Responsibility Center]", ffRespon.toString(), 0)}`:``}
        ORDER BY a.[Starting Date],a.[Ending Date],a.No_ `;

        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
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
    // const AddNewRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let n = AccessData.IsDBNULL("","");
    //     let na  = AccessData.IsDBNULL("","");
    //     if(n === ''){
    //         check = 1;
    //         error += 'Bạn chưa nhập mã!!! ';
    //     } 
    //     else {
    //         const newData = listDef.filter((item) => {
    //             return item.Code.toString().trim().toLowerCase()===n.trim().toLowerCase();
    //         });
    //         if(newData.length >0){
    //             if(newData[0].RowID > 0){                    
    //                 check = 1;
    //                 error += 'Mã '+ n +' đã tồn tại!!!\r\n';
    //             }
    //         }
    //     }
    //     if(na === ""){
    //         check = 1;
    //         error += 'Bạn chưa nhập diễn giải!!!\r\n';
    //     } 
    //     else{
    //         const newData = listDef.filter((item) => {
    //             return item.Description.toString().trim().toLowerCase()===na.trim().toLowerCase();
    //         });
    //         if(newData.length >0){
    //             if(newData[0].RowID > 0){                    
    //                 check = 1;
    //                 error += 'Diễn giải '+ na +' đã tồn tại!!!\r\n';
    //             }
    //         }
    //     }     
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = colI.value[0];
            
    //         let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             OpenNotic(0,"Success", "Bạn đã thêm mới "+n.toString() +" - "+na.toString()+" thành công!!!\r\n", 's', null);
    //             ResetValueColumn();
    //             await GetListDef(PageF);
    //         }else{
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0,"Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }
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
        if(parseInt(Description.length)>100){
            check = 1;
            error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
        }          
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{   
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Planning WO Header",
                "[Starting Date]='"+moment(StartingDate).format('yyyy-MM-DD HH:mm')+"'"+",[Ending Date]='"+moment(EndingDate).format('yyyy-MM-DD HH:mm')+"'"+
                ",[Description]=N'"+AccessData.IsDBNULL(Description,'')+"'"
                ," [RowID]=" +rid +" AND [No_]=N'"+n+"'");  
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                //OpenNotic(0,"Success", "Bạn đã cập nhật "+ n +" thành công!!!\r\n", 's', null);
                //await GetListDef(PageF);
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
        if(Status > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể xóa???\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Planning WO Header","[Status]=104,[Last Date Modified]=GETDATE() "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Planning WO Line","[Status]=104","[Prod_ Order No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                CloseModal();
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
        let strSQL = `SELECT 
            a.[RowID],
            a.[No_] No,
            a.[Sales Order No_] AS SalesOrderNo,
            a.[Original Suggest Plan No_] AS OriginalSuggestPlanNo,
            a.[Starting Date] AS StartingDate,
            a.[Ending Date] AS EndingDate,
            a.[Description],
            a.[Posting Date] AS PostingDate,
            a.[Responsibility Center] AS ResponsibilityCenter,
            a.[Source Code] AS SourceCode,
            a.[Login ID] AS LoginID,
            a.[Creation Date] AS CreationDate,
            a.[Last Date Modified] AS LastDateModified,
            a.[Search Description] AS SearchDescription,
            a.[Description 2] AS Description2,
            a.[Source Type] AS SourceType,
            a.[Source No_] AS SourceNo,
            a.[Routing No_] AS RoutingNo,
            a.[Starting Time] AS StartingTime,
            a.[Ending Time] AS EndingTime,
            a.[Due Date] AS DueDate,
            a.[Finished Date] AS FinishedDate,
            a.[Blocked],
            a.[Location Code] AS LocationCode,
            a.[Low-Level Code] AS LowLevelCode,
            a.[Quantity],
            a.[Unit Cost] AS UnitCost,
            a.[Cost Amount] AS CostAmount,
            a.[RM Location Code] AS RMLocationCode,
            a.[Planned Order No_] AS PlannedOrderNo,
            a.[Item No_] AS ItemNo,
            a.[Simulated Order No_] AS SimulatedOrderNo,
            a.[Starting Date-Time] AS StartingDateTime,
            a.[Ending Date-Time] AS EndingDateTime,
            a.[Work Center Code] AS WorkCenterCode,
            a.[Document Date] AS DocumentDate,
            a.[Currency Code] AS CurrencyCode,
            a.[Currency Factor] AS CurrencyFactor,
            a.[Reason Code] AS ReasonCode,
            a.[Transfer Location] AS TransferLocation,
            a.[Scrap Location] AS ScrapLocation,
            a.[Batch],
            a.[PR Location Code] AS PRLocationCode,
            a.[DF Location Code] AS DFLocationCode,
            a.[Work Shift Code] AS WorkShiftCode,
            a.[Order Status] AS OrderStatus,
            a.[Consumption Location] AS ConsumptionLocation,
            a.[Firm Planned Order No_] AS FirmPlannedOrderNo,
            a.[Replan Ref_ Status] AS ReplanRefStatus,
            a.[Interval],
            a.Status,
            a.[Work Order No_] AS WorkOrderNo,
            a.[Suggested Place] AS SuggestedPlace,
            a.[System Date] AS SystemDate,
            a.[Material Location Code] AS MaterialLocationCode,
            a.[Product Location Code] AS ProductLocationCode,
            a.[Sales Location Code] AS SalesLocationCode,
            a.[Decide number] AS Decidenumber,
            a.[Production Department] AS ProductionDepartment,
            a.[Job No_] AS JobNo,
            a.[Order Date] AS OrderDate,
            s.[Description] AS StatusName
        FROM [Planning WO Header] a 
        LEFT JOIN [DataIntLookup] s ON a.[Status] = s.[Code] AND s.[YourReference] = 'mfgpl' AND s.[Type] = 0
        WHERE a.[No_] =N'${docno}'`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];
            if (list) {             
                let item = list[0]; 
                setItemSelect(item);
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                //setStatusName(AccessData.IsDBNULL(item.StatusName, 0));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                //setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
                setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD'));
                setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD'));
                //setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                //setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));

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
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Planning WO Header","[Status]=1,[Last Date Modified]=GETDATE() "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Planning WO Line","[Status]=1","[Prod_ Order No_]=N'"+n+"';");
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Production Order Component"," [Prod_ Order No_]=N'"+n+"';");
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Production Order Routing Line"," [Prod_ Order No_]=N'"+n+"';");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã mở lại "+ n +" thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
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
            let strSQL = `SELECT a.[Item No_] ItemNo,a.[Production BOM No_] [ProductionBOMNo],a.[Production BOM Version Code] [ProductionBOMVersionCode],b.[Status] [BOMStatus],b.[Blocked] [BOMBlocked],a.[Starting Date] AS StartingDate,a.[Ending Date] AS EndingDate, 
                FROM [Planning WO Line] a LEFT JOIN [Production BOM Header] b ON a.[Production BOM No_]=b.[No_] AND a.[Production BOM Version Code]=b.[Version] 
                WHERE a.[Prod_ Order No_]=N'${n}' 
                ORDER BY a.RowID;`;   
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let list = h.value[0];
                if (list) {
                    let hsd = moment(itemSelect.StartingDate).format('yyyy-MM-DD');
                    let hed = moment(itemSelect.EndingDate).format('yyyy-MM-DD');
                    for(let i=0;i<list.length;i++){
                        let lsd = moment(list[i].StartingDate).format('yyyy-MM-DD');
                        //let led = moment(list[i].EndingDate).format('yyyy-MM-DD');
                        if(lsd < hsd || lsd > hed){
                            check = 1;
                            error += 'Thời gian bắt đầu sản xuất của '+AccessData.IsDBNULL(list[i].ItemNo,"")+' không nằm trong thời gian kế hoạch.\r\n';
                        }
                        if(AccessData.IsDBNULL(list[i].ProductionBOMNo,"")==="" || AccessData.IsDBNULL(list[i].ProductionBOMVersionCode,0) < 1){
                            check = 1;
                            error += 'Mã ' +AccessData.IsDBNULL(list[i].ItemNo,"")+ ' chưa chọn mã BOM hoặc phiên bản BOM\r\n';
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
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            // let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Planning WO Header","[Status]=2,[Last Date Modified]=GETDATE() "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            // sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Planning WO Line","[Status]=2","[Prod_ Order No_]=N'"+n+"'");

            let pC = await AccessData.APIReleasePlanning4WO(idsql,pwsql,n,"Planning WO Header", userID.toUpperCase());
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã phê duyệt "+ n +" thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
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
    // const OpenModalAdd = async () =>{
    //     OpenModal(1,"Thêm mới dữ liệu","",'',null);
    // }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa dữ liệu [#" +  AccessData.IsDBNULL(itemSelect.No, '') +"]", "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n" + AccessData.IsDBNULL(itemSelect.No, '') , 'w', null);
    }
    


    const HandlerRowInputChange = (value,type) => {
        if(parseInt(type)===4){setDescription(AccessData.IsDBNULL(value,''));}
        else if(parseInt(type)===14){setStartingDate(moment(value).format('yyyy-MM-DD'));}
        else if(parseInt(type)===16){setEndingDate(moment(value).format('yyyy-MM-DD'));}
        
        // if(parseInt(type)===1){setRowID(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===2){setStatus(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===3){setNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===5){setExternalDocumentNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===6){setSearchDescription(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===7){setDescription2(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===8){setCreationDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===9){setLastDateModified(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===10){setSourceType(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===11){setSourceNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===12){setRoutingNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===13){setStartingTime(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===15){setEndingTime(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===17){setDueDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===18){setFinishedDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===19){setBlocked(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===20){setLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===21){setLoginID(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===22){setLowLevelCode(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===23){setQuantity(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===24){setUnitCost(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===25){setCostAmount(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===26){setRMLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===27){setPlannedOrderNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===28){setItemNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===29){setSimulatedOrderNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===30){setStartingDateTime(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===31){setEndingDateTime(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===32){setSourceCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===33){setWorkCenterCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===34){setPostingDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===35){setDocumentDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===36){setCurrencyCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===37){setCurrencyFactor(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===38){setReasonCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===39){setTransferLocation(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===40){setScrapLocation(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===41){setBatch(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===42){setPRLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===43){setDFLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===44){setWorkShiftCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===45){setOrderStatus(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===46){setResponsibilityCenter(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===47){setConsumptionLocation(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===48){setFirmPlannedOrderNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===49){setReplanRefStatus(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===50){setInterval(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===51){setWorkOrderNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===52){setSuggestedPlace(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===53){setSystemDate(moment(value).format('yyyy-MM-DD'));}
        // if(parseInt(type)===54){setMaterialLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===55){setProductLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===56){setSalesLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===57){setDecidenumber(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===58){setProductionDepartment(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===59){setOriginalSuggestPlanNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===60){setJobNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===61){setSalesOrderNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===62){setOrderDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        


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
        else if(type === 996){
            setFFDocno(AccessData.IsDBNULL(value,""));
        }
       
    }

    const [RowID, setRowID] = useState(0);
    const [Status, setStatus] = useState(0);
    //const [StatusName, setStatusName] = useState('');
    const [No, setNo] = useState('');
    const [Description, setDescription] = useState('');
    //const [ExternalDocumentNo, setExternalDocumentNo] = useState('');
    const [StartingDate, setStartingDate] = useState(moment(new Date()).format('yyyy-MM-01'));
    const [EndingDate, setEndingDate] = useState(moment().endOf('month').format('yyyy-MM-DD'));
    //const [SourceCode, setSourceCode] = useState('');
    //const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    
    // const [SearchDescription, setSearchDescription] = useState('');
    // const [Description2, setDescription2] = useState('');
    // const [CreationDate, setCreationDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [SourceType, setSourceType] = useState(0);
    // const [SourceNo, setSourceNo] = useState('');
    // const [RoutingNo, setRoutingNo] = useState('');
    // const [StartingTime, setStartingTime] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [EndingTime, setEndingTime] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [DueDate, setDueDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [FinishedDate, setFinishedDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [Blocked, setBlocked] = useState(0);
    // const [LocationCode, setLocationCode] = useState('');
    // const [LoginID, setLoginID] = useState('');
    // const [LowLevelCode, setLowLevelCode] = useState(0);
    // const [Quantity, setQuantity] = useState(0);
    // const [UnitCost, setUnitCost] = useState(0);
    // const [CostAmount, setCostAmount] = useState(0);
    // const [RMLocationCode, setRMLocationCode] = useState('');
    // const [PlannedOrderNo, setPlannedOrderNo] = useState('');
    // const [ItemNo, setItemNo] = useState('');
    // const [SimulatedOrderNo, setSimulatedOrderNo] = useState('');
    // const [StartingDateTime, setStartingDateTime] = useState(0);
    // const [EndingDateTime, setEndingDateTime] = useState(0);
    // const [WorkCenterCode, setWorkCenterCode] = useState('');
    // const [PostingDate, setPostingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [DocumentDate, setDocumentDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [CurrencyCode, setCurrencyCode] = useState('');
    // const [CurrencyFactor, setCurrencyFactor] = useState(0);
    // const [ReasonCode, setReasonCode] = useState('');
    // const [TransferLocation, setTransferLocation] = useState('');
    // const [ScrapLocation, setScrapLocation] = useState('');
    // const [Batch, setBatch] = useState(0);
    // const [PRLocationCode, setPRLocationCode] = useState('');
    // const [DFLocationCode, setDFLocationCode] = useState('');
    // const [WorkShiftCode, setWorkShiftCode] = useState('');
    // const [OrderStatus, setOrderStatus] = useState(0);
    // const [ConsumptionLocation, setConsumptionLocation] = useState('');
    // const [FirmPlannedOrderNo, setFirmPlannedOrderNo] = useState('');
    // const [ReplanRefStatus, setReplanRefStatus] = useState(0);
    // const [Interval, setInterval] = useState(0);
    // const [WorkOrderNo, setWorkOrderNo] = useState('');
    // const [SuggestedPlace, setSuggestedPlace] = useState(0);
    // const [SystemDate, setSystemDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [MaterialLocationCode, setMaterialLocationCode] = useState('');
    // const [ProductLocationCode, setProductLocationCode] = useState('');
    // const [SalesLocationCode, setSalesLocationCode] = useState('');
    // const [Decidenumber, setDecidenumber] = useState('');
    // const [ProductionDepartment, setProductionDepartment] = useState('');
    // const [OriginalSuggestPlanNo, setOriginalSuggestPlanNo] = useState('');
    // const [JobNo, setJobNo] = useState('');
    // const [SalesOrderNo, setSalesOrderNo] = useState('');
    // const [OrderDate, setOrderDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
 
    const [ffItem, setFFItem] = useState(''); 
    const [ffDocno, setFFDocno] = useState(''); 
    const [ffSourceCode2, setFFSourceCode2] = useState(props.data.tb[0].SourceCode);
    const [ffRespon2, setFFRespon2] = useState(props.data.tb[0].ResponsibilityCenter);
    const [ffFromDate2, setffFromDate2] = useState(moment(new Date()).format('yyyy-MM-01'));
    const [ffToDate2, setffToDate2] = useState(moment().endOf('month').format('yyyy-MM-DD'));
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
    const CreateWO = async () =>{
        setLoading(true);
        let check = 0;
        let error = '';
        let listE = ([]);
        let Adocno = ([]);
        let Adn = "";
        if(ListCreateWO.length < 1){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần tạo lệnh sản xuất???\r\n';
        }else{
            listE = ListCreateWO.filter((item) => {
                return parseFloat(item.Sign) === 1;
            });
            if(parseFloat(listE.length) < 1){
                check = 1;
                error += 'Bạn chưa kế hoạch cần tạo lệnh sản xuất???\r\n';
            }else{
                Adocno = await AccessData.GenerateArrayDocumentNoAndRowRecord(idsql, pwsql, "WorkOrder", "", parseInt(listE.length));
                if (Adocno.length < 1) {
                    check = 1;
                    error += 'Chưa cài đặt số series chứng từ lệnh sản xuất???\r\n';
                } else {
                    Adn = AccessData.IsDBNULL(Adocno.value[0][0].DocNo, "");
                    if (Adn === "") {
                        check = 1;
                        error += 'Không thể tạo số chứng từ lệnh sản xuất???\r\n';
                    }
                }
            }
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let A = Adn.split("|");
            let sqlE ="";
            let strPlDN = "";
            for(let i=0;i<listE.length;i++){
                let dno = A[i];
                let sql = colPWH.value[0];
                let Des1= AccessData.IsDBNULL(listE[i].Des1,"");
                let ED = moment(listE[i].HEndingDate).format('yyyy-MM-DD');
                let SD = moment(listE[i].HStartingDate).format('yyyy-MM-DD');
                let ino = AccessData.IsDBNULL(listE[i].ItemNo,"");
                let loc = AccessData.IsDBNULL(listE[i].LocationCode,"");
                let rmloc = AccessData.IsDBNULL(listE[i].RMLocationCode,"");
                let quan = AccessData.IsDBNULL(listE[i].Quantity,0);
                let ProdO = AccessData.IsDBNULL(listE[i].ProdOrderNo,"");
                sql = sql.replaceAll('_0No_0_', dno);
                sql = sql.replaceAll('_0Finished Date0_', moment(listE[i].HFinishedDate).format('yyyy-MM-DD'));
                sql = sql.replaceAll('_0Starting Date0_', SD);
                sql = sql.replaceAll('_0Source Type0_', 2);
                sql = sql.replaceAll('_0External Document No_0_', ProdO);
                sql = sql.replaceAll('_0Sales Order No_0_',  AccessData.IsDBNULL(listE[i].HSalesOrderNo,""));
                sql = sql.replaceAll('_0Your Reference0_', ProdO);
                sql = sql.replaceAll('_0Ending Date0_', ED);
                sql = sql.replaceAll('_0Due Date0_', ED);
                sql = sql.replaceAll('_0Location Code0_', loc);
                sql = sql.replaceAll('_0RM Location Code0_', rmloc);
                sql = sql.replaceAll('_0Planned Order No_0_', AccessData.IsDBNULL(listE[i].Des1,""));
                sql = sql.replaceAll('_0Description0_', Des1);
                sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(listE[i].SourceCode,""));
                sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(listE[i].ResponsibilityCenter,""));
                sql = sql.replaceAll('_0Quantity0_', '1');
                sql = sql.replaceAll('_0Unit Cost0_', '1');
                sql = sql.replaceAll('_0Cost Amount0_','1');
                sql = sql.replaceAll('_0Low-Level Code0_', '0');
                sql = sql.replaceAll('_0Item No_0_', ino);
                sql = sql.replaceAll('_0Login ID0_', userID);
                sql = sql.replaceAll('_0User100_', userID);
                sqlE += sql+";";
                sql = colPWL.value[0];  
                sql = sql.replaceAll('_0Prod_ Order No_0_', dno);
                sql = sql.replaceAll('_0Line No_0_', i+1);
                sql = sql.replaceAll('_0Item No_0_', ino );
                sql = sql.replaceAll('_0Variant Code0_', AccessData.IsDBNULL(listE[i].VariantCode,""));
                sql = sql.replaceAll('_0Location Code0_', loc);
                sql = sql.replaceAll('_0Quantity0_', quan);
                sql = sql.replaceAll('_0Finished Quantity0_', '0');
                sql = sql.replaceAll('_0Remaining Quantity0_', quan);
                sql = sql.replaceAll('_0Scrap %0_', '0');
                sql = sql.replaceAll('_0Due Date0_', ED);
                sql = sql.replaceAll('_0Starting Date0_', SD);
                sql = sql.replaceAll('_0Ending Date0_', ED);
                sql = sql.replaceAll('_0Production BOM No_0_', AccessData.IsDBNULL(listE[i].ProductionBOMNo,""));
                sql = sql.replaceAll('_0Routing No_0_', AccessData.IsDBNULL(listE[i].RoutingNo,""));
                sql = sql.replaceAll('_0Unit Cost0_', '0');
                sql = sql.replaceAll('_0Cost Amount0_', '0');
                sql = sql.replaceAll('_0Unit of Measure Code0_', AccessData.IsDBNULL(listE[i].UnitofMeasureCode,""));
                sql = sql.replaceAll('_0Production BOM Version Code0_', AccessData.IsDBNULL(listE[i].ProductionBOMVersionCode,0));
                sql = sql.replaceAll('_0BOR Version Code0_', AccessData.IsDBNULL(listE[i].BORVersionCode,0));
                sql = sql.replaceAll('_0Qty_ per Unit of Measure0_', AccessData.IsDBNULL(listE[i].QtyperUnitofMeasure,0));
                sql = sql.replaceAll('_0Des 10_', Des1);
                sql = sql.replaceAll('_0Des 20_', AccessData.IsDBNULL(listE[i].Des2,""));
                sql = sql.replaceAll('_0Des 30_', AccessData.IsDBNULL(listE[i].Des3,""));
                sql += ";";
                if(strPlDN.indexOf(ProdO)<0){      
                    sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Planning WO Header","[Status]=4"," [No_]=N'"+ProdO+"'");
                    strPlDN += ProdO +";";
                }
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Planning WO Line",                
                    "[Status]=4, [Remaining Quantity]="+parseFloat(quan - parseFloat(AccessData.IsDBNULL(listE[i].RemainingQuantity,0)) - parseFloat(AccessData.IsDBNULL(listE[i].FinishedQuantity,0)))+ ", [Finished Quantity]="+parseFloat(AccessData.IsDBNULL(listE[i].RemainingQuantity,0))
                    ," [RowID]=" +AccessData.IsDBNULL(listE[i].RowID,0) +" AND [Prod_ Order No_]=N'"+ProdO+"'");
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Component","[Status]=4 ", " [Prod_ Order No_]=N'" + ProdO + "'");
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Routing Line","[Status]=4 ", " [Prod_ Order No_]=N'" + ProdO + "'");
                sqlE += sql                
            }
            if (sqlE !== "") {
                let pC = await AccessData.SetDatabase(idsql, pwsql, sqlE);
                if (pC.value[0].toString() === "success") {
                    OpenNotic(0, "Success", "Bạn đã tạo lệnh sản xuất thành công!!!", 's', null);
                    await GetListCreateWO();
                    await GetListDef(PageF);
                } else {
                    console.log(pC.value[0].toString());
                    OpenNotic(0, "Error", "Lỗi không thể tạo lệnh sản xuất??? " + pC.value[0].toString(), 'e', null);
                }
            }
        }
        setLoading(false);
    }
    const GetListCreateWO = async () => {
        setLoading(true);
        setListCreateWO([]);
        let strSQL = `EXECUTE [dbo].[GetListProductionPlanningCreateWO] 
                    '${ffFromDate2}'
                    ,'${ffToDate2}'
                    ,N'${ffSourceCode2.toString().replace(/,/g, "|")}'
                    ,N'${ffRespon2.toString().replace(/,/g, "|")}'
                    ,N'${ffDocno.toString().replace(/,/g, "|")}'
                    ,N'${ffItem.toString().replace(/,/g, "|")}'
                    ,0;`;
        //console.log(strSQL);
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            setListCreateWO(list);
        }
        setLoading(false);
    }
    const OpenModalWO = () => {
        OpenModal(3,"Tạo lệnh sản xuất","","",null);
    }
    const CheckRowCreateWO= (item,i) => {
        if(item){
            let rid = AccessData.IsDBNULL(item.RowID);
            let list = ListCreateWO;
            setListCreateWO(list.map((item) =>
                item.RowID === rid ? { ...item, Sign: parseFloat(i) } : item       
            ));
        }
    }
    const OpenInfoDetail = (item,type) => {
        ResetValueColumn();
        setItemSelect(item);
        setTabview(type);
    }
    
    const [ListCreateWO, setListCreateWO] = useState([]); 


    const [DataStatus, setDataStatus] = useState([]);
    const GetListDataInt = async () => {
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                FROM [DataIntLookup] d 
                WHERE d.[YourReference] = N'mfgpl'
                ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID];`;
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);     
        if(h){
            let list = h.value[0];   
            if(list){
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

    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);

    const [colPWH,setColPWH]=useState([]);
    const [colPWL,setColPWL]=useState([]);

    //const [colI,setColI]=useState([]);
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
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1 overflow-x-hidden'>
            <div className='w-screen h-7 flex hover:underline hover:underline-offset-1'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g"  ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center">
                        <Button type={5} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                        {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1)? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin'  onClick={() => { OpenInfoDetail(itemSelect,"d"); }}>
                                <BsInfo size={20} color='#fff'/>
                            </div>      
                        ) : (null)}
                        {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Tạo kế lệnh sản xuất"} HandleButtonClick={OpenModalWO} params={{ bgstyle1: "bg-green-900 hover:bg-green-700", wh: "" }}
                                icon={<IoPaperPlaneOutline size={20} color='#fff' />} />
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
                                Title: ['Số','Số đơn hàng','Số yêu cầu','Ngày bắt đầu','Ngày kết thúc','Ghi chú','Ngày ghi sổ','TTPP','Chi nhánh','Trạng thái','Người tạo','Ngày tạo','Ngày cập nhật'],
                                Column: ['No','SalesOrderNo','OriginalSuggestPlanNo','StartingDate','EndingDate','Description','PostingDate','ResponsibilityCenter','SourceCode','StatusName','LoginID','CreationDate','LastDateModified'],
                                ColumnType: ['','','','d','d','','d','','','','','dt','dt'],
                                ColumnClass: ['','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','',''],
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

                                    {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}}/>
                                    ) : (<></>)}

                                    {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}}/>
                                    ) : (<></>)}
                                </div>
                                {itemSelect ? (
                                    <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>                                        
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Duyệt"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                    </div>
                                ) : (<></>)}
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + itemSelect.No + "] " } params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-2 border border-t-0 border-blue-200">
                                            <RowInput valueinput={itemSelect.SalesOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'lable', id: 'RowI32', mode: '', 
                                                title: 'Số đơn hàng', bgstyle1: "flex md:items-end w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.OriginalSuggestPlanNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'lable', id: 'RowI32', mode: '', 
                                                title: 'Số yêu cầu', bgstyle1: "flex md:items-end w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={moment(itemSelect.StartingDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'lable', id: 'RowI14', mode: '', 
                                                title: 'Ngày bắt đầu', bgstyle1: "flex md:items-end w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={moment(itemSelect.EndingDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', 
                                                title: 'Ngày kết thúc', bgstyle1: "flex md:items-end w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.Description} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 4, kind: 'textarea', id: 'RowI4', mode: '', 
                                                title: 'Ghi chú', bgstyle1: "flex md:items-end w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1 w-full"}} />
                                            {/* <RowInput valueinput={itemSelect.ExternalDocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'lable', id: 'RowI5', mode: '', 
                                                title: 'Số CT ngoại', bgstyle1: "flex md:items-end w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} /> */}
                                            <RowInput valueinput={itemSelect.ResponsibilityCenter} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 46, kind: 'lable', id: 'RowI46', mode: '', 
                                                title: 'TTPP', bgstyle1: "flex md:items-end w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.SourceCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'lable', id: 'RowI32', mode: '', 
                                                title: 'Chi nhánh', bgstyle1: "flex md:items-end w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'lable', id: 'RowI33', mode: '', 
                                                title: 'Trạng thái', bgstyle1: "flex md:items-end w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 border-[#d6d6d6] border-b", 
                                                inputstyle: `text-[13px] mb-1 md:mb-0 font-medium block px-2 py-1 w-auto rounded-sm ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                    (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ? "BoxSt2" : ((parseInt(itemSelect.Status) === 3 ? "BoxSt3" :
                                                        ((parseInt(itemSelect.Status) === 4 ? "BoxSt100" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))))))}`}} />
                                        <>
                                            {/* <RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:1,kind:'int'	,id:'RowI1',mode:'',title:'RowID',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:3,kind:'input'	,id:'RowI3',mode:'',title:'No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={SearchDescription} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:6,kind:'input'	,id:'RowI6',mode:'',title:'Search Description',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={Description2} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:7,kind:'input'	,id:'RowI7',mode:'',title:'Description 2',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={CreationDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:8,kind:'datetime'	,id:'RowI8',mode:'',title:'Creation Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={LastDateModified} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:9,kind:'datetime'	,id:'RowI9',mode:'',title:'Last Date Modified',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={SourceType} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:10,kind:'int'	,id:'RowI10',mode:'',title:'Source Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={SourceNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:11,kind:'input'	,id:'RowI11',mode:'',title:'Source No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={RoutingNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:12,kind:'input'	,id:'RowI12',mode:'',title:'Routing No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={StartingTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:13,kind:'datetime'	,id:'RowI13',mode:'',title:'Starting Time',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={EndingTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:15,kind:'datetime'	,id:'RowI15',mode:'',title:'Ending Time',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={DueDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:17,kind:'datetime'	,id:'RowI17',mode:'',title:'Due Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={FinishedDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:18,kind:'datetime'	,id:'RowI18',mode:'',title:'Finished Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={Blocked} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:19,kind:'int'	,id:'RowI19',mode:'',title:'Blocked',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={LocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:20,kind:'input'	,id:'RowI20',mode:'',title:'Location Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:21,kind:'input'	,id:'RowI21',mode:'',title:'Login ID',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={LowLevelCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:22,kind:'int'	,id:'RowI22',mode:'',title:'Low-Level Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={Quantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:23,kind:'decimal'	,id:'RowI23',mode:'',title:'Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={UnitCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:24,kind:'decimal'	,id:'RowI24',mode:'',title:'Unit Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={CostAmount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:25,kind:'decimal'	,id:'RowI25',mode:'',title:'Cost Amount',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={RMLocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:26,kind:'input'	,id:'RowI26',mode:'',title:'RM Location Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={PlannedOrderNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:27,kind:'input'	,id:'RowI27',mode:'',title:'Planned Order No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={ItemNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:28,kind:'input'	,id:'RowI28',mode:'',title:'Item No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={SimulatedOrderNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:29,kind:'input'	,id:'RowI29',mode:'',title:'Simulated Order No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={StartingDateTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:30,kind:'decimal'	,id:'RowI30',mode:'',title:'Starting Date-Time',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={EndingDateTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:31,kind:'decimal'	,id:'RowI31',mode:'',title:'Ending Date-Time',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={WorkCenterCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:33,kind:'input'	,id:'RowI33',mode:'',title:'Work Center Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={PostingDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:34,kind:'datetime'	,id:'RowI34',mode:'',title:'Posting Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={DocumentDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:35,kind:'datetime'	,id:'RowI35',mode:'',title:'Document Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={CurrencyCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:36,kind:'input'	,id:'RowI36',mode:'',title:'Currency Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={CurrencyFactor} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:37,kind:'decimal'	,id:'RowI37',mode:'',title:'Currency Factor',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={ReasonCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:38,kind:'input'	,id:'RowI38',mode:'',title:'Reason Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={TransferLocation} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:39,kind:'varchar'	,id:'RowI39',mode:'',title:'Transfer Location',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={ScrapLocation} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:40,kind:'input'	,id:'RowI40',mode:'',title:'Scrap Location',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={Batch} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:41,kind:'int'	,id:'RowI41',mode:'',title:'Batch',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={PRLocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:42,kind:'input'	,id:'RowI42',mode:'',title:'PR Location Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={DFLocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:43,kind:'input'	,id:'RowI43',mode:'',title:'DF Location Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={WorkShiftCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:44,kind:'input'	,id:'RowI44',mode:'',title:'Work Shift Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={OrderStatus} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:45,kind:'int'	,id:'RowI45',mode:'',title:'Order Status',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={ConsumptionLocation} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:47,kind:'varchar'	,id:'RowI47',mode:'',title:'Consumption Location',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={FirmPlannedOrderNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:48,kind:'input'	,id:'RowI48',mode:'',title:'Firm Planned Order No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={ReplanRefStatus} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:49,kind:'int'	,id:'RowI49',mode:'',title:'Replan Ref_ Status',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={Interval} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:50,kind:'int'	,id:'RowI50',mode:'',title:'Interval',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={WorkOrderNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:51,kind:'input'	,id:'RowI51',mode:'',title:'Work Order No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={SuggestedPlace} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:52,kind:'int'	,id:'RowI52',mode:'',title:'Suggested Place',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={SystemDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:53,kind:'date'	,id:'RowI53',mode:'',title:'System Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={MaterialLocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:54,kind:'input'	,id:'RowI54',mode:'',title:'Material Location Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={ProductLocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:55,kind:'input'	,id:'RowI55',mode:'',title:'Product Location Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={SalesLocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:56,kind:'input'	,id:'RowI56',mode:'',title:'Sales Location Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={Decidenumber} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:57,kind:'input'	,id:'RowI57',mode:'',title:'Decide number',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={ProductionDepartment} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:58,kind:'input'	,id:'RowI58',mode:'',title:'Production Department',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={OriginalSuggestPlanNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:59,kind:'input'	,id:'RowI59',mode:'',title:'Original Suggest Plan No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={JobNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:60,kind:'input'	,id:'RowI60',mode:'',title:'Job No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={SalesOrderNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:61,kind:'input'	,id:'RowI61',mode:'',title:'Sales Order No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                                    <RowInput valueinput={OrderDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:62,kind:'datetime'	,id:'RowI62',mode:'',title:'Order Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div> */}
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
                                            <PlanningWOLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Danh sách phân rã vật tư"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <MFGProductionOrderComponent type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} headerOpen={1}/>
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Routing"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <MFGProductionOrderRoutingLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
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

