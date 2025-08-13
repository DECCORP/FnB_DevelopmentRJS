import { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
import Pagination from "../../../Views/Pagination/Pagination";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";

export default function GenJournalLineItemPosted(props) {
    // const nagative = useNavigate(); 
    //const codemenu =  useState(props.codemenu);   
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    // const [userID] = useState(props.data.tb[0].UserID);
    // //const [UserRoles] = useState(props.data.UserRoles);
    // const [MenuRoles, setMenuRoles] = useState([]);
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

    const ListType = [{ value: 0, label: "0.Gán trừ, kết chuyển" }, { value: 1, label: "1.Gán trừ tiền đã trả, thu trước" }, { value: 2, label: "2.Gán trừ tiền đã đặt cọc, ký quỹ" },
    { value: 3, label: "3.Gán trừ ký quỹ dự thầu" }, { value: 4, label: "4.Phải thu khác" }, { value: 5, label: "5.Phải trả khác" }, { value: 6, label: "6.Chi phí phải trả đã trích trước" }];
    const ListAccountType = [{ value: 0, label: "Tài khoản kế toán" }, { value: 1, label: "Ngân quỹ" }, { value: 2, label: "Khách hàng" },
    { value: 3, label: "Nhà cung cấp" }, { value: 5, label: "Nhân viên" }];
    const ListBalAccountType = [{ value: 0, label: "Tài khoản kế toán" }, { value: 1, label: "Ngân quỹ" }, { value: 2, label: "Khách hàng" },
    { value: 3, label: "Nhà cung cấp" }, { value: 5, label: "Nhân viên" }];

    // const [showModal, setShowModal] = useState(false);
    // const [typeModal, setTypeModal] = useState('');
    // const [typeWModal, setTypeWModal] = useState('');
    // const [titleModal, setTitleModal] = useState('');
    // const [contentModal, setContentModal] = useState('');
    // const OpenModal = (type, title, content, typeW, item) => {
    //     setShowModal(true);
    //     setTypeModal(type);
    //     setTitleModal(title);
    //     setContentModal(content);
    //     setTypeWModal(typeW.toLowerCase());
    //     if (type === 1) {
    //         ResetValueColumn();
    //         // (async () => { 

    //         // })();
    //     } else if (type === 2 || type === 22) {
    //         if (item) {
    //             setAccountType(AccessData.IsDBNULL(item.AccountType, 0));
    //             setAccountNo(AccessData.IsDBNULL(item.AccountNo, ''));
    //             setAmount(AccessData.IsDBNULL(item.Amount, 0));
    //             setDescription(AccessData.IsDBNULL(item.Description, ''));
    //             setAmountLCY(AccessData.IsDBNULL(item.AmountLCY, 0));
    //             setGLAccount(AccessData.IsDBNULL(item.GLAccount, ''));
    //             setBalanceGLAccount(AccessData.IsDBNULL(item.BalanceGLAccount, ''));
    //             //setDimensionValue(AccessData.IsDBNULL(item.DimensionValue, ''));
    //             setRowID(AccessData.IsDBNULL(item.RowID, 0));
    //             setDocumentNo(AccessData.IsDBNULL(item.DocumentNo, ''));
    //             setBalAccountType(AccessData.IsDBNULL(item.BalAccountType, 0));
    //             setBalAccountNo(AccessData.IsDBNULL(item.BalAccountNo, ''));
    //             setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD'));
    //             setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
    //             setNoSeries(AccessData.IsDBNULL(item.NoSeries, ''));
    //             setPostingNoSeries(AccessData.IsDBNULL(item.PostingNoSeries, ''));
    //             setLineNo(AccessData.IsDBNULL(item.LineNo, 0));
    //             setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD'));
    //             setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
    //             setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
    //             //setDimension(AccessData.IsDBNULL(item.Dimension, ''));
    //             setUserID(AccessData.IsDBNULL(item.UserID, ''));
    //             setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode, ''));
    //             setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor, 1));
    //             setType(AccessData.IsDBNULL(item.Type, 0));



    //             // setJournalTemplateName(AccessData.IsDBNULL(item.JournalTemplateName, ''));
    //             // setJournalBatchName(AccessData.IsDBNULL(item.JournalBatchName, ''));
    //             // setDocumentType(AccessData.IsDBNULL(item.DocumentType, 0));
    //             // setDebitAmount(AccessData.IsDBNULL(item.DebitAmount, 0));
    //             // setCreditAmount(AccessData.IsDBNULL(item.CreditAmount, 0));
    //             // setBalanceLCY(AccessData.IsDBNULL(item.BalanceLCY, 0));
    //             // setSalesPurchLCY(AccessData.IsDBNULL(item.SalesPurchLCY, 0));
    //             // setProfitLCY(AccessData.IsDBNULL(item.ProfitLCY, 0));
    //             // setBilltoPaytoNo(AccessData.IsDBNULL(item.BilltoPaytoNo, ''));
    //             // setSalespersPurchCode(AccessData.IsDBNULL(item.SalespersPurchCode, ''));
    //             // setAppliestoDocType(AccessData.IsDBNULL(item.AppliestoDocType, 0));
    //             // setAppliestoDocNo(AccessData.IsDBNULL(item.AppliestoDocNo, ''));
    //             // setDueDate(moment(item.DueDate).format('yyyy-MM-DD HH:mm'));
    //             // setPmtDiscountDate(moment(item.PmtDiscountDate).format('yyyy-MM-DD HH:mm'));
    //             // setPaymentDiscountPer(AccessData.IsDBNULL(item.PaymentDiscountPer, 0));
    //             // setJobNo(AccessData.IsDBNULL(item.JobNo, ''));
    //             // setQuantity(AccessData.IsDBNULL(item.Quantity, 0));
    //             // setPaymentTermsCode(AccessData.IsDBNULL(item.PaymentTermsCode, ''));
    //             // setReasonCode(AccessData.IsDBNULL(item.ReasonCode, ''));
    //             // setRecurringMethod(AccessData.IsDBNULL(item.RecurringMethod, 0));
    //             // setExpirationDate(moment(item.ExpirationDate).format('yyyy-MM-DD HH:mm'));
    //             // setRecurringFrequency(AccessData.IsDBNULL(item.RecurringFrequency, ''));
    //             // setStatus(AccessData.IsDBNULL(item.Status, 0));
    //             // setBankPaymentType(AccessData.IsDBNULL(item.BankPaymentType, 0));
    //             // setCorrection(AccessData.IsDBNULL(item.Correction, 0));
    //             // setCheckPrinted(AccessData.IsDBNULL(item.CheckPrinted, 0));                
    //             // setSourceType(AccessData.IsDBNULL(item.SourceType, 0));
    //             // setSourceNo(AccessData.IsDBNULL(item.SourceNo, ''));
    //             // setVATBusPostingGroup(AccessData.IsDBNULL(item.VATBusPostingGroup, ''));
    //             // setVATProdPostingGroup(AccessData.IsDBNULL(item.VATProdPostingGroup, ''));
    //             // setVATPosting(AccessData.IsDBNULL(item.VATPosting, 0));
    //             // setVATPer(AccessData.IsDBNULL(item.VATPer, 0));
    //             // setVATRegistrationNo(AccessData.IsDBNULL(item.VATRegistrationNo, ''));
    //             // setAddress(AccessData.IsDBNULL(item.Address, ''));
    //             // setVATAmount(AccessData.IsDBNULL(item.VATAmount, 0));
    //             // setVATBaseAmount(AccessData.IsDBNULL(item.VATBaseAmount, 0));
    //             // setVATDescription(AccessData.IsDBNULL(item.VATDescription, ''));
    //             // setVATAccountNo(AccessData.IsDBNULL(item.VATAccountNo, ''));
    //             // setReversingEntry(AccessData.IsDBNULL(item.ReversingEntry, 0));
    //             // setCampaignNo(AccessData.IsDBNULL(item.CampaignNo, ''));
    //             // setProdOrderNo(AccessData.IsDBNULL(item.ProdOrderNo, ''));
    //             // setCertificateNo(AccessData.IsDBNULL(item.CertificateNo, ''));
    //             // setPlaceOfIssue(AccessData.IsDBNULL(item.PlaceOfIssue, ''));
    //             // setIssueDate(moment(item.IssueDate).format('yyyy-MM-DD HH:mm'));
    //             // setPersonIncharge(AccessData.IsDBNULL(item.PersonIncharge, ''));
    //             // setBankAddress(AccessData.IsDBNULL(item.BankAddress, ''));
    //             // setBankCode(AccessData.IsDBNULL(item.BankCode, ''));
    //             // setBankName(AccessData.IsDBNULL(item.BankName, ''));
    //             // setFAPostingType(AccessData.IsDBNULL(item.FAPostingType, 0));
    //             // setBalancePostingGroup(AccessData.IsDBNULL(item.BalancePostingGroup, ''));
    //             // setAccPostingGroup(AccessData.IsDBNULL(item.AccPostingGroup, ''));
    //             // setAppliestoEntryNo(AccessData.IsDBNULL(item.AppliestoEntryNo, 0));
    //             // setUnitofMeasure(AccessData.IsDBNULL(item.UnitofMeasure, ''));
    //             // setUnitPrice(AccessData.IsDBNULL(item.UnitPrice, 0));
    //             // setNo(AccessData.IsDBNULL(item.No, ''));
    //             // setEntryNo(AccessData.IsDBNULL(item.EntryNo, 0));
    //             // setDaysofDebt(AccessData.IsDBNULL(item.DaysofDebt, 0));
    //             // setOriginallyOrderedNo(AccessData.IsDBNULL(item.OriginallyOrderedNo, ''));
    //             // setBilltoPaytoName(AccessData.IsDBNULL(item.BilltoPaytoName, ''));
    //             // setWorkShopCode(AccessData.IsDBNULL(item.WorkShopCode, ''));
    //             // setTeamCode(AccessData.IsDBNULL(item.TeamCode, ''));
    //             // setWorkingSteps(AccessData.IsDBNULL(item.WorkingSteps, 0));
    //             // setSystemDate(moment(item.SystemDate).format('yyyy-MM-DD HH:mm'));
    //             // setAccountName(AccessData.IsDBNULL(item.AccountName, ''));
    //             // setBalAccountName(AccessData.IsDBNULL(item.BalAccountName, ''));
    //             // setBalType(AccessData.IsDBNULL(item.BalType, 0));
    //             // setDepartmentCode(AccessData.IsDBNULL(item.DepartmentCode, ''));

    //             (async () => {

    //             })();
    //         }
    //     }
    // }
    // const CloseModal = () => {
    //     setShowModal(false);
    //     setTypeModal('');
    //     setTitleModal('');
    //     setContentModal('');
    //     setTypeWModal('');
    // }
    // const ReturnModal = () => {
    //     if (typeModal === 0) {
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
    //     else if (typeModal === 1 || typeModal === 2) {
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center flex-wrap px-1 w-[600px] max-[599px]:w-full">
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={Description} List={null} type={0} params={{
    //                             readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'textarea', id: 'RowI9', mode: '',
    //                             title: 'Nội dung', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={AccountType} List={ListAccountType} type={0} params={{
    //                             readOnly: typeModal === 22 ? true : false, allowClear: true, type: 4, kind: 'select', id: 'RowI4', mode: '', showSearch: true,
    //                             title: 'Loại đối tượng (Nợ)', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-blue-50 border-blue-500', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={AccountNo} List={AccountType === 0 ? listGLAccount : AccountType === 1 ? listBankAccount : AccountType === 2 ? listCustomer : AccountType === 3 ? listVendor : AccountType === 5 ? listEmployee : null}
    //                             type={0} params={{
    //                                 readOnly: typeModal === 22 ? true : false, allowClear: true, type: 5, kind: 'selectwitem', id: 'RowI5', mode: '', showSearch: true,
    //                                 title: 'Đối tượng (Nợ)', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
    //                             }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={GLAccount} List={listGLAccount} type={0} params={{
    //                             readOnly: typeModal === 22 ? true : false, allowClear: true, type: 32, kind: 'selectwitem', id: 'RowI32', mode: '', showSearch: true,
    //                             title: 'Tài khoản (Nợ)', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-blue-50 border-blue-500', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={BalAccountType} List={ListBalAccountType} type={0} params={{
    //                             readOnly: typeModal === 22 ? true : false, allowClear: true, type: 10, kind: 'select', id: 'RowI10', mode: '', showSearch: true,
    //                             title: 'Loại đối tượng (Có)', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-yellow-50 border-yellow-500', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={BalAccountNo} List={BalAccountType === 0 ? listGLAccount : BalAccountType === 1 ? listBankAccount : BalAccountType === 2 ? listCustomer : BalAccountType === 3 ? listVendor : BalAccountType === 5 ? listEmployee : null}
    //                             type={0} params={{
    //                                 readOnly: typeModal === 22 ? true : false, allowClear: true, type: 11, kind: 'selectwitem', id: 'RowI11', mode: '', showSearch: true,
    //                                 title: 'Đối tượng (Có)', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-yellow-50 border-yellow-500', inputstyle: ''
    //                             }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={BalanceGLAccount} List={listGLAccount} type={0} params={{
    //                             readOnly: typeModal === 22 ? true : false, allowClear: true, type: 33, kind: 'selectwitem', id: 'RowI33', mode: '', showSearch: true,
    //                             title: 'Tài khoản (Có)', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md bg-yellow-50 border-yellow-500', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={Amount} List={null} type={0} params={{
    //                             readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'decimal', id: 'RowI14', mode: '',
    //                             title: 'Số tiền', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={AmountLCY} List={null} type={0} params={{
    //                             readOnly: true, allowClear: false, type: 17, kind: 'decimal', id: 'RowI17', mode: '',
    //                             title: 'Số tiền (' + CurrencyCode + ')', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>
    //                     {/* <div className='flex items-center mb-2 w-full'>	
    //                         <RowInput valueinput={DimensionValue} List={listDimensionValue} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: true, type: 91, kind: 'selectwitem', id: 'RowI91', mode: '',showSearch:true, 
    //                             title: 'Giá trị mã PT', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
    //                     <div className='flex items-center mb-2 w-full'>
    //                         <RowInput valueinput={Type} List={ListType} type={0} params={{
    //                             readOnly: true, allowClear: true, type: 78, kind: 'select', id: 'RowI78', mode: '', showSearch: true,
    //                             title: 'Loại nghiệp vụ', require: " (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
    //                         }} HandlerChange={HandlerRowInputChange} /></div>

    //                     <>
    //                         {/* <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalTemplateName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'input', id: 'RowI1', mode: '', title: 'Journal Template Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalBatchName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'input', id: 'RowI2', mode: '', title: 'Journal Batch Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LineNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'int', id: 'RowI3', mode: '', title: 'Line No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PostingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'datetime', id: 'RowI6', mode: '', title: 'Posting Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'int', id: 'RowI7', mode: '', title: 'Document Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'input', id: 'RowI8', mode: '', title: 'Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CurrencyCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 12, kind: 'input', id: 'RowI12', mode: '', title: 'Currency Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CurrencyFactor} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'decimal', id: 'RowI13', mode: '', title: 'Currency Factor', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DebitAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'decimal', id: 'RowI15', mode: '', title: 'Debit Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CreditAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'decimal', id: 'RowI16', mode: '', title: 'Credit Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BalanceLCY} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, kind: 'decimal', id: 'RowI18', mode: '', title: 'Balance (LCY)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalesPurchLCY} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'decimal', id: 'RowI19', mode: '', title: 'Sales_Purch_ (LCY)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ProfitLCY} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'decimal', id: 'RowI20', mode: '', title: 'Profit (LCY)', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BilltoPaytoNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 21, kind: 'input', id: 'RowI21', mode: '', title: 'Bill-to_Pay-to No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalespersPurchCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22, kind: 'input', id: 'RowI22', mode: '', title: 'Salespers__Purch_ Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'input', id: 'RowI23', mode: '', title: 'Source Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliestoDocType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'int', id: 'RowI24', mode: '', title: 'Applies-to Doc_ Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliestoDocNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'input', id: 'RowI25', mode: '', title: 'Applies-to Doc_ No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DueDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'datetime', id: 'RowI26', mode: '', title: 'Due Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PmtDiscountDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 27, kind: 'datetime', id: 'RowI27', mode: '', title: 'Pmt_ Discount Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PaymentDiscountPer} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'decimal', id: 'RowI28', mode: '', title: 'Payment Discount %', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JobNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29, kind: 'input', id: 'RowI29', mode: '', title: 'Job No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Quantity} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'decimal', id: 'RowI30', mode: '', title: 'Quantity', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PaymentTermsCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'input', id: 'RowI31', mode: '', title: 'Payment Terms Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ReasonCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 34, kind: 'input', id: 'RowI34', mode: '', title: 'Reason Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RecurringMethod} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 35, kind: 'int', id: 'RowI35', mode: '', title: 'Recurring Method', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ExpirationDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 36, kind: 'datetime', id: 'RowI36', mode: '', title: 'Expiration Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RecurringFrequency} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 37, kind: 'input', id: 'RowI37', mode: '', title: 'Recurring Frequency', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 38, kind: 'int', id: 'RowI38', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BankPaymentType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 39, kind: 'int', id: 'RowI39', mode: '', title: 'Bank Payment Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Correction} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 40, kind: 'int', id: 'RowI40', mode: '', title: 'Correction', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CheckPrinted} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 41, kind: 'int', id: 'RowI41', mode: '', title: 'Check Printed', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 42, kind: 'datetime', id: 'RowI42', mode: '', title: 'Document Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ExternalDocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 43, kind: 'input', id: 'RowI43', mode: '', title: 'External Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 44, kind: 'int', id: 'RowI44', mode: '', title: 'Source Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SourceNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 45, kind: 'input', id: 'RowI45', mode: '', title: 'Source No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATBusPostingGroup} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 46, kind: 'input', id: 'RowI46', mode: '', title: 'VAT Bus_ Posting Group', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATProdPostingGroup} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 47, kind: 'input', id: 'RowI47', mode: '', title: 'VAT Prod_ Posting Group', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATPosting} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 48, kind: 'int', id: 'RowI48', mode: '', title: 'VAT Posting', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATPer} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 49, kind: 'decimal', id: 'RowI49', mode: '', title: 'VAT %', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATRegistrationNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 50, kind: 'input', id: 'RowI50', mode: '', title: 'VAT Registration No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Address} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 51, kind: 'input', id: 'RowI51', mode: '', title: 'Address', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 52, kind: 'decimal', id: 'RowI52', mode: '', title: 'VAT Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATBaseAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 53, kind: 'decimal', id: 'RowI53', mode: '', title: 'VAT Base Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATDescription} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 54, kind: 'input', id: 'RowI54', mode: '', title: 'VAT Description', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={VATAccountNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 55, kind: 'input', id: 'RowI55', mode: '', title: 'VAT Account No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ReversingEntry} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 56, kind: 'int', id: 'RowI56', mode: '', title: 'Reversing Entry', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CampaignNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 57, kind: 'input', id: 'RowI57', mode: '', title: 'Campaign No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ProdOrderNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 58, kind: 'input', id: 'RowI58', mode: '', title: 'Prod_ Order No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CertificateNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 59, kind: 'input', id: 'RowI59', mode: '', title: 'Certificate No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PlaceOfIssue} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 60, kind: 'input', id: 'RowI60', mode: '', title: 'Place Of Issue', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={IssueDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 61, kind: 'datetime', id: 'RowI61', mode: '', title: 'Issue Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PersonIncharge} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 62, kind: 'input', id: 'RowI62', mode: '', title: 'Person Incharge', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BankAddress} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 63, kind: 'input', id: 'RowI63', mode: '', title: 'Bank Address', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BankCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 64, kind: 'input', id: 'RowI64', mode: '', title: 'Bank Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BankName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 65, kind: 'input', id: 'RowI65', mode: '', title: 'Bank Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ResponsibilityCenter} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 66, kind: 'input', id: 'RowI66', mode: '', title: 'Responsibility Center', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={FAPostingType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 67, kind: 'int', id: 'RowI67', mode: '', title: 'FA Posting Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BalancePostingGroup} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 68, kind: 'input', id: 'RowI68', mode: '', title: 'Balance Posting Group', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AccPostingGroup} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 69, kind: 'input', id: 'RowI69', mode: '', title: 'Acc_ Posting Group', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliestoEntryNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 70, kind: 'int', id: 'RowI70', mode: '', title: 'Applies-to Entry No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UnitofMeasure} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 71, kind: 'input', id: 'RowI71', mode: '', title: 'Unit of Measure', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UnitPrice} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 72, kind: 'decimal', id: 'RowI72', mode: '', title: 'Unit Price', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 73, kind: 'input', id: 'RowI73', mode: '', title: 'No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UserID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 74, kind: 'input', id: 'RowI74', mode: '', title: 'User ID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={EntryNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 75, kind: 'int', id: 'RowI75', mode: '', title: 'Entry No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DaysofDebt} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 76, kind: 'int', id: 'RowI76', mode: '', title: 'Days of Debt', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={OriginallyOrderedNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 77, kind: 'input', id: 'RowI77', mode: '', title: 'Originally Ordered No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BilltoPaytoName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 79, kind: 'input', id: 'RowI79', mode: '', title: 'Bill-to_Pay-to Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkShopCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 80, kind: 'input', id: 'RowI80', mode: '', title: 'WorkShop Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TeamCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 81, kind: 'input', id: 'RowI81', mode: '', title: 'Team Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkingSteps} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 82, kind: 'int', id: 'RowI82', mode: '', title: 'Working Steps', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SystemDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 83, kind: 'datetime', id: 'RowI83', mode: '', title: 'System Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={NoSeries} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 84, kind: 'input', id: 'RowI84', mode: '', title: 'No_ Series', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PostingNoSeries} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 85, kind: 'input', id: 'RowI85', mode: '', title: 'Posting No_ Series', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AccountName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 86, kind: 'input', id: 'RowI86', mode: '', title: 'Account Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BalAccountName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 87, kind: 'input', id: 'RowI87', mode: '', title: 'Bal_ Account Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={BalType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 88, kind: 'int', id: 'RowI88', mode: '', title: 'Bal_ Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DepartmentCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 89, kind: 'input', id: 'RowI89', mode: '', title: 'Department Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Dimension} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 90, kind: 'input', id: 'RowI90', mode: '', title: 'Dimension', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
    //                     <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 92, kind: 'int', id: 'RowI92', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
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
    //                         type="button" onClick={debounce(() => { Delete(itemSelect) }, 500)}>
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
    // const OpenNotic = (type, title, content, typeW, item) => {
    //     setShowNotic(true);
    //     setTypeNotic(type);
    //     setTitleNotic(title);
    //     setContentNotic(content);
    //     setTypeWNotic(typeW.toLowerCase());
    // }
    // const CloseNotic = () => {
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
    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    }
    // const ResetValueColumn = () => {
    //     let now = moment(new Date()).format('yyyy-MM-DD');
    //     setAccountType(0);
    //     setAccountNo('');
    //     setDocumentNo(AccessData.IsDBNULL(header.No, ''));
    //     setDescription('');
    //     setBalAccountType(0);
    //     setBalAccountNo('');
    //     setAmount(0);
    //     setAmountLCY(0);
    //     setGLAccount('');
    //     setBalanceGLAccount('');
    //     //setDimensionValue('');
    //     setRowID(0);
    //     setDocumentDate(moment(AccessData.IsDBNULL(header.DocumentDate, now)).format('yyyy-MM-DD'));
    //     setExternalDocumentNo(AccessData.IsDBNULL(header.ExternalDocumentNo, ''));
    //     setNoSeries(AccessData.IsDBNULL(header.NoSeries, ''));
    //     setPostingNoSeries(AccessData.IsDBNULL(header.PostingNoSeries, ''));
    //     setLineNo(0);
    //     setPostingDate(moment(AccessData.IsDBNULL(header.PostingDate, now)).format('yyyy-MM-DD'));
    //     setSourceCode(AccessData.IsDBNULL(header.SourceCode, ''));
    //     setResponsibilityCenter(AccessData.IsDBNULL(header.ResponsibilityCenter, ''));
    //     //setDimension('');
    //     setUserID(userID);
    //     setCurrencyCode(AccessData.IsDBNULL(header.CurrencyCode, ''));
    //     setCurrencyFactor(AccessData.IsDBNULL(header.CurrencyFactor, 1));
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
    const GetListDef = async (p) => {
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
            a.[Department Code] DepartmentCode,a.[Dimension] Dimension,a.[Dimension Value] DimensionValue,a.[RowID] RowID,a.[Applies-to Doc_ No_] [AppliestoDocNo],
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
            WHERE a.[Document No_]=N'${AccessData.IsDBNULL(header.DocumentNo, "")}'
            ORDER BY a.[RowID];`;
        //console.log(strSQL);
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
                //let maxline = 0;
                // for (let i = 0; i < list.length; i++) {
                //     let mx = parseInt(list[i].LineNo);
                //     if (mx > maxline) {
                //         maxline = mx;
                //     }
                // }
                // setMaxLineNo(parseInt(maxline) + 1);
            }
        }
        setLoading(false);
    }
    const NextPreviousList = (p) => {
        setLoading(true);
        setListDefFilter([]);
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

    const ClickRow = async (item) => {
        //if(Tabview==="g"){
        if (itemSelect === item) {
            setItemSelect([]);
        } else {
            setItemSelect(item);
        }
        //}
    }


    useEffect(() => {
        (async () => {
            await GetListDef(1);
            setHeader(props.header);
            // let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            // setMenuRoles(t[0]);
            // let strI = "[Line No_],[Account Type],[Account No_],[Posting Date],[Document No_],[Description],[Bal_ Account Type],[Bal_ Account No_],[Currency Code],[Currency Factor],[Amount],[Amount (LCY)],[Source Code],[Responsibility Center],[GL Account],[Balance GL Account],[Document Date],[External Document No_],[Type],[User ID],[No_ Series],[Posting No_ Series]";//,[Dimension],[Dimension Value]
            // let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, tb, strI);
            // setColI(I);
            // let OSc = " AND a.[Account Type]=0 AND a.[Direct Posting]=1";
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
    }, [props.header]);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center">                       
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
                        </div>
                    </div>
                    <div className='h-[400px] w-screen overflow-auto my-1'>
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
                                Title: ['Loại ĐT(Nợ)', 'Mã ĐT(Nợ)', 'Tên ĐT(Nợ)', 'Tài khoản(Nợ)', 'Loại ĐT(Có)', 'Mã ĐT(Có)', 'Tên ĐT(Có)', 
                                    'Tài khoản(Có)', 'Số tiền', 'Số tiền(' + AccessData.IsDBNULL(header.CurrencyCode, '') + ')','Tiền VAT',
                                    'Số chứng từ áp','Ghi chú', 'Loại chứng từ'],
                                Column: [ 'AccountType', 'AccountNo', 'AccountName', 'GLAccount', 'BalAccountType', 'BalAccountNo', 'BalAccountName', 
                                    'BalanceGLAccount', 'Amount', 'AmountLCY','VATAmount','AppliestoDocNo','Description', 'Type'],
                                ColumnType: [ '', '', '', '', '', '', '', '', 'n|2', 'n|2','n|2','','', ''],
                                ColumnClass: ['', '', '', '', '', '', '', '','', '', '','','', ''],
                                ColumnFormat: ['', '', '', '', '', '', '', '', '', '','', '','', ''],
                                ReturnSumColumn: ['', '', '', '', '', '', '', 
                                    '', 'Amount', 'AmountLCY','VATAmount','','', ''],
                                ColumnLookup: ['Type', 'AccountType', 'BalAccountType'],
                                ListLookup: [ListType, ListAccountType, ListBalAccountType]
                            }}
                            ArrayStyleRow={{
                                Column: ['Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status'],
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
                {loading === true ? (
                    <Loading />
                ) : (null)}
            </div>
        ) : (<></>)
    )
}
