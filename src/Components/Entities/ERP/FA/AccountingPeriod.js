import { useEffect, useState } from 'react';
import { BsSearch, BsArrowClockwise } from "react-icons/bs";//BsInfo
// import {FaPlus} from "react-icons/fa6";
// import { MdClose,MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
// import { TbArrowBackUpDouble } from "react-icons/tb";
// import {RiEdit2Line} from "react-icons/ri";
import { TfiFilter } from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoMdCheckbox, IoIosLock,IoIosUnlock  } from "react-icons/io";//IoIosTrash
import { TbLock,TbLockOpen } from "react-icons/tb";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import { IoPaperPlaneOutline } from "react-icons/io5";
//import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
// import TabContent from '../../../Views/TabContent/TabContent';


export default function AccountingPeriod(props) {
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
            ResetValueColumn();
       
        } 
        //else if (type === 2 || type === 22 || type === "d") {
        //     if (item) {
        //         let sc = AccessData.IsDBNULL(item.SourceCode, '');
        //         let rp = AccessData.IsDBNULL(item.ResponsibilityCenter, '');
        //         setRowID(AccessData.IsDBNULL(item.RowID, 0));
        //         setNo(AccessData.IsDBNULL(item.No, ''));
        //         setDescription(AccessData.IsDBNULL(item.Description, ''));
        //         setLocationCode(AccessData.IsDBNULL(item.LocationCode, ''));
        //         setRMLocationCode(AccessData.IsDBNULL(item.RMLocationCode, ''));
        //         setTransferLocation(AccessData.IsDBNULL(item.TransferLocation, ''));
        //         setScrapLocation(AccessData.IsDBNULL(item.ScrapLocation, ''));
        //         setWorkCenterCode(AccessData.IsDBNULL(item.WorkCenterCode, ''));
        //         setSourceCode(sc);
        //         setResponsibilityCenter(rp);
        //         setStatus(AccessData.IsDBNULL(item.Status, 0));
        //         setBlocked(AccessData.IsDBNULL(item.Blocked, 0));
        //         setTransfered(AccessData.IsDBNULL(item.Transfered, 0));
        //         setConsumed(AccessData.IsDBNULL(item.Consumed, 0));
        //         setFinished(AccessData.IsDBNULL(item.Finished, 0));

        //         // setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
        //         // setSearchDescription(AccessData.IsDBNULL(item.SearchDescription, ''));
        //         // setDescription2(AccessData.IsDBNULL(item.Description2, ''));
        //         // setCreationDate(moment(item.CreationDate).format('yyyy-MM-DD HH:mm'));
        //         // setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
        //         // setSourceType(AccessData.IsDBNULL(item.SourceType, 0));
        //         // setSourceNo(AccessData.IsDBNULL(item.SourceNo, ''));
        //         // setRoutingNo(AccessData.IsDBNULL(item.RoutingNo, ''));
        //         // setStartingTime(moment(item.StartingTime).format('yyyy-MM-DD HH:mm'));
        //         // setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD HH:mm'));
        //         // setEndingTime(moment(item.EndingTime).format('yyyy-MM-DD HH:mm'));
        //         // setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD HH:mm'));
        //         // setDueDate(moment(item.DueDate).format('yyyy-MM-DD HH:mm'));
        //         // setFinishedDate(moment(item.FinishedDate).format('yyyy-MM-DD HH:mm'));
        //         // setBlocked(AccessData.IsDBNULL(item.Blocked, 0));
        //         // setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
        //         // setItemNo(AccessData.IsDBNULL(item.ItemNo, ''));
        //         // setLowLevelCode(AccessData.IsDBNULL(item.LowLevelCode, 0));
        //         // setQuantity(AccessData.IsDBNULL(item.Quantity, 0));
        //         // setUnitCost(AccessData.IsDBNULL(item.UnitCost, 0));
        //         // setCostAmount(AccessData.IsDBNULL(item.CostAmount, 0));
        //         // setPlannedOrderNo(AccessData.IsDBNULL(item.PlannedOrderNo, ''));
        //         // setSimulatedOrderNo(AccessData.IsDBNULL(item.SimulatedOrderNo, ''));
        //         // setStartingDateTime(AccessData.IsDBNULL(item.StartingDateTime, 0));
        //         // setEndingDateTime(AccessData.IsDBNULL(item.EndingDateTime, 0));
        //         // setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD HH:mm'));
        //         // setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD HH:mm'));
        //         // setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode, ''));
        //         // setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor, 0));
        //         // setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));
        //         // setWorkOrderNo(AccessData.IsDBNULL(item.WorkOrderNo, ''));
        //         // setBatch(AccessData.IsDBNULL(item.Batch, 0));
        //         // setPRLocationCode(AccessData.IsDBNULL(item.PRLocationCode, ''));
        //         // setDFLocationCode(AccessData.IsDBNULL(item.DFLocationCode, ''));
        //         // setWorkShiftCode(AccessData.IsDBNULL(item.WorkShiftCode, ''));
        //         // setOrderStatus(AccessData.IsDBNULL(item.OrderStatus, 0));
        //         // setUser1(AccessData.IsDBNULL(item.User1, ''));
        //         // setUser2(AccessData.IsDBNULL(item.User2, ''));
        //         // setUser3(AccessData.IsDBNULL(item.User3, ''));
        //         // setUser4(AccessData.IsDBNULL(item.User4, ''));
        //         // setUser5(AccessData.IsDBNULL(item.User5, ''));
        //         // setUser6(AccessData.IsDBNULL(item.User6, ''));
        //         // setUser7(AccessData.IsDBNULL(item.User7, ''));
        //         // setUser8(AccessData.IsDBNULL(item.User8, ''));
        //         // setUser9(AccessData.IsDBNULL(item.User9, ''));
        //         // setUser10(AccessData.IsDBNULL(item.User10), ''));
        //         // setUser1Date(moment(item.User1Date).format('yyyy-MM-DD HH:mm'));
        //         // setUser2Date(moment(item.User2Date).format('yyyy-MM-DD HH:mm'));
        //         // setUser3Date(moment(item.User3Date).format('yyyy-MM-DD HH:mm'));
        //         // setUser4Date(moment(item.User4Date).format('yyyy-MM-DD HH:mm'));
        //         // setUser5Date(moment(item.User5Date).format('yyyy-MM-DD HH:mm'));
        //         // setUser6Date(moment(item.User6Date).format('yyyy-MM-DD HH:mm'));
        //         // setUser7Date(moment(item.User7Date).format('yyyy-MM-DD HH:mm'));
        //         // setUser8Date(moment(item.User8Date).format('yyyy-MM-DD HH:mm'));
        //         // setUser9Date(moment(item.User9Date).format('yyyy-MM-DD HH:mm'));
        //         // setUser10Date(moment(item.User10Date).format('yyyy-MM-DD HH:mm'));
        //         // setTransfered(AccessData.IsDBNULL(item.Transfered, 0));
        //         // setConsumed(AccessData.IsDBNULL(item.Consumed, 0));
        //         // setFinished(AccessData.IsDBNULL(item.Finished, 0));
        //         // setVersionCode(AccessData.IsDBNULL(item.VersionCode, ''));
        //         // setConsumptionLocation(AccessData.IsDBNULL(item.ConsumptionLocation, ''));
        //         // setLocationError(AccessData.IsDBNULL(item.LocationError, ''));
        //         // setLotSize(AccessData.IsDBNULL(item.LotSize, 0));
        //         // setYourReference(AccessData.IsDBNULL(item.YourReference, ''));

                
        //         (async () => {
        //             let h = await AccessData.GetListLocation(idsql, pwsql, "");
        //             if (h) {
        //                 let l = h.value[0];
        //                 if(l){
        //                     let newdt3 = l.filter((item) => {
        //                         return sc === item.item.SourceCode && rp === item.item.ResponsibilityCenter;
        //                     });                        
        //                     setListLocation(newdt3);
        //                 }
        //             }
        //             h = await AccessData.GetListWorkCenter(idsql, pwsql, "");
        //             if (h) {
        //                 let l = h.value[0];
        //                 if (l) {
        //                     let newdt3 = l.filter((item) => {
        //                         return sc === item.item.SourceCode;
        //                     });
        //                     setListWorkCenter(newdt3);
        //                 }
        //             }
        //         })();
        //     }
        // } else if (type === 3) {
        //     setFFPPostingDate(moment(new Date()).format('yyyy-MM-DD'));
        //     if (item) { 
        //         (async () => {
        //             let h = await AccessData.GetListLocation(idsql, pwsql, "");
        //             if (h) {
        //                 let l = h.value[0];
        //                 if(l){ 
        //                     let sc = AccessData.IsDBNULL(itemSelect.SourceCode, '');
        //                     let rp = AccessData.IsDBNULL(itemSelect.ResponsibilityCenter, '');      
        //                     let newdt3 = l.filter((item) => {
        //                         return sc === item.item.SourceCode && rp === item.item.ResponsibilityCenter;
        //                     });                        
        //                     setListLocation(newdt3);
        //                 }
        //             }
        //         })();
        //     }
        // } else if (type === 4) {
        //     if (item) { 
        //         setFFPPostingDate(moment(new Date()).format('yyyy-MM-DD'));
        //         (async () => {
        //             let h = await AccessData.GetListLocation(idsql, pwsql, "");
        //             if (h) {
        //                 let l = h.value[0];
        //                 if(l){ 
        //                     let sc = AccessData.IsDBNULL(itemSelect.SourceCode, '');
        //                     let rp = AccessData.IsDBNULL(itemSelect.ResponsibilityCenter, '');      
        //                     let newdt3 = l.filter((item) => {
        //                         return sc === item.item.SourceCode && rp === item.item.ResponsibilityCenter;
        //                     });                        
        //                     setListLocation(newdt3);
        //                 }
        //             }
        //         })();
        //     }
        // }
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
        }
         else if(typeModal===1){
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
                                    <RowInput valueinput={ffStartingDate} List={null} type={0} params={{
                                        readOnly:false, allowClear: true, type: 506, kind: 'date', id: 'RowInput506', mode: '',
                                        title: 'Ngày bắt đầu',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                                    }} HandlerChange={HandlerRowInputChange} /></div>
                                <div className='flex items-center mb-2 w-full'>
                                    <RowInput valueinput={ffNumber} List={null} type={0} params={{
                                        readOnly: false, allowClear: true, type: 507, kind: 'int', id: 'RowInput507', mode: '',
                                        title: 'Số kỳ',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                                    }} HandlerChange={HandlerRowInputChange} /></div>

                                <div className='flex items-center mb-2 w-full'>
                                    <RowInput valueinput={ffDur} List={null} type={0} params={{
                                        readOnly: false, allowClear: true, type: 508, kind: 'int', id: 'RowInput508', mode: '', 
                                        title: 'Khoảng cách',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                                    }} HandlerChange={HandlerRowInputChange} /></div>


                            </div>
                            <div className="footerModal">
                                {typeModal === 1 ? (
                                    <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                        type="button" onClick={debounce(() => { FAPeriodCreate(); }, 500)}>
                                        Thực hiện
                                    </button>
                                ) : (null)} 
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
                    <div className="bodyModal2 flex flexjustify-center items-center w-[500px] max-[499px]:w-full flex-wrap">
                        <RowInput valueinput={ffFromDate} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 501, kind: "date", id: "FFRowInput501", mode: "",
                            title: "Kỳ kế toán", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        {/* <RowInput valueinput={ffToDate} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 502, kind: "date", id: "FFRowInput502", mode: "",
                            title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} /> */}
                        <RowInput valueinput={ffNewFiscalYear} List={listNewFiscalYear} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 503, kind: "select", id: "FFRowInput503", mode: "",
                            title: "Năm tài khóa mới", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />       
                        <RowInput valueinput={ffClosed} List={listClosed} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 504, kind: "select", id: "FFRowInput504", mode: "",
                            title: "Tạm khóa", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />  
                        <RowInput valueinput={ffDateLocked} List={listDateLocked} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 505, kind: "select", id: "FFRowInput505", mode: "",
                            title: "Khóa kỳ kế toán", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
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
    const [listClosed] = useState([{value:'',label:"Tất cả"},{value:"0",label:"Không khóa"},{value:'1',label:"Đã khóa"}]);   
    const [listNewFiscalYear] = useState([{value:'',label:"Tất cả"},{value:"0",label:"Không"},{value:'1',label:"Mới"}]);   
    const [listDateLocked] = useState([{value:'',label:"Tất cả"},{value:"0",label:"Không khóa"},{value:'1',label:"Đã khóa"}]);   
    const [ffNewFiscalYear, setFFNewFiscalYear] = useState('');
    const [ffDateLocked, setFFDateLocked] = useState('');
    const [ffClosed, setFFClosed] = useState('');
    // const [ffWorkCenter, setFFWorkCenter] = useState('');
    // const [ffWorkOrderNo, setFFWorkOrderNo] = useState('');
    // const [ffSourceCode, setFFSourceCode] = useState(props.data.tb[0].SourceCode);
    // const [ffRespon, setFFRespon] = useState(props.data.tb[0].ResponsibilityCenter);
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).startOf('years').format('yyyy-MM-01'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).endOf('years').format('yyyy-MM-DD'));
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
            // setRowID(0);
            // setNo('');
            // setDescription('');
            // setRMLocationCode('');
            // setLocationCode('');
            // setTransferLocation('');
            // setScrapLocation('');
            // setWorkCenterCode('');
            // setSourceCode('');
            // setResponsibilityCenter('');
            // setStatus(0);
            // setBlocked(0);
            // setTransfered(0);
            // setConsumed(0);
            // setFinished(0);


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

            setFFStartingDate(moment(new Date()).format('yyyy-MM-01'));
            setFFDur(0);
            setFFNumber(0);
            setItemSelect([]);
        }
    }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT a.[Starting Date] StartingDate,a.[Name] Name,a.[New Fiscal Year] NewFiscalYear,a.[Closed] Closed,a.[Date Locked] DateLocked,a.[Responsibility Center] ResponsibilityCenter,a.[Source Code] SourceCode,a.[RowID] RowID
        FROM [Accounting Period] a 
        WHERE CONVERT(DATE,a.[Starting Date]) BETWEEN '${ffFromDate}' AND '${ffToDate}' 
        ${ffNewFiscalYear!==""?"AND a.[New Fiscal Year]="+ffNewFiscalYear:""}
        ${ffDateLocked!==""?"AND a.[Date Locked]="+ffDateLocked:""}
        ${ffClosed!==""?"AND a.[Closed]="+ffClosed:""}
        ORDER BY a.[RowID] `;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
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
    const FAPeriodCreate = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        if(ffStartingDate==""){
            check=1;
            error+="Bạn chưa chọn ngày bắt đầu của kỳ kế toán mới cần tạo???\r\n";
        }
        if(parseInt(ffNumber)<1){
            check=1;
            error+="Bạn chưa chọn số kỳ kế toán của kỳ kế toán mới cần tạo???\r\n";
        }
        if(parseInt(ffDur)<1){
            check=1;
            error+="Bạn chưa chọn khoảng cách kỳ kế toán của kỳ kế toán mới cần tạo???\r\n";
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let pC = await AccessData.APIFAPeriodCreate(idsql, pwsql,ffStartingDate,ffNumber,ffDur, userID.toString().toUpperCase());
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                ResetValueColumn();
                CloseModal();
                OpenNotic(0, "Success", "Bạn đã tạo kỳ kế toán " + moment(ffStartingDate).format('DD/MM/yyyy') + " thành công!!!", 's', null);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể tạo kỳ kế toán???\r\n" + pC.value[0].toString(), 'e', null);
            }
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


    const ResetPage = async () => {
        await GetListDef(PageF);
        setTabview("g");
        //ResetValueColumn();
        setItemSelect([]);
    }

    const HandlerRowInputChange = (value, type , item) => { 
        setLoading(true);
        if (type === 501) {
            setffFromDate(moment(value).startOf('years').format('yyyy-MM-01'));
            setffToDate(moment(value).endOf('years').format('yyyy-MM-DD'));
        } 
        else if (type === 503) {
            setFFNewFiscalYear(value);
        } 
        else if (type === 504) {
            setFFClosed(value);
        } 
        else if (type === 505) {
            setFFDateLocked(value);
        } 
        else if (type === 506) {
            setFFStartingDate(moment(value).format('yyyy-MM-01'));
            setffFromDate(moment(value).startOf('years').format('yyyy-MM-DD'));
            setffToDate(moment(value).endOf('years').format('yyyy-MM-DD'));
        } 
        else if (type === 507) {
            setFFNumber(value);
        } 
        else if (type === 508) {
            setFFDur(value);
        } 
        // else if (type === 502) {
        //     setffToDate(moment(value).format('yyyy-MM-DD'));
        // }
        setLoading(false);
    }    
    // const OpenInfoDetail = (item, type) => {
    //     ResetValueColumn();
    //     setItemSelect(item);
    //     setTabview(type);
    // }

    // const [listWorkCenter, setListWorkCenter] = useState([]);
    // const [ListSourceCode, setListSourceCode] = useState([]);
    // const [ListRespon, setListRespon] = useState([]);
    // const WorkOrderEditOpen= async () => {
    //     setLoading(true);
    //     let check = 0;
    //     let error = '';
    //     let n = AccessData.IsDBNULL(itemSelect.No, "");
    //     let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
    //     if (!itemSelect || rid < 1 || n === "") {
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ liệu để điều chỉnh nhập thành phẩm.\r\n';
    //     }
    //     if (itemSelect.Status <2 || itemSelect.Status > 8) {
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể điều chỉnh nhập thành phẩm.\r\n';
    //     } 
    //     if (check > 0) {
    //         OpenNotic(0, "Lỗi", error, 'e', null);
    //     } else {

    //         let strSQL = `SELECT a.*,(a.[Quantity] - a.[FinishedQuantity]) QtyToReceive2 FROM [ViewProductionOrderLine] a
    //         WHERE a.ProdOrderNo=N'${AccessData.IsDBNULL(n)}'  
    //         ORDER BY a.RowID`;
    //         console.log(strSQL);
    //         let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
    //         if(h){
    //             let list = h.value[0]; 
    //             if(list){
    //                 setListOpenPickItem(list);
    //                 setFFPLocation("");
    //                 OpenModal(4,"Điều chỉnh nhập thành phẩm [#" + n +"]","","",itemSelect);
    //             }
    //         }
    //     }
    //     setLoading(false);

    // }   
    // const ApproveProductionFinshed = async () => {
    //     setLoading(true);
    //     let check = 0;
    //     let error = '';
    //     let n = AccessData.IsDBNULL(itemSelect.No, "");
    //     let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
    //     if (!itemSelect || rid < 1 || n === "") {
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ để yêu cầu nhập thành phẩm.\r\n';
    //     }
    //     if (itemSelect.Status <2) {
    //         check = 1;
    //         error += 'Trạng thái dữ liệu không thể yêu cầu nhập thành phẩm.\r\n';
    //     } 
    //     if (itemSelect.Finished > 0) {
    //         check = 1;
    //         error += 'Phiếu đã yêu cầu nhập thành phẩm, không thể yêu cầu tiếp.\r\n';
    //     } 
    //     if (check > 0) {
    //         OpenNotic(0, "Lỗi", error, 'e', null);
    //     } else {
    //         let sql = "";
    //         for(let i=0; i < listOpenPickItem.length;i++){
    //             let lc = AccessData.IsDBNULL(ffPLocation,"");
    //             let r = listOpenPickItem[i];
    //             if(lc===""){lc=AccessData.IsDBNULL(itemSelect.LocationCode,"");}
    //             sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Line",
    //                 "[Remaining Quantity]="+AccessData.IsDBNULL(r.QtyToReceive2,0)+",[Location Code]=N'"+lc+"'"
    //                 , "[RowID]=" + AccessData.IsDBNULL(r.RowID)+" AND [Prod_ Order No_]=N'"+n+"'");
    //         }
    //         if (sql !== "") {
    //             sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Production Order Header",
    //                 "[Finished]=3,[Posting Date]='"+ffPPostingDate+"'" , "[RowID]=" +rid +" AND [No_]=N'"+n+"'");
    //             //console.log(sql);
    //             let pC = await AccessData.SetDatabase(idsql, pwsql,sql);
    //             if (pC.value[0].toString() === "success") {
    //                 ResetValueColumn();
    //                 setFFPLocation("");
    //                 CloseModal();
    //                 OpenNotic(0, "Success", "Bạn đã yêu cầu nhập thành phẩm " + n + " thành công!!!", 's', null);
    //                 //await GetListDef(PageF);
    //                 await ReloadDataSelected(n);
    //             } else {
    //                 console.log(pC.value[0].toString());
    //                 OpenNotic(0, "Error", "Lỗi không thể điều chỉnh số lượng xuất vật tư??? " + pC.value[0].toString(), 'e', null);
    //             }
    //         } 
    //     }
    //     setLoading(false);
    // }




    // const [colI,setColI]=useState([]);
    
    const [ffStartingDate, setFFStartingDate] = useState(moment(new Date()).format('yyyy-MM-01'));
    const [ffDur, setFFDur] = useState(0);
    const [ffNumber, setFFNumber] = useState(0);

    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới kỳ kế toán","",'',null);
    }

    const ClockPeriod = async () => {
        setLoading(true);
        let check = 0;
        let error = '';        
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);    
        let rClosed = AccessData.IsDBNULL(itemSelect.Closed, 0);       
        if(rid < 1){
            check=1;
            error+="Bạn chưa chọn kỳ kế toán cần tạm khóa???\r\n";
        }
        if(rClosed === 1){
            check=1;
            error+="Kỳ kế toán đã tạm khóa, không thể tạm khóa tiếp???\r\n";
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql,"Accounting Period","[Closed]=1","[RowID]="+rid);
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                ResetValueColumn();
                CloseModal();
                OpenNotic(0, "Success", "Bạn đã tạm khóa kỳ kế toán " + moment(itemSelect.StartingDate).format('DD/MM/yyyy') + " thành công!!!", 's', null);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể tạm khóa kỳ kế toán???\r\n" + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const UnClockPeriod = async () => {
        setLoading(true);
        let check = 0;
        let error = '';        
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);        
        let rClosed = AccessData.IsDBNULL(itemSelect.Closed, 0);     
        if(rid < 1){
            check=1;
            error+="Bạn chưa chọn kỳ kế toán cần mở tạm khóa???\r\n";
        }
        if(rClosed !== 1){
            check=1;
            error+="Kỳ kế toán đã mở tạm khóa, không thể mở tạm khóa tiếp???\r\n";
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql,"Accounting Period","[Closed]=0","[RowID]="+rid);
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                ResetValueColumn();
                CloseModal();
                OpenNotic(0, "Success", "Bạn đã mở tạm khóa kỳ kế toán " + moment(itemSelect.StartingDate).format('DD/MM/yyyy') + " thành công!!!", 's', null);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể mở tạm khóa kỳ kế toán???\r\n" + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const DateClockPeriod = async () => {
        setLoading(true);
        let check = 0;
        let error = '';        
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);    
        let rClosed = AccessData.IsDBNULL(itemSelect.DateLocked, 0);       
        if(rid < 1){
            check=1;
            error+="Bạn chưa chọn kỳ kế toán cần khóa???\r\n";
        }
        if(rClosed === 1){
            check=1;
            error+="Kỳ kế toán đã khóa, không thể khóa tiếp???\r\n";
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql,"Accounting Period","[Date Locked]=1","[RowID]="+rid);
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                ResetValueColumn();
                CloseModal();
                OpenNotic(0, "Success", "Bạn đã khóa kỳ kế toán " + moment(itemSelect.StartingDate).format('DD/MM/yyyy') + " thành công!!!", 's', null);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể khóa kỳ kế toán???\r\n" + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const UnDateClockPeriod = async () => {
        setLoading(true);
        let check = 0;
        let error = '';        
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);    
        let rClosed = AccessData.IsDBNULL(itemSelect.DateLocked, 0);       
        if(rid < 1){
            check=1;
            error+="Bạn chưa chọn kỳ kế toán cần mở khóa???\r\n";
        }
        if(rClosed !== 1){
            check=1;
            error+="Kỳ kế toán đã mở khóa, không thể mở khóa tiếp???\r\n";
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql,"Accounting Period","[Date Locked]=0","[RowID]="+rid);
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                ResetValueColumn();
                CloseModal();
                OpenNotic(0, "Success", "Bạn đã mở khóa kỳ kế toán " + moment(itemSelect.StartingDate).format('DD/MM/yyyy') + " thành công!!!", 's', null);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể mở khóa kỳ kế toán???\r\n" + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    
    useEffect(() => {
        (async () => {
            await GetListDef(1);
            // let OSc = "";
            // if (props.data.tb[0].SourceCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].SourceCode.toString(), 0); }
            // let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
            // if (h) {
            //     let l = h.value[0];
            //     setListSourceCode(l);
            // }
            // OSc = "";
            // if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
            // h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
            // if (h) {
            //     let l = h.value[0];
            //     setListRespon(l);
            // }
            // OSc = "";
            // if (props.data.tb[0].SourceCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "a.[Source Code]", props.data.tb[0].SourceCode.toString(), 0); }
            // h = await AccessData.GetListWorkCenter(idsql, pwsql, OSc);
            // if (h) {
            //     let l = h.value[0];
            //     if (l) {
            //         setListWorkCenter(l);
            //     }
            // }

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
                        <Button type={0} {...props} item={null} hide={false} title={"Reload dữ liệu"} HandleButtonClick={ResetPage} params={{ bgstyle1: "bg-blue-800 hover:bg-blue-700", wh: "" }}
                            icon={<BsArrowClockwise size={18} color='#fff' />} />   
                        {parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 ? (
                           <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
                        ) : (null)}                     
                        {itemSelect && parseInt(itemSelect.Closed)!==1 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 )? (
                            <Button type={0} {...props} item={null} hide={false} title={"Tạm khóa kỳ kế toán"} HandleButtonClick={ClockPeriod} params={{ bgstyle1: "bg-gray-400 hover:bg-gray-500", wh: "" }}
                                icon={<TbLock size={20} color='#fff' />} />
                        ) : (null)}   
                        {itemSelect && parseInt(itemSelect.Closed)===1 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Mở tạm khóa kỳ kế toán"} HandleButtonClick={UnClockPeriod} params={{ bgstyle1: "bg-gray-400 hover:bg-gray-500", wh: "" }}
                                icon={<TbLockOpen size={20} color='#fff' />} />
                        ) : (null)} 
                        {itemSelect && parseInt(itemSelect.DateLocked)!==1 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Khóa kỳ kế toán"} HandleButtonClick={DateClockPeriod} params={{ bgstyle1: "bg-gray-700 hover:bg-gray-800", wh: "" }}
                                icon={<IoIosLock size={20} color='#fff' />} />
                        ) : (null)}   
                        {itemSelect && parseInt(itemSelect.DateLocked)===1 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Mở khóa kỳ kế toán"} HandleButtonClick={UnDateClockPeriod} params={{ bgstyle1: "bg-gray-700 hover:bg-gray-800", wh: "" }}
                                icon={<IoIosUnlock size={20} color='#fff' />} />
                        ) : (null)} 

                        {/* {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin' onClick={() => { OpenInfoDetail(itemSelect, "d"); }}>
                                <BsInfo size={20} color='#fff' />
                            </div>
                        ) : (null)} */}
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
                                    <th className='whitespace-nowrap'>{'Ngày bắt đầu'}</th>
                                    <th className='whitespace-nowrap'>{'Tên'}</th>
                                    <th className='whitespace-nowrap'>{'Năm tài khóa mới'}</th>                                   
                                    <th className='whitespace-nowrap'>{'Tạm khóa'}</th>
                                    <th className='whitespace-nowrap'>{'Khóa kỳ kế toán'}</th>                                    
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter && listDefFilter.map((item, i) => {
                                    let cs = ""
                                    let st = parseInt(item.OrderStatus);        
                                    if(st===100){cs = "trSt100";}                           
                                    let rClosed = AccessData.IsDBNULL(item.Closed,0);
                                    let rDateLocked = AccessData.IsDBNULL(item.DateLocked,0);
                                    let rNewFiscalYear = AccessData.IsDBNULL(item.NewFiscalYear,0);
                                    let textb = "";
                                    let cscb = "text-[#1c00d4]";
                                    if(rNewFiscalYear===1){
                                        cscb = "text-blue-700";
                                        cs = "bg-blue-100 " + cscb;
                                        textb = "text-sm font-semibold";
                                    }
                                    if(rClosed===1){
                                        cscb = "text-red-700";
                                        cs = "bg-gray-400 " + cscb;
                                        textb = "text-sm font-semibold";
                                    }
                                    if(rDateLocked===1){
                                        cscb = "text-green-500";
                                        cs = "bg-black " + cscb;
                                        textb = "text-sm font-semibold";
                                    }
                                    if (itemSelect && item.RowID === itemSelect.RowID) { cs = "trSelect"; }
                                    return (
                                        <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item) }}>
                                            <td className={`colnowrap ${textb}`}>{moment(item.StartingDate).format('DD/MM/yyyy')}</td>
                                            <td className={`colnowrap ${textb}`}>{AccessData.IsDBNULL(item.Name, '')}</td>
                                            <td className={`colnowrap ${textb}`}>{rNewFiscalYear === 1?(<IoMdCheckbox className={`m-auto ${cscb}`} size={16}/>) : (null)}</td>
                                            <td className={`colnowrap ${textb}`}>{rClosed === 1?(<IoMdCheckbox className={`m-auto ${cscb}`} size={16}/>) : (null)}</td>
                                            <td className={`colnowrap ${textb}`}>{rDateLocked===1?(<IoMdCheckbox className={`m-auto ${cscb}`} size={16}/>):(null)}</td>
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

