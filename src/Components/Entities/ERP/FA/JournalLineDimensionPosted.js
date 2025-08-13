import { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// // import logocmp from '../../Assets/Logo.png';
// // import { TfiMenu } from "react-icons/tfi";
// // import {MdOutlineCheckBox} from "react-icons/md";
// import { GrClose } from "react-icons/gr";
// //import {TfiFilter} from "react-icons/tfi";
// import { FaPlus } from "react-icons/fa";
// // import { MdOutlineLockReset } from "react-icons/md";
// // import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// // import { MdKeyboardDoubleArrowDown } from "react-icons/md";
// import {BsArrowClockwise, BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// // import { BsInfo } from "react-icons/bs";
// import {RiEdit2Line} from "react-icons/ri";
// // import { FaPlus } from "react-icons/fa";
// import { IoIosTrash } from "react-icons/io";
// //import moment from "moment";
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
// import Loading2 from '../../../Assets/Loading2.gif';
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";
// import { debounce } from "lodash";
// import RowInput from "../../../Views/RowInput/RowInput";
// import Button from "../../../Views/Button/Button";

export default function JournalLineDimensionPosted(props) {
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
    //const tb = "Gen_ Journal Line";

    // const [showModal, setShowModal] = useState(false);
    // const [typeModal, setTypeModal] = useState('');
    // const [typeWModal, setTypeWModal] = useState('');
    // const [titleModal, setTitleModal] = useState('');
    // const [contentModal, setContentModal] = useState('');
    // const OpenModal = (type,title,content,typeW,item) =>{
    //     setShowModal(true);
    //     setTypeModal(type);
    //     setTitleModal(title);
    //     setContentModal(content);
    //     setTypeWModal(typeW.toLowerCase());
    //     if (type === 1) {  
    //         //ResetValueColumn();
    //         // (async () => { 
                
    //         // })();
    //     } else if (type === 2||type === 22) {
    //         if(item){    
    //             setRowID(AccessData.IsDBNULL(item.RowID, 0));
    //             setDocumentNo(AccessData.IsDBNULL(item.DocumentNo, ''));
    //             setJournalLineNo(AccessData.IsDBNULL(item.JournalLineNo, 0));
    //             setDimensionCode(AccessData.IsDBNULL(item.DimensionCode, ''));
    //             setDimensionValueCode(AccessData.IsDBNULL(item.DimensionValueCode, ''));
    //             setAmount(AccessData.IsDBNULL(item.Amount, 0));
    //             setDescription(AccessData.IsDBNULL(item.Description, ''));
    //             setJournalTemplateName(AccessData.IsDBNULL(item.JournalTemplateName, ''));
    //             setJournalBatchName(AccessData.IsDBNULL(item.JournalBatchName, ''));            

    //             // setTableID(AccessData.IsDBNULL(item.TableID, 0));                   
    //             // setDocumentType(AccessData.IsDBNULL(item.DocumentType, 0));                
    //             // setPostingSite(AccessData.IsDBNULL(item.PostingSite, 0));
    //             // setValuePosting(AccessData.IsDBNULL(item.ValuePosting, 0));
    //             // setStatus(AccessData.IsDBNULL(item.Status, 0));
    //             // setAllocationLineNo(AccessData.IsDBNULL(item.AllocationLineNo, 0));
    //             // setNewDimensionValueCode(AccessData.IsDBNULL(item.NewDimensionValueCode, ''));
    //             // setAccountNo(AccessData.IsDBNULL(item.AccountNo, ''));
  
    //             (async () => {
                    
    //             })();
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
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
    //     }
    //     else if(typeModal===1 || typeModal===2){
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center flex-wrap px-1 w-[600px] max-[599px]:w-full"> 
    //                     <div className='flex items-center mb-2 w-full'>	
    //                         <RowInput valueinput={DimensionCode} List={listDimension} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 8, kind: 'select', id: 'RowI8', mode: '',showSearch:true, 
    //                             title: 'Mã phân tích',require:"(*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	
    //                         <RowInput valueinput={DimensionValueCode} List={listDimensionValueF} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 9, kind: 'select', id: 'RowI9', mode: '',showSearch:true, 
    //                             title: 'Giá trị MPT',require:"(*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	
    //                         <RowInput valueinput={Amount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'decimal', id: 'RowI12', mode: '', 
    //                             title: 'Số tiền',require:"(*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	
    //                         <RowInput valueinput={Description} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'textarea', id: 'RowI14', mode: '', 
    //                              title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <>
    //                         {/* <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TableID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'int', id: 'RowI2', mode: '', title: 'Table ID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalTemplateName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'input', id: 'RowI3', mode: '', title: 'Journal Template Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalBatchName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: 'input', id: 'RowI4', mode: '', title: 'Journal Batch Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'input', id: 'RowI5', mode: '', title: 'Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'int', id: 'RowI6', mode: '', title: 'Document Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalLineNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'int', id: 'RowI7', mode: '', title: 'Journal Line No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PostingSite} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'int', id: 'RowI10', mode: '', title: 'Posting Site', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ValuePosting} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'int', id: 'RowI11', mode: '', title: 'Value Posting', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'int', id: 'RowI13', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AllocationLineNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'int', id: 'RowI15', mode: '', title: 'Allocation Line No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={NewDimensionValueCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'input', id: 'RowI16', mode: '', title: 'New Dimension Value Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AccountNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'input', id: 'RowI17', mode: '', title: 'Account No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
    //                     </>
    //                 </div>
    //                 <div className="footerModal">
    //                     {parseInt(RowID) < 1 && typeModal === 1 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
    //                             Thêm mới
    //                         </button>
    //                     ) : (<></>)}
    //                     {parseInt(RowID) > 0 && typeModal === 2 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
    //                             Cập nhật
    //                         </button>
    //                     ) : (<></>)} 
    //                 </div>
    //             </div>
    //         );
    //     }
    //     else if(typeModal===104){
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentModal}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal">
    //                     <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={debounce(() => {Delete(itemSelect)},500)}>
    //                         Yes
    //                     </button>
    //                     <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
    //                         No
    //                     </button>
    //                 </div>
    //             </div>
    //         );
    //     }
    //     else if(typeModal===500){//Form filter
    //         return(
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        
    //                 </div>
    //                 <div className="footerModal">
    //                     <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
    //                         <BsSearch size={16} color='#fff' className='mr-1'/>
    //                         Tìm kiếm
    //                     </button>
    //                 </div>
    //             </div>
    //         );
    //     }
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
    //     //let now = moment(new Date()).format('yyyy-MM-DD');
    //     setRowID(0);
    //     setDocumentNo(AccessData.IsDBNULL(header.DocumentNo,""));
    //     setJournalLineNo(AccessData.IsDBNULL(header.LineNo,0));
    //     setDimensionCode('');
    //     setDimensionValueCode('');
    //     setDescription('');
    //     setAmount(AccessData.IsDBNULL(header.AmountLCY,0));
    //     setJournalTemplateName(AccessData.IsDBNULL(header.JournalTemplateName,""));
    //     setJournalBatchName(AccessData.IsDBNULL(header.JournalBatchName,""));
    //     setListDimensionValueF([]);

    //     // setTableID(0);
    //     // setDocumentType(0);
    //     // setValuePosting(0);
    //     // setStatus(0);
    //     // setAllocationLineNo(0);
    //     // setNewDimensionValueCode('');
    //     // setAccountNo('');
    //     //setPostingSite(0);

    //     setItemSelect([]);
    // }
    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);
    //const [sumC, setSumC] = useState([]);
    const GetListDef = async (p) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        //setTextSearch('');
        let strSQL = " ";
        strSQL = `SELECT a.[RowID] RowID,a.[Table ID] TableID,a.[Journal Template Name] JournalTemplateName,a.[Journal Batch Name] JournalBatchName,a.[Document No_] DocumentNo,a.[Document Type] DocumentType,a.[Journal Line No_] JournalLineNo,a.[Dimension Code] DimensionCode,a.[Dimension Value Code] DimensionValueCode,a.[Posting Site] PostingSite,a.[Value Posting] ValuePosting,a.[Amount] Amount,a.[Status] Status,a.[Description] Description,a.[Allocation Line No_] AllocationLineNo,a.[New Dimension Value Code] NewDimensionValueCode,a.[Account No_] AccountNo
            FROM [${tb2}] a WHERE a.[Document No_]=N'${AccessData.IsDBNULL(header.DocumentNo,"")}' AND a.[Journal Line No_]=${AccessData.IsDBNULL(header.LineNo,0)}
            ORDER BY a.[RowID]`;
        //console.log(strSQL);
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
                // //let s2 = 0;
                // for (let i = 0; i < list.length; i++) {
                //     let item = list[i];
                //     s1 += parseFloat(AccessData.IsDBNULL(item.Amount, 0));
                //     //s2 += parseFloat(AccessData.IsDBNULL(item.AmountLCY, 0));
                // }                
                // if (s1 !== 0) { res.Sum1.push(AccessData.FormatCurrency(s1, 2, ',')); } else { res.Sum1.push(''); }
                // //if (s2 !== 0) { res.Sum2.push(AccessData.FormatCurrency(s2, 2, ',')); } else { res.Sum2.push(''); }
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
                //props.ClickRowLine(null);
                setItemSelect(item);
                //props.ClickRowLine(item);
            }
        //}
    }

    // const [RowID, setRowID] = useState(0);
    // const [DocumentNo, setDocumentNo] = useState('');
    // const [JournalLineNo, setJournalLineNo] = useState(0);
    // const [DimensionCode, setDimensionCode] = useState('');
    // const [DimensionValueCode, setDimensionValueCode] = useState('');
    // const [Description, setDescription] = useState('');
    // const [Amount, setAmount] = useState(0);
    // const [JournalTemplateName, setJournalTemplateName] = useState('');
    // const [JournalBatchName, setJournalBatchName] = useState('');
    //const [AccountNo, setAccountNo] = useState('');
    // const [TableID, setTableID] = useState(0);
    // const [DocumentType, setDocumentType] = useState(0);
    // const [PostingSite, setPostingSite] = useState(0);
    // const [ValuePosting, setValuePosting] = useState(0);
    // const [Status, setStatus] = useState(0);
    // const [AllocationLineNo, setAllocationLineNo] = useState(0);
    // const [NewDimensionValueCode, setNewDimensionValueCode] = useState('');

    
    // const HandlerRowInputChange = (value,type,item) => {  
    //     if(parseInt(type)===8){
    //         let v = AccessData.IsDBNULL(value,'');
    //         setDimensionCode(v);
    //         if(v!==""){
    //             const newData = listDimensionValue.filter((item) => {
    //                 return item.item.DimensionCode===v;
    //             });
    //             if(newData){
    //                 setListDimensionValueF(newData);
    //             }
    //         }
    //     }
    //     else if(parseInt(type)===9){setDimensionValueCode(AccessData.IsDBNULL(value,''));}
    //     else if(parseInt(type)===12){setAmount(AccessData.IsDBNULL(value,0));}
    //     else if(parseInt(type)===14){setDescription(AccessData.IsDBNULL(value,''));}

    //     // else if(parseInt(type)===1){setRowID(AccessData.IsDBNULL(value,0));}
    //     // else if(parseInt(type)===2){setTableID(AccessData.IsDBNULL(value,0));}
    //     // else if(parseInt(type)===3){setJournalTemplateName(AccessData.IsDBNULL(value,''));}
    //     // else if(parseInt(type)===4){setJournalBatchName(AccessData.IsDBNULL(value,''));}
    //     // else if(parseInt(type)===5){setDocumentNo(AccessData.IsDBNULL(value,''));}
    //     // else if(parseInt(type)===6){setDocumentType(AccessData.IsDBNULL(value,0));}
    //     // else if(parseInt(type)===7){setJournalLineNo(AccessData.IsDBNULL(value,0));}
    //     // else if(parseInt(type)===10){setPostingSite(AccessData.IsDBNULL(value,0));}
    //     // else if(parseInt(type)===11){setValuePosting(AccessData.IsDBNULL(value,0));}
    //     // else if(parseInt(type)===13){setStatus(AccessData.IsDBNULL(value,0));}
    //     // else if(parseInt(type)===15){setAllocationLineNo(AccessData.IsDBNULL(value,0));}
    //     // else if(parseInt(type)===16){setNewDimensionValueCode(AccessData.IsDBNULL(value,''));}
    //     // else if(parseInt(type)===17){setAccountNo(AccessData.IsDBNULL(value,''));}

        
        
    // }
    const tb2 = "Journal Line Dimension Posted";
    // const AddNewRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     if(parseInt(header.Status)>1){
    //         check = 1;
    //         error += "Trạng thái chứng từ không thể thêm mới.\r\n";
    //     }   
    //     let dn = AccessData.IsDBNULL(header.DocumentNo,"");
    //     if(!header || dn===""){
    //         check = 1;
    //         error += "Chưa chọn số chứng từ để thêm.\r\n";
    //     } 
    //     else if(DimensionCode===""){
    //         check = 1;
    //         error += "Mã phân tích rỗng.\r\n";
    //     }
    //     else if(DimensionValueCode===""){
    //         check = 1;
    //         error += "Giá trị mã phân tíchrỗng.\r\n";
    //     }
    //     else if(Amount <=0){
    //         check = 1;
    //         error += "Chưa nhập số tiền > 0.\r\n";
    //     }
    //     else
    //     {
    //         let s1 = 0;
    //         for (let i = 0; i < listDef.length; i++) {
    //             let item = listDef[i];
    //             s1 += parseFloat(AccessData.IsDBNULL(item.Amount, 0));
    //         }   
    //         if(s1 + parseFloat(Amount) > parseFloat(header.AmountLCY)){
    //             check = 1;
    //             error += "Bạn đã nhập số tiền mã phân tích vượt số tiền tổng "+AccessData.FormatCurrency(header.AmountLCY,2,",")+".\r\n";
    //         }
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql =`INSERT INTO [${tb2}]([Table ID]
    //                 ,[Journal Template Name]
    //                 ,[Journal Batch Name]
    //                 ,[Document No_]
    //                 ,[Document Type]
    //                 ,[Journal Line No_]
    //                 ,[Dimension Code]
    //                 ,[Dimension Value Code]
    //                 ,[Posting Site]
    //                 ,[Value Posting]
    //                 ,[Amount]
    //                 ,[Status]
    //                 ,[Description]
    //                 ,[Allocation Line No_]
    //                 ,[New Dimension Value Code]
    //                 ,[Account No_])
    //                 VALUES(0,'','',N'${dn}',0,${AccessData.IsDBNULL(header.LineNo,0)},N'${DimensionCode}',N'${DimensionValueCode}',0,0,${Amount},0,N'${Description}',0,'','');`;
    //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             //OpenNotic(0, "Success", "Bạn đã thêm mới " + ItemNo +" " + ItemName + " thành công!!!\r\n", 's', null);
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
    //         error += "Trạng thái chứng từ không thể thêm mới.\r\n";
    //     }   
    //     if(!header || AccessData.IsDBNULL(header.DocumentNo,"")===""){
    //         check = 1;
    //         error += "Chưa chọn số chứng từ để thêm.\r\n";
    //     } 
    //     else if(DimensionCode===""){
    //         check = 1;
    //         error += "Mã phân tích rỗng.\r\n";
    //     }
    //     else if(DimensionValueCode===""){
    //         check = 1;
    //         error += "Giá trị mã phân tíchrỗng.\r\n";
    //     }
    //     else if(Amount <=0){
    //         check = 1;
    //         error += "Chưa nhập số tiền > 0.\r\n";
    //     }
    //     else
    //     {
    //         let s1 = 0;
    //         for (let i = 0; i < listDef.length; i++) {
    //             let item = listDef[i];
    //             if(item.RowID !== RowID){
    //                 s1 += parseFloat(AccessData.IsDBNULL(item.Amount, 0));
    //             }
    //         }   
    //         if(s1 + parseFloat(Amount) > parseFloat(header.AmountLCY)){
    //             check = 1;
    //             error += "Bạn đã nhập số tiền mã phân tích vượt số tiền tổng "+AccessData.FormatCurrency(header.AmountLCY,2,",")+".\r\n";
    //         }
    //     }

    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql =`UPDATE [${tb2}]set [Dimension Code]=N'${DimensionCode}'
    //         ,[Dimension Value Code]=N'${DimensionValueCode}'           
    //         ,[Amount]=${Amount}
    //         ,[Description]=N'${Description}'
    //         WHERE [RowID]=${RowID};`;
    //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             await GetListDef(PageF);
    //             //OpenNotic(0, "Success", "Bạn đã cập nhật " + AccessData.IsDBNULL(ItemNo, '')+" " +AccessData.IsDBNULL(ItemName, '') + " thành công!!!\r\n", 's', null);  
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
    //     if(parseInt(itemSelect.RowID)<1){
    //         check = 1;
    //         error += "Chưa chọn dữ liệu để xóa.\r\n";
    //     }       
    //     if(!itemSelect){
    //         check = 1;
    //         error += "Chưa chọn dữ liệu để xóa!!!.\r\n";
    //     }
    //     else{
    //         rid = AccessData.IsDBNULL(itemSelect.RowID,0); 
    //     }     
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = "";
    //         sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,tb2," [RowID]="+rid + ";"); 
    //         let pC = await AccessData.SetDatabase(idsql, idsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             //OpenNotic(0, "Success", "Bạn đã xóa [#" + eno + "] " + ename + " thành công!!!\r\n", 's', null);
    //             await GetListDef(PageF); 
    //             CloseModal();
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
    //     //if(parseInt(header.Type) === 1){
    //         OpenModal(2, "Chỉnh sửa " + AccessData.IsDBNULL(itemSelect.DimensionCode, '')+" và " +AccessData.IsDBNULL(itemSelect.DimensionValueCode, ''), "", '', itemSelect);
    //     //}        
    // }
    // const OpenModalDelete = async () =>{
    //     //if(parseInt(header.Type) === 1){
    //         OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.DimensionCode, '') + " và " + AccessData.IsDBNULL(itemSelect.DimensionValueCode, ''), 'w', null);
    //     //}
    // }


    

    
    
    // const [listGLAccount, setListGLAccount] = useState([]);
    // const [listEmployee, setListEmployee] = useState([]);
    // const [listCustomer, setListCustomer] = useState([]);
    // const [listVendor, setListVendor] = useState([]);
    // const [listBankAccount, setListBankAccount] = useState([]);
    const [listDimension, setListDimension] = useState([]);
    const [listDimensionValue, setListDimensionValue] = useState([]);
    // const [listDimensionValueF, setListDimensionValueF] = useState([]);
    // /const [colI,setColI]=useState([]);
    useEffect(() => {
        (async () => {
            await GetListDef(1);  
            setHeader(props.header);        
            // let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            // setMenuRoles(t[0]);
            let OSc = "";
            let h = await AccessData.GetListDimensionValue(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListDimensionValue(l);
            }
            OSc = "";
            h = await AccessData.GetListDimension(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListDimension(l);
            }

        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center">
                        {/* <Button type={0} {...props} item={null} hide={false} title={"Reload dữ liệu"} HandleButtonClick={RollBackMainPage} params={{bgstyle1:"bg-blue-800 hover:bg-blue-700",wh:""}}
                            icon={<BsArrowClockwise size={18} color='#fff' />}/> */}
                        {/* {parseInt(header.Type) === 1 ?
                            <> */}
                                {/* {((parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && parseInt(header.Status) < 2) ? (
                                    <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
                                ) : (null)}
                                {parseInt(itemSelect.RowID) > 0 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                    <Button type={0} {...props} item={null} hide={false} title={"Chỉnh sửa dữ liệu"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "bg-yellow-500 hover:bg-yellow-300", wh: "" }}
                                        icon={<RiEdit2Line size={18} color='#fff' />} />
                                ) : (null)}
                                {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Position) !== 5 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                                    <Button type={0} {...props} item={null} hide={false} title={"Xóa dữ liệu"} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "bg-red-700 hover:bg-red-600", wh: "" }}
                                        icon={<IoIosTrash size={18} color='#fff' />} />
                                ) : (null)} */}
                            {/* </>
                            : <></>} */}
                        <div className='flex ml-auto'>
                        <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            {/* <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div> */}
                        </div>
                    </div>
                    <div className='h-[200px] w-screen overflow-auto my-1'>
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={true}
                            indexCol={true}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Mã phân tích', 'Giá trị', 'Tên giá trị', 'Số tiền'],
                                Column: ['DimensionCode', 'DimensionValueCode', 'Description', 'Amount'],
                                ColumnType: ['', '', '', 'n|2'],
                                ColumnClass: ['', '', '', ''],
                                ColumnFormat: ['', '', '', ''],
                                ReturnSumColumn: ['', '', '', 'Amount'],
                                ColumnLookup: ['DimensionCode', 'DimensionValueCode'],
                                ListLookup: [listDimension, listDimensionValue]
                            }}
                            ArrayStyleRow={{
                                Column: ['>' + header.Status, '>' + header.Status, '>' + header.Status, '>' + header.Status, '>' + header.Status, '>' + header.Status, '>' + header.Status, '>' + header.Status, '>' + header.Status, '>' + header.Status, '>' + header.Status],
                                Logic: ['=', '=', '=', '=', '=', '=', '=', '=', '=', '=', '='],
                                ValueLogic: [2, 3, 4, 5, 6, 7, 8, 9, 104, 404, 100],
                                Style: ['trSt2', 'trSt2', 'trSt2', 'trSt100', 'trSt2', 'trSt2', 'trSt2', 'trSt2', 'trDeleted', 'trDeleted', 'trSt100']
                            }}
            />  
                    </div>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto'>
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
