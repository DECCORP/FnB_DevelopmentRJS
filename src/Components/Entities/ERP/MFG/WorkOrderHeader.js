import React, {useEffect, useState} from 'react';
import {BsSearch,BsArrowClockwise,BsInfo} from "react-icons/bs";
// import {FaPlus} from "react-icons/fa6";
import {MdClose} from "react-icons/md";
// import {RiEdit2Line} from "react-icons/ri";
import {TfiFilter} from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoMdCheckbox  } from "react-icons/io";//IoIosTrash
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import TabContent from '../../../Views/TabContent/TabContent';
import WorkOrderLine from './WorkOrderLine';
import MFGProductionOrderComponent from './MFGProductionOrderComponent';
import MFGProductionOrderRoutingLine from './MFGProductionOrderRoutingLine';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';


export default function WorkOrderHeader(props) {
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
            // ResetValueColumn();
            // (async () => {
            //     //await GetListStandardTask("");
            // })();
        }else if(type===2 || type===22 || type === "d"){
            if(item){
                let sc = AccessData.IsDBNULL(item.SourceCode, '');
                let rp = AccessData.IsDBNULL(item.ResponsibilityCenter, '');
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setStatus(AccessData.IsDBNULL(item.Status, 0)); 
                //setStatusName(AccessData.IsDBNULL(item.StatusName, ""));            
                setNo(AccessData.IsDBNULL(item.No, ''));
                //setCreationDate(moment(item.CreationDate).format('yyyy-MM-DD HH:mm:ss'));
                //setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm:ss'));
                setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD'));
                setDescription2(AccessData.IsDBNULL(item.Description2, ''));
                setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD'));
                setLocationCode(AccessData.IsDBNULL(item.LocationCode, ''));
                //setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                setRMLocationCode(AccessData.IsDBNULL(item.RMLocationCode, ''));
                setSourceCode(sc);
                setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD'));
                setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD'));
                setTransferLocation(AccessData.IsDBNULL(item.TransferLocation, ''));
                setResponsibilityCenter(rp);
                setYourReference(AccessData.IsDBNULL(item.YourReference, ''));
                //setUser10(AccessData.IsDBNULL(item.User10, ''));
                //setTransfered(AccessData.IsDBNULL(item.Transfered, 0));
                //setConsumed(AccessData.IsDBNULL(item.Consumed, 0));
                //setFinished(AccessData.IsDBNULL(item.Finished, 0));

                // setDescription(AccessData.IsDBNULL(item.Description, ''));
                // setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
                // setSearchDescription(AccessData.IsDBNULL(item.SearchDescription, ''));
                // setSourceType(AccessData.IsDBNULL(item.SourceType, 0));
                // setSourceNo(AccessData.IsDBNULL(item.SourceNo, ''));
                // setRoutingNo(AccessData.IsDBNULL(item.RoutingNo, ''));
                // setStartingTime(AccessData.IsDBNULL(item.StartingTime, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setEndingTime(AccessData.IsDBNULL(item.EndingTime, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setDueDate(AccessData.IsDBNULL(item.DueDate, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setFinishedDate(AccessData.IsDBNULL(item.FinishedDate, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setBlocked(AccessData.IsDBNULL(item.Blocked, 0));
                // setLowLevelCode(AccessData.IsDBNULL(item.LowLevelCode, 0));
                // setQuantity(AccessData.IsDBNULL(item.Quantity, 0));
                // setUnitCost(AccessData.IsDBNULL(item.UnitCost, 0));
                // setCostAmount(AccessData.IsDBNULL(item.CostAmount, 0));               
                // setPlannedOrderNo(AccessData.IsDBNULL(item.PlannedOrderNo, ''));
                // setItemNo(AccessData.IsDBNULL(item.ItemNo, ''));
                // setSimulatedOrderNo(AccessData.IsDBNULL(item.SimulatedOrderNo, ''));
                // setStartingDateTime(AccessData.IsDBNULL(item.StartingDateTime, 0));
                // setEndingDateTime(AccessData.IsDBNULL(item.EndingDateTime, 0));               
                // setWorkCenterCode(AccessData.IsDBNULL(item.WorkCenterCode, ''));               
                // setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode, ''));
                // setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor, 0));
                // setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));              
                // setScrapLocation(AccessData.IsDBNULL(item.ScrapLocation, ''));
                // setBatch(AccessData.IsDBNULL(item.Batch, 0));
                // setPRLocationCode(AccessData.IsDBNULL(item.PRLocationCode, ''));
                // setDFLocationCode(AccessData.IsDBNULL(item.DFLocationCode, ''));
                // setWorkShiftCode(AccessData.IsDBNULL(item.WorkShiftCode, ''));
                // setOrderStatus(AccessData.IsDBNULL(item.OrderStatus, 0));                
                // setConsumptionLocation(AccessData.IsDBNULL(item.ConsumptionLocation, ''));
                // setOpen(AccessData.IsDBNULL(item.Open, 0));
                // setSalesOrderNo(AccessData.IsDBNULL(item.SalesOrderNo, ''));
                // setUser1(AccessData.IsDBNULL(item.User1, ''));
                // setUser2(AccessData.IsDBNULL(item.User2, ''));
                // setUser3(AccessData.IsDBNULL(item.User3, ''));
                // setUser4(AccessData.IsDBNULL(item.User4, ''));
                // setUser5(AccessData.IsDBNULL(item.User5, ''));
                // setUser6(AccessData.IsDBNULL(item.User6, ''));
                // setUser7(AccessData.IsDBNULL(item.User7, ''));
                // setUser8(AccessData.IsDBNULL(item.User8, ''));
                // setUser9(AccessData.IsDBNULL(item.User9, ''));                
                // setUser1Date(AccessData.IsDBNULL(item.User1Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser2Date(AccessData.IsDBNULL(item.User2Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser3Date(AccessData.IsDBNULL(item.User3Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser4Date(AccessData.IsDBNULL(item.User4Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser5Date(AccessData.IsDBNULL(item.User5Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser6Date(AccessData.IsDBNULL(item.User6Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser7Date(AccessData.IsDBNULL(item.User7Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser8Date(AccessData.IsDBNULL(item.User8Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser9Date(AccessData.IsDBNULL(item.User9Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser10Date(AccessData.IsDBNULL(item.User10Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));                
                // setBlanketOrderNo(AccessData.IsDBNULL(item.BlanketOrderNo, ''));
                // setBilltoCustomerNo(AccessData.IsDBNULL(item.BilltoCustomerNo, ''));
                // setBilltoName(AccessData.IsDBNULL(item.BilltoName, ''));
                // setSalespersonCode(AccessData.IsDBNULL(item.SalespersonCode, ''));
                // setSalesLocationCode(AccessData.IsDBNULL(item.SalesLocationCode, ''));
                // setMaterialLocationCode(AccessData.IsDBNULL(item.MaterialLocationCode, ''));
                // setProductLocationCode(AccessData.IsDBNULL(item.ProductLocationCode, ''));
                // setFailureLocationCode(AccessData.IsDBNULL(item.FailureLocationCode, ''));
                // setSystemDate(AccessData.IsDBNULL(item.SystemDate, moment(new Date()).format('yyyy-MM-DD')));
                // setCloseDate(AccessData.IsDBNULL(item.CloseDate, moment(new Date()).format('yyyy-MM-DD')));
                // setSuggestedPlace(AccessData.IsDBNULL(item.SuggestedPlace, 0));
                // setWorkShopCode(AccessData.IsDBNULL(item.WorkShopCode, ''));
                // setType(AccessData.IsDBNULL(item.Type, 0));
                // setQALocationCode(AccessData.IsDBNULL(item.QALocationCode, ''));
                // setBatchNo(AccessData.IsDBNULL(item.BatchNo, ''));
                // setLotNo(AccessData.IsDBNULL(item.LotNo, ''));
                // setOriginalSuggestPlanNo(AccessData.IsDBNULL(item.OriginalSuggestPlanNo, ''));
                // setJobNo(AccessData.IsDBNULL(item.JobNo, ''));

                

                (async () => {
                    let h =await AccessData.GetListLocation(idsql, pwsql,"");
                    if(h){
                        let l = h.value[0];
                        let newdt3 = l.filter((item) => {
                            return sc===item.item.SourceCode && rp===item.item.ResponsibilityCenter;
                        });
                        setListLocation(newdt3);
                    }
                    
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
                        {/* <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={No} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 3, kind: 'input', id: 'RowInput07', mode: '',
                                title: 'Số',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: `inputstyle2 bg-gray-100 text-gray-500`
                            }} HandlerChange={HandlerRowInputChange} />
                        </div> */}                     
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={StartingDate} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'date', id: 'RowInput01', mode: '',
                                title: 'Bắt đầu', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={EndingDate} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'date', id: 'RowInput02', mode: '',
                                title: 'Kết thúc', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                         <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={LocationCode} List={listLocation} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'select', id: 'RowInput03', mode: '',
                                title: 'Kho TP',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={TransferLocation} List={listLocation} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 39, kind: 'select', id: 'RowInput04', mode: '',
                                title: 'Kho vật tư',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={RMLocationCode} List={listLocation} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'select', id: 'RowInput05', mode: '',
                                title: 'Kho chuyền (sx)',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={Description2} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'input', id: 'RowInput06', mode: '',
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={PostingDate} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 34, kind: 'date', id: 'RowInput07', mode: '',
                                title: 'Ngày ghi sổ', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={DocumentDate} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 35, kind: 'date', id: 'RowInput08', mode: '',
                                title: 'Ngày chứng từ', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={YourReference} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 48, kind: 'input', id: 'RowInput09', mode: '',
                                title: 'Tham chiếu', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2 bg-gray-100 text-gray-500'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={ResponsibilityCenter} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 46, kind: 'input', id: 'RowInput107', mode: '',
                                title: 'TTPP',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2 bg-gray-100 text-gray-500'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={SourceCode} List={null} type={0} params={{
                                readOnly: true, allowClear: false, type: 32, kind: 'input', id: 'RowInput207', mode: '',
                                title: 'Chi nhánh',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2 bg-gray-100 text-gray-500'
                            }} HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <> 
                            {/* <RowInput valueinput={Transfered} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 71, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Consumed} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 72, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Finished} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 73, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 21, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={CreationDate} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 8, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User10} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 60, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={LastDateModified} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 9, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Description} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ExternalDocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SearchDescription} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SourceType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SourceNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={RoutingNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={StartingTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={EndingTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={DueDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={FinishedDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Blocked} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={LowLevelCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Quantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'decimal', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={UnitCost} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'decimal', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={CostAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'decimal', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={PlannedOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 27, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ItemNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SimulatedOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={StartingDateTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'decimal', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={EndingDateTime} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'decimal', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={WorkCenterCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 33, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={CurrencyCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 36, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={CurrencyFactor} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 37, kind: 'decimal', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ReasonCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 38, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ScrapLocation} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 40, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Batch} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 41, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={PRLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 42, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={DFLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 43, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={WorkShiftCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 44, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={OrderStatus} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 45, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ConsumptionLocation} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 47, kind: 'varchar', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Open} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 49, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SalesOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 50, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User1} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 51, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 52, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User3} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 53, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User4} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 54, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User5} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 55, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User6} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 56, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User7} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 57, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User8} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 58, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User9} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 59, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User1Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 61, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User2Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 62, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User3Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 63, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User4Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 64, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User5Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 65, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User6Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 66, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User7Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 67, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User8Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 68, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User9Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 69, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={User10Date} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 70, kind: 'datetime', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={BlanketOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 74, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={BilltoCustomerNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 75, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={BilltoName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 76, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SalespersonCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 77, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SalesLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 78, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={MaterialLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 79, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ProductLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 80, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={FailureLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 81, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SystemDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 82, kind: 'date', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={CloseDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 83, kind: 'date', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SuggestedPlace} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 84, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={WorkShopCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 85, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Type} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 86, kind: 'int', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={QALocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 87, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={BatchNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 88, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={LotNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 89, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={OriginalSuggestPlanNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 90, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={JobNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 91, kind: 'input', id: 'RowInput07', mode: '', title: 'OtherCost', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /> */}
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
                    <div className="bodyModal2 flex items-center  max-w-2xl md:w-screen flex-wrap">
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
    const [ffToDate, setffToDate] = useState(moment(new Date()).endOf('month').format('yyyy-MM-DD'));
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const ResetValueColumn = () => {         
        if (Tabview === "g") {
            setRowID(0);
            setStatus(0);
            //setStatusName("");
            setNo('');
            setDescription2('');
            //setCreationDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            //setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            setStartingDate(moment(new Date()).format('yyyy-MM-DD'));
            setEndingDate(moment(new Date()).format('yyyy-MM-DD'));
            setLocationCode('');
            //setLoginID('');
            setSourceCode('');
            setRMLocationCode('');
            setPostingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            setDocumentDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            setTransferLocation('');
            //setUser10('');
            //setTransfered(0);
            //setConsumed(0);
            //setFinished(0);
            setYourReference('');
            setResponsibilityCenter('');

            // setEndingTime(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setDueDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setFinishedDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setBlocked(0);   
            // setLowLevelCode(0);
            // setQuantity(0);
            // setUnitCost(0);
            // setCostAmount(0);
            // setPlannedOrderNo('');
            // setItemNo('');
            // setSimulatedOrderNo('');
            // setStartingDateTime(0);
            // setEndingDateTime(0);
            // setWorkCenterCode('');
            // setCurrencyCode('');
            // setCurrencyFactor(0);
            // setReasonCode('');
            // setScrapLocation('');
            // setBatch(0);
            // setPRLocationCode('');
            // setDFLocationCode('');
            // setWorkShiftCode('');
            // setOrderStatus(0);
            // setConsumptionLocation('');
            // setOpen(0);
            // setSalesOrderNo('');
            // setUser1('');
            // setUser2('');
            // setUser3('');
            // setUser4('');
            // setUser5('');
            // setUser6('');
            // setUser7('');
            // setUser8('');
            // setUser9('');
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
            // setBlanketOrderNo('');
            // setBilltoCustomerNo('');
            // setBilltoName('');
            // setSalespersonCode('');
            // setSalesLocationCode('');
            // setMaterialLocationCode('');
            // setProductLocationCode('');
            // setFailureLocationCode('');
            // setSystemDate(moment(new Date()).format('yyyy-MM-DD'));
            // setCloseDate(moment(new Date()).format('yyyy-MM-DD'));
            // setSuggestedPlace(0);
            // setWorkShopCode('');
            // setType(0);
            // setQALocationCode('');
            // setBatchNo('');
            // setLotNo('');
            // setOriginalSuggestPlanNo('');
            // setJobNo('');    
            // setExternalDocumentNo('');
            // setDescription('');
            // setSearchDescription('');
            // setSourceType(0);
            // setSourceNo('');
            // setRoutingNo('');
            // setStartingTime(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));


            setItemSelect(null);
        }
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        setTextSearch('');
        let strSQL = `SELECT * 
                    FROM [ViewWorkOrderHeader] a 
                    WHERE a.StartingDate BETWEEN '${moment(ffFromDate).format("yyyy-MM-DD 0:0:0") }' AND '${moment(ffToDate).format("yyyy-MM-DD 23:59:59")}'
                    ${ffStatus!==""?`AND a.Status=${parseInt(ffStatus)}`:`AND (a.Status!=104)`}
                    ${ffSourceCode.toString().length > 0? AccessData.CheckRangeLike(" AND ", "a.SourceCode", ffSourceCode.toString(), 0) :``}
                    ${ffRespon.toString().length > 0? AccessData.CheckRangeLike(" AND ", "a.ResponsibilityCenter", ffRespon.toString(), 0) :``}
                    ORDER BY a.StartingDate,a.EndingDate,a.No;
                    `;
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
        if(parseInt(Description2.length)>150){
            check = 1;
            error += "Ghi chú không được vượt quá 150 ký tự.\r\n";
        }           
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{   
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Order Header",
                "[Description 2]=N'"+AccessData.IsDBNULL(Description2,'')+"',[Starting Date]='"+moment(StartingDate).format('yyyy-MM-DD')+"'"+
                ",[Ending Date]='"+moment(EndingDate).format('yyyy-MM-DD')+"',[Location Code]=N'"+AccessData.IsDBNULL(LocationCode,'')+"'"+
                ",[RM Location Code]=N'"+AccessData.IsDBNULL(RMLocationCode,'')+"',[Posting Date]='"+moment(PostingDate).format('yyyy-MM-DD')+"'"+
                ",[Transfer Location]=N'"+AccessData.IsDBNULL(TransferLocation,'')+"',[User10]=N'"+AccessData.IsDBNULL(userID,'')+"'"+
                ",[Last Date Modified]=GETDATE()"," [RowID]=" +rid +" AND [No_]=N'"+n+"'");  
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Order Line","[Location Code]=N'"+AccessData.IsDBNULL(LocationCode,'')+"'"+
                ",[RM Location Code]=N'"+AccessData.IsDBNULL(RMLocationCode,'')+"'"+
                ",[Transfer Location]=N'"+AccessData.IsDBNULL(TransferLocation,'')+"'"
                +",[Ending Date]='"+moment(EndingDate).format('yyyy-MM-DD')+"',[Starting Date]='"+moment(StartingDate,'').format('yyyy-MM-DD')+"'"
                //+",[Source Code]=N'"+AccessData.IsDBNULL(SourceCode,'')+"',[Due Date]='"+moment(DueDate,'').format('yyyy-MM-DD')+"',[Scrap Location]='"+AccessData.IsDBNULL(ScrapLocation,''))+"'"
                ,"[Prod_ Order No_]=N'"+n+"'");     
            //console.log(sql);       
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                //OpenNotic(0,"Success", "Bạn đã cập nhật "+ n +" thành công!!!\r\n", 's', null);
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
        //let na  = AccessData.IsDBNULL(itemSelect.Description,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần hủy!!!\r\n';
        } 
        if(Status > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể hủy???\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Order Header","[Status]=104,[User10]=N'"+userID+"',[Last Date Modified]=GETDATE() "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Order Line","[Status]=104","[Prod_ Order No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production Order Component","[Status]=104","[Prod_ Order No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production Order Routing Line","[Status]=104","[Prod_ Order No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã hủy "+ n +" thành công!!!", 's', null);
                //await GetListDef(PageF);                
                ResetValueColumn();
                CloseModal();
                await ReloadDataSelected(n);
                //setStatus(104);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể hủy??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect(null);
        let strSQL = `SELECT * FROM [ViewWorkOrderHeader] a WHERE a.[No] =N'${docno}';`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];
            if (list) {             
                let item = list[0]; 
                setItemSelect(item);
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setStatus(AccessData.IsDBNULL(item.Status, 0)); 
                //setStatusName(AccessData.IsDBNULL(item.StatusName, ""));            
                setNo(AccessData.IsDBNULL(item.No, ''));
                //setCreationDate(moment(item.CreationDate).format('yyyy-MM-DD HH:mm:ss'));
                //setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm:ss'));
                setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD'));
                setDescription2(AccessData.IsDBNULL(item.Description2, ''));
                setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD'));
                setLocationCode(AccessData.IsDBNULL(item.LocationCode, ''));
                //setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                setRMLocationCode(AccessData.IsDBNULL(item.RMLocationCode, ''));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD'));
                setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD'));
                setTransferLocation(AccessData.IsDBNULL(item.TransferLocation, ''));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setYourReference(AccessData.IsDBNULL(item.YourReference, ''));
                //setUser10(AccessData.IsDBNULL(item.User10, ''));
                //setTransfered(AccessData.IsDBNULL(item.Transfered, 0));
                //setConsumed(AccessData.IsDBNULL(item.Consumed, 0));
                //setFinished(AccessData.IsDBNULL(item.Finished, 0));
                // setDescription(AccessData.IsDBNULL(item.Description, ''));
                // setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
                // setSearchDescription(AccessData.IsDBNULL(item.SearchDescription, ''));
                // setSourceType(AccessData.IsDBNULL(item.SourceType, 0));
                // setSourceNo(AccessData.IsDBNULL(item.SourceNo, ''));
                // setRoutingNo(AccessData.IsDBNULL(item.RoutingNo, ''));
                // setStartingTime(AccessData.IsDBNULL(item.StartingTime, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setEndingTime(AccessData.IsDBNULL(item.EndingTime, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setDueDate(AccessData.IsDBNULL(item.DueDate, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setFinishedDate(AccessData.IsDBNULL(item.FinishedDate, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setBlocked(AccessData.IsDBNULL(item.Blocked, 0));
                // setLowLevelCode(AccessData.IsDBNULL(item.LowLevelCode, 0));
                // setQuantity(AccessData.IsDBNULL(item.Quantity, 0));
                // setUnitCost(AccessData.IsDBNULL(item.UnitCost, 0));
                // setCostAmount(AccessData.IsDBNULL(item.CostAmount, 0));               
                // setPlannedOrderNo(AccessData.IsDBNULL(item.PlannedOrderNo, ''));
                // setItemNo(AccessData.IsDBNULL(item.ItemNo, ''));
                // setSimulatedOrderNo(AccessData.IsDBNULL(item.SimulatedOrderNo, ''));
                // setStartingDateTime(AccessData.IsDBNULL(item.StartingDateTime, 0));
                // setEndingDateTime(AccessData.IsDBNULL(item.EndingDateTime, 0));               
                // setWorkCenterCode(AccessData.IsDBNULL(item.WorkCenterCode, ''));               
                // setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode, ''));
                // setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor, 0));
                // setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));              
                // setScrapLocation(AccessData.IsDBNULL(item.ScrapLocation, ''));
                // setBatch(AccessData.IsDBNULL(item.Batch, 0));
                // setPRLocationCode(AccessData.IsDBNULL(item.PRLocationCode, ''));
                // setDFLocationCode(AccessData.IsDBNULL(item.DFLocationCode, ''));
                // setWorkShiftCode(AccessData.IsDBNULL(item.WorkShiftCode, ''));
                // setOrderStatus(AccessData.IsDBNULL(item.OrderStatus, 0));                
                // setConsumptionLocation(AccessData.IsDBNULL(item.ConsumptionLocation, ''));
                // setOpen(AccessData.IsDBNULL(item.Open, 0));
                // setSalesOrderNo(AccessData.IsDBNULL(item.SalesOrderNo, ''));
                // setUser1(AccessData.IsDBNULL(item.User1, ''));
                // setUser2(AccessData.IsDBNULL(item.User2, ''));
                // setUser3(AccessData.IsDBNULL(item.User3, ''));
                // setUser4(AccessData.IsDBNULL(item.User4, ''));
                // setUser5(AccessData.IsDBNULL(item.User5, ''));
                // setUser6(AccessData.IsDBNULL(item.User6, ''));
                // setUser7(AccessData.IsDBNULL(item.User7, ''));
                // setUser8(AccessData.IsDBNULL(item.User8, ''));
                // setUser9(AccessData.IsDBNULL(item.User9, ''));                
                // setUser1Date(AccessData.IsDBNULL(item.User1Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser2Date(AccessData.IsDBNULL(item.User2Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser3Date(AccessData.IsDBNULL(item.User3Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser4Date(AccessData.IsDBNULL(item.User4Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser5Date(AccessData.IsDBNULL(item.User5Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser6Date(AccessData.IsDBNULL(item.User6Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser7Date(AccessData.IsDBNULL(item.User7Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser8Date(AccessData.IsDBNULL(item.User8Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser9Date(AccessData.IsDBNULL(item.User9Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                // setUser10Date(AccessData.IsDBNULL(item.User10Date, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));                
                // setBlanketOrderNo(AccessData.IsDBNULL(item.BlanketOrderNo, ''));
                // setBilltoCustomerNo(AccessData.IsDBNULL(item.BilltoCustomerNo, ''));
                // setBilltoName(AccessData.IsDBNULL(item.BilltoName, ''));
                // setSalespersonCode(AccessData.IsDBNULL(item.SalespersonCode, ''));
                // setSalesLocationCode(AccessData.IsDBNULL(item.SalesLocationCode, ''));
                // setMaterialLocationCode(AccessData.IsDBNULL(item.MaterialLocationCode, ''));
                // setProductLocationCode(AccessData.IsDBNULL(item.ProductLocationCode, ''));
                // setFailureLocationCode(AccessData.IsDBNULL(item.FailureLocationCode, ''));
                // setSystemDate(AccessData.IsDBNULL(item.SystemDate, moment(new Date()).format('yyyy-MM-DD')));
                // setCloseDate(AccessData.IsDBNULL(item.CloseDate, moment(new Date()).format('yyyy-MM-DD')));
                // setSuggestedPlace(AccessData.IsDBNULL(item.SuggestedPlace, 0));
                // setWorkShopCode(AccessData.IsDBNULL(item.WorkShopCode, ''));
                // setType(AccessData.IsDBNULL(item.Type, 0));
                // setQALocationCode(AccessData.IsDBNULL(item.QALocationCode, ''));
                // setBatchNo(AccessData.IsDBNULL(item.BatchNo, ''));
                // setLotNo(AccessData.IsDBNULL(item.LotNo, ''));
                // setOriginalSuggestPlanNo(AccessData.IsDBNULL(item.OriginalSuggestPlanNo, ''));
                // setJobNo(AccessData.IsDBNULL(item.JobNo, ''));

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
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Order Header","[Status]=1,[User10]=N'"+userID+"',[Last Date Modified]=GETDATE() "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Order Line","[Status]=1","[Prod_ Order No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Production Order Component","[Prod_ Order No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Production Order Routing Line","[Prod_ Order No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã mở lại "+ n +" thành công!!!", 's', null);
                //await GetListDef(PageF);
                await ReloadDataSelected(n);
                //setStatus(1);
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
            error += 'Bạn chưa chọn dữ liệu duyệt.\r\n';
        } 
        if(itemSelect.Status > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể duyệt.\r\n';
        }        
        if(parseInt(itemSelect.LocationCode.length) < 1){
            check = 1;
            error += 'Bạn chưa chọn kho nhập sản xuất, không thể duyệt.\r\n';
        }
        if(parseInt(itemSelect.TransferLocation.length) < 1){
            check = 1;
            error += 'Bạn chưa chọn kho xuất vật tư sản xuất, không thể duyệt.\r\n';
        }
        if(parseInt(itemSelect.RMLocationCode.length) < 1){
            check = 1;
            error += 'Bạn chưa chọn kho chuyền vật tư sản xuất, không thể duyệt.\r\n';
        }

        if (check === 0) {
            let strSQL = `SELECT 
                a.[Production BOM No_] ProductionBOMNo, a.[Production BOM Version Code] ProductionBOMVersionCode,a.[Item No_] ItemNo,
                b.[Status] [BOMStatus],b.[Blocked] [BOMBlocked]
                FROM [Work Order Line] a LEFT JOIN [Production BOM Header] b ON a.[ProductionBOMNo]=b.[No_] AND a.[ProductionBOMVersionCode]=b.[Version]
                WHERE a.[ProdOrderNo]=N'${n}' ORDER BY a.RowID`;
            let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
            if (h) {
                let list = h.value[0];
                if (list) {
                    for(let i=0;i<list.length;i++){                        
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
            // let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Order Header","[Status]=2,[User10]=N'"+userID+"',[Last Date Modified]=GETDATE() "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            // sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Order Line","[Status]=2","[Prod_ Order No_]=N'"+n+"'");
            // sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production Order Component","[Status]=2","[Prod_ Order No_]=N'"+n+"'");
            // sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production Order Routing Line","[Status]=2","[Prod_ Order No_]=N'"+n+"'");
            let pC = await AccessData.APIReleaseWorkOrder4WO(idsql,pwsql,n,"Work Order Header", userID.toUpperCase());
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã duyệt "+ n +" thành công!!!", 's', null);
                await GetListDef(PageF);
                await ReloadDataSelected(n);
                //setStatus(2);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể duyệt??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const GenerateProductionOrderByBatch = async () =>{
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1 || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu tạo thẻ công đoạn sản xuất.\r\n';
        } 
        if(itemSelect.Status !== 2 || itemSelect.Open !== 0){
            check = 1;
            error += 'Trạng thái dữ liệu không thể tạo thẻ công đoạn sản xuất (y.c: duyệt).\r\n';
        }        
        if(parseInt(itemSelect.LocationCode.length) < 1){
            check = 1;
            error += 'Bạn chưa chọn kho nhập sản xuất, không thể duyệt.\r\n';
        }
        if(parseInt(itemSelect.TransferLocation.length) < 1){
            check = 1;
            error += 'Bạn chưa chọn kho xuất vật tư sản xuất, không thể duyệt.\r\n';
        }
        if(parseInt(itemSelect.RMLocationCode.length) < 1){
            check = 1;
            error += 'Bạn chưa chọn kho chuyền vật tư sản xuất, không thể duyệt.\r\n';
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{    
            //console.log(check);      
            let pC = await AccessData.APIGenerateProductionOrderByBatch(idsql,pwsql,n,"Work Order Header", userID.toUpperCase());
            if (pC && pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã tạo thẻ sản xuất công đoạn của "+ n +" thành công!!!", 's', null);
                await GetListDef(PageF);
                await ReloadDataSelected(n);
                //setStatus(2);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể tạo thẻ sản xuất công đoạn??? " + pC.value[0].toString(), 'e', null);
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
        OpenModal(2, "Chỉnh sửa dữ liệu [#" + No +"]", "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, ''), 'w', null);
    }


    const HandlerRowInputChange = (value,type) => {

        if(parseInt(type)===7){setDescription2(AccessData.IsDBNULL(value,''));}        
        else if(parseInt(type)===14){
            let a = moment(EndingDate).diff(moment(value), 'hours');
            if(a<1){                
                setStartingDate(moment(EndingDate).format('yyyy-MM-DD'));
                OpenNotic(0,"Warning", "Không thể nhập ngày bắt đầu sau ngày kết thúc???", 'w', null);
            }else{
                setStartingDate(moment(value).format('yyyy-MM-DD'));
            }
        }
        else if(parseInt(type)===16){
            let a = moment(value).diff(moment(StartingDate), 'hours');
            if(a<1){                
                setStartingDate(moment(StartingDate).format('yyyy-MM-DD'));
                OpenNotic(0,"Warning", "Không thể nhập ngày bắt đầu sau ngày kết thúc???", 'w', null);
            }else{
                setEndingDate(moment(value).format('yyyy-MM-DD'));
            }
            

        }
        else if(parseInt(type)===20){
            setLocationCode(AccessData.IsDBNULL(value,''));
        }
        else if(parseInt(type)===26){
            if(AccessData.IsDBNULL(value,'')!==LocationCode && AccessData.IsDBNULL(value,'')!==TransferLocation){
                setRMLocationCode(AccessData.IsDBNULL(value,''));
            }else{
                setRMLocationCode('');
            }
        }
        else if(parseInt(type)===34){setPostingDate(moment(value).format('yyyy-MM-DD'));}
        else if(parseInt(type)===39){
            if(AccessData.IsDBNULL(value,'')!==LocationCode && AccessData.IsDBNULL(value,'')!==RMLocationCode){
                setTransferLocation(AccessData.IsDBNULL(value,''));
            }else{
                setTransferLocation('');
            }
        }
        else if(parseInt(type)===48){setYourReference(AccessData.IsDBNULL(value,''));}        
        else if(parseInt(type)===46){setResponsibilityCenter(AccessData.IsDBNULL(value,''));}

        // if(parseInt(type)===32){setSourceCode(AccessData.IsDBNULL(value,''));}        
        // if(parseInt(type)===35){setDocumentDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===71){setTransfered(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===72){setConsumed(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===73){setFinished(AccessData.IsDBNULL(value,0));}
        
        // if(parseInt(type)===9){setLastDateModified(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===60){setUser10(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===21){setLoginID(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===8){setCreationDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        //if(parseInt(type)===1){setRowID(AccessData.IsDBNULL(value,0));}
        //if(parseInt(type)===2){setStatus(AccessData.IsDBNULL(value,0));}
        //if(parseInt(type)===3){setNo(AccessData.IsDBNULL(value,''));}

        //if(parseInt(type)===4){setDescription(AccessData.IsDBNULL(value,''));}
        //if(parseInt(type)===5){setExternalDocumentNo(AccessData.IsDBNULL(value,''));}
        //if(parseInt(type)===6){setSearchDescription(AccessData.IsDBNULL(value,''));}        
        // if(parseInt(type)===10){setSourceType(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===11){setSourceNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===12){setRoutingNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===13){setStartingTime(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===15){setEndingTime(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===17){setDueDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===18){setFinishedDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===19){setBlocked(AccessData.IsDBNULL(value,0));}        
        // if(parseInt(type)===22){setLowLevelCode(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===23){setQuantity(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===24){setUnitCost(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===25){setCostAmount(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===27){setPlannedOrderNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===28){setItemNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===29){setSimulatedOrderNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===30){setStartingDateTime(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===31){setEndingDateTime(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===33){setWorkCenterCode(AccessData.IsDBNULL(value,''));}        
        // if(parseInt(type)===36){setCurrencyCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===37){setCurrencyFactor(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===38){setReasonCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===40){setScrapLocation(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===41){setBatch(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===42){setPRLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===43){setDFLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===44){setWorkShiftCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===45){setOrderStatus(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===47){setConsumptionLocation(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===49){setOpen(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===50){setSalesOrderNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===51){setUser1(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===52){setUser2(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===53){setUser3(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===54){setUser4(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===55){setUser5(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===56){setUser6(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===57){setUser7(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===58){setUser8(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===59){setUser9(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===61){setUser1Date(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===62){setUser2Date(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===63){setUser3Date(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===64){setUser4Date(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===65){setUser5Date(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===66){setUser6Date(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===67){setUser7Date(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===68){setUser8Date(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===69){setUser9Date(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===70){setUser10Date(moment(value).format('yyyy-MM-DD HH:mm:ss'));}
        // if(parseInt(type)===74){setBlanketOrderNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===75){setBilltoCustomerNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===76){setBilltoName(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===77){setSalespersonCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===78){setSalesLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===79){setMaterialLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===80){setProductLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===81){setFailureLocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===82){setSystemDate(moment(value).format('yyyy-MM-DD'));}
        // if(parseInt(type)===83){setCloseDate(moment(value).format('yyyy-MM-DD'));}
        // if(parseInt(type)===84){setSuggestedPlace(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===85){setWorkShopCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===86){setType(AccessData.IsDBNULL(value,0));}
        // if(parseInt(type)===87){setQALocationCode(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===88){setBatchNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===89){setLotNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===90){setOriginalSuggestPlanNo(AccessData.IsDBNULL(value,''));}
        // if(parseInt(type)===91){setJobNo(AccessData.IsDBNULL(value,''));}    
        else if(type === 501){
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        }else if(type === 502){
            setffToDate(moment(value).format('yyyy-MM-DD'));
        }else if(type === 503){
            setFFSourceCode(AccessData.IsDBNULL(value,""));
        }else if(type === 504){
            setFFRespon(AccessData.IsDBNULL(value,""));
        }
        // else if(type === 505){
        //     setFFSourceType(AccessData.IsDBNULL(value,""));
        // }
        else if(type === 506){
            setFFStatus(AccessData.IsDBNULL(value,""));
        }
    }

    const [RowID, setRowID] = useState(0);
    const [No,setNo]=useState('');
    const [Description2,setDescription2]=useState('');
    const [StartingDate,setStartingDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [EndingDate,setEndingDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [LocationCode,setLocationCode]=useState('');
    const [TransferLocation,setTransferLocation]=useState('');
    const [RMLocationCode,setRMLocationCode]=useState(''); 
    const [PostingDate,setPostingDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [DocumentDate,setDocumentDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [YourReference,setYourReference]=useState('');
    // const [Transfered,setTransfered]=useState(0);
    // const [Consumed,setConsumed]=useState(0);
    // const [Finished,setFinished]=useState(0);
    const [ResponsibilityCenter,setResponsibilityCenter]=useState('');
    const [SourceCode,setSourceCode]=useState(''); 
    const [Status,setStatus]=useState(0); 
    // const [StatusName,setStatusName]=useState(0);
    // const [LoginID,setLoginID]=useState('');
    // const [CreationDate,setCreationDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [LastDateModified,setLastDateModified]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [User10,setUser10]=useState('');


    // const [Description,setDescription]=useState('');
    // const [ExternalDocumentNo,setExternalDocumentNo]=useState('');
    // const [SearchDescription,setSearchDescription]=useState('');
    // const [SourceType,setSourceType]=useState(0);
    // const [SourceNo,setSourceNo]=useState('');
    // const [RoutingNo,setRoutingNo]=useState('');
    // const [StartingTime,setStartingTime]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [EndingTime,setEndingTime]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [DueDate,setDueDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [FinishedDate,setFinishedDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [Blocked,setBlocked]=useState(0);
    // const [LowLevelCode,setLowLevelCode]=useState(0);
    // const [Quantity,setQuantity]=useState(0);
    // const [UnitCost,setUnitCost]=useState(0);
    // const [CostAmount,setCostAmount]=useState(0);
    // const [PlannedOrderNo,setPlannedOrderNo]=useState('');
    // const [ItemNo,setItemNo]=useState('');
    // const [SimulatedOrderNo,setSimulatedOrderNo]=useState('');
    // const [StartingDateTime,setStartingDateTime]=useState(0);
    // const [EndingDateTime,setEndingDateTime]=useState(0);
    // const [WorkCenterCode,setWorkCenterCode]=useState('');
    // const [CurrencyCode,setCurrencyCode]=useState('');
    // const [CurrencyFactor,setCurrencyFactor]=useState(0);
    // const [ReasonCode,setReasonCode]=useState('');
    // const [ScrapLocation,setScrapLocation]=useState('');
    // const [Batch,setBatch]=useState(0);
    // const [PRLocationCode,setPRLocationCode]=useState('');
    // const [DFLocationCode,setDFLocationCode]=useState('');
    // const [WorkShiftCode,setWorkShiftCode]=useState('');
    // const [OrderStatus,setOrderStatus]=useState(0);
    // const [ConsumptionLocation,setConsumptionLocation]=useState('');
    // const [Open,setOpen]=useState(0);
    // const [SalesOrderNo,setSalesOrderNo]=useState('');
    // const [User1,setUser1]=useState('');
    // const [User2,setUser2]=useState('');
    // const [User3,setUser3]=useState('');
    // const [User4,setUser4]=useState('');
    // const [User5,setUser5]=useState('');
    // const [User6,setUser6]=useState('');
    // const [User7,setUser7]=useState('');
    // const [User8,setUser8]=useState('');
    // const [User9,setUser9]=useState('');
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
    // const [BlanketOrderNo,setBlanketOrderNo]=useState('');
    // const [BilltoCustomerNo,setBilltoCustomerNo]=useState('');
    // const [BilltoName,setBilltoName]=useState('');
    // const [SalespersonCode,setSalespersonCode]=useState('');
    // const [SalesLocationCode,setSalesLocationCode]=useState('');
    // const [MaterialLocationCode,setMaterialLocationCode]=useState('');
    // const [ProductLocationCode,setProductLocationCode]=useState('');
    // const [FailureLocationCode,setFailureLocationCode]=useState('');
    // const [SystemDate,setSystemDate]=useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [CloseDate,setCloseDate]=useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [SuggestedPlace,setSuggestedPlace]=useState(0);
    // const [WorkShopCode,setWorkShopCode]=useState('');
    // const [Type,setType]=useState(0);
    // const [QALocationCode,setQALocationCode]=useState('');
    // const [BatchNo,setBatchNo]=useState('');
    // const [LotNo,setLotNo]=useState('');
    // const [OriginalSuggestPlanNo,setOriginalSuggestPlanNo]=useState('');
    // const [JobNo,setJobNo]=useState('');

    
    
    const OpenInfoDetail = (item,type) => {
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
        if(h){
            let list = h.value[0];   
            if(list){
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
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);


    // const [colI,setColI]=useState([]);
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
                            FixColumn={1}
                            ArrayColumn={{
                                Title: ['Số','Bắt đầu','Kết thúc','Kho TP','Kho vật tư','Kho chuyền (sx)','Ghi chú','Ngày ghi sổ','Ngày chứng từ','Số đơn hàng','Tham chiếu','Đã tạo thẻ SX','Đã xuất VT','Đã tiêu hao','Đã hoàn thành','TTPP','Chi nhánh','Trạng thái','Người tạo','Ngày tạo','Người dùng','Ngày cập nhật'],
                                Column: ['No','StartingDate','EndingDate','LocationCode','TransferLocation','RMLocationCode','Description2','PostingDate','DocumentDate','SalesOrderNo','YourReference','Open','Transfered','Consumed','Finished','ResponsibilityCenter','SourceCode','StatusName','LoginID','CreationDate','User10','LastDateModified'      ],
                                ColumnType: ['','d','d','','','','','d','d','','','checkbox|1','checkbox|1','checkbox|1','checkbox|1','','','','','dt','','dt'],
                                ColumnClass: ['left-0','','','','','','','','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Open'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','=','!='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100,0],
                                Style: ['trSt2','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100','trSt100']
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
                                    {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && parseInt(itemSelect.Open) === 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}}/>
                                    ) : (<></>)}
                                    {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && parseInt(itemSelect.Open) === 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}}/>
                                    ) : (<></>)}
                                </div>
                                {itemSelect ? (
                                    <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>                                        
                                        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2&& parseInt(itemSelect.Open)===0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {itemSelect && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(itemSelect.Open)===0 && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Duyệt"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {itemSelect && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && parseInt(itemSelect.Open)===0 && (parseInt(itemSelect.Status) === 2) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Tạo thẻ SX"} HandleButtonClick={GenerateProductionOrderByBatch} params={{ bgstyle1: "hover:bg-emerald-200", titlestyle: "text-emerald-700 font-medium" }} />
                                        ) : (<></>)}
                                    </div>
                                ) : (<></>)}
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + itemSelect.No + "] " } params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-1 border border-t-0 border-blue-200">
                                            <RowInput valueinput={moment(itemSelect.StartingDate).format('DD/MM/yyyy')} List={null} type={0} params={{readOnly: true, allowClear: false, type: 14, kind: 'lable', id: 'RowI0122', mode: '',
                                                title: 'Bắt đầu',  bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={moment(itemSelect.EndingDate).format('DD/MM//yyyy')} List={null} type={0} params={{readOnly: true, allowClear: false, type: 16, kind: 'lable', id: 'RowI01222', mode: '',
                                                title: 'Kết thúc',  bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.LocationCode} List={null} type={0} params={{readOnly: true, allowClear: false, type: 20, kind: 'lable', id: 'RowI011', mode: '',
                                                title: 'Kho TP',  bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.TransferLocation} List={null} type={0} params={{readOnly: true, allowClear: false, type: 39, kind: 'lable', id: 'RowI0111', mode: '',
                                                title: 'Kho vật tư', bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.RMLocationCode} List={null} type={0} params={{readOnly: true, allowClear: false, type: 26, kind: 'lable', id: 'RowI012', mode: '',
                                                title: 'Kho chuyền (sx)',  bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.Description2} List={null} type={0} params={{readOnly: true , allowClear: false, type: 7, kind: 'textarea', id: 'RowI01', mode: '',
                                                title: 'Ghi chú',  bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1 w-full"}} />
                                            <RowInput valueinput={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} List={null} type={0} params={{readOnly:true, allowClear: false, type: 34, kind: 'lable', id: 'RowI0133', mode: '',
                                                title: 'Ngày ghi sổ',  bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} List={null} type={0} params={{readOnly: true, type: 35, kind: 'lable', id: 'RowInput07', mode: '',
                                                title: 'Ngày chứng từ',  bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.SalesOrderNo} List={null} type={0} params={{readOnly: true, allowClear: false, type: 48, kind: 'lable', id: 'RowI013', mode: '',
                                                title: 'Số đơn hàng',  bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.YourReference} List={null} type={0} params={{readOnly: true, allowClear: false, type: 48, kind: 'lable', id: 'RowI013', mode: '',
                                                title: 'Tham chiếu',  bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            {parseInt(itemSelect.Open) === 1 ?
                                                <RowInput valueinput={""} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 30, kind: 'checkboxed', id: 'RowI3111', mode: '', 
                                                    title: 'Đã tạo thẻ SX', bgstyle1: 'div3 ',  bgstyle2: 'w-1/3 pl-2 max-[450px]:w-full', titlestyle: '', bgstyle3: 'w-2/3 pl-1 max-[450px]:w-full', borderfull: '', inputstyle: '',cbcolor:"text-green-600" }} />
                                                :
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI3112', mode: '',
                                                    title: 'Đã tạo thẻ SX', bgstyle1: 'div3 ', bgstyle2: 'w-1/3 pl-2 max-[450px]:w-full', titlestyle: '', bgstyle3: 'w-2/3 pl-1 max-[450px]:w-full', borderfull: '', inputstyle: 'inputstyle1'
                                                }} />
                                            }{parseInt(itemSelect.Transfered) === 1 ?
                                                <RowInput valueinput={""} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 30, kind: 'checkboxed', id: 'RowI311', mode: '', 
                                                    title: 'Xuất VT', bgstyle1: 'div3 ',  bgstyle2: 'w-1/3 pl-2 max-[450px]:w-full', titlestyle: '', bgstyle3: 'w-2/3 pl-1 max-[450px]:w-full', borderfull: '', inputstyle: '',cbcolor:"" }} />
                                                :
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI311', mode: '',
                                                    title: 'Xuất VT', bgstyle1: 'div3 ', bgstyle2: 'w-1/3 pl-2 max-[450px]:w-full', titlestyle: '', bgstyle3: 'w-2/3 pl-1 max-[450px]:w-full', borderfull: '', inputstyle: 'inputstyle1'
                                                }} />
                                            }
                                            {parseInt(itemSelect.Consumed) === 1 ?
                                                <RowInput valueinput={""} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 30, kind: 'checkboxed', id: 'RowI311', mode: '', 
                                                    title: 'Tiêu hao', bgstyle1: 'div3 ',  bgstyle2: 'w-1/3 pl-2 max-[450px]:w-full', titlestyle: '', bgstyle3: 'w-2/3 pl-1 max-[450px]:w-full', borderfull: '', inputstyle: '',cbcolor:"" }} />
                                                :
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI311', mode: '',
                                                    title: 'Tiêu hao', bgstyle1: 'div3 ', bgstyle2: 'w-1/3 pl-2 max-[450px]:w-full', titlestyle: '', bgstyle3: 'w-2/3 pl-1 max-[450px]:w-full', borderfull: '', inputstyle: 'inputstyle1'
                                                }} />
                                            }
                                            {parseInt(itemSelect.Finished) === 1 ?
                                                <RowInput valueinput={""} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 30, kind: 'checkboxed', id: 'RowI311', mode: '', 
                                                    title: 'Kết thúc', bgstyle1: 'div3 ',  bgstyle2: 'w-1/3 pl-2 max-[450px]:w-full', titlestyle: '', bgstyle3: 'w-2/3 pl-1 max-[450px]:w-full', borderfull: '', inputstyle: '',cbcolor:"" }} />
                                                :
                                                <RowInput valueinput={""} List={null} type={0} params={{
                                                    readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI311', mode: '',
                                                    title: 'Kết thúc', bgstyle1: 'div3 ', bgstyle2: 'w-1/3 pl-2 max-[450px]:w-full', titlestyle: '', bgstyle3: 'w-2/3 pl-1 max-[450px]:w-full', borderfull: '', inputstyle: 'inputstyle1'
                                                }} />
                                            }
                                            <RowInput valueinput={itemSelect.ResponsibilityCenter} List={null} type={0} params={{readOnly: typeModal === 22 ? true : false, allowClear: false, type: 46, kind: 'lable', id: 'RowI0133', mode: '',
                                                title: 'TTPP',  bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.SourceCode} List={null} type={0} params={{readOnly: true, allowClear: false, type: 32, kind: 'lable', id: 'RowI0144', mode: '',
                                                title: 'Chi nhánh', bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            {itemSelect && parseInt(itemSelect.Open) === 0?
                                                <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{
                                                    readOnly: false, allowClear: false, showSearch: true, type: 1, kind: "lable", id: "Rlb02", mode: "",
                                                    title: "Trạng thái", bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1 border-[#d6d6d6] border-b",
                                                    inputstyle: `text-[13px] mb-1 md:mb-0 font-medium block px-2 py-1 w-auto rounded-sm ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                        (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ? "BoxSt2" : ((parseInt(itemSelect.Status) === 3 ? "BoxSt3" :
                                                            ((parseInt(itemSelect.Status) === 4 ? "BoxSt4" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))))))}`
                                                }} />:<></>}
                                            <RowInput valueinput={itemSelect.LoginID + " " + moment(itemSelect.CreationDate).format('DD/MM/yyyy')} List={null} type={0} params={{readOnly: true, allowClear: false, type: 32, kind: 'lable', id: 'RowI0144', mode: '',
                                                title: 'Tạo', bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", 
                                                inputstyle: `block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b pl-1 min-h-8 content-end text-[13px]`}} />
                                            <RowInput valueinput={itemSelect.User10 + " " + moment(itemSelect.LastDateModified).format('DD/MM/yyyy HH:mm')} List={null} type={0} params={{readOnly: true, allowClear: false, type: 32, kind: 'lable', id: 'RowI0144', mode: '',
                                                title: 'Cập nhật', bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "text-[13px] block mb-1 md:mb-0 pr-3 border-[#d6d6d6] border-b min-h-8 content-end"}} />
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
                                            <WorkOrderLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Danh sách phân rã vật tư LSX"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <MFGProductionOrderComponent type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} headerOpen={itemSelect.Open} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Routing"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <MFGProductionOrderRoutingLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} headerOpen={itemSelect.Open} />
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

