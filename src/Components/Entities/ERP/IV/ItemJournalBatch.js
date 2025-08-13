import {useEffect, useState} from 'react';
import {BsSearch} from "react-icons/bs";
// import {FaPlus} from "react-icons/fa6";
// import {MdOutlineCheckBox} from "react-icons/md";
import {RiEdit2Line} from "react-icons/ri";
import {TfiFilter} from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
//import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';
export default function ItemJournalBatch(props) {
    const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userID] = useState(props.data.tb[0].UserID);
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
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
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
    const [Tabview] = useState('g');
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const OpenModal = (type,title,content,typeW,item) =>{
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        if(type===1){
            ResetValueColumn();
        }
        else if(type===2 || type===22){
            if(item){
                let jtn = AccessData.IsDBNULL(item.JournalTemplateName, '');
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setName(AccessData.IsDBNULL(item.Name, ''));
                setJournalTemplateName(jtn);
                setName(AccessData.IsDBNULL(item.Name, ''));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                setNoSeries(AccessData.IsDBNULL(item.NoSeries, ''));
                setPostingNoSeries(AccessData.IsDBNULL(item.PostingNoSeries, ''));
                setJournalType(AccessData.IsDBNULL(item.JournalType, 0));
                setDocumentType(AccessData.IsDBNULL(item.DocumentType, 0));
                setLocationCode(AccessData.IsDBNULL(item.LocationCode, ''));
                //setSourceNo(AccessData.IsDBNULL(item.SourceNo, ''));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setUserID(AccessData.IsDBNULL(item.UserID, ''));
                //setBlock(AccessData.IsDBNULL(item.Block, 0));
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                // setWIPLocationCode(AccessData.IsDBNULL(item.WIPLocationCode,''));
                // setReasonCode(AccessData.IsDBNULL(item.ReasonCode,''));
                // setZone(AccessData.IsDBNULL(item.Zone,''));

                if(ListTemplate && ListTemplate.length >0){
                    let ndt = ListTemplate.filter((item)=>{
                        return AccessData.IsDBNULL(item.item.Code, '') === jtn;
                    });
                    if(ndt && ndt.length >0){
                        setTemplateDescription(AccessData.IsDBNULL(ndt[0].item.Description,""));
                    }
                }
               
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
        }else if(typeModal===1 || typeModal===2){
            let bgro = "";
            if(typeModal===2 || typeModal===22){bgro = "bg-gray-100 text-gray-500";}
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
                            <RowInput valueinput={DocumentType} List={ListDocumentType} type={0} params={{
                                readOnly: typeModal === 2 || typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'select', id: 'RowI9', mode: '', showSearch: true,
                                title: 'Loại', require: "(*)", bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={JournalTemplateName} List={null} type={0} params={{
                                readOnly: typeModal === 2 || typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'input', id: 'RowI1', mode: '',
                                title: 'Mẫu', require: "(*)", bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: `border rounded-md ${bgro}`, inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={TemplateDescription} List={null} type={0} params={{
                                readOnly: typeModal === 2 || typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'input', id: 'RowI2', mode: '',
                                title: 'Tên mẫu', require: "(*)", bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: `border rounded-md ${bgro}`, inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Name} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'input', id: 'RowI2', mode: '',
                                title: 'Mã', require: "(*)", bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: `border rounded-md`, inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Description} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, kind: 'input', id: 'RowI3', mode: '',
                                title: 'Diễn giải', require: "(*)", bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={LocationCode} List={listLocation} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: true, type: 10, kind: 'selectwitem', id: 'RowI10', mode: '', showSearch: true,
                                title: 'Mã kho', require: "(*)", bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        {/* <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={ResponsibilityCenter} List={ListRespon} type={0} params={{ readOnly: true, allowClear: true, type: 12, kind: 'select', id: 'RowI12', mode: '',showSearch:true,
                                title: 'Trung tâm PP',require:"(*)", bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={SourceCode} List={ListSourceCode} type={0} params={{ readOnly: true, allowClear: true, type: 4, kind: 'select', id: 'RowI4', mode: '',showSearch:true,
                                title: 'Chi nhánh',require:"(*)", bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={PostingNoSeries} List={ListNoSeriesLine} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: true, type: 7, kind: 'selectwitem', id: 'RowI7', mode: '', showSearch: true,
                                title: 'Chứng từ', require: "(*)", bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        {/* <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={NoSeries} List={null} type={0} params={{ readOnly: true, allowClear: true, type: 6, kind: 'input', id: 'RowI6', mode: '', 
                                title: 'Series',require:"(*)", bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: `border rounded-md ${bgro}`, inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={UserID} List={ListUserSetup} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: true, type: 13, kind: 'select', id: 'RowI13', mode: '', showSearch: true,
                                title: 'Người sử dụng', bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <>
                            {/* <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={JournalType} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'int', id: 'RowI8', mode: '', 
                                title: 'Journal Type', bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={SourceNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'input', id: 'RowI11', mode: '', 
                                title: 'Source No', bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                        <RowInput valueinput={Block} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'int', id: 'RowI14', mode: '', 
                            title: 'Block', bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ReasonCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, kind: 'input', id: 'RowI5', mode: '', title: 'Reason Code', bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Zone} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'input', id: 'RowI15', mode: '', title: 'Zone', bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WIPLocationCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'input', id: 'RowI16', mode: '', title: 'WIP Location Code', bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'int', id: 'RowI17', mode: '', title: 'RowID', bgstyle1: 'flex max-[600px]:flex-row max-[600px]:flex-wrap md:items-end mb-2 w-full', bgstyle2: 'w-1/4 px-1 max-[600px]:w-full', titlestyle: '', bgstyle3: 'w-3/4 px-1 max-[600px]:w-full', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}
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
        else if(typeModal===104){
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
                        <RowInput valueinput={ffSourceCode} List={ListSourceCode} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 903, kind: "select", id: "FFRowInput03", mode: "",
                            title: "Chi nhánh", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffRespon} List={ListRespon} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 904, kind: "select", id: "FFRowInput04", mode: "",
                            title: "TTPP", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffPLocation} List={listLocation} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 905, kind: "select", id: "FFRowInput05", mode: "",
                            title: "Kho", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffPTemplate} List={ListTemplate} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 906, kind: "select", id: "FFRowInput09", mode: "",
                            title: "Mẫu nhật ký", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffDocumentType} List={ListDocumentType} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 901, kind: "select", id: "FFRowInput06", mode: "",
                                title: "Loại", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffBlocked} List={listBlocked} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 902, kind: "select", id: "FFRowInput07", mode: "",
                                title: "Đã khóa", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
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
    const [listBlocked] = useState([{value:'',label:"Tất cả"},{value:"0",label:"Không khóa"},{value:'1',label:"Đã khóa"}]);    
    const [ffBlocked, setFFBlocked] = useState('');
    const [ffDocumentType, setFFDocumentType] = useState('');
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
        setRowID(0);
        setName('');
        setJournalTemplateName('');
        setDescription('');
        setSourceCode('');
        setNoSeries('');
        setPostingNoSeries('');
        setJournalType('');
        setDocumentType('');
        setLocationCode('');
        //setSourceNo('');
        setResponsibilityCenter('');
        setUserID('');
        //setBlock(0);
        setTemplateDescription('');
        // setZone('');
        // setWIPLocationCode('');
        //setReasonCode('');

        setItemSelect([]);
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        let strSQL = "";
        if (ffSourceCode.toString() !== "") { strSQL += AccessData.CheckRangeLike(" AND ", "a.[Source Code]", ffSourceCode.toString(), 0); }
        if (ffRespon.toString() !== "") { strSQL += AccessData.CheckRangeLike(" AND ", "a.[Responsibility Center]", ffRespon.toString(), 0); }
        if (ffPLocation.toString() !== "") { strSQL += AccessData.CheckRangeLike(" AND ", "a.[Location Code]", ffPLocation.toString(), 0); }
        if(ffDocumentType !== ""){strSQL += " AND a.[Document Type]= " + ffDocumentType;}
        if(ffBlocked !== ""){strSQL += " AND a.[Block]= " + ffBlocked;}
        if(ffPTemplate.toString() !== ""){strSQL += " AND a.[Journal Template Name]= N'" + ffPTemplate.toString() + "'";}

        let strSQL2 = `SELECT a.[Journal Template Name] JournalTemplateName,d.[Description] [DocumentTypeName],a.[Name] Name,a.[Description] Description,a.[Source Code] SourceCode,a.[Reason Code] ReasonCode,a.[No_ Series] NoSeries,a.[Posting No_ Series] PostingNoSeries,a.[Journal Type] JournalType,a.[Document Type] DocumentType,a.[Location Code] LocationCode,a.[Source No] SourceNo,a.[Responsibility Center] ResponsibilityCenter,a.[UserID] UserID,a.[Block] Block,a.[Zone] Zone,a.[WIP Location Code] WIPLocationCode,a.[RowID] RowID
        FROM [Item Journal Batch] a LEFT JOIN [DataIntLookup] d ON a.[Document Type]=d.[Code] AND d.[YourReference] = 'itype' AND d.[Type]=17 
        WHERE 1=1 ${strSQL}
        ORDER BY a.[Journal Template Name],a.[Name],a.[RowID];
        `;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL2);      
        if(h){
            let list = h.value[0]; 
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

    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let jna = AccessData.IsDBNULL(JournalTemplateName,"").toUpperCase().toString().trim();
        let na  = AccessData.IsDBNULL(Name,"").toUpperCase().toString().trim();
        let TD  = AccessData.IsDBNULL(TemplateDescription,"");
        let de  = AccessData.IsDBNULL(Description,"");
        let sc  = AccessData.IsDBNULL(SourceCode,"");
        let ns  = AccessData.IsDBNULL(NoSeries,"");
        let ps  = AccessData.IsDBNULL(PostingNoSeries,"");
        let lc  = AccessData.IsDBNULL(LocationCode,"");
        let rp  = AccessData.IsDBNULL(ResponsibilityCenter,"");
        let exTemplate = 0;


        if(jna === ''){
            check = 1;
            error += 'Bạn chưa nhập giá trị mẫu.\r\n';
        } else {
            let ndt = ListTemplate.filter((item)=>{
                return AccessData.IsDBNULL(item.value,"") === jna;
            });
            //console.log("ndt",ndt);
            if(ndt && ndt.length > 0){
                exTemplate=1;
            }
        }   
        if(na === ''){
            check = 1;
            error += 'Bạn chưa nhập mã nhật ký.\r\n';
        } else {
            let ndt = listDef.filter((item)=>{
                return AccessData.IsDBNULL(item.Name,"") === na;
            });
            if(ndt && ndt.length > 0){
                check = 1;
                error += 'Mã nhật ký '+na+' đã tồn tại.\r\n';
            }
        }
        if(TD === ''){
            check = 1;
            error += 'Bạn chưa nhập tên mẫu.\r\n';
        }
        if(TD.length > 150 ){
            check = 1;
            error += 'Bạn đã nhập tên mẫu vượt 150 ký tự cho phép.\r\n';
        }
        if(de === ''){
            check = 1;
            error += 'Bạn chưa nhập diễn giải.\r\n';
        }
        if(de.length > 150 ){
            check = 1;
            error += 'Bạn đã nhập diễn giải vượt 150 ký tự cho phép.\r\n';
        }
        if(sc === ''){
            check = 1;
            error += 'Bạn chưa chọn chi nhánh.\r\n';
        }
        if(rp === ''){
            check = 1;
            error += 'Bạn chưa chọn trung tâm pp.\r\n';
        }
        if(lc === ''){
            check = 1;
            error += 'Bạn chưa chọn mã kho.\r\n';
        }
        if(ns === ''){
            check = 1;
            error += 'Bạn chưa chọn số series.\r\n';
        }
        if(ps === ''){
            check = 1;
            error += 'Bạn chưa chọn chứng từ.\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sqlE = "";
            let sql = colI.value[0];
            sql = sql.replaceAll('_0Journal Template Name0_', jna);
            sql = sql.replaceAll('_0Name0_', na);
            sql = sql.replaceAll('_0Description0_', de);
            sql = sql.replaceAll('_0Source Code0_', sc);
            sql = sql.replaceAll('_0No_ Series0_', ns);
            sql = sql.replaceAll('_0Posting No_ Series0_',ps);
            sql = sql.replaceAll('_0Journal Type0_', AccessData.IsDBNULL(JournalType, 0));
            sql = sql.replaceAll('_0Document Type0_', AccessData.IsDBNULL(DocumentType, 0));
            sql = sql.replaceAll('_0Location Code0_', lc);            
            sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(ResponsibilityCenter, ''));
            sql = sql.replaceAll('_0UserID0_', AccessData.IsDBNULL(UserID, ''));
            // sql = sql.replaceAll('_0Block0_', AccessData.IsDBNULL(Block, 0));
            // sql = sql.replaceAll('_0Zone0_', AccessData.IsDBNULL(Zone, ''));
            // sql = sql.replaceAll('_0WIP Location Code0_', AccessData.IsDBNULL(WIPLocationCode, ''));
            // sql = sql.replaceAll('_0RowID0_', AccessData.IsDBNULL(RowID, 0));            
            // sql = sql.replaceAll('_0Reason Code0_', AccessData.IsDBNULL(ReasonCode, ''));
            //sql = sql.replaceAll('_0Source No0_', AccessData.IsDBNULL(SourceNo, ''));

            if(exTemplate===0){
                sqlE = colH.value[0];
                sqlE = sqlE.replaceAll('_0Name0_',jna);
                sqlE = sqlE.replaceAll('_0Description0_',TemplateDescription);
                sqlE = sqlE.replaceAll('_0Type0_',AccessData.IsDBNULL(DocumentType, 0));
            }
            if(sqlE!==""){
                sql = sqlE +";"+sql+";";
            }else{
                sql = sql+";";
            }
            //console.log(sql);
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã thêm mới "+ na+" thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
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
        //let jna = AccessData.IsDBNULL(itemSelect.JournalTemplateName,"").toUpperCase().toString().trim();
        let na  = AccessData.IsDBNULL(Name,"").toUpperCase().toString().trim();
        let de  = AccessData.IsDBNULL(Description,"");
        let sc  = AccessData.IsDBNULL(SourceCode,"");
        let ns  = AccessData.IsDBNULL(NoSeries,"");
        let ps  = AccessData.IsDBNULL(PostingNoSeries,"");
        let lc  = AccessData.IsDBNULL(LocationCode,"");
        let rp  = AccessData.IsDBNULL(ResponsibilityCenter,"");
        let rid  = AccessData.IsDBNULL(RowID,0);      
        if(na === ''){
            check = 1;
            error += 'Bạn chưa nhập mã nhật ký.\r\n';
        } else {
            let ndt = listDef.filter((item)=>{
                return AccessData.IsDBNULL(item.Name,"") === na && item.RowID!==rid;
            });
            if(ndt && ndt.length > 0){
                check = 1;
                error += 'Mã nhật ký '+na+' đã tồn tại.\r\n';
            }
        }        
        if(de === ''){
            check = 1;
            error += 'Bạn chưa nhập diễn giải.\r\n';
        }
        if(de.length > 150 ){
            check = 1;
            error += 'Bạn đã nhập diễn giải vượt 150 ký tự cho phép.\r\n';
        }
        if(sc === ''){
            check = 1;
            error += 'Bạn chưa chọn chi nhánh.\r\n';
        }
        if(rp === ''){
            check = 1;
            error += 'Bạn chưa chọn trung tâm pp.\r\n';
        }
        if(lc === ''){
            check = 1;
            error += 'Bạn chưa chọn mã kho.\r\n';
        }
        if(ns === ''){
            check = 1;
            error += 'Bạn chưa chọn số series.\r\n';
        }
        if(ps === ''){
            check = 1;
            error += 'Bạn chưa chọn chứng từ.\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{   
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Item Journal Batch",
                "[Name]=N'" + AccessData.IsDBNULL(Name, '') + "'" +
                ",[Description]=N'" + AccessData.IsDBNULL(Description, '') + "'" +
                ",[Source Code]=N'" + AccessData.IsDBNULL(SourceCode, '') + "'" +
                ",[Journal Type]="+AccessData.IsDBNULL(JournalType,0)+
                ",[Document Type]="+AccessData.IsDBNULL(DocumentType,0)+
                ",[No_ Series]=N'" + AccessData.IsDBNULL(NoSeries, '') + "'" +
                ",[Posting No_ Series]=N'" + AccessData.IsDBNULL(PostingNoSeries, '') + "'" +
                ",[Location Code]=N'" + AccessData.IsDBNULL(LocationCode, '') + "'" +
                ",[Responsibility Center]=N'" + AccessData.IsDBNULL(ResponsibilityCenter, '') + "'" +
                ",[UserID]=N'" + AccessData.IsDBNULL(UserID, '') + "'"
                ," [RowID]=" +rid);              
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+na+" thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
                await ReloadDataSelected(rid);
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
        let na  = AccessData.IsDBNULL(itemSelect.Name,"");
        let de  = AccessData.IsDBNULL(itemSelect.Description,"");
        let rid = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1 || na === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần xóa!!!\r\n';
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Item Journal Batch"," [RowID]=" +rid);
            //console.log(sql);
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã xóa "+na +" "+de+" thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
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
    }
    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới dữ liệu","",'',null);
    }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa dữ liệu #"+AccessData.IsDBNULL(itemSelect.Name,"") +" "+AccessData.IsDBNULL(itemSelect.Description,""), "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.Name, '') + " - " + AccessData.IsDBNULL(itemSelect.Description, ''), 'w', null);
    }

    const ReloadDataSelected = async (rid) => {
        setLoading(true);
        setItemSelect(null);

        let strSQL = `SELECT a.[Journal Template Name] JournalTemplateName,d.[Description] [DocumentTypeName],a.[Name] Name,a.[Description] Description,a.[Source Code] SourceCode,a.[Reason Code] ReasonCode,a.[No_ Series] NoSeries,a.[Posting No_ Series] PostingNoSeries,a.[Journal Type] JournalType,a.[Document Type] DocumentType,a.[Location Code] LocationCode,a.[Source No] SourceNo,a.[Responsibility Center] ResponsibilityCenter,a.[UserID] UserID,a.[Block] Block,a.[Zone] Zone,a.[WIP Location Code] WIPLocationCode,a.[RowID] RowID 
            FROM [Item Journal Batch] a LEFT JOIN [DataIntLookup] d ON a.[Document Type]=d.[Code] AND d.[YourReference] = 'itype' AND d.[Type]=17
             WHERE 1=1 AND a.[RowID] = ${rid};
        `;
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
    const HandlerRowInputChange = (value,type,item) => {
        if (parseInt(type) === 901) {
            setFFDocumentType(AccessData.IsDBNULL(value,""));
        }
        if (parseInt(type) === 902) {
            setFFBlocked(value);
        }
        if (parseInt(type) === 903) {
            setFFSourceCode(value);
        }
        if (parseInt(type) === 904) {
            setFFRespon(value);
        }
        if (parseInt(type) === 905) {
            setFFPLocation(value);
        }
        if (parseInt(type) === 906) {
            //console.log(value);
            setFFPTemplate(value);
        }
        else if (parseInt(type) === 1) { 
            let v = AccessData.ReturnFileNameNotSpecialChar(AccessData.IsDBNULL(value, ''));
            setJournalTemplateName(v); 
        }
        else if (parseInt(type) === 2) { 
            let n = AccessData.ReturnFileNameNotSpecialChar(AccessData.IsDBNULL(value, '')).toString().toUpperCase().trim();
            if(listDef && listDef.length>0){
                let l = listDef.filter((item)=>{
                    if(typeModal===1){
                        return item.Name === n;
                    }else if(typeModal===2){
                        return item.Name === n && item.RowID !== RowID;
                    }
                });
                if(l && l.length >0){                  
                    //setName(""); 
                    OpenNotic(0,"Warning","Mã " + n +" đã tồn tại vui lòng nhập mã khác.\r\n","w",null);
                }else{                        
                    setName(n); 
                }
            } 
        }
        else if (parseInt(type) === 3) { setDescription(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 20) { setTemplateDescription(AccessData.IsDBNULL(value, '')); }
        //else if (parseInt(type) === 4) { setSourceCode(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 6) { 
        //     let sn =AccessData.IsDBNULL(value, '');
        //     setNoSeries(sn);
        //     setPostingNoSeries("");
        //     let ndt = ListNoSeriesLine.filter((item)=>{
        //         return AccessData.IsDBNULL(item.item.SeriesCode,"") === sn;
        //     });
        //     if(ndt){
        //         setListNoSeriesLine(ndt);
        //     }
        // }
        else if (parseInt(type) === 7) { 
            setPostingNoSeries(AccessData.IsDBNULL(value, '')); 
            if(item){
                setNoSeries(AccessData.IsDBNULL(item.item.SeriesCode, ''));
            }else{
                setNoSeries("");
            }
        }
        else if (parseInt(type) === 9) { 
            let v = AccessData.IsDBNULL(value, 0);
            setDocumentType(v);
            setJournalType(v);
            // setNoSeries("");
            // setPostingNoSeries("");
            // setLocationCode("");
            // setResponsibilityCenter("");
            // setSourceCode("");
            if(ListTemplate && ListTemplate.length >0){
                for(let i=0;i<ListTemplate.length;i++){
                    let l = ListTemplate[i].item;
                    if(l){
                        if(AccessData.IsDBNULL(l.Type,0)===v){
                            setJournalTemplateName(AccessData.IsDBNULL(l.Code,""));
                            setTemplateDescription(AccessData.IsDBNULL(l.Description,""));
                            break;
                        }
                    }
                }
            }

            // let ndt = ListNoSeriesLine.filter((item)=>{
            //     return AccessData.IsDBNULL(item.item.SeriesCode,"") === JournalTemplateName && AccessData.IsDBNULL(item.item.SourceCode,"")===SourceCode 
            //     && AccessData.IsDBNULL(item.item.ResponsibilityCenter,"")===ResponsibilityCenter && AccessData.IsDBNULL(item.item.LocationCode,"") ===LocationCode;
            // });
            // if(ndt && ndt.length >0){
            //     setNoSeries(AccessData.IsDBNULL(ndt[0].item.SeriesCode, ''));
            //     setPostingNoSeries(AccessData.IsDBNULL(ndt[0].value, ''));
            // }else{                    
            //     setNoSeries("");
            //     setPostingNoSeries("");
            // }
        }
        else if (parseInt(type) === 10) { 
            if(item){
                let t = item;
                let sc = AccessData.IsDBNULL(t.item.SourceCode, '');
                let rp = AccessData.IsDBNULL(t.item.ResponsibilityCenter, '');
                let lc = AccessData.IsDBNULL(value, '');
                setLocationCode(lc); 
                setResponsibilityCenter(sc);
                setSourceCode(rp);
                // let ndt = ListNoSeriesLine.filter((item)=>{
                //     return AccessData.IsDBNULL(item.item.SeriesCode,"") === JournalTemplateName && AccessData.IsDBNULL(item.item.SourceCode,"")===sc 
                //     && AccessData.IsDBNULL(item.item.ResponsibilityCenter,"")===rp && AccessData.IsDBNULL(item.item.LocationCode,"") ===lc;
                // });
                // if(ndt && ndt.length >0){
                //     setNoSeries(AccessData.IsDBNULL(ndt[0].item.SeriesCode, ''));
                //     setPostingNoSeries(AccessData.IsDBNULL(ndt[0].value, ''));
                // }else{                    
                //     setNoSeries("");
                //     setPostingNoSeries("");
                // }
            }
        }
        // else if (parseInt(type) === 12) { setResponsibilityCenter(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 13) { setUserID(AccessData.IsDBNULL(value, '')); }
        //else if (parseInt(type) === 14) { setBlock(AccessData.IsDBNULL(value, 0)); }

        // else if (parseInt(type) === 5) { setReasonCode(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 15) { setZone(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 16) { setWIPLocationCode(AccessData.IsDBNULL(value, '')); }
        // else if (parseInt(type) === 17) { setRowID(AccessData.IsDBNULL(value, 0)); }
        //else if (parseInt(type) === 8) { setJournalType(AccessData.IsDBNULL(value, 0)); }
        // else if (parseInt(type) === 11) { setSourceNo(AccessData.IsDBNULL(value, '')); }




    }
  
    //const [DataStatus, setDataStatus] = useState([]);
    const [ListDocumentType, setListDocumentType] = useState([]);
    const GetListDataInt = async () => {
        setLoading(true);
        let strSQL = `SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] 
                FROM [DataIntLookup] d 
                WHERE d.[YourReference] = N'itype'
                ORDER BY d.[YourReference],d.[Type],convert(int,d.[Code]),d.[RowID];`;
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);     
        if(h){
            let list = h.value[0];   
            if(list){
                let newdt = list.map((item) => ({
                    label:item.Code + ". "+ item.Description,
                    value: parseInt(item.Code),
                    item: item
                }));
                setListDocumentType(newdt);               
            }            
        }
        setLoading(false);        
    }

    const [ListTemplate, setListTemplate] = useState([]);
    const GetListDataTemplate = async () => {
        setLoading(true);
        let strSQL = `SELECT [Name] [Code],[Description],[Type] FROM [Item Journal Template]
            GROUP BY [Name],[Description],[Type]
            ORDER BY [Name],[Description],[Type];`;
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);     
        if(h){
            let list = h.value[0];   
            if(list){
                let newdt = list.map((item) => ({
                    label: item.Description + " "+ item.Code, 
                    value: item.Code,
                    item: item
                }));
                setListTemplate(newdt);               
            }            
        }  
        setLoading(false);      
    }

    const [ffSourceCode, setFFSourceCode] = useState('');
    const [ffRespon, setFFRespon] = useState('');
    const [ffPLocation, setFFPLocation] = useState('');
    const [ffPTemplate, setFFPTemplate] = useState('');
    
    const [JournalTemplateName, setJournalTemplateName] = useState('');
    const [TemplateDescription, setTemplateDescription] = useState('');
    const [Name, setName] = useState('');
    const [Description, setDescription] = useState('');
    const [SourceCode, setSourceCode] = useState('');
    const [NoSeries, setNoSeries] = useState('');
    const [PostingNoSeries, setPostingNoSeries] = useState('');
    const [JournalType, setJournalType] = useState(0);
    const [DocumentType, setDocumentType] = useState(0);
    const [LocationCode, setLocationCode] = useState('');
    //const [SourceNo, setSourceNo] = useState('');
    const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    const [UserID, setUserID] = useState('');
    //const [Block, setBlock] = useState(0);
    const [RowID, setRowID] = useState(0);

    //const [ReasonCode, setReasonCode] = useState('');
    //const [WIPLocationCode, setWIPLocationCode] = useState('');
    //const [Zone, setZone] = useState('');



    const GetListNoSeriesLine = async () => {
        setLoading(true);
        let strSQL = `SELECT a.[Series Code] SeriesCode,a.[Code] Code,a.[RowID],a.[Source Code] SourceCode,a.[Description],a.[Responsibility Center] ResponsibilityCenter,a.[Location Code] LocationCode
        FROM [No_ Series Line] a
        ORDER BY a.[Series Code],a.[Code];
        `;
        //,a.[Starting No_] StartingNo,a.[Ending No_] EndingNo,a.[Warning No_] WarningNo,a.[Increment-by No_] IncrementbyNo,a.[Last No_ Used] LastNoUsed,a.[Proposal No_] ProposalNo,a.[Open],a.[Last Date Used] LastDateUsed,a.[Ext_ Last No_ Used] ExtLastNoUsed,a.[Ext_ Starting No_] ExtStartingNo,a.[Ext_ Increment-by No_] ExtIncrementbyNo,a.[Default Customer] DefaultCustomer,a.[UserID],a.[From Date] FromDate,a.[To Date] ToDate,a.[Type],a.[AllowEdit],a.[Bank Account] BankAccount,a.[Category Code] CategoryCode,a.[Diameter],a.[Height],a.[Length],a.[Sub Group Code] SubGroupCode,a.[Surface],a.[Width]
        //n.[Description] SeriesName,//LEFT JOIN [No_ Series] n ON a.[Series Code]=n.[Code]
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);     
        if(h){
            let list = h.value[0];   
            if(list){
                let newdt = list.map((item) => ({
                    label:AccessData.IsDBNULL(item.Description,"") + " "+ item.Code,
                    value: item.Code,
                    item: item
                }));
                setListNoSeriesLine(newdt); 
                // newdt = list.map(e => e.SeriesCode)
                //     .map((e, i, final) => final.indexOf(e) === i && i)
                //     .filter(e => list[e]).map(e => list[e])
                //     .map((item) => ({
                //         label:AccessData.IsDBNULL(item.SeriesName,"") + " "+ item.SeriesCode,
                //         value: item.SeriesCode,
                //         item: item
                //     }));
                //setListNoSeries(newdt); 
            }            
        } 
        setLoading(false);       
    }

    const [ListNoSeriesLine, setListNoSeriesLine] = useState([]);
    //const [ListNoSeries, setListNoSeries] = useState([]);
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [listLocation, setListLocation] = useState([]);    
    const [ListUserSetup, setListUserSetup] = useState([]);
    // const [listLocationF, setListLocationF] = useState([]);
    const [colH,setColH]=useState([]);
    const [colI,setColI]=useState([]);
    useEffect(() => {   
        (async () => {
            await GetListDef(1);
            await GetListDataInt();
            await GetListDataTemplate();
            await GetListNoSeriesLine();
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            let strI = "[Journal Template Name],[Name],[Description],[Source Code],[No_ Series],[Posting No_ Series],[Journal Type],[Document Type],[Location Code],[Source No],[Responsibility Center],[UserID]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Item Journal Batch", strI);
            setColI(I);
            strI = "[Name],[Description],[Type]";
            I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Item Journal Template", strI);
            setColH(I);
            let OSc = "";
            let h = await AccessData.GetListSourceCode(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListSourceCode(l);
            }
            OSc = "";
            h =await AccessData.GetListResponsibilityCenter(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListRespon(l);
            }
            OSc = "";
            h =await AccessData.GetListLocation(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListLocation(l);
            }
            OSc = "";
            h =await AccessData.GetListUserSetup(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListUserSetup(l);
            }
        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <Button type={5} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                       <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Chỉnh sửa dữ liệu"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "bg-yellow-500 hover:bg-yellow-300", wh: "" }}
                                icon={<RiEdit2Line size={18} color='#fff' />} />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Xóa dữ liệu"} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "bg-red-700 hover:bg-red-600", wh: "" }}
                                icon={<IoIosTrash size={18} color='#fff' />} />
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
                                Title: ['Mẫu nhật ký','Mã nhật ký','Diễn giải','Loại nhật ký','Chi nhánh','TTPP','Kho','Số series','Số chứng từ','UserID','Khóa'],
                                Column: ['JournalTemplateName','Name','Description','DocumentTypeName','SourceCode','ResponsibilityCenter','LocationCode','NoSeries','PostingNoSeries','UserID','Blocked'],
                                ColumnType: ['','','','','','','','','','','checkbox|1'],
                                ColumnClass: ['','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Blocked'],
                                Logic: ['='],
                                ValueLogic: [1],
                                Style: ['trDeleted']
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

