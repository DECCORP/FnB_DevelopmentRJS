import { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import {MdOutlineCheckBox} from "react-icons/md";
// import { GrClose } from "react-icons/gr";
//import {TfiFilter} from "react-icons/tfi";
//import { FaList } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
//import {BsArrowClockwise, BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
// import {RiEdit2Line} from "react-icons/ri";
// import { FaPlus } from "react-icons/fa";
// import { IoIosTrash } from "react-icons/io";//IoIosTrash,
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
// import Loading2 from '../../../Assets/Loading2.gif';
// import { debounce } from "lodash";
// import moment from "moment";
// import RowInput from "../../../Views/RowInput/RowInput";
// import Button from "../../../Views/Button/Button";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";
// import RowInput from "../../../Views/RowInput/RowInput";
// import Button from "../../../Views/Button/Button";
// import IVShowBufferItemQuantity from './IVShowBufferItemQuantity';
//import moment from "moment";

export default function ItemJournalLineLotNoPosted(props) {
    // const nagative = useNavigate(); 
    //const codemenu =  useState(props.codemenu);   
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    //const [MenuRoles, setMenuRoles] = useState([]);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userPWD] = useState(props.data.tb[0].MasterTable9);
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
    // const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport);
    const [type] = useState(props.type);
    //console.log(type);
    //const [title] = useState(props.title);
    //const [params] = useState(props.params);
    const [header, setHeader] = useState(props.header);

    // const [showModal, setShowModal] = useState(false);
    // const [typeModal, setTypeModal] = useState('');
    // const [typeWModal, setTypeWModal] = useState('');
    // const [titleModal, setTitleModal] = useState('');
    // const [contentModal, setContentModal] = useState('');
    // //const [itemModal, setItemModal] = useState('');

    // const OpenModal = (type,title,content,typeW,item) =>{
    //     setShowModal(true);
    //     setTypeModal(type);
    //     setTitleModal(title);
    //     setContentModal(content);
    //     setTypeWModal(typeW.toLowerCase());
    //     //setItemModal(item);
    //     if(type===1){
    //         ResetValueColumn();
    //     }else if(type===2){
    //         if(item){
    //             setRowID(AccessData.IsDBNULL(item.RowID, 0));
    //             setDocumentNo(AccessData.IsDBNULL(item.DocumentNo, ''));
    //             setItemNo(AccessData.IsDBNULL(item.ItemNo, ''));
    //             setLotNo(AccessData.IsDBNULL(item.LotNo, ''));
    //             setQuantity(AccessData.IsDBNULL(item.Quantity, 0));
    //             //setStatus(AccessData.IsDBNULL(item.Status, 0));
    //             setLineNo(AccessData.IsDBNULL(item.LineNo, 0));
    //             setExpirationDate(moment(item.ExpirationDate).format('yyyy-MM-DD'));
    //             setSourceNo(AccessData.IsDBNULL(item.SourceNo, ''));
    //             setQtyperUnitofMeasure(AccessData.IsDBNULL(item.QtyperUnitofMeasure, 1));
    //             setUnitofMeasure(AccessData.IsDBNULL(item.UnitofMeasure, ''));
    //             setUserID(AccessData.IsDBNULL(item.UserID, ''));
    //             setUnitofMeasure2(AccessData.IsDBNULL(item.UnitofMeasure2, ''));
    //             setQtyperUnitofMeasure2(AccessData.IsDBNULL(item.QtyperUnitofMeasure2, 1));
    //             setAppliestoDocNo(AccessData.IsDBNULL(item.AppliestoDocNo, ''));
    //             // setIndexNumber(AccessData.IsDBNULL(item.IndexNumber, 0));

    //         }
    //     }
    // }
    // const CloseModal = () =>{
    //     setShowModal(false);
    //     setTypeModal('');
    //     setTitleModal('');
    //     setContentModal('');
    //     setTypeWModal('');
    // }
    // const ReturnModal = () =>{
    //     if(typeModal===0){
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal0">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentModal}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal0">
    //                     <button className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => CloseModal()}>
    //                         Close
    //                     </button>
    //                     {/* <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => setShowModal(false)}>
    //                         Save Changes
    //                     </button> */}
    //                 </div>
    //             </div>
    //         );
    //     } else if (typeModal === 1 || typeModal === 2) {
    //         //let bgro = "";
    //         //if(typeModal===2 || typeModal===22){bgro = "bg-gray-100 text-gray-500";}
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={LotNo} List={null} type={0} params={{
    //                             readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: 'input', id: 'RowI4', mode: '',
    //                             title: 'Số lô',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={ExpirationDate} List={null} type={0} params={{
    //                             readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'date', id: 'RowI8', mode: '',
    //                             title: 'Hạn sử dụng',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={Quantity} List={null} type={0} params={{
    //                             readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'decimal', id: 'RowI5', mode: '',
    //                             title: 'Số lượng',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={UnitofMeasure} List={ListItemUOM} type={0} params={{
    //                             readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'selectwitem', id: 'RowI11', mode: '',
    //                             title: 'ĐVT',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={QtyperUnitofMeasure} List={null} type={0} params={{
    //                             readOnly: true, allowClear: false, type: 10, kind: 'decimal', id: 'RowI10', mode: '',
    //                             title: 'Số lượng quy đổi',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <>
    //                         {/* <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                                 <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'input', id: 'RowI2', mode: '', title: 'Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                                 <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ItemNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'input', id: 'RowI3', mode: '', title: 'Item No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                                 <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'int', id: 'RowI6', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                                 <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LineNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'int', id: 'RowI7', mode: '', title: 'Line No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                                 <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SourceNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'input', id: 'RowI9', mode: '', title: 'Source No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                                 <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={UserID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'input', id: 'RowI12', mode: '', title: 'UserID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                                 <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={UnitofMeasure2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'input', id: 'RowI13', mode: '', title: 'Unit of Measure 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                                 <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={QtyperUnitofMeasure2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'decimal', id: 'RowI14', mode: '', title: 'Qty_ per Unit of Measure 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                                 <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={AppliestoDocNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'input', id: 'RowI15', mode: '', title: 'Applies-to Doc_ No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                                 <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={IndexNumber} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'decimal', id: 'RowI16', mode: '', title: 'Index Number', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
    //                     </>

    //                 </div>
    //                 <div className="footerModal">
    //                     {parseInt(RowID) < 1 && typeModal === 1 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
    //                             Thêm mới
    //                         </button>
    //                     ) : (null)}
    //                     {parseInt(RowID) > 0 && typeModal === 2 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
    //                             Cập nhật
    //                         </button>
    //                     ) : (null)}
    //                 </div>
    //             </div>
    //         );
    //     }
    //     else if (typeModal === 104) {
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentModal}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal">
    //                     <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={debounce(() => { Delete(itemSelect); CloseModal() }, 500)}>
    //                         Yes
    //                     </button>
    //                     <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
    //                         No
    //                     </button>
    //                 </div>
    //             </div>
    //         );
    //     }
        
    //     // else if(typeModal===500){//Form filter
    //     //     return(
    //     //         <div className="modaldiv3">
    //     //             <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //     //                 <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //     //                 <button className="btnCloseModal"
    //     //                     onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //     //                 </button>
    //     //             </div>
    //     //             <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        
    //     //             </div>
    //     //             <div className="footerModal">
    //     //                 <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //     //                     type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
    //     //                     <BsSearch size={16} color='#fff' className='mr-1'/>
    //     //                     Tìm kiếm
    //     //                 </button>
    //     //             </div>
    //     //         </div>
    //     //     );
    //     // }
    // }
    // const [showNotic, setShowNotic] = useState(false);
    // const [typeNotic, setTypeNotic] = useState(0);
    // const [typeWNotic, setTypeWNotic] = useState('');
    // const [titleNotic, setTitleNotic] = useState('');
    // const [contentNotic, setContentNotic] = useState('');
    // const OpenNotic = (type,title,content,typeW,item) =>{
    //     setShowNotic(true);
    //     setTypeNotic(type);
    //     setTitleNotic(title);
    //     setContentNotic(content);
    //     setTypeWNotic(typeW.toLowerCase());
    // }
    // const CloseNotic = () =>{
    //     setShowNotic(false);
    //     setTypeNotic(0);
    //     setTitleNotic('');
    //     setContentNotic('');
    //     setTypeWNotic('');
    // }
    // const ReturnNotic = () => {
    //     if (typeNotic === 0 || typeNotic === 1) {
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //                     <h3 className={`text-lg max-[700px]:text-sm font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
    //                     {typeNotic === 1 ? (
    //                         <button className="btnCloseModal"
    //                             onClick={() => { CloseNotic(); props.HandlerWorkingLine(0); }}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
    //                         </button>
    //                     ) : (
    //                         <button className="btnCloseModal"
    //                             onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
    //                         </button>
    //                     )}
    //                 </div>
    //                 <div className="bodyModal">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentNotic}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal">
    //                     {typeNotic === 1 ? (
    //                         <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={() => { CloseNotic(); props.HandlerWorkingLine(0); }}>
    //                             Close
    //                         </button>
    //                     ) : (
    //                         <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={() => CloseNotic()}>
    //                             Close
    //                         </button>
    //                     )}

    //                 </div>
    //             </div>
    //         );
    //     }
    // }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    // const ResetValueColumn = () => { 
    //     let dn = AccessData.IsDBNULL(header.DocumentNo,"");
    //     let ino = AccessData.IsDBNULL(header.ItemNo,"");
    //     let uomH = AccessData.IsDBNULL(header.UnitofMeasureCode,"");
    //     let qtyH = AccessData.IsDBNULL(header.QtyperUnitofMeasure,1);
    //     let sno = AccessData.IsDBNULL(header.SourceNo,"");
    //     let lnoH = AccessData.IsDBNULL(header.LineNo,0);
    //     let OriginallyOrderedNo = AccessData.IsDBNULL(header.OriginallyOrderedNo,"");
    //     setRowID(0);
    //     setDocumentNo(dn);
    //     setItemNo(ino);
    //     setLotNo('');
    //     setQuantity(0);
    //     //setStatus(0);
    //     setLineNo(lnoH);
    //     setExpirationDate(moment(new Date()).format('2100-12-31'));
    //     setSourceNo(sno);
    //     setQtyperUnitofMeasure(qtyH);
    //     setUnitofMeasure(uomH);
    //     setUserID(userID);
    //     setUnitofMeasure2(uomH);
    //     setQtyperUnitofMeasure2(qtyH);
    //     setAppliestoDocNo(OriginallyOrderedNo);
    //     // setIndexNumber(0);
        
    //     setItemSelect([]);
    // }
    //const [ffDocumentType] = useState(0);
    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    //const [sumC, setSumC] = useState(null);
    const GetListDef = async (p) => {
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        //setTextSearch('');
        let n = AccessData.IsDBNULL(props.header.DocumentNo,"");
        let ino =  AccessData.IsDBNULL(props.header.ItemNo,"");
        let ilineno =  AccessData.IsDBNULL(props.header.LineNo,0);
        let strSQL = ` 
        SELECT a.[RowID] RowID,a.[Document No_] DocumentNo,a.[Item No_] ItemNo,a.[Lot No_] LotNo,a.[Quantity] Quantity,a.[Status] Status,a.[Line No_] [LineNo],v.[Name] [VendorName]
        ,a.[Expiration Date] ExpirationDate,a.[Source No_] SourceNo,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,a.[Unit of Measure] UnitofMeasure,a.[UserID] UserID
        ,a.[Unit of Measure 2] UnitofMeasure2,a.[Qty_ per Unit of Measure 2] QtyperUnitofMeasure2,a.[Applies-to Doc_ No_] AppliestoDocNo,a.[Index Number] IndexNumber,u.[Description] UOMName
        FROM [Item Journal Line Lot No_ Posted] a LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure]=u.[Code] LEFT JOIN [Vendor] v ON a.[Source No_] = v.[No_]
        WHERE a.[Document No_]=N'${n}' AND a.[Item No_]=N'${ino}' AND a.[Line No_]=${ilineno}
        ORDER BY a.[RowID] `;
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
                // let res = ({ Sum1: [],Sum2:[] }); 
                // let s1 = 0;
                // let s2 = 0;
                // for (let i = 0; i < list.length; i++) {
                //     let item = list[i];
                //     s1 += parseInt(AccessData.IsDBNULL(item.Quantity, 0));
                // }
                // if (s1 !== 0) { res.Sum1.push(AccessData.FormatCurrency(s1, 2, ',')); }else{ res.Sum1.push(''); } 
                // if (s2 !== 0) { res.Sum2.push(AccessData.FormatCurrency(s2, 2, ',')); }else{ res.Sum2.push(''); }   
                // setSumC(res);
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
    
    const ClickRow = async (item) =>{
        //if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
                //props.ClickRowLine(null);
            }else{
                setItemSelect(item);
                //props.ClickRowLine(item);
            }
        //}
    }
    
    // const HandlerRowInputChange = (value,type,item) => {    
    //     if (parseInt(type) === 4) { setLotNo(AccessData.IsDBNULL(value, '')); }
    //     else if (parseInt(type) === 5) { setQuantity(AccessData.IsDBNULL(value, 0)); }
    //     else if (parseInt(type) === 8) { setExpirationDate(moment(value).format('yyyy-MM-DD')); }
    //     else if (parseInt(type) === 11) {
    //          if(item){  
    //             let t=item.item; 
    //             setUnitofMeasure(AccessData.IsDBNULL(t.Code, ''));
    //             setQtyperUnitofMeasure(AccessData.IsDBNULL(t.Qtyper, 0));
    //         }
    //     }

    //     // else if (parseInt(type) === 1) { setRowID(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 2) { setDocumentNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 3) { setItemNo(AccessData.IsDBNULL(value, '')); }       
    //     // else if (parseInt(type) === 6) { setStatus(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 7) { setLineNo(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 9) { setSourceNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 10) { setQtyperUnitofMeasure(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 12) { setUserID(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 13) { setUnitofMeasure2(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 14) { setQtyperUnitofMeasure2(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 15) { setAppliestoDocNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 16) { setIndexNumber(AccessData.IsDBNULL(value, 0)); }

    // }
    // const [RowID, setRowID] = useState(0);
    // const [DocumentNo, setDocumentNo] = useState('');
    // const [ItemNo, setItemNo] = useState('');
    // const [LotNo, setLotNo] = useState('');
    // const [Quantity, setQuantity] = useState(0);
    // //const [Status, setStatus] = useState(0);
    // const [LineNo, setLineNo] = useState(0);
    // const [ExpirationDate, setExpirationDate] = useState(moment(new Date()).format('2100-12-31'));
    // const [SourceNo, setSourceNo] = useState('');
    // const [QtyperUnitofMeasure, setQtyperUnitofMeasure] = useState(1);
    // const [UnitofMeasure, setUnitofMeasure] = useState('');
    // const [UserID, setUserID] = useState('');
    // const [UnitofMeasure2, setUnitofMeasure2] = useState('');
    // const [QtyperUnitofMeasure2, setQtyperUnitofMeasure2] = useState(1);
    // const [AppliestoDocNo, setAppliestoDocNo] = useState('');
    // const [IndexNumber, setIndexNumber] = useState(0);

    //const tb = "Item Journal Line Lot No_";
    // const iH = "INSERT INTO [" + tb + "]([Document No_],[Item No_],[Line No_],[Lot No_],[Expiration Date],[Source No_],[Unit of Measure],[Qty_ per Unit of Measure],[Unit of Measure 2],[Qty_ per Unit of Measure 2],[UserID],[Quantity],[Applies-to Doc_ No_]) VALUES";
    // const AddNewRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';  
    //     if(parseInt(header.Status)>1){
    //         check = 1;
    //         error += "Trạng thái dữ liệu không thể cập nhật.\r\n";
    //     }       
    //     if(DocumentNo===""){
    //         check = 1;
    //         error += "Vui lòng chọn phiếu nhập để nhập.\r\n";
    //     }  
    //     if(ItemNo===""){
    //         check = 1;
    //         error += "Vui lòng chọn mã hàng hóa để nhập.\r\n";
    //     } 
    //     if(UnitofMeasure==="" || parseFloat(QtyperUnitofMeasure) < 1){
    //         check = 1;
    //         error += "Vui lòng chọn đơn vị tính hoặc số lượng quy đổi ĐVT mã hàng hóa để nhập.\r\n";
    //     }
    //     if(parseFloat(Quantity) < 1){
    //         check = 1;
    //         error += "Vui lòng nhập số lượng lô của mã hàng hóa để nhập.\r\n";
    //     }   
    //     if(check===0){
    //         let s1 = 0;
    //         let strSQL = ` 
    //         SELECT a.[RowID] RowID,a.[Document No_] DocumentNo,a.[Item No_] ItemNo,a.[Lot No_] LotNo,a.[Quantity] Quantity,a.[Status] Status,a.[Line No_] [LineNo],v.[Name] [VendorName]
    //         ,a.[Expiration Date] ExpirationDate,a.[Source No_] SourceNo,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,a.[Unit of Measure] UnitofMeasure,a.[UserID] UserID
    //         ,a.[Unit of Measure 2] UnitofMeasure2,a.[Qty_ per Unit of Measure 2] QtyperUnitofMeasure2,a.[Applies-to Doc_ No_] AppliestoDocNo,a.[Index Number] IndexNumber,u.[Description] UOMName
    //         FROM [Item Journal Line Lot No_] a LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure]=u.[Code] LEFT JOIN [Vendor] v ON a.[Source No_] = v.[No_]
    //         WHERE a.[Document No_]=N'${DocumentNo}' AND a.[Item No_]=N'${ItemNo}' AND a.[Line No_]=${LineNo}
    //         ORDER BY a.[RowID] `;
    //         let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //         if (h) {
    //             let list = h.value[0];
    //             if (list.length > 0) {
    //                 for (let i = 0; i < list.length; i++) {
    //                     let item = list[i];
    //                     if (parseInt(AccessData.IsDBNULL(item.RowID, 0)) !== parseInt(RowID)) {
    //                         s1 += parseFloat(AccessData.IsDBNULL(item.Quantity, 0)) * parseFloat(AccessData.IsDBNULL(item.QtyperUnitofMeasure, 0));
    //                     }
    //                 }
    //             }
    //         }
    //         let qSO = parseFloat(AccessData.IsDBNULL(header.Quantity, 0)) * parseFloat(AccessData.IsDBNULL(header.QtyperUnitofMeasure, 0));
    //         s1 += parseFloat(AccessData.IsDBNULL(Quantity, 0)) * parseFloat(AccessData.IsDBNULL(QtyperUnitofMeasure, 0));
    //         if(s1 > qSO){
    //             let ov = (s1 - qSO)/parseFloat(AccessData.IsDBNULL(header.QtyperUnitofMeasure, 0));
    //             check = 1;
    //             error += "Số lượng lô của mã hàng hóa đã vượt số lượng phiếu nhập, vượt "+AccessData.FormatCurrency(ov,2,",")+" " + AccessData.IsDBNULL(header.UOMName, 0) +".\r\n";}
    //     } 
    //     if(check===0 && LotNo !==""){
    //         let s = `SELECT TOP 1 Convert(date,[Expiration Date]) [ExpirationDate] FROM [Value Entry] WHERE [Item No_]=N'${ItemNo}' AND [Lot No_]=N'${LotNo}' AND Convert(date,[Expiration Date])!=Convert(date,'${ExpirationDate}');`;
    //         let h = await AccessData.GetDataTable(idsql,pwsql,s);      
    //         if(h){
    //             let list = h.value[0]; 
    //             if(list && list.length > 0){
    //                 let expd = AccessData.IsDBNULL(list[0].ExpirationDate,'');
    //                 if(expd !== ""){
    //                     check = 1;
    //                     error += "Số lô đã tồn tại hạn sử dụng "+moment(expd).format('DD/MM/yyyy')+" không thể nhập hạn sử dụng khác tiếp.\r\n";
    //                 }
    //             }
    //         }
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = "";
    //         sql = iH;
    //         sql += `(N'${DocumentNo}',N'${ItemNo}',${LineNo},N'${LotNo}',Convert(date,'${ExpirationDate}'),N'${SourceNo}',N'${UnitofMeasure}',${QtyperUnitofMeasure},N'${UnitofMeasure2}',${QtyperUnitofMeasure2},N'${UserID}',${Quantity},N'${AppliestoDocNo}');`;
    //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             //OpenNotic(0, "Success", "Bạn đã thêm mới nhân sự " + EmployeeNo + " thành công!!!\r\n", 's', null);
    //             ResetValueColumn();
    //             await GetListDef(PageF);
    //         } else {
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0, "Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
    //         }            
    //     }
    //     setLoading(false);
    // }
    // const UpdateRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = ''; 
    //     if(parseInt(header.Status)>1){
    //         check = 1;
    //         error += "Trạng thái dữ liệu không thể cập nhật.\r\n";
    //     } 
    //     if(parseInt(RowID)<1){
    //         check = 1;
    //         error += "Chưa chọn dữ liệu để cập nhật.\r\n";
    //     } 
    //     if(ItemNo===""){
    //         check = 1;
    //         error += "Vui lòng chọn mã hàng hóa để nhập.\r\n";
    //     } 
    //     if(UnitofMeasure==="" || parseInt(QtyperUnitofMeasure) < 1){
    //         check = 1;
    //         error += "Vui lòng chọn đơn vị tính hoặc số lượng quy đổi ĐVT mã hàng hóa để nhập.\r\n";
    //     }
    //     if(parseInt(Quantity) < 1){
    //         check = 1;
    //         error += "Vui lòng nhập số lượng lô của mã hàng hóa để nhập.\r\n";
    //     }   
    //     if(check===0){
    //         let s1 = 0;
    //         let strSQL = ` 
    //         SELECT a.[RowID] RowID,a.[Document No_] DocumentNo,a.[Item No_] ItemNo,a.[Lot No_] LotNo,a.[Quantity] Quantity,a.[Status] Status,a.[Line No_] [LineNo],v.[Name] [VendorName]
    //         ,a.[Expiration Date] ExpirationDate,a.[Source No_] SourceNo,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure,a.[Unit of Measure] UnitofMeasure,a.[UserID] UserID
    //         ,a.[Unit of Measure 2] UnitofMeasure2,a.[Qty_ per Unit of Measure 2] QtyperUnitofMeasure2,a.[Applies-to Doc_ No_] AppliestoDocNo,a.[Index Number] IndexNumber,u.[Description] UOMName
    //         FROM [Item Journal Line Lot No_] a LEFT JOIN [Unit of Measure] u ON a.[Unit of Measure]=u.[Code] LEFT JOIN [Vendor] v ON a.[Source No_] = v.[No_]
    //         WHERE a.[Document No_]=N'${DocumentNo}' AND a.[Item No_]=N'${ItemNo}' AND a.[Line No_]=${LineNo}
    //         ORDER BY a.[RowID] `;
    //         let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //         if (h) {
    //             let list = h.value[0];
    //             if (list.length > 0) {
    //                 for (let i = 0; i < list.length; i++) {
    //                     let item = list[i];
    //                     if (parseInt(AccessData.IsDBNULL(item.RowID, 0)) !== parseInt(RowID)) {
    //                         s1 += parseInt(AccessData.IsDBNULL(item.Quantity, 0)) * parseInt(AccessData.IsDBNULL(item.QtyperUnitofMeasure, 0));
    //                     }
    //                 }
    //             }
    //         }
    //         let qSO = parseInt(AccessData.IsDBNULL(header.Quantity, 0)) * parseInt(AccessData.IsDBNULL(header.QtyperUnitofMeasure, 0));
    //         s1 += parseInt(AccessData.IsDBNULL(Quantity, 0)) * parseInt(AccessData.IsDBNULL(QtyperUnitofMeasure, 0));
    //         if(s1 > qSO){
    //             let ov = (s1 - qSO)/parseInt(AccessData.IsDBNULL(header.QtyperUnitofMeasure, 0));
    //             check = 1;
    //             error += "Số lượng lô của mã hàng hóa đã vượt số lượng phiếu nhập, vượt "+AccessData.FormatCurrency(ov,2,",")+" " + AccessData.IsDBNULL(header.UOMName, 0) +".\r\n";
    //         }
    //     } 
    //     if(check===0 && LotNo !==""){
    //         let s = `SELECT TOP 1 Convert(date,[Expiration Date]) [ExpirationDate] FROM [Value Entry] WHERE [Item No_]=N'${ItemNo}' AND [Lot No_]=N'${LotNo}' AND Convert(date,[Expiration Date])!=Convert(date,'${ExpirationDate}');`;
    //         let h = await AccessData.GetDataTable(idsql,pwsql,s);      
    //         if(h){
    //             let list = h.value[0]; 
    //             if(list){
    //                 let expd = AccessData.IsDBNULL(list[0].ExpirationDate,'');
    //                 if(expd !== ""){
    //                     check = 1;
    //                     error += "Số lô đã tồn tại hạn sử dụng "+moment(expd).format('DD/MM/yyyy')+" không thể nhập hạn sử dụng khác tiếp.\r\n";
    //                 }
    //             }
    //         }
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,tb,
    //             `[Lot No_]=N'${LotNo}',[Expiration Date]=Convert(date,'${ExpirationDate}'),[Unit of Measure]=N'${UnitofMeasure}',[Qty_ per Unit of Measure]=${QtyperUnitofMeasure},[UserID]=N'${UserID}'`
    //             ,`[RowID]=${RowID}`);
    //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             await GetListDef(PageF);
    //             CloseModal();
    //             ResetValueColumn();
    //         } else {
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0, "Error", "Lỗi không thể cập nhật dữ liệu??? " + pC.value[0].toString(), 'e', null);
    //         }            
    //     }
    //     setLoading(false);
    // }
    // const Delete = async (item) => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     let rid = 0;
    //     if(parseInt(header.Status)>1){
    //         check = 1;
    //         error += "Trạng thái dữ liệu không thể xóa.\r\n";
    //     } 
    //     if(parseInt(item.RowID)<1){
    //         check = 1;
    //         error += "Chưa chọn dữ liệu để xóa.\r\n";
    //     }       
    //     if(!item){
    //         check = 1;
    //         error += "Chưa chọn dữ liệu để xóa!!!.\r\n";
    //     }
    //     else{
    //         rid = AccessData.IsDBNULL(item.RowID,0); 
    //     }     
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = "";
    //         sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,tb," [RowID]="+rid + ";"); 
    //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             CloseModal();
    //             //OpenNotic(0, "Success", "Bạn đã xóa [#" + eno + "] " + ename + " thành công!!!\r\n", 's', null);
    //             await GetListDef(PageF);
    //             ResetValueColumn();
    //         } else {
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
    //         }             
    //     }
    //     setLoading(false);
    // }
    
    // const RollBackMainPage = async () =>{
    //     //await GetListDef(PageF);
    // }
    // const OpenModalAdd = async () =>{
    //     OpenModal(1,"Thêm mới dữ liệu","",'',null);
    // }
    // const OpenModalEdit = async () =>{
    //     OpenModal(2, "Chỉnh sửa [#" + AccessData.IsDBNULL(itemSelect.LotNo, '')+"] ", "", '', itemSelect);
    // }
    // const OpenModalDelete = async () =>{
    //     OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.LotNo, ''), 'w', itemSelect);
    // }
    // const [ListItemUOM, setListItemUOM] = useState([]);
    // const GetListItemUOM = async (itemno) =>{
    //     setLoading(true);
    //     let l = await AccessData.GetListListUnitItem(idsql,pwsql,` AND i.[Item No_]= N'${itemno}'`);
    //     if(l){
    //         setListItemUOM(l.value[0]);
    //     }
    //     setLoading(false); 
    // }
    useEffect(() => {
        (async () => {
            await GetListDef(1);  
            //await GetListItemUOM(AccessData.IsDBNULL(props.header.ItemNo, ''));
            setHeader(props.header);  
            setItemSelect([]);
            // let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            // setMenuRoles(t[0]);
        })();
    },[props.header]);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center">
                        {/* <Button type={0} {...props} item={null} hide={false} title={"Reload dữ liệu"} HandleButtonClick={RollBackMainPage} params={{bgstyle1:"bg-blue-800 hover:bg-blue-700",wh:""}}
                            icon={<BsArrowClockwise size={18} color='#fff' />}/> */}
                        {/* {(parseInt(header.Status) < 2) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Thêm mới dữ liệu"} HandleButtonClick={OpenModalAdd} params={{bgstyle1:"bg-green-600 hover:bg-green-400",wh:""}}
                            icon={<FaPlus size={18} color='#fff'/>}/>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(header.Status) < 2 ? (
                           <Button  {...props} type={2} title={"Chỉnh sửa dữ liệu"} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{bgstyle1:"",wh:""}}/>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0  && parseInt(header.Status) < 2 ? (
                            <Button {...props} type={3} title={"Xóa dữ liệu"} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{bgstyle1:"",wh:""}}/>
                        ) : (null)} */}
                        <div className='flex ml-auto flex-row flex-wrap'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                        </div>
                    </div>
                    <div className='h-[300px] max-[500px]:h-[200px] w-screen overflow-auto my-1'>
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={true}
                            indexCol={false}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Số lô','Hạn sử dụng','Số lượng','ĐVT','Slg quy đổi','Nhà cung cấp','Tên NCC','Mã hàng hóa'],
                                Column: ['LotNo','ExpirationDate','Quantity','UOMName','QtyperUnitofMeasure','SourceNo','VendorName','ItemNo'],
                                ColumnType: ['','d','n|2','','','','',''],
                                ColumnClass: ['','','bg2Light2 font-bold','','n|2','','',''],
                                ColumnFormat: ['','','','','','','',''],
                                ReturnSumColumn: ['','','Quantity','','n|2','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status,'>'+header.Status],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt2','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100']
                            }}
                        />
                    </div>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto flex-row flex-wrap'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
                {/* {showModal === true && showNotic === false && loading === false ? (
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
                ) : (null)} */}
                {loading === true ? (
                    <Loading />
                ) : (null)}
            </div>
        ) : (<></>)
    )
}
