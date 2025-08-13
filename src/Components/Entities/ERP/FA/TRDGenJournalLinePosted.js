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
// import moment from "moment";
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

export default function TRDGenJournalLinePosted(props) {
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
    const tb = "Gen_ Journal Line Posted";

    const ListType = [{value:0,label:"0.Gán trừ, kết chuyển"},{value:1,label:"1.Gán trừ tiền đã trả, thu trước"},{value:2,label:"2.Gán trừ tiền đã đặt cọc, ký quỹ"},
        {value:3,label:"3.Gán trừ ký quỹ dự thầu"},{value:4,label:"4.Phải thu khác"},{value:5,label:"5.Phải trả khác"},{value:6,label:"6.Chi phí phải trả đã trích trước"}];
    const ListAccountType = [{value:0,label:"Tài khoản kế toán"},{value:1,label:"Ngân quỹ"},{value:2,label:"Khách hàng"},
        {value:3,label:"Nhà cung cấp"},{value:5,label:"Nhân viên"}];
    const ListBalAccountType = [{value:0,label:"Tài khoản kế toán"},{value:1,label:"Ngân quỹ"},{value:2,label:"Khách hàng"},
        {value:3,label:"Nhà cung cấp"},{value:5,label:"Nhân viên"}];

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
    //         ResetValueColumn();
    //         // (async () => { 
                
    //         // })();
    //     } else if (type === 2||type === 22) {
    //         // if(item){      
    //         //     setAccountType(AccessData.IsDBNULL(item.AccountType, 0));
    //         //     setAccountNo(AccessData.IsDBNULL(item.AccountNo, ''));
    //         //     setAmount(AccessData.IsDBNULL(item.Amount, 0));
    //         //     setDescription(AccessData.IsDBNULL(item.Description, ''));
    //         //     setAmountLCY(AccessData.IsDBNULL(item.AmountLCY, 0));
    //         //     setGLAccount(AccessData.IsDBNULL(item.GLAccount, ''));
    //         //     setBalanceGLAccount(AccessData.IsDBNULL(item.BalanceGLAccount, ''));
    //         //     //setDimensionValue(AccessData.IsDBNULL(item.DimensionValue, ''));
    //         //     setRowID(AccessData.IsDBNULL(item.RowID, 0));
    //         //     setDocumentNo(AccessData.IsDBNULL(item.DocumentNo, ''));
    //         //     setBalAccountType(AccessData.IsDBNULL(item.BalAccountType, 0));
    //         //     setBalAccountNo(AccessData.IsDBNULL(item.BalAccountNo, ''));
    //         //     setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD'));
    //         //     setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
    //         //     setNoSeries(AccessData.IsDBNULL(item.NoSeries, ''));
    //         //     setPostingNoSeries(AccessData.IsDBNULL(item.PostingNoSeries, ''));
    //         //     setLineNo(AccessData.IsDBNULL(item.LineNo, 0));               
    //         //     setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD'));
    //         //     setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
    //         //     setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
    //         //     //setDimension(AccessData.IsDBNULL(item.Dimension, ''));
    //         //     setUserID(AccessData.IsDBNULL(item.UserID, ''));
    //         //     setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode, ''));
    //         //     setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor, 1));
    //         //     setType(AccessData.IsDBNULL(item.Type, 0));



    //         //     // setJournalTemplateName(AccessData.IsDBNULL(item.JournalTemplateName, ''));
    //         //     // setJournalBatchName(AccessData.IsDBNULL(item.JournalBatchName, ''));
    //         //     // setDocumentType(AccessData.IsDBNULL(item.DocumentType, 0));
    //         //     // setDebitAmount(AccessData.IsDBNULL(item.DebitAmount, 0));
    //         //     // setCreditAmount(AccessData.IsDBNULL(item.CreditAmount, 0));
    //         //     // setBalanceLCY(AccessData.IsDBNULL(item.BalanceLCY, 0));
    //         //     // setSalesPurchLCY(AccessData.IsDBNULL(item.SalesPurchLCY, 0));
    //         //     // setProfitLCY(AccessData.IsDBNULL(item.ProfitLCY, 0));
    //         //     // setBilltoPaytoNo(AccessData.IsDBNULL(item.BilltoPaytoNo, ''));
    //         //     // setSalespersPurchCode(AccessData.IsDBNULL(item.SalespersPurchCode, ''));
    //         //     // setAppliestoDocType(AccessData.IsDBNULL(item.AppliestoDocType, 0));
    //         //     // setAppliestoDocNo(AccessData.IsDBNULL(item.AppliestoDocNo, ''));
    //         //     // setDueDate(moment(item.DueDate).format('yyyy-MM-DD HH:mm'));
    //         //     // setPmtDiscountDate(moment(item.PmtDiscountDate).format('yyyy-MM-DD HH:mm'));
    //         //     // setPaymentDiscountPer(AccessData.IsDBNULL(item.PaymentDiscountPer, 0));
    //         //     // setJobNo(AccessData.IsDBNULL(item.JobNo, ''));
    //         //     // setQuantity(AccessData.IsDBNULL(item.Quantity, 0));
    //         //     // setPaymentTermsCode(AccessData.IsDBNULL(item.PaymentTermsCode, ''));
    //         //     // setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));
    //         //     // setRecurringMethod(AccessData.IsDBNULL(item.RecurringMethod, 0));
    //         //     // setExpirationDate(moment(item.ExpirationDate).format('yyyy-MM-DD HH:mm'));
    //         //     // setRecurringFrequency(AccessData.IsDBNULL(item.RecurringFrequency, ''));
    //         //     // setStatus(AccessData.IsDBNULL(item.Status, 0));
    //         //     // setBankPaymentType(AccessData.IsDBNULL(item.BankPaymentType, 0));
    //         //     // setCorrection(AccessData.IsDBNULL(item.Correction, 0));
    //         //     // setCheckPrinted(AccessData.IsDBNULL(item.CheckPrinted, 0));                
    //         //     // setSourceType(AccessData.IsDBNULL(item.SourceType, 0));
    //         //     // setSourceNo(AccessData.IsDBNULL(item.SourceNo, ''));
    //         //     // setVATBusPostingGroup(AccessData.IsDBNULL(item.VATBusPostingGroup, ''));
    //         //     // setVATProdPostingGroup(AccessData.IsDBNULL(item.VATProdPostingGroup, ''));
    //         //     // setVATPosting(AccessData.IsDBNULL(item.VATPosting, 0));
    //         //     // setVATPer(AccessData.IsDBNULL(item.VATPer, 0));
    //         //     // setVATRegistrationNo(AccessData.IsDBNULL(item.VATRegistrationNo, ''));
    //         //     // setAddress(AccessData.IsDBNULL(item.Address, ''));
    //         //     // setVATAmount(AccessData.IsDBNULL(item.VATAmount, 0));
    //         //     // setVATBaseAmount(AccessData.IsDBNULL(item.VATBaseAmount, 0));
    //         //     // setVATDescription(AccessData.IsDBNULL(item.VATDescription, ''));
    //         //     // setVATAccountNo(AccessData.IsDBNULL(item.VATAccountNo, ''));
    //         //     // setReversingEntry(AccessData.IsDBNULL(item.ReversingEntry, 0));
    //         //     // setCampaignNo(AccessData.IsDBNULL(item.CampaignNo, ''));
    //         //     // setProdOrderNo(AccessData.IsDBNULL(item.ProdOrderNo, ''));
    //         //     // setCertificateNo(AccessData.IsDBNULL(item.CertificateNo, ''));
    //         //     // setPlaceOfIssue(AccessData.IsDBNULL(item.PlaceOfIssue, ''));
    //         //     // setIssueDate(moment(item.IssueDate).format('yyyy-MM-DD HH:mm'));
    //         //     // setPersonIncharge(AccessData.IsDBNULL(item.PersonIncharge, ''));
    //         //     // setBankAddress(AccessData.IsDBNULL(item.BankAddress, ''));
    //         //     // setBankCode(AccessData.IsDBNULL(item.BankCode, ''));
    //         //     // setBankName(AccessData.IsDBNULL(item.BankName, ''));
    //         //     // setFAPostingType(AccessData.IsDBNULL(item.FAPostingType, 0));
    //         //     // setBalancePostingGroup(AccessData.IsDBNULL(item.BalancePostingGroup, ''));
    //         //     // setAccPostingGroup(AccessData.IsDBNULL(item.AccPostingGroup, ''));
    //         //     // setAppliestoEntryNo(AccessData.IsDBNULL(item.AppliestoEntryNo, 0));
    //         //     // setUnitofMeasure(AccessData.IsDBNULL(item.UnitofMeasure, ''));
    //         //     // setUnitPrice(AccessData.IsDBNULL(item.UnitPrice, 0));
    //         //     // setNo(AccessData.IsDBNULL(item.No, ''));
    //         //     // setEntryNo(AccessData.IsDBNULL(item.EntryNo, 0));
    //         //     // setDaysofDebt(AccessData.IsDBNULL(item.DaysofDebt, 0));
    //         //     // setOriginallyOrderedNo(AccessData.IsDBNULL(item.OriginallyOrderedNo, ''));
    //         //     // setBilltoPaytoName(AccessData.IsDBNULL(item.BilltoPaytoName, ''));
    //         //     // setWorkShopCode(AccessData.IsDBNULL(item.WorkShopCode, ''));
    //         //     // setTeamCode(AccessData.IsDBNULL(item.TeamCode, ''));
    //         //     // setWorkingSteps(AccessData.IsDBNULL(item.WorkingSteps, 0));
    //         //     // setSystemDate(moment(item.SystemDate).format('yyyy-MM-DD HH:mm'));
    //         //     // setAccountName(AccessData.IsDBNULL(item.AccountName, ''));
    //         //     // setBalAccountName(AccessData.IsDBNULL(item.BalAccountName, ''));
    //         //     // setBalType(AccessData.IsDBNULL(item.BalType, 0));
    //         //     // setDepartmentCode(AccessData.IsDBNULL(item.DepartmentCode, ''));
          
    //         //     (async () => {
                    
    //         //     })();
    //         // }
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
    //         // return(
    //         //     <div className="modaldiv3">
    //         //         <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //         //             <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //         //             <button className="btnCloseModal"
    //         //                 onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //         //             </button>
    //         //         </div>
    //         //         <div className="bodyModal0">
    //         //             <p className="leading-relaxed text-wrap">
    //         //                 {contentModal}
    //         //             </p>
    //         //         </div>
    //         //         <div className="footerModal0">
    //         //             <button className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //         //                 type="button" onClick={() => CloseModal()}>
    //         //                 Close
    //         //             </button>
    //         //             {/* <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //         //                 type="button" onClick={() => setShowModal(false)}>
    //         //                 Save Changes
    //         //             </button> */}
    //         //         </div>
    //         //     </div>
    //         // );
    //     }
    //     else if(typeModal===1 || typeModal===2){
    //         // return(
    //         //     <div className="modaldiv3">
    //         //         <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //         //             <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //         //             <button className="btnCloseModal"
    //         //                 onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //         //             </button>
    //         //         </div>
    //         //         <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center flex-wrap px-1 w-[600px] max-[599px]:w-full"> 
    //         //             <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={Description} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'textarea', id: 'RowI9', mode: '', 
    //         //                     title: 'Nội dung',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={AccountType} List={ListAccountType} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 4, kind: 'select', id: 'RowI4', mode: '',showSearch:true, 
    //         //                     title: 'Loại đối tượng (Nợ)',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-blue-50 border-blue-500', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={AccountNo} List={AccountType===0?listGLAccount:AccountType===1?listBankAccount:AccountType===2?listCustomer:AccountType===3?listVendor:AccountType===5?listEmployee:null} 
    //         //                     type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 5, kind: 'selectwitem', id: 'RowI5', mode: '',showSearch:true, 
    //         //                     title: 'Đối tượng (Nợ)',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={GLAccount} List={listGLAccount} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 32, kind: 'selectwitem', id: 'RowI32', mode: '',showSearch:true, 
    //         //                     title: 'Tài khoản (Nợ)',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-blue-50 border-blue-500', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={BalAccountType} List={ListBalAccountType} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 10, kind: 'select', id: 'RowI10', mode: '',showSearch:true, 
    //         //                     title: 'Loại đối tượng (Có)',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-yellow-50 border-yellow-500', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={BalAccountNo} List={BalAccountType===0?listGLAccount:BalAccountType===1?listBankAccount:BalAccountType===2?listCustomer:BalAccountType===3?listVendor:BalAccountType===5?listEmployee:null} 
    //         //                     type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 11, kind: 'selectwitem', id: 'RowI11', mode: '',showSearch:true, 
    //         //                     title: 'Đối tượng (Có)',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-yellow-50 border-yellow-500', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={BalanceGLAccount} List={listGLAccount} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 33, kind: 'selectwitem', id: 'RowI33', mode: '',showSearch:true, 
    //         //                     title: 'Tài khoản (Có)',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-yellow-50 border-yellow-500', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={Amount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'decimal', id: 'RowI14', mode: '', 
    //         //                     title: 'Số tiền',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={AmountLCY} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 17, kind: 'decimal', id: 'RowI17', mode: '', 
    //         //                     title: 'Số tiền ('+CurrencyCode+')',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             {/* <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={DimensionValue} List={listDimensionValue} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 91, kind: 'selectwitem', id: 'RowI91', mode: '',showSearch:true, 
    //         //                     title: 'Giá trị mã PT', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
    //         //             <div className='flex items-center mb-2 w-full'>	
    //         //                 <RowInput valueinput={Type} List={ListType} type={0} params={{ readOnly:true, allowClear: true, type: 78, kind: 'select', id: 'RowI78', mode: '',showSearch:true, 
    //         //                     title: 'Loại nghiệp vụ',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        
    //         //             <>
    //         //                 {/* <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalTemplateName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'input', id: 'RowI1', mode: '', title: 'Journal Template Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalBatchName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'input', id: 'RowI2', mode: '', title: 'Journal Batch Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LineNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'int', id: 'RowI3', mode: '', title: 'Line No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PostingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'datetime', id: 'RowI6', mode: '', title: 'Posting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'int', id: 'RowI7', mode: '', title: 'Document Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'input', id: 'RowI8', mode: '', title: 'Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CurrencyCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'input', id: 'RowI12', mode: '', title: 'Currency Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CurrencyFactor} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'decimal', id: 'RowI13', mode: '', title: 'Currency Factor', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DebitAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'decimal', id: 'RowI15', mode: '', title: 'Debit Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CreditAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'decimal', id: 'RowI16', mode: '', title: 'Credit Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BalanceLCY} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, kind: 'decimal', id: 'RowI18', mode: '', title: 'Balance (LCY)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalesPurchLCY} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'decimal', id: 'RowI19', mode: '', title: 'Sales_Purch_ (LCY)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ProfitLCY} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'decimal', id: 'RowI20', mode: '', title: 'Profit (LCY)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BilltoPaytoNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 21, kind: 'input', id: 'RowI21', mode: '', title: 'Bill-to_Pay-to No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalespersPurchCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22, kind: 'input', id: 'RowI22', mode: '', title: 'Salespers__Purch_ Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'input', id: 'RowI23', mode: '', title: 'Source Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliestoDocType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'int', id: 'RowI24', mode: '', title: 'Applies-to Doc_ Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliestoDocNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'input', id: 'RowI25', mode: '', title: 'Applies-to Doc_ No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DueDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'datetime', id: 'RowI26', mode: '', title: 'Due Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PmtDiscountDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 27, kind: 'datetime', id: 'RowI27', mode: '', title: 'Pmt_ Discount Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PaymentDiscountPer} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'decimal', id: 'RowI28', mode: '', title: 'Payment Discount %', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JobNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29, kind: 'input', id: 'RowI29', mode: '', title: 'Job No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Quantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'decimal', id: 'RowI30', mode: '', title: 'Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PaymentTermsCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'input', id: 'RowI31', mode: '', title: 'Payment Terms Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ReasonCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 34, kind: 'input', id: 'RowI34', mode: '', title: 'Reason Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RecurringMethod} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 35, kind: 'int', id: 'RowI35', mode: '', title: 'Recurring Method', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ExpirationDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 36, kind: 'datetime', id: 'RowI36', mode: '', title: 'Expiration Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RecurringFrequency} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 37, kind: 'input', id: 'RowI37', mode: '', title: 'Recurring Frequency', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 38, kind: 'int', id: 'RowI38', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BankPaymentType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 39, kind: 'int', id: 'RowI39', mode: '', title: 'Bank Payment Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Correction} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 40, kind: 'int', id: 'RowI40', mode: '', title: 'Correction', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CheckPrinted} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 41, kind: 'int', id: 'RowI41', mode: '', title: 'Check Printed', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 42, kind: 'datetime', id: 'RowI42', mode: '', title: 'Document Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ExternalDocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 43, kind: 'input', id: 'RowI43', mode: '', title: 'External Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 44, kind: 'int', id: 'RowI44', mode: '', title: 'Source Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 45, kind: 'input', id: 'RowI45', mode: '', title: 'Source No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATBusPostingGroup} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 46, kind: 'input', id: 'RowI46', mode: '', title: 'VAT Bus_ Posting Group', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATProdPostingGroup} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 47, kind: 'input', id: 'RowI47', mode: '', title: 'VAT Prod_ Posting Group', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATPosting} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 48, kind: 'int', id: 'RowI48', mode: '', title: 'VAT Posting', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATPer} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 49, kind: 'decimal', id: 'RowI49', mode: '', title: 'VAT %', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATRegistrationNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 50, kind: 'input', id: 'RowI50', mode: '', title: 'VAT Registration No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Address} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 51, kind: 'input', id: 'RowI51', mode: '', title: 'Address', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 52, kind: 'decimal', id: 'RowI52', mode: '', title: 'VAT Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATBaseAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 53, kind: 'decimal', id: 'RowI53', mode: '', title: 'VAT Base Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATDescription} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 54, kind: 'input', id: 'RowI54', mode: '', title: 'VAT Description', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATAccountNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 55, kind: 'input', id: 'RowI55', mode: '', title: 'VAT Account No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ReversingEntry} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 56, kind: 'int', id: 'RowI56', mode: '', title: 'Reversing Entry', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CampaignNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 57, kind: 'input', id: 'RowI57', mode: '', title: 'Campaign No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ProdOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 58, kind: 'input', id: 'RowI58', mode: '', title: 'Prod_ Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CertificateNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 59, kind: 'input', id: 'RowI59', mode: '', title: 'Certificate No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PlaceOfIssue} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 60, kind: 'input', id: 'RowI60', mode: '', title: 'Place Of Issue', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={IssueDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 61, kind: 'datetime', id: 'RowI61', mode: '', title: 'Issue Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PersonIncharge} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 62, kind: 'input', id: 'RowI62', mode: '', title: 'Person Incharge', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BankAddress} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 63, kind: 'input', id: 'RowI63', mode: '', title: 'Bank Address', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BankCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 64, kind: 'input', id: 'RowI64', mode: '', title: 'Bank Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BankName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 65, kind: 'input', id: 'RowI65', mode: '', title: 'Bank Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ResponsibilityCenter} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 66, kind: 'input', id: 'RowI66', mode: '', title: 'Responsibility Center', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={FAPostingType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 67, kind: 'int', id: 'RowI67', mode: '', title: 'FA Posting Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BalancePostingGroup} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 68, kind: 'input', id: 'RowI68', mode: '', title: 'Balance Posting Group', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AccPostingGroup} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 69, kind: 'input', id: 'RowI69', mode: '', title: 'Acc_ Posting Group', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliestoEntryNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 70, kind: 'int', id: 'RowI70', mode: '', title: 'Applies-to Entry No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UnitofMeasure} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 71, kind: 'input', id: 'RowI71', mode: '', title: 'Unit of Measure', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UnitPrice} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 72, kind: 'decimal', id: 'RowI72', mode: '', title: 'Unit Price', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 73, kind: 'input', id: 'RowI73', mode: '', title: 'No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UserID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 74, kind: 'input', id: 'RowI74', mode: '', title: 'User ID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={EntryNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 75, kind: 'int', id: 'RowI75', mode: '', title: 'Entry No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DaysofDebt} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 76, kind: 'int', id: 'RowI76', mode: '', title: 'Days of Debt', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OriginallyOrderedNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 77, kind: 'input', id: 'RowI77', mode: '', title: 'Originally Ordered No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BilltoPaytoName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 79, kind: 'input', id: 'RowI79', mode: '', title: 'Bill-to_Pay-to Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkShopCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 80, kind: 'input', id: 'RowI80', mode: '', title: 'WorkShop Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TeamCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 81, kind: 'input', id: 'RowI81', mode: '', title: 'Team Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkingSteps} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 82, kind: 'int', id: 'RowI82', mode: '', title: 'Working Steps', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SystemDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 83, kind: 'datetime', id: 'RowI83', mode: '', title: 'System Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={NoSeries} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 84, kind: 'input', id: 'RowI84', mode: '', title: 'No_ Series', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PostingNoSeries} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 85, kind: 'input', id: 'RowI85', mode: '', title: 'Posting No_ Series', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AccountName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 86, kind: 'input', id: 'RowI86', mode: '', title: 'Account Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BalAccountName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 87, kind: 'input', id: 'RowI87', mode: '', title: 'Bal_ Account Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BalType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 88, kind: 'int', id: 'RowI88', mode: '', title: 'Bal_ Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DepartmentCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 89, kind: 'input', id: 'RowI89', mode: '', title: 'Department Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Dimension} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 90, kind: 'input', id: 'RowI90', mode: '', title: 'Dimension', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //         //             <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 92, kind: 'int', id: 'RowI92', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
    //         //             </>
    //         //         </div>
    //         //         <div className="footerModal">
    //         //             {parseInt(RowID) < 1 && typeModal === 1 ? (
    //         //                 <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //         //                     type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
    //         //                     Thêm mới
    //         //                 </button>
    //         //             ) : (<></>)}
    //         //             {parseInt(RowID) > 0 && typeModal === 2 ? (
    //         //                 <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //         //                     type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
    //         //                     Cập nhật
    //         //                 </button>
    //         //             ) : (<></>)} 
    //         //         </div>
    //         //     </div>
    //         // );
    //     }
    //     else if(typeModal===104){
    //         // return(
    //         //     <div className="modaldiv3">
    //         //         <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //         //             <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //         //             <button className="btnCloseModal"
    //         //                 onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //         //             </button>
    //         //         </div>
    //         //         <div className="bodyModal">
    //         //             <p className="leading-relaxed text-wrap">
    //         //                 {contentModal}
    //         //             </p>
    //         //         </div>
    //         //         <div className="footerModal">
    //         //             <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //         //                 type="button" onClick={debounce(() => {Delete(itemSelect)},500)}>
    //         //                 Yes
    //         //             </button>
    //         //             <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //         //                 type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
    //         //                 No
    //         //             </button>
    //         //         </div>
    //         //     </div>
    //         // );
    //     }
    //     else if(typeModal===500){//Form filter
    //         // return(
    //         //     <div className="modaldiv3">
    //         //         <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //         //             <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //         //             <button className="btnCloseModal"
    //         //                 onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //         //             </button>
    //         //         </div>
    //         //         <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        
    //         //         </div>
    //         //         <div className="footerModal">
    //         //             <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //         //                 type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
    //         //                 <BsSearch size={16} color='#fff' className='mr-1'/>
    //         //                 Tìm kiếm
    //         //             </button>
    //         //         </div>
    //         //     </div>
    //         // );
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
    //     let now = moment(new Date()).format('yyyy-MM-DD');
    //     setAccountType(0);
    //     setAccountNo('');
    //     setDocumentNo(AccessData.IsDBNULL(header.No,''));
    //     setDescription('');
    //     setBalAccountType(0);
    //     setBalAccountNo('');
    //     setAmount(0);
    //     setAmountLCY(0);
    //     setGLAccount('');
    //     setBalanceGLAccount('');
    //     //setDimensionValue('');
    //     setRowID(0);
    //     setDocumentDate(moment(AccessData.IsDBNULL(header.DocumentDate,now)).format('yyyy-MM-DD'));
    //     setExternalDocumentNo(AccessData.IsDBNULL(header.ExternalDocumentNo,''));
    //     setNoSeries(AccessData.IsDBNULL(header.NoSeries,''));
    //     setPostingNoSeries(AccessData.IsDBNULL(header.PostingNoSeries,''));
    //     setLineNo(0);
    //     setPostingDate(moment(AccessData.IsDBNULL(header.PostingDate,now)).format('yyyy-MM-DD'));
    //     setSourceCode(AccessData.IsDBNULL(header.SourceCode,''));
    //     setResponsibilityCenter(AccessData.IsDBNULL(header.ResponsibilityCenter,''));
    //     //setDimension('');
    //     setUserID(userID); 
    //     setCurrencyCode(AccessData.IsDBNULL(header.CurrencyCode,''));
    //     setCurrencyFactor(AccessData.IsDBNULL(header.CurrencyFactor,1));
    //     setType(0);

    //     // setJournalTemplateName('');
    //     // setJournalBatchName('');
    //     // setDocumentType(0);
       
    //     // setDebitAmount(0);
    //     // setCreditAmount(0);
    //     // setBalanceLCY(0);
    //     // setSalesPurchLCY(0);
    //     // setProfitLCY(0);
    //     // setBilltoPaytoNo('');
    //     // setSalespersPurchCode('');
    //     // setAppliestoDocType(0);
    //     // setAppliestoDocNo('');
    //     // setDueDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    //     // setPmtDiscountDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    //     // setPaymentDiscountPer(0);
    //     // setJobNo('');
    //     // setQuantity(0);
    //     // setPaymentTermsCode('');
    //     // setReasonCode('');
    //     // setRecurringMethod(0);
    //     // setExpirationDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    //     // setRecurringFrequency('');
    //     // setStatus(0);
    //     // setBankPaymentType(0);
    //     // setCorrection(0);
    //     // setCheckPrinted(0);
    //     // setSourceType(0);
    //     // setSourceNo('');
    //     // setVATBusPostingGroup('');
    //     // setVATProdPostingGroup('');
    //     // setVATPosting(0);
    //     // setVATPer(0);
    //     // setVATRegistrationNo('');
    //     // setAddress('');
    //     // setVATAmount(0);
    //     // setVATBaseAmount(0);
    //     // setVATDescription('');
    //     // setVATAccountNo('');
    //     // setReversingEntry(0);
    //     // setCampaignNo('');
    //     // setProdOrderNo('');
    //     // setCertificateNo('');
    //     // setPlaceOfIssue('');
    //     // setIssueDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    //     // setPersonIncharge('');
    //     // setBankAddress('');
    //     // setBankCode('');
    //     // setBankName('');
    //     // setFAPostingType(0);
    //     // setBalancePostingGroup('');
    //     // setAccPostingGroup('');
    //     // setAppliestoEntryNo(0);
    //     // setUnitofMeasure('');
    //     // setUnitPrice(0);
    //     // setNo('');
    //     // setEntryNo(0);
    //     // setDaysofDebt(0);
    //     // setOriginallyOrderedNo('');
    //     // setBilltoPaytoName('');
    //     // setWorkShopCode('');
    //     // setTeamCode('');
    //     // setWorkingSteps(0);
    //     // setSystemDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    //     // setAccountName('');
    //     // setBalAccountName('');
    //     // setBalType(0);
    //     // setDepartmentCode('');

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
        let strSQL = `SELECT a.[Journal Template Name] JournalTemplateName,a.[Journal Batch Name] JournalBatchName,a.[Line No_] [LineNo],a.[Account Type] AccountType,a.[Account No_] AccountNo,a.[Posting Date] PostingDate,
            a.[Document Type] DocumentType,a.[Document No_] DocumentNo,a.[Description] Description,a.[Bal_ Account Type] BalAccountType,a.[Bal_ Account No_] BalAccountNo,a.[Currency Code] CurrencyCode,
            a.[Currency Factor] CurrencyFactor,a.[Amount] Amount,a.[Debit Amount] DebitAmount,a.[Credit Amount] CreditAmount,a.[Amount (LCY)] AmountLCY,
            a.[Source Code] SourceCode,a.[Quantity] Quantity,a.[GL Account] GLAccount,a.[Balance GL Account] BalanceGLAccount,a.[Reason Code] ReasonCode,
            a.[Status] Status,a.[Document Date] DocumentDate,a.[External Document No_] ExternalDocumentNo,a.[VAT Account No_] VATAccountNo,a.[User ID] UserID,a.[Type] Type,
            a.[VAT Posting] VATPosting,a.[VAT %] VATPer,a.[VAT Registration No_] VATRegistrationNo,a.[VAT Amount] VATAmount,a.[VAT Base Amount] VATBaseAmount,a.[VAT Description] VATDescription,
            a.[Responsibility Center] ResponsibilityCenter,a.[System Date] SystemDate,a.[No_ Series] NoSeries,a.[Posting No_ Series] PostingNoSeries,
            a.[Department Code] DepartmentCode,a.[Dimension] Dimension,a.[Dimension Value] DimensionValue,a.[RowID] RowID,
            CASE WHEN a.[Account Type] = 0 THEN gl.[Name]
                WHEN a.[Account Type] = 1 THEN bank.[Name]
                WHEN a.[Account Type] = 2 THEN cust.[Name]
                WHEN a.[Account Type] = 3 THEN vend.[Name]
                WHEN a.[Account Type] = 4 THEN item.[Name]
                WHEN a.[Account Type] = 5 THEN emp.[Name]
                WHEN a.[Account Type] = 6 THEN asset.[Name]
                ELSE ''
            END AS [AccountName],
            CASE WHEN a.[Bal_ Account Type] = 0 THEN gl2.[Name]
                WHEN a.[Bal_ Account Type] = 1 THEN bank2.[Name]
                WHEN a.[Bal_ Account Type] = 2 THEN cust2.[Name]
                WHEN a.[Bal_ Account Type] = 3 THEN vend2.[Name]
                WHEN a.[Bal_ Account Type] = 4 THEN item2.[Name]
                WHEN a.[Bal_ Account Type] = 5 THEN emp2.[Name]
                WHEN a.[Bal_ Account Type] = 6 THEN asset2.[Name]
                ELSE ''
            END AS [BalAccountName]
            FROM [${tb}] a
            LEFT JOIN [G_L Account] gl ON A.[Account Type] = 0 AND A.[Account No_] = gl.[No_]
            LEFT JOIN [Bank Account] bank ON A.[Account Type] = 1 AND A.[Account No_] = bank.[No_]
            LEFT JOIN Customer cust ON A.[Account Type] = 2 AND A.[Account No_] = cust.[No_]
            LEFT JOIN Vendor vend ON A.[Account Type] = 3 AND A.[Account No_] = vend.[No_]
            LEFT JOIN Item item ON A.[Account Type] = 4 AND A.[Account No_] = item.[No_]
            LEFT JOIN Employee emp ON A.[Account Type] = 5 AND A.[Account No_] = emp.[No_]
            LEFT JOIN Asset asset ON A.[Account Type] = 6 AND A.[Account No_] = asset.[No_]
            LEFT JOIN [G_L Account] gl2 ON A.[Bal_ Account Type] = 0 AND a.[Bal_ Account No_] = gl2.[No_]
            LEFT JOIN [Bank Account] bank2 ON A.[Bal_ Account Type] = 1 AND a.[Bal_ Account No_] = bank2.[No_]
            LEFT JOIN Customer cust2 ON A.[Bal_ Account Type] = 2 AND a.[Bal_ Account No_] = cust2.[No_]
            LEFT JOIN Vendor vend2 ON A.[Bal_ Account Type] = 3 AND a.[Bal_ Account No_] = vend2.[No_]
            LEFT JOIN Item item2 ON A.[Bal_ Account Type] = 4 AND a.[Bal_ Account No_] = item2.[No_]
            LEFT JOIN Employee emp2 ON A.[Bal_ Account Type] = 5 AND a.[Bal_ Account No_] = emp2.[No_]
            LEFT JOIN Asset asset2 ON A.[Bal_ Account Type] = 6 AND a.[Bal_ Account No_] = asset2.[No_]
            WHERE a.[Document No_]=N'${AccessData.IsDBNULL(header.No,"")}'
            ORDER BY a.[RowID]`;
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
                //let maxline = 0;
                // let res = ({ Sum1: [],Sum2:[] }); 
                // let s1 = 0;
                // let s2 = 0;
                // for (let i = 0; i < list.length; i++) {
                //     // let mx = parseInt(list[i].LineNo);
                //     // if (mx > maxline) {
                //     //     maxline = mx;
                //     // }
                //     let item = list[i];
                //     s1 += parseFloat(AccessData.IsDBNULL(item.Amount, 0));
                //     s2 += parseFloat(AccessData.IsDBNULL(item.AmountLCY, 0));
                // }                
                // if (s1 !== 0) { res.Sum1.push(AccessData.FormatCurrency(s1, 2, ',')); } else { res.Sum1.push(''); }
                // if (s2 !== 0) { res.Sum2.push(AccessData.FormatCurrency(s2, 2, ',')); } else { res.Sum2.push(''); }
                // setSumC(res);

                //setMaxLineNo(parseInt(maxline)+1);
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
                props.ClickRowLine(null);
            }else{
                props.ClickRowLine(null);
                setItemSelect(item);
                props.ClickRowLine(item);
            }
        //}
    }

    // const [RowID, setRowID] = useState(0);
    // const [Description, setDescription] = useState('');
    // const [Type, setType] = useState(0);
    // const [AccountType, setAccountType] = useState(0);
    // const [AccountNo, setAccountNo] = useState('');
    // const [GLAccount, setGLAccount] = useState('');
    // const [BalanceGLAccount, setBalanceGLAccount] = useState('');
    // const [BalAccountType, setBalAccountType] = useState(0);
    // const [BalAccountNo, setBalAccountNo] = useState('');
    // const [Amount, setAmount] = useState(0);
    // const [AmountLCY, setAmountLCY] = useState(0);
    // //const [DimensionValue, setDimensionValue] = useState('');
    // const [DocumentNo, setDocumentNo] = useState('');
    // const [DocumentDate, setDocumentDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [ExternalDocumentNo, setExternalDocumentNo] = useState('');    
    // const [NoSeries, setNoSeries] = useState('');
    // const [PostingNoSeries, setPostingNoSeries] = useState('');
    // const [LineNo, setLineNo] = useState(0);
    // const [MaxLineNo, setMaxLineNo] = useState(0);
    // const [PostingDate, setPostingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [SourceCode, setSourceCode] = useState('');
    // const [UserID, setUserID] = useState('');
    // const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    // //const [Dimension, setDimension] = useState('');
    // const [CurrencyCode, setCurrencyCode] = useState('');
    // const [CurrencyFactor, setCurrencyFactor] = useState(0);

    // const [JournalTemplateName, setJournalTemplateName] = useState('');
    // const [JournalBatchName, setJournalBatchName] = useState('');
    // const [DocumentType, setDocumentType] = useState(0);
    // const [DebitAmount, setDebitAmount] = useState(0);
    // const [CreditAmount, setCreditAmount] = useState(0);
    // const [BalanceLCY, setBalanceLCY] = useState(0);
    // const [SalesPurchLCY, setSalesPurchLCY] = useState(0);
    // const [ProfitLCY, setProfitLCY] = useState(0);
    // const [BilltoPaytoNo, setBilltoPaytoNo] = useState('');
    // const [SalespersPurchCode, setSalespersPurchCode] = useState('');
    // const [AppliestoDocType, setAppliestoDocType] = useState(0);
    // const [AppliestoDocNo, setAppliestoDocNo] = useState('');
    // const [DueDate, setDueDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [PmtDiscountDate, setPmtDiscountDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [PaymentDiscountPer, setPaymentDiscountPer] = useState(0);
    // const [JobNo, setJobNo] = useState('');
    // const [Quantity, setQuantity] = useState(0);
    // const [PaymentTermsCode, setPaymentTermsCode] = useState('');
    // const [ReasonCode, setReasonCode] = useState('');
    // const [RecurringMethod, setRecurringMethod] = useState(0);
    // const [ExpirationDate, setExpirationDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [RecurringFrequency, setRecurringFrequency] = useState('');
    // const [Status, setStatus] = useState(0);
    // const [BankPaymentType, setBankPaymentType] = useState(0);
    // const [Correction, setCorrection] = useState(0);
    // const [CheckPrinted, setCheckPrinted] = useState(0);   
    // const [SourceType, setSourceType] = useState(0);
    // const [SourceNo, setSourceNo] = useState('');
    // const [VATBusPostingGroup, setVATBusPostingGroup] = useState('');
    // const [VATProdPostingGroup, setVATProdPostingGroup] = useState('');
    // const [VATPosting, setVATPosting] = useState(0);
    // const [VATPer, setVATPer] = useState(0);
    // const [VATRegistrationNo, setVATRegistrationNo] = useState('');
    // const [Address, setAddress] = useState('');
    // const [VATAmount, setVATAmount] = useState(0);
    // const [VATBaseAmount, setVATBaseAmount] = useState(0);
    // const [VATDescription, setVATDescription] = useState('');
    // const [VATAccountNo, setVATAccountNo] = useState('');
    // const [ReversingEntry, setReversingEntry] = useState(0);
    // const [CampaignNo, setCampaignNo] = useState('');
    // const [ProdOrderNo, setProdOrderNo] = useState('');
    // const [CertificateNo, setCertificateNo] = useState('');
    // const [PlaceOfIssue, setPlaceOfIssue] = useState('');
    // const [IssueDate, setIssueDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [PersonIncharge, setPersonIncharge] = useState('');
    // const [BankAddress, setBankAddress] = useState('');
    // const [BankCode, setBankCode] = useState('');
    // const [BankName, setBankName] = useState('');
    // const [FAPostingType, setFAPostingType] = useState(0);
    // const [BalancePostingGroup, setBalancePostingGroup] = useState('');
    // const [AccPostingGroup, setAccPostingGroup] = useState('');
    // const [AppliestoEntryNo, setAppliestoEntryNo] = useState(0);
    // const [UnitofMeasure, setUnitofMeasure] = useState('');
    // const [UnitPrice, setUnitPrice] = useState(0);
    // const [No, setNo] = useState('');
    // const [EntryNo, setEntryNo] = useState(0);
    // const [DaysofDebt, setDaysofDebt] = useState(0);
    // const [OriginallyOrderedNo, setOriginallyOrderedNo] = useState('');
    // const [BilltoPaytoName, setBilltoPaytoName] = useState('');
    // const [WorkShopCode, setWorkShopCode] = useState('');
    // const [TeamCode, setTeamCode] = useState('');
    // const [WorkingSteps, setWorkingSteps] = useState(0);
    // const [SystemDate, setSystemDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [AccountName, setAccountName] = useState('');
    // const [BalAccountName, setBalAccountName] = useState('');
    // const [BalType, setBalType] = useState(0);
    // const [DepartmentCode, setDepartmentCode] = useState('');

    // const HandlerRowInputChange = (value,type,item) => {  
    //     if (parseInt(type) === 78) { 
    //         let tp = AccessData.IsDBNULL(value, 0);
    //         setType(tp); 
    //         let gla = "";
    //         let ba = "";
    //         (async () => {
    //             let h = await AccessData.GetGenGLAccount(idsql,pwsql,AccessData.IsDBNULL(AccountNo,""),AccessData.IsDBNULL(AccountType,0),tp);
    //             if(h){
    //                 let l=h.value[0];
    //                 if(l){
    //                     gla = AccessData.IsDBNULL(l.No,"");
    //                 }
    //             }
    //             setBalanceGLAccount("");
    //             h = await AccessData.GetGenGLAccount(idsql,pwsql,AccessData.IsDBNULL(BalAccountNo,""),AccessData.IsDBNULL(BalAccountType,0),tp);
    //             if(h){
    //                 let l=h.value[0];
    //                 if(l){
    //                    ba =AccessData.IsDBNULL(l.No,"");
    //                 }
    //             }
    //             setGLAccount(gla);
    //             setBalanceGLAccount(ba);
    //         })();
    //     }   
    //     else if (parseInt(type) === 9) { setDescription(AccessData.IsDBNULL(value, '')); }
    //     else if (parseInt(type) === 4) { 
    //         setAccountType(AccessData.IsDBNULL(value, 0));
    //         setGLAccount("");
    //         setAccountNo("");
    //         // setDimension("");
    //         // setDimensionValue("");
    //     }
    //     else if (parseInt(type) === 5) { 
    //         let an = AccessData.IsDBNULL(value, '');
    //         setAccountNo(an);
    //         // setDimension("");
    //         // setDimensionValue(""); 
    //         (async () => {
    //             let h = await AccessData.GetGenGLAccount(idsql,pwsql,an,AccessData.IsDBNULL(AccountType,0),AccessData.IsDBNULL(Type,0));
    //             if(h){
    //                 let l=h.value[0];
    //                 if(l){
    //                     setGLAccount(AccessData.IsDBNULL(l.No,""));
    //                 }
    //             }
    //         })();
    //     }
    //     else if (parseInt(type) === 10) { 
    //         setBalAccountType(AccessData.IsDBNULL(value, 0));
    //         setBalAccountNo("");
    //         setBalanceGLAccount("");
    //         // setDimension("");
    //         // setDimensionValue("");
    //     }
    //     else if (parseInt(type) === 11) { 
    //         let an = AccessData.IsDBNULL(value, '');
    //         setBalAccountNo(an); 
    //         // setDimension("");
    //         // setDimensionValue("");
    //         (async () => {
    //             let h = await AccessData.GetGenGLAccount(idsql,pwsql,an,AccessData.IsDBNULL(BalAccountType,0),AccessData.IsDBNULL(Type,0));
    //             if(h){
    //                 let l=h.value[0];
    //                 if(l){
    //                     setBalanceGLAccount(AccessData.IsDBNULL(l.No,""));
    //                 }
    //             }
    //         })();
    //     }
    //     else if (parseInt(type) === 14) { 
    //         let a = AccessData.IsDBNULL(value, 0);
    //         setAmount(a); 
    //         setAmountLCY(a*parseFloat(CurrencyFactor));
    //     }
    //     else if (parseInt(type) === 17) { setAmountLCY(AccessData.IsDBNULL(value, 0)); }
    //     else if (parseInt(type) === 12) { setCurrencyCode(AccessData.IsDBNULL(value, '')); }
    //     else if (parseInt(type) === 13) { setCurrencyFactor(AccessData.IsDBNULL(value, 0)); }
    //     else if (parseInt(type) === 32) { setGLAccount(AccessData.IsDBNULL(value, '')); }
    //     else if (parseInt(type) === 33) { setBalanceGLAccount(AccessData.IsDBNULL(value, '')); }
    //     //else if (parseInt(type) === 90) { setDimension(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 91) { 
    //     //     if(item){
    //     //         let t=item.item; 
    //     //         let ino = AccessData.IsDBNULL(t.Code, '');
    //     //         setDimensionValue(ino); 
    //     //         let dc = AccessData.IsDBNULL(t.DimensionCode, "");
    //     //         setDimension(dc);
    //     //     }
    //     // }

        
    //     // else if (parseInt(type) === 1) { setJournalTemplateName(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 2) { setJournalBatchName(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 3) { setLineNo(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 6) { setPostingDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    //     // else if (parseInt(type) === 7) { setDocumentType(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 8) { setDocumentNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 15) { setDebitAmount(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 16) { setCreditAmount(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 18) { setBalanceLCY(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 19) { setSalesPurchLCY(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 20) { setProfitLCY(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 21) { setBilltoPaytoNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 22) { setSalespersPurchCode(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 23) { setSourceCode(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 24) { setAppliestoDocType(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 25) { setAppliestoDocNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 26) { setDueDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    //     // else if (parseInt(type) === 27) { setPmtDiscountDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    //     // else if (parseInt(type) === 28) { setPaymentDiscountPer(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 29) { setJobNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 30) { setQuantity(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 31) { setPaymentTermsCode(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 34) { setReasonCode(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 35) { setRecurringMethod(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 36) { setExpirationDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    //     // else if (parseInt(type) === 37) { setRecurringFrequency(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 38) { setStatus(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 39) { setBankPaymentType(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 40) { setCorrection(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 41) { setCheckPrinted(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 42) { setDocumentDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    //     // else if (parseInt(type) === 43) { setExternalDocumentNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 44) { setSourceType(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 45) { setSourceNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 46) { setVATBusPostingGroup(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 47) { setVATProdPostingGroup(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 48) { setVATPosting(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 49) { setVATPer(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 50) { setVATRegistrationNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 51) { setAddress(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 52) { setVATAmount(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 53) { setVATBaseAmount(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 54) { setVATDescription(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 55) { setVATAccountNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 56) { setReversingEntry(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 57) { setCampaignNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 58) { setProdOrderNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 59) { setCertificateNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 60) { setPlaceOfIssue(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 61) { setIssueDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    //     // else if (parseInt(type) === 62) { setPersonIncharge(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 63) { setBankAddress(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 64) { setBankCode(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 65) { setBankName(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 66) { setResponsibilityCenter(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 67) { setFAPostingType(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 68) { setBalancePostingGroup(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 69) { setAccPostingGroup(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 70) { setAppliestoEntryNo(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 71) { setUnitofMeasure(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 72) { setUnitPrice(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 73) { setNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 74) { setUserID(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 75) { setEntryNo(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 76) { setDaysofDebt(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 77) { setOriginallyOrderedNo(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 79) { setBilltoPaytoName(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 80) { setWorkShopCode(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 81) { setTeamCode(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 82) { setWorkingSteps(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 83) { setSystemDate(moment(value).format('yyyy-MM-DD HH:mm')); }
    //     // else if (parseInt(type) === 84) { setNoSeries(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 85) { setPostingNoSeries(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 86) { setAccountName(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 87) { setBalAccountName(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 88) { setBalType(AccessData.IsDBNULL(value, 0)); }
    //     // else if (parseInt(type) === 89) { setDepartmentCode(AccessData.IsDBNULL(value, '')); }
    //     // else if (parseInt(type) === 92) { setRowID(AccessData.IsDBNULL(value, 0)); }

        
    // }
    // //const tb2 = "Journal Line Dimension";
    // const AddNewRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     if(parseInt(header.Status)>1){
    //         check = 1;
    //         error += "Trạng thái chứng từ không thể thêm mới.\r\n";
    //     }   
    //     if(!header || AccessData.IsDBNULL(header.No,""),""){
    //         check = 1;
    //         error += "Chưa chọn số chứng từ để thêm.\r\n";
    //     } 
    //     else if(AccountNo===""){
    //         check = 1;
    //         error += "Đối tượng nợ rỗng.\r\n";
    //     }
    //     else if(GLAccount===""){
    //         check = 1;
    //         error += "Tài khoản nợ rỗng.\r\n";
    //     }
    //     else if(BalAccountNo===""){
    //         check = 1;
    //         error += "Đối tượng có rỗng.\r\n";
    //     }
    //     else if(BalanceGLAccount===""){
    //         check = 1;
    //         error += "Tài khoản có rỗng.\r\n";
    //     }
    //     else if(Amount <=0 || AmountLCY <=0){
    //         check = 1;
    //         error += "Chưa nhập số tiền > 0 hoặc số tiền quy đổi "+CurrencyCode+" > 0.\r\n";
    //     }
    //     else if(Description===""){
    //         check = 1;
    //         error += "Bạn chưa nhập nội dung của chi tiết.\r\n";
    //     }

    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let dn = AccessData.IsDBNULL(DocumentNo, '');
    //         let sql = colI.value[0];
    //         sql = sql.replaceAll('_0Line No_0_', MaxLineNo);
    //         sql = sql.replaceAll('_0Account Type0_', AccessData.IsDBNULL(AccountType, 0));
    //         sql = sql.replaceAll('_0Account No_0_', AccessData.IsDBNULL(AccountNo, ''));
    //         sql = sql.replaceAll('_0Posting Date0_', moment(PostingDate).format('yyyy-MM-DD')); 
    //         sql = sql.replaceAll('_0Document No_0_', dn);
    //         sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
    //         sql = sql.replaceAll('_0Bal_ Account Type0_', AccessData.IsDBNULL(BalAccountType, 0));
    //         sql = sql.replaceAll('_0Bal_ Account No_0_', AccessData.IsDBNULL(BalAccountNo, ''));
    //         sql = sql.replaceAll('_0Currency Code0_', AccessData.IsDBNULL(CurrencyCode, ''));
    //         sql = sql.replaceAll('_0Currency Factor0_', AccessData.IsDBNULL(CurrencyFactor, 0));
    //         sql = sql.replaceAll('_0Amount0_', AccessData.IsDBNULL(Amount, 0));
    //         sql = sql.replaceAll('_0Amount (LCY)0_', AccessData.IsDBNULL(AmountLCY, 0));
    //         sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(SourceCode, ''));
    //         sql = sql.replaceAll('_0GL Account0_', AccessData.IsDBNULL(GLAccount, ''));
    //         sql = sql.replaceAll('_0Balance GL Account0_', AccessData.IsDBNULL(BalanceGLAccount, ''));
    //         sql = sql.replaceAll('_0Document Date0_', moment(DocumentDate).format('yyyy-MM-DD'));
    //         sql = sql.replaceAll('_0External Document No_0_', AccessData.IsDBNULL(ExternalDocumentNo, ''));
    //         sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(ResponsibilityCenter, ''));
    //         sql = sql.replaceAll('_0User ID0_', AccessData.IsDBNULL(UserID, ''));
    //         sql = sql.replaceAll('_0Type0_', AccessData.IsDBNULL(Type, 0));
    //         sql = sql.replaceAll('_0No_ Series0_', AccessData.IsDBNULL(NoSeries, ''));
    //         sql = sql.replaceAll('_0Posting No_ Series0_', AccessData.IsDBNULL(PostingNoSeries, ''));
    //         // sql = sql.replaceAll('_0Dimension0_', AccessData.IsDBNULL(Dimension, ''));
    //         // sql = sql.replaceAll('_0Dimension Value0_', AccessData.IsDBNULL(DimensionValue, ''));

    //         // sql = sql.replaceAll('_0Journal Template Name0_', AccessData.IsDBNULL(JournalTemplateName, ''));
    //         // sql = sql.replaceAll('_0Journal Batch Name0_', AccessData.IsDBNULL(JournalBatchName, ''));            
    //         // sql = sql.replaceAll('_0Document Type0_', AccessData.IsDBNULL(DocumentType, 0));           
    //         // sql = sql.replaceAll('_0Debit Amount0_', AccessData.IsDBNULL(DebitAmount, 0));
    //         // sql = sql.replaceAll('_0Credit Amount0_', AccessData.IsDBNULL(CreditAmount, 0));
    //         // sql = sql.replaceAll('_0Balance (LCY)0_', AccessData.IsDBNULL(BalanceLCY, 0));
    //         // sql = sql.replaceAll('_0Sales_Purch_ (LCY)0_', AccessData.IsDBNULL(SalesPurchLCY, 0));
    //         // sql = sql.replaceAll('_0Profit (LCY)0_', AccessData.IsDBNULL(ProfitLCY, 0));
    //         // sql = sql.replaceAll('_0Bill-to_Pay-to No_0_', AccessData.IsDBNULL(BilltoPaytoNo, ''));
    //         // sql = sql.replaceAll('_0Salespers__Purch_ Code0_', AccessData.IsDBNULL(SalespersPurchCode, ''));
    //         // sql = sql.replaceAll('_0Applies-to Doc_ Type0_', AccessData.IsDBNULL(AppliestoDocType, 0));
    //         // sql = sql.replaceAll('_0Applies-to Doc_ No_0_', AccessData.IsDBNULL(AppliestoDocNo, ''));
    //         // sql = sql.replaceAll('_0Due Date0_', moment(DueDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Pmt_ Discount Date0_', moment(PmtDiscountDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Payment Discount %0_', AccessData.IsDBNULL(PaymentDiscountPer, 0));
    //         // sql = sql.replaceAll('_0Job No_0_', AccessData.IsDBNULL(JobNo, ''));
    //         // sql = sql.replaceAll('_0Quantity0_', AccessData.IsDBNULL(Quantity, 0));
    //         // sql = sql.replaceAll('_0Payment Terms Code0_', AccessData.IsDBNULL(PaymentTermsCode, ''));
    //         // sql = sql.replaceAll('_0Reason Code0_', AccessData.IsDBNULL(ReasonCode, ''));
    //         // sql = sql.replaceAll('_0Recurring Method0_', AccessData.IsDBNULL(RecurringMethod, 0));
    //         // sql = sql.replaceAll('_0Expiration Date0_', moment(ExpirationDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Recurring Frequency0_', AccessData.IsDBNULL(RecurringFrequency, ''));
    //         // sql = sql.replaceAll('_0Status0_', AccessData.IsDBNULL(Status, 0));
    //         // sql = sql.replaceAll('_0Bank Payment Type0_', AccessData.IsDBNULL(BankPaymentType, 0));
    //         // sql = sql.replaceAll('_0Correction0_', AccessData.IsDBNULL(Correction, 0));
    //         // sql = sql.replaceAll('_0Check Printed0_', AccessData.IsDBNULL(CheckPrinted, 0));
    //         // sql = sql.replaceAll('_0Source Type0_', AccessData.IsDBNULL(SourceType, 0));
    //         // sql = sql.replaceAll('_0Source No_0_', AccessData.IsDBNULL(SourceNo, ''));
    //         // sql = sql.replaceAll('_0VAT Bus_ Posting Group0_', AccessData.IsDBNULL(VATBusPostingGroup, ''));
    //         // sql = sql.replaceAll('_0VAT Prod_ Posting Group0_', AccessData.IsDBNULL(VATProdPostingGroup, ''));
    //         // sql = sql.replaceAll('_0VAT Posting0_', AccessData.IsDBNULL(VATPosting, 0));
    //         // sql = sql.replaceAll('_0VAT %0_', AccessData.IsDBNULL(VATPer, 0));
    //         // sql = sql.replaceAll('_0VAT Registration No_0_', AccessData.IsDBNULL(VATRegistrationNo, ''));
    //         // sql = sql.replaceAll('_0Address0_', AccessData.IsDBNULL(Address, ''));
    //         // sql = sql.replaceAll('_0VAT Amount0_', AccessData.IsDBNULL(VATAmount, 0));
    //         // sql = sql.replaceAll('_0VAT Base Amount0_', AccessData.IsDBNULL(VATBaseAmount, 0));
    //         // sql = sql.replaceAll('_0VAT Description0_', AccessData.IsDBNULL(VATDescription, ''));
    //         // sql = sql.replaceAll('_0VAT Account No_0_', AccessData.IsDBNULL(VATAccountNo, ''));
    //         // sql = sql.replaceAll('_0Reversing Entry0_', AccessData.IsDBNULL(ReversingEntry, 0));
    //         // sql = sql.replaceAll('_0Campaign No_0_', AccessData.IsDBNULL(CampaignNo, ''));
    //         // sql = sql.replaceAll('_0Prod_ Order No_0_', AccessData.IsDBNULL(ProdOrderNo, ''));
    //         // sql = sql.replaceAll('_0Certificate No_0_', AccessData.IsDBNULL(CertificateNo, ''));
    //         // sql = sql.replaceAll('_0Place Of Issue0_', AccessData.IsDBNULL(PlaceOfIssue, ''));
    //         // sql = sql.replaceAll('_0Issue Date0_', moment(IssueDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Person Incharge0_', AccessData.IsDBNULL(PersonIncharge, ''));
    //         // sql = sql.replaceAll('_0Bank Address0_', AccessData.IsDBNULL(BankAddress, ''));
    //         // sql = sql.replaceAll('_0Bank Code0_', AccessData.IsDBNULL(BankCode, ''));
    //         // sql = sql.replaceAll('_0Bank Name0_', AccessData.IsDBNULL(BankName, ''));
    //         // sql = sql.replaceAll('_0FA Posting Type0_', AccessData.IsDBNULL(FAPostingType, 0));
    //         // sql = sql.replaceAll('_0Balance Posting Group0_', AccessData.IsDBNULL(BalancePostingGroup, ''));
    //         // sql = sql.replaceAll('_0Acc_ Posting Group0_', AccessData.IsDBNULL(AccPostingGroup, ''));
    //         // sql = sql.replaceAll('_0Applies-to Entry No_0_', AccessData.IsDBNULL(AppliestoEntryNo, 0));
    //         // sql = sql.replaceAll('_0Unit of Measure0_', AccessData.IsDBNULL(UnitofMeasure, ''));
    //         // sql = sql.replaceAll('_0Unit Price0_', AccessData.IsDBNULL(UnitPrice, 0));
    //         // sql = sql.replaceAll('_0No_0_', AccessData.IsDBNULL(No, ''));
    //         // sql = sql.replaceAll('_0Entry No_0_', AccessData.IsDBNULL(EntryNo, 0));
    //         // sql = sql.replaceAll('_0Days of Debt0_', AccessData.IsDBNULL(DaysofDebt, 0));
    //         // sql = sql.replaceAll('_0Originally Ordered No_0_', AccessData.IsDBNULL(OriginallyOrderedNo, ''));
    //         // sql = sql.replaceAll('_0Bill-to_Pay-to Name0_', AccessData.IsDBNULL(BilltoPaytoName, ''));
    //         // sql = sql.replaceAll('_0WorkShop Code0_', AccessData.IsDBNULL(WorkShopCode, ''));
    //         // sql = sql.replaceAll('_0Team Code0_', AccessData.IsDBNULL(TeamCode, ''));
    //         // sql = sql.replaceAll('_0Working Steps0_', AccessData.IsDBNULL(WorkingSteps, 0));
    //         // sql = sql.replaceAll('_0System Date0_', moment(SystemDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Account Name0_', AccessData.IsDBNULL(AccountName, ''));
    //         // sql = sql.replaceAll('_0Bal_ Account Name0_', AccessData.IsDBNULL(BalAccountName, ''));
    //         // sql = sql.replaceAll('_0Bal_ Type0_', AccessData.IsDBNULL(BalType, 0));
    //         // sql = sql.replaceAll('_0Department Code0_', AccessData.IsDBNULL(DepartmentCode, ''));
    //         // sql = sql.replaceAll('_0RowID0_', AccessData.IsDBNULL(RowID, 0));
            
    //         // if(Dimension!=="" && DimensionValue !==""){
    //         //     sql +=`INSERT INTO [${tb2}]([Table ID]
    //         //         ,[Journal Template Name]
    //         //         ,[Journal Batch Name]
    //         //         ,[Document No_]
    //         //         ,[Document Type]
    //         //         ,[Journal Line No_]
    //         //         ,[Dimension Code]
    //         //         ,[Dimension Value Code]
    //         //         ,[Posting Site]
    //         //         ,[Value Posting]
    //         //         ,[Amount]
    //         //         ,[Status]
    //         //         ,[Description]
    //         //         ,[Allocation Line No_]
    //         //         ,[New Dimension Value Code]
    //         //         ,[Account No_])
    //         //         VALUES(0,'','',N'${dn}',0,${MaxLineNo},N'${Dimension}',N'${DimensionValue}',0,0,${AmountLCY},0,'',0,'',${GLAccount})
    //         //         ,(0,'','',N'${dn}',0,${MaxLineNo},N'${Dimension}',N'${DimensionValue}',0,0,${AmountLCY},0,'',0,'',${BalanceGLAccount});`;
    //         // }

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
    // const tb2 = "Journal Line Dimension";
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
    //     else if(AccountNo===""){
    //         check = 1;
    //         error += "Đối tượng nợ rỗng.\r\n";
    //     }
    //     else if(GLAccount===""){
    //         check = 1;
    //         error += "Tài khoản nợ rỗng.\r\n";
    //     }
    //     else if(BalAccountNo===""){
    //         check = 1;
    //         error += "Đối tượng có rỗng.\r\n";
    //     }
    //     else if(BalanceGLAccount===""){
    //         check = 1;
    //         error += "Tài khoản có rỗng.\r\n";
    //     }
    //     else if(Amount <=0 || AmountLCY <=0 ){
    //         check = 1;
    //         error += "Chưa nhập số tiền > 0 hoặc số tiền quy đổi "+CurrencyCode+" > 0.\r\n";
    //     }
    //     else if(Description===""){
    //         check = 1;
    //         error += "Bạn chưa nhập nội dung của chi tiết.\r\n";
    //     }
    //     else{
    //         let sAm = 0;
    //         let strSQL = "";
    //         strSQL = `SELECT SUM(a.[Amount]) Amount
    //             FROM [${tb2}] a WHERE a.[Document No_]=N'${AccessData.IsDBNULL(header.DocumentNo,"")}' AND a.[Journal Line No_]=${AccessData.IsDBNULL(itemSelect.LineNo,0)}`;
    //         let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
    //         if(h){
    //             let list = h.value[0]; 
    //             if(list && list.length >0){
    //                 sAm = AccessData.IsDBNULL(list[0].Amount, 0);
    //             }
    //             if(sAm >0 && sAm > Amount){
    //                 check = 1;
    //                 error += "Tổng số tiền mã phân tích của hạch toán lớn hơn số tiền hạch toán tài khoản > "+AccessData.FormatCurrency(Amount,2,",")+".\r\n";
    //             }
    //         }
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,tb,
    //             "[Description]=N'" + AccessData.IsDBNULL(Description, '') + "'"
    //             + ",[Account Type]=" + AccessData.IsDBNULL(AccountType, 0)
    //             + ",[Account No_]=N'" + AccessData.IsDBNULL(AccountNo, '') + "'"
    //             + ",[Bal_ Account Type]=" + AccessData.IsDBNULL(BalAccountType, 0)
    //             + ",[Bal_ Account No_]=N'" + AccessData.IsDBNULL(BalAccountNo, '') + "'"
    //             + ",[Amount]=" + AccessData.IsDBNULL(Amount, 0)
    //             + ",[Amount (LCY)]=" + AccessData.IsDBNULL(AmountLCY, 0)
    //             + ",[GL Account]=N'" + AccessData.IsDBNULL(GLAccount, '') + "'"
    //             + ",[Balance GL Account]=N'" + AccessData.IsDBNULL(BalanceGLAccount, '') + "'"
    //             + ",[User ID]=N'" + AccessData.IsDBNULL(UserID, '') + "'"
    //             + ",[Type]=" + AccessData.IsDBNULL(Type, 0)   
    //             + ",[Currency Code]=N'" + AccessData.IsDBNULL(CurrencyCode, '') + "'"
    //             + ",[Currency Factor]=" + AccessData.IsDBNULL(CurrencyFactor, 0)
    //             ," [RowID]=" + RowID);
                
    //             // + ",[Dimension]=N'" + AccessData.IsDBNULL(Dimension, '') + "'"
    //             // + ",[Dimension Value]=N'" + AccessData.IsDBNULL(DimensionValue, '') + "'"  
    //             // +",[Journal Template Name]=N'" + AccessData.IsDBNULL(JournalTemplateName, '') + "'"
    //             // + ",[Journal Batch Name]=N'" + AccessData.IsDBNULL(JournalBatchName, '') + "'"
    //             // + ",[Line No_]=" + AccessData.IsDBNULL(LineNo, 0)                
    //             // + ",[Posting Date]='" + moment(PostingDate).format('yyyy-MM-DD HH:mm') + "'"
    //             // + ",[Document Type]=" + AccessData.IsDBNULL(DocumentType, 0)
    //             // + ",[Document No_]=N'" + AccessData.IsDBNULL(DocumentNo, '') + "'"
    //             // + ",[Debit Amount]=" + AccessData.IsDBNULL(DebitAmount, 0)
    //             // + ",[Credit Amount]=" + AccessData.IsDBNULL(CreditAmount, 0)
    //             // + ",[Balance (LCY)]=" + AccessData.IsDBNULL(BalanceLCY, 0)
    //             // + ",[Sales_Purch_ (LCY)]=" + AccessData.IsDBNULL(SalesPurchLCY, 0)
    //             // + ",[Profit (LCY)]=" + AccessData.IsDBNULL(ProfitLCY, 0)
    //             // + ",[Bill-to_Pay-to No_]=N'" + AccessData.IsDBNULL(BilltoPaytoNo, '') + "'"
    //             // + ",[Salespers__Purch_ Code]=N'" + AccessData.IsDBNULL(SalespersPurchCode, '') + "'"
    //             // + ",[Source Code]=N'" + AccessData.IsDBNULL(SourceCode, '') + "'"
    //             // + ",[Applies-to Doc_ Type]=" + AccessData.IsDBNULL(AppliestoDocType, 0)
    //             // + ",[Applies-to Doc_ No_]=N'" + AccessData.IsDBNULL(AppliestoDocNo, '') + "'"
    //             // + ",[Due Date]='" + moment(DueDate).format('yyyy-MM-DD HH:mm') + "'"
    //             // + ",[Pmt_ Discount Date]='" + moment(PmtDiscountDate).format('yyyy-MM-DD HH:mm') + "'"
    //             // + ",[Payment Discount %]=" + AccessData.IsDBNULL(PaymentDiscountPer, 0)
    //             // + ",[Job No_]=N'" + AccessData.IsDBNULL(JobNo, '') + "'"
    //             // + ",[Quantity]=" + AccessData.IsDBNULL(Quantity, 0)
    //             // + ",[Payment Terms Code]=N'" + AccessData.IsDBNULL(PaymentTermsCode, '') + "'"
    //             // + ",[Reason Code]=N'" + AccessData.IsDBNULL(ReasonCode, '') + "'"
    //             // + ",[Recurring Method]=" + AccessData.IsDBNULL(RecurringMethod, 0)
    //             // + ",[Expiration Date]='" + moment(ExpirationDate).format('yyyy-MM-DD HH:mm') + "'"
    //             // + ",[Recurring Frequency]=N'" + AccessData.IsDBNULL(RecurringFrequency, '') + "'"
    //             // + ",[Status]=" + AccessData.IsDBNULL(Status, 0)
    //             // + ",[Bank Payment Type]=" + AccessData.IsDBNULL(BankPaymentType, 0)
    //             // + ",[Correction]=" + AccessData.IsDBNULL(Correction, 0)
    //             // + ",[Check Printed]=" + AccessData.IsDBNULL(CheckPrinted, 0)
    //             // + ",[Document Date]='" + moment(DocumentDate).format('yyyy-MM-DD HH:mm') + "'"
    //             // + ",[External Document No_]=N'" + AccessData.IsDBNULL(ExternalDocumentNo, '') + "'"
    //             // + ",[Source Type]=" + AccessData.IsDBNULL(SourceType, 0)
    //             // + ",[Source No_]=N'" + AccessData.IsDBNULL(SourceNo, '') + "'"
    //             // + ",[VAT Bus_ Posting Group]=N'" + AccessData.IsDBNULL(VATBusPostingGroup, '') + "'"
    //             // + ",[VAT Prod_ Posting Group]=N'" + AccessData.IsDBNULL(VATProdPostingGroup, '') + "'"
    //             // + ",[VAT Posting]=" + AccessData.IsDBNULL(VATPosting, 0)
    //             // + ",[VAT %]=" + AccessData.IsDBNULL(VATPer, 0)
    //             // + ",[VAT Registration No_]=N'" + AccessData.IsDBNULL(VATRegistrationNo, '') + "'"
    //             // + ",[Address]=N'" + AccessData.IsDBNULL(Address, '') + "'"
    //             // + ",[VAT Amount]=" + AccessData.IsDBNULL(VATAmount, 0)
    //             // + ",[VAT Base Amount]=" + AccessData.IsDBNULL(VATBaseAmount, 0)
    //             // + ",[VAT Description]=N'" + AccessData.IsDBNULL(VATDescription, '') + "'"
    //             // + ",[VAT Account No_]=N'" + AccessData.IsDBNULL(VATAccountNo, '') + "'"
    //             // + ",[Reversing Entry]=" + AccessData.IsDBNULL(ReversingEntry, 0)
    //             // + ",[Campaign No_]=N'" + AccessData.IsDBNULL(CampaignNo, '') + "'"
    //             // + ",[Prod_ Order No_]=N'" + AccessData.IsDBNULL(ProdOrderNo, '') + "'"
    //             // + ",[Certificate No_]=N'" + AccessData.IsDBNULL(CertificateNo, '') + "'"
    //             // + ",[Place Of Issue]=N'" + AccessData.IsDBNULL(PlaceOfIssue, '') + "'"
    //             // + ",[Issue Date]='" + moment(IssueDate).format('yyyy-MM-DD HH:mm') + "'"
    //             // + ",[Person Incharge]=N'" + AccessData.IsDBNULL(PersonIncharge, '') + "'"
    //             // + ",[Bank Address]=N'" + AccessData.IsDBNULL(BankAddress, '') + "'"
    //             // + ",[Bank Code]=N'" + AccessData.IsDBNULL(BankCode, '') + "'"
    //             // + ",[Bank Name]=N'" + AccessData.IsDBNULL(BankName, '') + "'"
    //             // + ",[Responsibility Center]=N'" + AccessData.IsDBNULL(ResponsibilityCenter, '') + "'"
    //             // + ",[FA Posting Type]=" + AccessData.IsDBNULL(FAPostingType, 0)
    //             // + ",[Balance Posting Group]=N'" + AccessData.IsDBNULL(BalancePostingGroup, '') + "'"
    //             // + ",[Acc_ Posting Group]=N'" + AccessData.IsDBNULL(AccPostingGroup, '') + "'"
    //             // + ",[Applies-to Entry No_]=" + AccessData.IsDBNULL(AppliestoEntryNo, 0)
    //             // + ",[Unit of Measure]=N'" + AccessData.IsDBNULL(UnitofMeasure, '') + "'"
    //             // + ",[Unit Price]=" + AccessData.IsDBNULL(UnitPrice, 0)
    //             // + ",[No_]=N'" + AccessData.IsDBNULL(No, '') + "'"
    //             // + ",[Entry No_]=" + AccessData.IsDBNULL(EntryNo, 0)
    //             // + ",[Days of Debt]=" + AccessData.IsDBNULL(DaysofDebt, 0)
    //             // + ",[Originally Ordered No_]=N'" + AccessData.IsDBNULL(OriginallyOrderedNo, '') + "'"
    //             // + ",[Bill-to_Pay-to Name]=N'" + AccessData.IsDBNULL(BilltoPaytoName, '') + "'"
    //             // + ",[WorkShop Code]=N'" + AccessData.IsDBNULL(WorkShopCode, '') + "'"
    //             // + ",[Team Code]=N'" + AccessData.IsDBNULL(TeamCode, '') + "'"
    //             // + ",[Working Steps]=" + AccessData.IsDBNULL(WorkingSteps, 0)
    //             // + ",[System Date]='" + moment(SystemDate).format('yyyy-MM-DD HH:mm') + "'"
    //             // + ",[No_ Series]=N'" + AccessData.IsDBNULL(NoSeries, '') + "'"
    //             // + ",[Posting No_ Series]=N'" + AccessData.IsDBNULL(PostingNoSeries, '') + "'"
    //             // + ",[Account Name]=N'" + AccessData.IsDBNULL(AccountName, '') + "'"
    //             // + ",[Bal_ Account Name]=N'" + AccessData.IsDBNULL(BalAccountName, '') + "'"
    //             // + ",[Bal_ Type]=" + AccessData.IsDBNULL(BalType, 0)
    //             // + ",[Department Code]=N'" + AccessData.IsDBNULL(DepartmentCode, '') + "'"
    //             // + ",[RowID]=" + AccessData.IsDBNULL(RowID, 0)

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
    //         sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,tb," [RowID]="+rid + ";"); 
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
    //     await GetListDef(PageF);
    // }
    // const OpenModalAdd = async () =>{
    //     OpenModal(1,"Thêm mới dữ liệu","",'',null);
    // }
    // const OpenModalEdit = async () =>{
    //     //if(parseInt(header.Type) === 1){
    //         OpenModal(2, "Chỉnh sửa " + AccessData.IsDBNULL(itemSelect.GLAccount, '')+" và " +AccessData.IsDBNULL(itemSelect.BalanceGLAccount, ''), "", '', itemSelect);
    //     //}        
    // }
    // const OpenModalDelete = async () =>{
    //     //if(parseInt(header.Type) === 1){
    //         OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.GLAccount, '') + " và " + AccessData.IsDBNULL(itemSelect.BalanceGLAccount, ''), 'w', null);
    //     //}
    // }


    

    
    
    // const [listGLAccount, setListGLAccount] = useState([]);
    // const [listEmployee, setListEmployee] = useState([]);
    // const [listCustomer, setListCustomer] = useState([]);
    // const [listVendor, setListVendor] = useState([]);
    // const [listBankAccount, setListBankAccount] = useState([]);
    //const [listDimensionValue, setListDimensionValue] = useState([]);
    //const [colI,setColI]=useState([]);
    useEffect(() => {
        (async () => {
            await GetListDef(1);  
            setHeader(props.header);        
            // let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            // setMenuRoles(t[0]);
            // let strI = "[Line No_],[Account Type],[Account No_],[Posting Date],[Document No_],[Description],[Bal_ Account Type],[Bal_ Account No_],[Currency Code],[Currency Factor],[Amount],[Amount (LCY)],[Source Code],[Responsibility Center],[GL Account],[Balance GL Account],[Document Date],[External Document No_],[Type],[User ID],[No_ Series],[Posting No_ Series]";//,[Dimension],[Dimension Value]
            // let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, tb, strI);
            // setColI(I);
            // let OSc = " AND a.[Account Type]=0 AND a.[Direct Posting]=1 ";
            // let h = await AccessData.GetListGLAccount(idsql, pwsql, OSc);
            // if (h) {
            //     let l = h.value[0];
            //     setListGLAccount(l);
            // }
            // OSc = "";
            // h = await AccessData.GetListEmployee(idsql, pwsql, OSc);
            // if (h) {
            //     let l = h.value[0];
            //     setListEmployee(l);
            // }
            // OSc = "";
            // h = await AccessData.GetListCustomer(idsql, pwsql, OSc);
            // if (h) {
            //     let l = h.value[0];
            //     setListCustomer(l);
            // }
            // OSc = "";
            // h = await AccessData.GetListVendor(idsql, pwsql, OSc);
            // if (h) {
            //     let l = h.value[0];
            //     setListVendor(l);
            // }
            // OSc = "";
            // h = await AccessData.GetListBankAccount(idsql, pwsql, OSc);
            // if (h) {
            //     let l = h.value[0];
            //     setListBankAccount(l);
            // }
            // OSc = "";
            // h = await AccessData.GetListDimensionValue(idsql, pwsql, OSc);
            // if (h) {
            //     let l = h.value[0];
            //     setListDimensionValue(l);
            // }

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
                                Title: ['Nội dung','Loại chứng từ','Loại ĐT(Nợ)','Mã ĐT(Nợ)','Tên ĐT(Nợ)','Tài khoản(Nợ)','Loại ĐT(Có)','Mã ĐT(Có)','Tên ĐT(Có)','Tài khoản(Có)','Số tiền','Số tiền('+AccessData.IsDBNULL(header.CurrencyCode,'')+")"],
                                Column: ['Description','Type','AccountType','AccountNo','AccountName','GLAccount','BalAccountType','BalAccountNo','BalAccountName','BalanceGLAccount','Amount','AmountLCY'],
                                ColumnType: ['','','','','','','','','','','n|2','n|2'],
                                ColumnClass: ['','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','Amount','AmountLCY'],
                                ColumnLookup: ['Type','AccountType','BalAccountType'],
                                ListLookup: [ListType,ListAccountType,ListBalAccountType]
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt2','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100']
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
                ) : (null)} */}
                {/* {showNotic === true && loading === false ? (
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
