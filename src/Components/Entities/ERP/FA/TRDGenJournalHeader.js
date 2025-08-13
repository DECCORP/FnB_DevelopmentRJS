import React, { useEffect, useState } from 'react';
import { BsSearch, BsArrowClockwise, BsInfo } from "react-icons/bs";
import { FaPlus } from "react-icons/fa6";
import { MdClose,MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { RiEdit2Line } from "react-icons/ri";
import { TfiFilter } from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import {  IoIosTrash , IoMdCheckbox} from "react-icons/io";//IoMdCheckbox
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import TabContent from '../../../Views/TabContent/TabContent';
import TRDGenJournalLine from '../FA/TRDGenJournalLine';
import JournalLineDimension from './JournalLineDimension';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';



export default function TRDGenJournalHeader(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID.toString().toUpperCase());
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
            // (async () => {
            //     //await GetListStandardTask("");
            // })();
        } else if (type === 2 || type === 22 || type === "d") {
            if (item) {
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD'));
                setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD'));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode, ''));
                setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor, 0));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setUserID(AccessData.IsDBNULL(item.UserID, ''));
                setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));


                // setJournalTemplateName(AccessData.IsDBNULL(item.JournalTemplateName,''));
                // setJournalBatchName(AccessData.IsDBNULL(item.JournalBatchName,''));
                // setDocumentNo(AccessData.IsDBNULL(item.DocumentNo,''));
                // setDocumentType(AccessData.IsDBNULL(item.DocumentType,0));
                // setAppliestoDocType(AccessData.IsDBNULL(item.AppliestoDocType,0));
                // setAppliestoDocNo(AccessData.IsDBNULL(item.AppliestoDocNo,''));
                // setDueDate(moment(item.DueDate).format('yyyy-MM-DD HH:mm'));
                // setPmtDiscountDate(moment(item.PmtDiscountDate).format('yyyy-MM-DD HH:mm'));
                // setPaymentDiscountPer(AccessData.IsDBNULL(item.PaymentDiscountPer,0));
                // setJobNo(AccessData.IsDBNULL(item.JobNo,''));
                // setPaymentTermsCode(AccessData.IsDBNULL(item.PaymentTermsCode,''));
                // setReasonCode(AccessData.IsDBNULL(item.ReasonCode,''));
                // setDepartmentCode(AccessData.IsDBNULL(item.DepartmentCode,''));
                // setWorkShopCode(AccessData.IsDBNULL(item.WorkShopCode,''));
                // setTeamCode(AccessData.IsDBNULL(item.TeamCode,''));
                // setWorkingSteps(AccessData.IsDBNULL(item.WorkingSteps,0));
                // setSystemDate(moment(item.SystemDate).format('yyyy-MM-DD HH:mm'));
                // setNoSeries(AccessData.IsDBNULL(item.NoSeries,''));
                // setPostingNoSeries(AccessData.IsDBNULL(item.PostingNoSeries,''));


                // (async () => {

                // })();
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
        } 
        else if (typeModal === 1 || typeModal === 2) {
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
                        {typeModal===1?
                            <div className='flex items-center mb-2 w-full'>
                                <RowInput valueinput={NoSeries} List={listNoSeriesLine} type={0} params={{
                                    readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9999999999, kind: 'selectwitem', id: 'RowI9', mode: '',showSearch:true,
                                    title: 'Số chứng từ',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                                }} HandlerChange={HandlerRowInputChange} /></div>
                        :<></>}
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Description} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'textarea', id: 'RowI8', mode: '',
                                title: 'Nội dung',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={PostingDate} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'date', id: 'RowI6', mode: '',
                                title: 'Ngày ghi sổ', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={DocumentDate} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22, kind: 'date', id: 'RowI22', mode: '',
                                title: 'Ngày chứng từ', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ExternalDocumentNo} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'input', id: 'RowI23', mode: '',
                                title: 'Số chứng từ ngoại', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={CurrencyCode} List={ListCurrency} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'selectwitem', id: 'RowI9', mode: '',
                                title: 'Tiền tệ',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={CurrencyFactor} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'decimal', id: 'RowI10', mode: '',
                                title: 'Tỷ giá', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={SourceCode} List={ListSourceCode} type={0} params={{
                                readOnly: true, allowClear: false, type: 11, kind: 'select', id: 'RowI11', mode: '',
                                title: 'Chi nhánh',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ResponsibilityCenter} List={ListRespon} type={0} params={{
                                readOnly: true, allowClear: false, type: 12, kind: 'select', id: 'RowI12', mode: '',
                                title: 'TTPP',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>

                        <>
                            {/* <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'input', id: 'RowI2', mode: '', title: 'No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalTemplateName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'input', id: 'RowI3', mode: '', title: 'Journal Template Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JournalBatchName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, kind: 'input', id: 'RowI4', mode: '', title: 'Journal Batch Name', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'input', id: 'RowI5', mode: '', title: 'Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DocumentType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'int', id: 'RowI7', mode: '', title: 'Document Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliestoDocType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 13, kind: 'int', id: 'RowI13', mode: '', title: 'Applies-to Doc_ Type', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={AppliestoDocNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'input', id: 'RowI14', mode: '', title: 'Applies-to Doc_ No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DueDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'datetime', id: 'RowI15', mode: '', title: 'Due Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PmtDiscountDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'datetime', id: 'RowI16', mode: '', title: 'Pmt_ Discount Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PaymentDiscountPer} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'decimal', id: 'RowI17', mode: '', title: 'Payment Discount %', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={JobNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, kind: 'input', id: 'RowI18', mode: '', title: 'Job No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PaymentTermsCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'input', id: 'RowI19', mode: '', title: 'Payment Terms Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ReasonCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'input', id: 'RowI20', mode: '', title: 'Reason Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 21, kind: 'int', id: 'RowI21', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DepartmentCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'input', id: 'RowI24', mode: '', title: 'Department Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkShopCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'input', id: 'RowI25', mode: '', title: 'WorkShop Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={TeamCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'input', id: 'RowI26', mode: '', title: 'Team Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkingSteps} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 27, kind: 'int', id: 'RowI27', mode: '', title: 'Working Steps', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={UserID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'input', id: 'RowI28', mode: '', title: 'User ID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SystemDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29, kind: 'datetime', id: 'RowI29', mode: '', title: 'System Date', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={NoSeries} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'input', id: 'RowI30', mode: '', title: 'No_ Series', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={PostingNoSeries} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'input', id: 'RowI31', mode: '', title: 'Posting No_ Series', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32, kind: 'input', id: 'RowI32', mode: '', title: 'Login ID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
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
        } 
        else if (typeModal === 104) {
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
        else if (typeModal === 500) {//Form filter
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
                        <div className="flex md:items-end mb-2 w-1/2">
                            <div className="w-1/3 pl-1 self-end">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] text-wrap">{'Đã xóa/hủy'}</label>
                            </div>
                            <div className="w-2/3 px-1">
                                <div className="flex w-full px-1 py-1 border-[#d6d6d6] border rounded-md">
                                    {parseInt(ffDeleted) === 1 ? (
                                        <IoMdCheckbox size={22} color='#07008a' className="cursor-pointer" onClick={() => { HandlerRowInputChange(ffDeleted, 503, null); }} />
                                    ) : (
                                        <MdOutlineCheckBoxOutlineBlank size={22} color='#07008a' className="cursor-pointer" onClick={() => { HandlerRowInputChange(ffDeleted, 503, null); }} />
                                    )}
                                </div>
                            </div>
                        </div>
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
    //const [ffStatus, setFFStatus] = useState('');
    // const [ffSourceType, setFFSourceType] = useState('');
    //const [ffSourceCode, setFFSourceCode] = useState(props.data.tb[0].SourceCode);
    //const [ffRespon, setFFRespon] = useState(props.data.tb[0].ResponsibilityCenter);
    //const [ffAppliestoDocType] = useState(0);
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
    const [ffDeleted,setFFDeleted] = useState(0);
    const ResetValueColumn = () => {//
        if (Tabview === "g") {
            setRowID(0);
            setNo('');
            setPostingDate(moment(new Date()).format('yyyy-MM-DD'));
            setDocumentDate(moment(new Date()).format('yyyy-MM-DD'));
            setCurrencyCode('VND');
            setCurrencyFactor(1);
            if(ListCurrency){
                let nd = ListCurrency.filter((item) => {                    
                    return AccessData.IsDBNULL(item.item.LCYCurrency,0)===1;
                });
                if(nd){
                    setCurrencyCode(AccessData.IsDBNULL(nd[0].item.Code,0));
                    setCurrencyFactor(AccessData.IsDBNULL(nd[0].item.CurrencyFactor,1));
                }
            }
            setSourceCode('');
            setResponsibilityCenter('');
            setDescription('');
            setLoginID(userID);
            setUserID(userID);
            setStatus(0);
            setExternalDocumentNo('');
            setNoSeries('');
            setSeriesCode('');
            setRowIDSeries(0);

            // setJournalTemplateName('');
            // setJournalBatchName('');
            // setDocumentNo('');           
            // setDocumentType(0);            
            // setAppliestoDocType(0);
            // setAppliestoDocNo('');
            // setDueDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setPmtDiscountDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setPaymentDiscountPer(0);
            // setJobNo('');
            // setPaymentTermsCode('');
            // setReasonCode('');
            // setDepartmentCode('');
            // setWorkShopCode('');
            // setTeamCode('');
            // setWorkingSteps(0);
            // setSystemDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            // setNoSeries('');
            // setPostingNoSeries('');

            setItemSelect(null);
        }
    }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `
            SELECT a.[RowID] RowID
                ,a.[No_] [No]
                ,a.[Journal Template Name] JournalTemplateName
                ,a.[Journal Batch Name] JournalBatchName
                ,a.[Document No_] DocumentNo
                ,a.[Posting Date] PostingDate
                ,a.[Document Type] DocumentType
                ,a.[Description] Description
                ,a.[Currency Code] CurrencyCode
                ,a.[Currency Factor] CurrencyFactor
                ,a.[Source Code] SourceCode
                ,a.[Responsibility Center] ResponsibilityCenter
                ,a.[Applies-to Doc_ Type] AppliestoDocType
                ,a.[Applies-to Doc_ No_] AppliestoDocNo
                ,a.[Due Date] DueDate
                ,a.[Pmt_ Discount Date] PmtDiscountDate
                ,a.[Payment Discount %] PaymentDiscountPer
                ,a.[Job No_] JobNo
                ,a.[Payment Terms Code] PaymentTermsCode
                ,a.[Reason Code] ReasonCode
                ,a.[Status] Status
                ,a.[Document Date] DocumentDate
                ,a.[External Document No_] ExternalDocumentNo
                ,a.[Department Code] DepartmentCode
                ,a.[WorkShop Code] WorkShopCode
                ,a.[Team Code] TeamCode
                ,a.[Working Steps] WorkingSteps
                ,a.[User ID] UserID
                ,a.[System Date] SystemDate
                ,a.[No_ Series] NoSeries
                ,a.[Posting No_ Series] PostingNoSeries
                ,a.[Login ID] LoginID,e.[Description] [eStatus]
                FROM [Gen_ Journal Header] a
                LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] and e.[Type]=0 AND e.[YourReference] = 'SalesReceiptHeader'
                where CONVERT(Date,a.[Posting Date]) BETWEEN '${ffFromDate}' AND '${ffToDate}' 
                ${ffDeleted===1?" AND a.[Status]=104 ":"  AND a.[Status]!=104 "}
                ORDER by a.[No_]
        `;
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
    const AddNewRow = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let dno = "";
        let extdno = "";
        if(NoSeries === "" || SeriesCode ==="" || RowIDSeries < 1){
            check = 1;
            error += 'Bạn chưa chọn số chứng từ cần tạo mới!!!\r\n';
        } 
        else if (SourceCode==="" || ResponsibilityCenter===""){
            check = 1;
            error += 'Bạn chưa chi nhánh hoặc TTPP cho chứng từ cần tạo mới!!!\r\n';
        }
        else if(CurrencyCode === "" || parseInt(CurrencyFactor) <= 0){
            check = 1;
            error += 'Bạn chưa chọn tiền tệ hoặc tỷ giá > 0 cho chứng từ cần tạo mới!!!\r\n';
        } 
        else if(Description===""){
            check = 1;
            error += "Bạn chưa nhập nội dung của phiếu chứng từ.\r\n";
        }
        if(check===0){
            let colsq = "GenJournal";
            let opt = `AND a.[Source Code] = N'${SourceCode}' AND a.[Responsibility Center] = N'${ResponsibilityCenter}' 
            AND a.[Code] = N'${NoSeries}' AND a.[Series Code]= N'${SeriesCode}' AND a.[RowID]=${RowIDSeries}`;
            let h = await AccessData.GenerateRowOrderNo(idsql, pwsql,colsq,opt);
            if(h){
                let list = h.value[0];
                if(list){
                    dno = AccessData.IsDBNULL(list[0].DocNo, '');
                    extdno = AccessData.IsDBNULL(list[0].ExtNo, '');
                    if(dno==="" || parseInt(dno.length)<1){
                        check = 1;
                        error += 'Chưa cài đặt số chứng từ '+scrname+', hoặc lỗi không lấy được số chứng từ '+scrname+'\r\n';
                    }
                }
            }
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            if(dno!==""){
                if(AccessData.IsDBNULL(ExternalDocumentNo, '')!==""){
                    extdno = AccessData.IsDBNULL(ExternalDocumentNo, '');
                }
                let sql = colI.value[0];
                sql = sql.replaceAll('_0No_0_', dno);
                sql = sql.replaceAll('_0Posting Date0_', moment(PostingDate).format('yyyy-MM-DD HH:mm'));
                sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
                sql = sql.replaceAll('_0Currency Code0_', AccessData.IsDBNULL(CurrencyCode, ''));
                sql = sql.replaceAll('_0Currency Factor0_', AccessData.IsDBNULL(CurrencyFactor, 0));
                sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(SourceCode, ''));
                sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(ResponsibilityCenter, ''));
                sql = sql.replaceAll('_0Document Date0_', moment(DocumentDate).format('yyyy-MM-DD HH:mm'));
                sql = sql.replaceAll('_0External Document No_0_', extdno);
                sql = sql.replaceAll('_0User ID0_', AccessData.IsDBNULL(UserID, ''));
                sql = sql.replaceAll('_0No_ Series0_', AccessData.IsDBNULL(SeriesCode, ''));
                sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(LoginID, ''));
                sql = sql.replaceAll('_0Posting No_ Series0_', AccessData.IsDBNULL(NoSeries, ''));

                // sql = sql.replaceAll('_0Journal Template Name0_', AccessData.IsDBNULL(JournalTemplateName, ''));
                // sql = sql.replaceAll('_0Journal Batch Name0_', AccessData.IsDBNULL(JournalBatchName, ''));
                // sql = sql.replaceAll('_0Document No_0_', AccessData.IsDBNULL(DocumentNo, ''));
                // sql = sql.replaceAll('_0Document Type0_', AccessData.IsDBNULL(DocumentType, 0));
                // sql = sql.replaceAll('_0Applies-to Doc_ Type0_', AccessData.IsDBNULL(AppliestoDocType, 0));
                // sql = sql.replaceAll('_0Applies-to Doc_ No_0_', AccessData.IsDBNULL(AppliestoDocNo, ''));
                // sql = sql.replaceAll('_0Due Date0_', moment(DueDate).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0Pmt_ Discount Date0_', moment(PmtDiscountDate).format('yyyy-MM-DD HH:mm'));
                // sql = sql.replaceAll('_0Payment Discount %0_', AccessData.IsDBNULL(PaymentDiscountPer, 0));
                // sql = sql.replaceAll('_0Job No_0_', AccessData.IsDBNULL(JobNo, ''));
                // sql = sql.replaceAll('_0Payment Terms Code0_', AccessData.IsDBNULL(PaymentTermsCode, ''));
                // sql = sql.replaceAll('_0Reason Code0_', AccessData.IsDBNULL(ReasonCode, ''));
                // sql = sql.replaceAll('_0Status0_', AccessData.IsDBNULL(Status, 0));
                // sql = sql.replaceAll('_0Department Code0_', AccessData.IsDBNULL(DepartmentCode, ''));
                // sql = sql.replaceAll('_0WorkShop Code0_', AccessData.IsDBNULL(WorkShopCode, ''));
                // sql = sql.replaceAll('_0Team Code0_', AccessData.IsDBNULL(TeamCode, ''));
                // sql = sql.replaceAll('_0Working Steps0_', AccessData.IsDBNULL(WorkingSteps, 0));
                // sql = sql.replaceAll('_0System Date0_', moment(SystemDate).format('yyyy-MM-DD HH:mm'));

                let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
                if (pC.value[0].toString() === "success") {
                    //OpenNotic(0,"Success", "Bạn đã tạo mới "+" - "+" thành công!!!\r\n", 's', null);
                    await GetListDef(PageF);
                    CloseModal();
                    ResetValueColumn();
                    await ReloadDataSelected(dno);
                    setTabview("d");
                } else {
                    console.log(pC.value[0].toString());
                    OpenNotic(0, "Error", "Lỗi không thể tạo mới??? " + pC.value[0].toString(), 'e', null);
                }
            }
        }
        setLoading(false);
    }
    const tb2 = "Gen_ Journal Line";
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
        if (SourceCode==="" || ResponsibilityCenter===""){
            check = 1;
            error += 'Bạn chưa chi nhánh hoặc TTPP cho chứng từ cần cập nhật!!!\r\n';
        }
        if(CurrencyCode === "" || parseInt(CurrencyFactor) <= 0){
            check = 1;
            error += 'Bạn chưa chọn tiền tệ hoặc tỷ giá > 0 cho chứng từ cần cập nhật!!!\r\n';
        } 
        if(Description===""){
            check = 1;
            error += "Bạn chưa nhập nội dung của phiếu chứng từ.\r\n";
        }         
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{   
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, tb,
                "[Description]=N'" + AccessData.IsDBNULL(Description, '') + "'"
                + ",[Currency Code]=N'" + AccessData.IsDBNULL(CurrencyCode, '') + "'"
                + ",[Currency Factor]=" + AccessData.IsDBNULL(CurrencyFactor, 0)
                + ",[Source Code]=N'" + AccessData.IsDBNULL(SourceCode, '') + "'"
                + ",[Responsibility Center]=N'" + AccessData.IsDBNULL(ResponsibilityCenter, '') + "'"
                + ",[Posting Date]='" + moment(PostingDate).format('yyyy-MM-DD') + "'"
                + ",[Status]=" + AccessData.IsDBNULL(Status, 0)
                + ",[Document Date]='" + moment(DocumentDate).format('yyyy-MM-DD') + "'"
                + ",[External Document No_]=N'" + AccessData.IsDBNULL(ExternalDocumentNo, '') + "'"
                + ",[User ID]=N'" + AccessData.IsDBNULL(userID, '') + "'"
                , " [RowID]=" + rid + " AND [No_]=N'" + n + "'");  
            if(CurrencyCode!==itemSelect.CurrencyCode){
                sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, tb2,
                "[Currency Code]=N'" + AccessData.IsDBNULL(CurrencyCode, '') + "'"
                + ",[Currency Factor]=" + AccessData.IsDBNULL(CurrencyFactor, 0)
                , " [Document No_]=N'" + n + "'"); 
            }
                // +",[RowID]="+AccessData.IsDBNULL(RowID,0)
                // +",[No_]=N'"+AccessData.IsDBNULL(No,'')+"'"
                // +",[Journal Template Name]=N'"+AccessData.IsDBNULL(JournalTemplateName,'')+"'"
                // +",[Journal Batch Name]=N'"+AccessData.IsDBNULL(JournalBatchName,'')+"'"
                // +",[Document No_]=N'"+AccessData.IsDBNULL(DocumentNo,'')+"'"
                // +",[Document Type]="+AccessData.IsDBNULL(DocumentType,0)
                // +",[Applies-to Doc_ Type]="+AccessData.IsDBNULL(AppliestoDocType,0)
                // +",[Applies-to Doc_ No_]=N'"+AccessData.IsDBNULL(AppliestoDocNo,'')+"'"
                // +",[Due Date]='"+moment(DueDate).format('yyyy-MM-DD HH:mm')+"'"
                // +",[Pmt_ Discount Date]='"+moment(PmtDiscountDate).format('yyyy-MM-DD HH:mm')+"'"
                // +",[Payment Discount %]="+AccessData.IsDBNULL(PaymentDiscountPer,0)
                // +",[Job No_]=N'"+AccessData.IsDBNULL(JobNo,'')+"'"
                // +",[Payment Terms Code]=N'"+AccessData.IsDBNULL(PaymentTermsCode,'')+"'"
                // +",[Reason Code]=N'"+AccessData.IsDBNULL(ReasonCode,'')+"'"
                // +",[Department Code]=N'"+AccessData.IsDBNULL(DepartmentCode,'')+"'"
                // +",[WorkShop Code]=N'"+AccessData.IsDBNULL(WorkShopCode,'')+"'"
                // +",[Team Code]=N'"+AccessData.IsDBNULL(TeamCode,'')+"'"
                // +",[Working Steps]="+AccessData.IsDBNULL(WorkingSteps,0)
                // +",[System Date]='"+moment(SystemDate).format('yyyy-MM-DD HH:mm')+"'"
                // +",[No_ Series]=N'"+AccessData.IsDBNULL(NoSeries,'')+"'"
                // +",[Posting No_ Series]=N'"+AccessData.IsDBNULL(PostingNoSeries,'')+"'"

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
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,tb,"[Status]=104,[User ID]=N'" + AccessData.IsDBNULL(userID, '') + "'"," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,tb2,"[Status]=104","[Document No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã hủy "+ n +" thành công!!!", 's', null);
                await GetListDef(PageF);                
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
        let strSQL = " ";
        strSQL = `
           a.[RowID] RowID
                ,a.[No_] [No]
                ,a.[Journal Template Name] JournalTemplateName
                ,a.[Journal Batch Name] JournalBatchName
                ,a.[Document No_] DocumentNo
                ,a.[Posting Date] PostingDate
                ,a.[Document Type] DocumentType
                ,a.[Description] Description
                ,a.[Currency Code] CurrencyCode
                ,a.[Currency Factor] CurrencyFactor
                ,a.[Source Code] SourceCode
                ,a.[Responsibility Center] ResponsibilityCenter
                ,a.[Applies-to Doc_ Type] AppliestoDocType
                ,a.[Applies-to Doc_ No_] AppliestoDocNo
                ,a.[Due Date] DueDate
                ,a.[Pmt_ Discount Date] PmtDiscountDate
                ,a.[Payment Discount %] PaymentDiscountPer
                ,a.[Job No_] JobNo
                ,a.[Payment Terms Code] PaymentTermsCode
                ,a.[Reason Code] ReasonCode
                ,a.[Status] Status
                ,a.[Document Date] DocumentDate
                ,a.[External Document No_] ExternalDocumentNo
                ,a.[Department Code] DepartmentCode
                ,a.[WorkShop Code] WorkShopCode
                ,a.[Team Code] TeamCode
                ,a.[Working Steps] WorkingSteps
                ,a.[User ID] UserID
                ,a.[System Date] SystemDate
                ,a.[No_ Series] NoSeries
                ,a.[Posting No_ Series] PostingNoSeries
                ,a.[Login ID] LoginID,e.[Description] [eStatus]
                FROM [Gen_ Journal Header] a
            LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] and e.[Type] =0 AND e.[YourReference] = 'SalesReceiptHeader'
            where a.[No_]= N'${docno}' 
            ORDER by a.[RowID] desc
        `;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let item = list[0];
                setItemSelect(item);
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD'));
                setDocumentDate(moment(item.DocumentDate).format('yyyy-MM-DD'));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setCurrencyCode(AccessData.IsDBNULL(item.CurrencyCode, ''));
                setCurrencyFactor(AccessData.IsDBNULL(item.CurrencyFactor, 0));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setUserID(AccessData.IsDBNULL(item.UserID, ''));
                setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));

            }
        }
        setLoading(false);
    }
    const ReOpen = async () => {
        setLoading(true);
        let code = "";
        let ms ="";
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        if(n===""){
            code = "NO";
            ms ="Bạn chưa chọn chứng từ để phê duyệt.";
        }else{
            let h = await AccessData.APIReOpenGenJournal(idsql, pwsql, n, userID);
            if (h) {
                code = h.code[0];
                ms = h.message[0];
            }
        }        
        if (code === 100 || code === 200) {
            ResetValueColumn();
            OpenNotic(0,"Success", "Bạn đã phê duyệt "+ n +" thành công!!!", 's', null);
            await GetListDef(PageF);
            CloseModal();
            await ReloadDataSelected(n);
        }else{
            ms = "("+code +") " + ms;
            OpenNotic(0,"Error", "Lỗi không thể phê duyệt???\r\n" + ms, 'e', null);
        }
        setLoading(false);
    }
    const Approve = async () => {
        setLoading(true);
        let code = "";
        let ms ="";
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        if(n===""){
            code = "NO";
            ms ="Bạn chưa chọn chứng từ để phê duyệt.";
        }else{
            let h = await AccessData.APIApproveGenJournal(idsql, pwsql, n, userID);
            if (h) {
                code = h.code[0];
                ms = h.message[0];
            }
        }        
        if (code === 100 || code === 200) {
            ResetValueColumn();
            OpenNotic(0,"Success", "Bạn đã phê duyệt "+ n +" thành công!!!", 's', null);
            await GetListDef(PageF);
            CloseModal();
            await ReloadDataSelected(n);
        }else{
            ms = "("+code +") " + ms;
            OpenNotic(0,"Error", "Lỗi không thể phê duyệt???\r\n" + ms, 'e', null);
        }
        setLoading(false);
    }
    const GenJournalPosting = async () => {
        setLoading(true);
        let code = "";
        let ms ="";
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        if(n===""){
            code = "NO";
            ms ="Bạn chưa chọn chứng từ để ghi sổ.";
        }else{
            let h = await AccessData.APIGenJournalPostingHeader(idsql, pwsql, n,tb, userID);
            if (h) {
                code = h.code[0];
                ms = h.message[0];
            }
        }        
        if (code === 100 || code === 200) {
            ResetValueColumn();
            OpenNotic(0,"Success", "Bạn đã ghi sổ "+ n +" thành công!!!", 's', null);
            await GetListDef(PageF);
            CloseModal();
            //await ReloadDataSelected(n);
            await RollBackMainPage();
        }else{
            ms = "("+code +") " + ms;
            OpenNotic(0,"Error", "Lỗi không thể ghi sổ???\r\n" + ms, 'e', null);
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
    const [itemLineSelect, setItemLineSelect] = useState([]);
    const ClickRowLine = async (item) => {
        setItemLineSelect(null);
        if(item){
            setItemLineSelect(item);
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
        setItemLineSelect(null);
    }
    const OpenModalAdd = async () => {
        OpenModal(1, "Tạo mới " + scrname.toLowerCase(), "", '', null);
        // let h = await AccessData.GetGenGLAccount(idsql,pwsql,"01000020",2);
        // console.log(h.value[0].No);
    }
    const OpenModalEdit = async () => {
        OpenModal(2, "Chỉnh sửa "+ scrname.toLowerCase()+" [#" + "]", "", '', itemSelect);
    }
    const OpenModalDelete = async () => {
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu "+ scrname.toLowerCase()+ " ???\r\n " + AccessData.IsDBNULL(itemSelect.No, ''), 'w', null);
    }


    const HandlerRowInputChange = (value, type,item) => {
        if(parseInt(type) === 9999999999){
            if(item){
                let t=item.item;                
                let icode = AccessData.IsDBNULL(t.Code, '');
                let sc = AccessData.IsDBNULL(t.SourceCode, '');
                let res = AccessData.IsDBNULL(t.ResponsibilityCenter, '');
                let rid = AccessData.IsDBNULL(t.RowID, 0);
                let sec = AccessData.IsDBNULL(t.SeriesCode, '');
                setNoSeries(icode);
                setSourceCode(sc);
                setResponsibilityCenter(res);
                setRowIDSeries(rid);
                setSeriesCode(sec);
            }
        }
        else if (parseInt(type) === 8) { setDescription(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 9) { 
            if(item){
                let t=item.item; 
                let ino = AccessData.IsDBNULL(t.Code, '');
                setCurrencyCode(ino); 
                let cf = AccessData.IsDBNULL(t.Factor, 1);
                setCurrencyFactor(cf);
            }
        }
        else if (parseInt(type) === 10) { setCurrencyFactor(AccessData.IsDBNULL(value, 0)); }
        else if (parseInt(type) === 22) { setDocumentDate(moment(value).format('yyyy-MM-DD')); }
        else if (parseInt(type) === 23) { setExternalDocumentNo(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 6) { setPostingDate(moment(value).format('yyyy-MM-DD')); }
        else if (parseInt(type) === 11) { setSourceCode(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 12) { setResponsibilityCenter(AccessData.IsDBNULL(value, '')); }

        // else if(parseInt(type)===1){setRowID(AccessData.IsDBNULL(value,0));}
        // else if (parseInt(type) === 2) { setNo(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 3) { setJournalTemplateName(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 4) { setJournalBatchName(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 5) { setDocumentNo(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 7) { setDocumentType(AccessData.IsDBNULL(value, 0)); }
        // else if (parseInt(type) === 13) { setAppliestoDocType(AccessData.IsDBNULL(value, 0)); }
        // else if (parseInt(type) === 14) { setAppliestoDocNo(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 15) { setDueDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // else if (parseInt(type) === 16) { setPmtDiscountDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // else if (parseInt(type) === 17) { setPaymentDiscountPer(AccessData.IsDBNULL(value, 0)); }
        // else if (parseInt(type) === 18) { setJobNo(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 19) { setPaymentTermsCode(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 20) { setReasonCode(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 21) { setStatus(AccessData.IsDBNULL(value, 0)); }
        // else if (parseInt(type) === 24) { setDepartmentCode(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 25) { setWorkShopCode(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 26) { setTeamCode(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 27) { setWorkingSteps(AccessData.IsDBNULL(value, 0)); }
        // else if (parseInt(type) === 28) { setUserID(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 29) { setSystemDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // else if (parseInt(type) === 30) { setNoSeries(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 31) { setPostingNoSeries(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 32) { setLoginID(AccessData.IsDBNULL(value, '')); }


        else if (type === 501) {
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        } else if (type === 502) {
            setffToDate(moment(value).format('yyyy-MM-DD'));
        } else if (type === 503) {
            let t = parseInt(AccessData.IsDBNULL(value,0));
            if(t===1){
                t=0;
            }else if(t===0){
                t=1;
            }
            setFFDeleted(t);
        }
    }


    const [RowID, setRowID] = useState(0);
    const [No, setNo] = useState('');
    const [Description, setDescription] = useState('');
    const [CurrencyCode, setCurrencyCode] = useState('');
    const [CurrencyFactor, setCurrencyFactor] = useState(0);
    const [SourceCode, setSourceCode] = useState('');
    const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    const [PostingDate, setPostingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [DocumentDate, setDocumentDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [UserID, setUserID] = useState('');
    const [LoginID, setLoginID] = useState('');
    const [Status, setStatus] = useState(0);
    const [ExternalDocumentNo, setExternalDocumentNo] = useState('');
    const [NoSeries, setNoSeries] = useState('');
    const [SeriesCode, setSeriesCode] = useState('');
    const [RowIDSeries, setRowIDSeries] = useState(0);


    // const [JournalTemplateName,setJournalTemplateName]=useState('');
    // const [JournalBatchName,setJournalBatchName]=useState('');
    // const [DocumentNo,setDocumentNo]=useState('');
    // const [DocumentType,setDocumentType]=useState(0);    
    // const [AppliestoDocType,setAppliestoDocType]=useState(0);
    // const [AppliestoDocNo,setAppliestoDocNo]=useState('');
    // const [DueDate,setDueDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [PmtDiscountDate,setPmtDiscountDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [PaymentDiscountPer,setPaymentDiscountPer]=useState(0);
    // const [JobNo,setJobNo]=useState('');
    // const [PaymentTermsCode,setPaymentTermsCode]=useState('');
    // const [ReasonCode,setReasonCode]=useState('');
    // const [DepartmentCode,setDepartmentCode]=useState('');
    // const [WorkShopCode,setWorkShopCode]=useState('');
    // const [TeamCode,setTeamCode]=useState('');
    // const [WorkingSteps,setWorkingSteps]=useState(0);
    // const [SystemDate,setSystemDate]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [NoSeries,setNoSeries]=useState('');
    // const [PostingNoSeries,setPostingNoSeries]=useState('');






    const OpenInfoDetail = (item, type) => {
        ResetValueColumn();
        setItemSelect(item);
        setItemLineSelect(null);
        setTabview(type);
    }

    const [listNoSeriesLine, setListNoSeriesLine] = useState([]);
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListCurrency, setListCurrency] = useState([]);
    const tb ="Gen_ Journal Header";
    const [colI,setColI]=useState([]);
    useEffect(() => {
        (async () => {
            await GetListDef(1);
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
            h = await AccessData.GetListCurrency(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListCurrency(l);
            }
            OSc = "";
            h = await AccessData.GetListNoSeriesLine(idsql, pwsql,",l.[Series Code] [SeriesCode] ","GenJournal", OSc);
            if (h) {
                let l = h.value[0];
                setListNoSeriesLine(l);
            }
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            let strI = "[No_],[Posting Date],[Description],[Currency Code],[Currency Factor],[Source Code],[Responsibility Center],[Document Date],[External Document No_],[User ID],[No_ Series],[Posting No_ Series],[Login ID]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, tb, strI);
            setColI(I);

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
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                           <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
                        ) : (null)}
                        
                        {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin' onClick={() => { OpenInfoDetail(itemSelect, "d"); }}>
                                <BsInfo size={20} color='#fff' />
                            </div>
                        ) : (null)}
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
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={false}
                            indexCol={true}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Số chứng từ','Nội dung','Ngày ghi sổ','Ngày chứng từ','Chứng từ ngoại','Tiền tệ','Tỷ giá','Chi nhánh','TTPP','User','Trạng thái'],
                                Column: ['No','Description','PostingDate','DocumentDate','ExternalDocumentNo','CurrencyCode','CurrencyFactor','SourceCode','ResponsibilityCenter','UserID','eStatus'],
                                ColumnType: ['','','d','d','','','n|2','','','',''],
                                ColumnClass: ['','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt2','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100']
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
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && itemSelect && parseInt(itemSelect.RowID) > 0 ? (
                                        <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}} />
                                    ) : (null)}
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && itemSelect && parseInt(itemSelect.RowID) > 0 ? (
                                        <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}} />
                                    ) : (null)}
                                </div>
                                {itemSelect ? (
                                    <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                        {/* {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Chỉnh sửa"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "hover:bg-yellow-100", titlestyle: "text-yellow-600 font-medium" }} />
                                        ) : (<></>)}
                                        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"  Xóa  "} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "hover:bg-red-200", titlestyle: "text-red-500 font-medium" }} />
                                        ) : (<></>)} */}
                                        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {itemSelect && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Duyệt"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {itemSelect && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(itemSelect.Status) === 2) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Ghi sổ"} HandleButtonClick={GenJournalPosting} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                    </div>
                                ) : (<></>)}
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + itemSelect.No + "] "} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-1 border border-t-0 border-blue-200">
                                            <RowInput valueinput={itemSelect.Description} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, type: 8, kind: 'textarea', id: 'RowI8', mode: '',
                                                title: 'Nội dung', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full'
                                            }} />
                                            <RowInput valueinput={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, type: 6, kind: 'lable', id: 'RowI6', mode: '',
                                                title: 'Ngày ghi sổ', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full'
                                            }} />
                                            <RowInput valueinput={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, type: 22, kind: 'lable', id: 'RowI22', mode: '',
                                                title: 'Ngày chứng từ', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full'
                                            }} />
                                            <RowInput valueinput={itemSelect.ExternalDocumentNo} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, type: 23, kind: 'lable', id: 'RowI23', mode: '',
                                                title: 'Số CT ngoại', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full'
                                            }} />
                                            <RowInput valueinput={itemSelect.CurrencyCode} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, type: 9, kind: 'lable', id: 'RowI9', mode: '',
                                                title: 'Mã tiền tệ', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full'
                                            }} />
                                            <RowInput valueinput={AccessData.FormatCurrency(itemSelect.CurrencyFactor, 2, ",")} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, type: 10, kind: 'lable', id: 'RowI10', mode: '',
                                                title: 'Tỷ giá', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'text-[13px] block mb-1 md:mb-0 pr-1 border-[#d6d6d6] border-b pl-1 min-h-8 content-end w-full text-right'
                                            }} />
                                            <RowInput valueinput={itemSelect.SourceCode} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, type: 11, kind: 'lable', id: 'RowI11', mode: '',
                                                title: 'Chi nhánh', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full'
                                            }} />
                                            <RowInput valueinput={itemSelect.ResponsibilityCenter} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, type: 12, kind: 'lable', id: 'RowI12', mode: '',
                                                title: 'TTPP', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full'
                                            }} />
                                            <RowInput valueinput={itemSelect.UserID} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, type: 28, kind: 'lable', id: 'RowI28', mode: '',
                                                title: 'User', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full'
                                            }} />
                                            {itemSelect ?
                                                <RowInput valueinput={itemSelect.eStatus} List={null} type={0} params={{
                                                    readOnly: false, allowClear: false, showSearch: true, type: 21, kind: "lable", id: "Rlb02", mode: "",
                                                    title: "Trạng thái", bgstyle1: "div3 ", bgstyle2: "divtitle1 pl-1", titlestyle: "", bgstyle3: "divinputstyle1 px-1",
                                                    inputstyle: `text-[13px] mb-1 md:mb-0 font-medium block px-2 py-1 w-auto rounded-sm border-[#d6d6d6] border-b ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                        (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ? "BoxSt2" : ((parseInt(itemSelect.Status) === 3 ? "BoxSt3" :
                                                            ((parseInt(itemSelect.Status) === 4 ? "BoxSt4" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (parseInt(itemSelect.Status) < 2 ? "" : ("BoxSt2")))))))))))}`
                                                }} /> : <></>}
                                            <>
                                                {/* <RowInput valueinput={itemSelect.RowID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 1, kind: 'lable', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.No} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 2, kind: 'lable', id: 'RowI2', mode: '', title: 'No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.JournalTemplateName} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 3, kind: 'lable', id: 'RowI3', mode: '', title: 'Journal Template Name', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.JournalBatchName} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 4, kind: 'lable', id: 'RowI4', mode: '', title: 'Journal Batch Name', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.DocumentNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 5, kind: 'lable', id: 'RowI5', mode: '', title: 'Document No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.DocumentType} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 7, kind: 'lable', id: 'RowI7', mode: '', title: 'Document Type', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.AppliestoDocType} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 13, kind: 'lable', id: 'RowI13', mode: '', title: 'Applies-to Doc_ Type', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.AppliestoDocNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 14, kind: 'lable', id: 'RowI14', mode: '', title: 'Applies-to Doc_ No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.DueDate} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 15, kind: 'lable', id: 'RowI15', mode: '', title: 'Due Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.PmtDiscountDate} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', title: 'Pmt_ Discount Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.PaymentDiscountPer} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 17, kind: 'lable', id: 'RowI17', mode: '', title: 'Payment Discount %', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.JobNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 18, kind: 'lable', id: 'RowI18', mode: '', title: 'Job No_', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.PaymentTermsCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 19, kind: 'lable', id: 'RowI19', mode: '', title: 'Payment Terms Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.ReasonCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 20, kind: 'lable', id: 'RowI20', mode: '', title: 'Reason Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.DepartmentCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 24, kind: 'lable', id: 'RowI24', mode: '', title: 'Department Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.WorkShopCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 25, kind: 'lable', id: 'RowI25', mode: '', title: 'WorkShop Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.TeamCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 26, kind: 'lable', id: 'RowI26', mode: '', title: 'Team Code', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.WorkingSteps} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 27, kind: 'lable', id: 'RowI27', mode: '', title: 'Working Steps', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.SystemDate} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 29, kind: 'lable', id: 'RowI29', mode: '', title: 'System Date', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.NoSeries} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 30, kind: 'lable', id: 'RowI30', mode: '', title: 'No_ Series', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.PostingNoSeries} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 31, kind: 'lable', id: 'RowI31', mode: '', title: 'Posting No_ Series', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.LoginID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 32, kind: 'lable', id: 'RowI32', mode: '', title: 'Login ID', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} /> */}
                                            </>
                                        </div>
                                    }
                                />
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Chi tiết chứng từ"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <TRDGenJournalLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} ClickRowLine={ClickRowLine} />
                                        </div>
                                    } />
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemLineSelect ? (
                                <TabContent type={0} title={"Mã phân tích"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <JournalLineDimension type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemLineSelect} />
                                        </div>
                                    } />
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
                <Loading />
            ) : (null)}
        </div>
    );
}

