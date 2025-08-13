import {useEffect, useState} from 'react';
// import * as Icons from "react-icons/bs";
// import * as IconsFa from "react-icons/fa6";
// import * as IconsMd from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
// import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import { AiOutlineClear } from "react-icons/ai";
import AccessData from '../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
//import Loading2 from '../Assets/Loading2.gif';
import { Select } from "antd";
import Pagination from '../Views/Pagination/Pagination';
import HeaderPage from '../Views/Menu/HeaderPage';
import RowInput from '../Views/RowInput/RowInput';
import { Loading } from '../Common';
import InputSearchList from '../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../Common/TableAutomatic';
import { MdBlockFlipped, MdOutlineCheckBox, MdOutlineCheckBoxOutlineBlank, MdOutlineClose } from 'react-icons/md';
import { BsArrowClockwise, BsDiagram3Fill, BsSearch } from 'react-icons/bs';
import { FaCheck, FaPlus } from 'react-icons/fa6';
import { TfiFilter } from 'react-icons/tfi';
import { RiEdit2Line } from 'react-icons/ri';
export default function UserSetup(props) {
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const codemenu = props.codemenu; 
    const scrname = props.scrname;       
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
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
    //const [employeeName] = useState(props.data.tb[0].empName);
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
    const OpenTabview = (v,t,item) =>{
        CloseModal();
        CloseNotic();
        setTabview(v);
        if(parseInt(t)===1){            
            (async () => {
                await GetListSystemGrand(1);
            })();
        }
    }
    const OpenModal = (type,title,content,typeW,item) =>{
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        if (type === 1) {
            setrUserID("");
            setName("");
            setEmployeeNo("");
            setSourceCode("");
            setSourceCodeManager("");
            setResponsibilityCenter("");
            setResponsibilityCenterManager("");
            setLocation("");
            setLocationCode("");
            setBanks("");
            setActive(0);
            setStatus(0);
            setMasterTable9("");
            setMasterTable8("");
            setMasterTable7("0");
            setrAdminstrator(0);
            setAllowPostingFrom(moment(new Date()).format('yyyy-MM-DD'));
            setAllowPostingTo(moment(new Date()).format('yyyy-MM-DD'));
            setCustomerNo('');
            setRowID(0);
            setItemSelect([]);
            (async () => {
                await getListBank();
                await getListSrcCode();
                await getListEmp();
                await getListRespon("");
                await getListLocation("","");
                await getListCustomer();
            })();
        } else if (type === 2 || type === 22) {
            let item = itemSelect;
            if (item) {
                setrUserID(AccessData.IsDBNULL(item.UserID, ""));
                setName(AccessData.IsDBNULL(item.Name, ""));
                setEmployeeNo(AccessData.IsDBNULL(item.EmployeeNo, ""));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, "").toString().split('|'));
                setSourceCodeManager(AccessData.IsDBNULL(item.SourceCodeManager, "").toString().split('|'));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, "").toString().split('|'));
                setLocationCode(AccessData.IsDBNULL(item.LocationCode, "").toString().split('|'));
                setResponsibilityCenterManager(AccessData.IsDBNULL(item.ResponsibilityCenterManager, "").toString().split('|'));
                setLocation(AccessData.IsDBNULL(item.Location, "").toString().split('|'));
                setBanks(AccessData.IsDBNULL(item.Banks, "").toString().split('|'));
                setMasterTable7(AccessData.IsDBNULL(item.MasterTable7, ""));
                setMasterTable8(item.MasterTable8);
                setMasterTable9("");
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                setrAdminstrator(AccessData.IsDBNULL(item.Adminstrator, 0));
                setActive(AccessData.IsDBNULL(item.Active, 0));
                setAllowPostingFrom(moment(item.AllowPostingFrom).format('yyyy-MM-DD'));
                setAllowPostingTo(moment(item.AllowPostingTo).format('yyyy-MM-DD'));
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setCustomerNo(AccessData.IsDBNULL(item.CustomerNo, "").toString().split('|'));
                (async () => {
                    await getListBank();
                    await getListSrcCode();
                    await getListEmp();
                    await getListRespon("");
                    await getListLocation("","");
                    await getListCustomer();
                })();
            }
        } else if (type === 3) {
            (async () => {
                await getListGrand();                
            })();
        }
    }
    const CloseModal = () =>{
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
        setListGrand([]);
        setListGrandF([]);
        setTextSearchGrand("");
    }
    const ReturnModal = () =>{
        if(typeModal===0){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal0 ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
        } else if(typeModal===1 || typeModal===2 || typeModal === 22){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        <RowInput valueinput={rUserID} List={null} type={0} params={{readOnly: false, allowClear: true, type: 8, kind: 'input', mode: '',
                            title: 'User ID',require:"(*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={EmployeeNo} List={listEmp} type={0} params={{readOnly: false,showSearch:true, allowClear: true, type: 9, kind: 'selectwitem', mode: '',
                            title: 'Mã nhân viên',require:"(*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Name} List={null} type={0} params={{readOnly: false, allowClear: true, type: 10, kind: 'input', mode: '',
                            title: 'Họ tên',require:"(*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={AllowPostingFrom} List={null} type={0} params={{readOnly: false, allowClear: true, type: 11, kind: 'date', mode: '',
                            title: 'Ghi sổ từ ngày', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} /> 
                        <RowInput valueinput={AllowPostingTo} List={null} type={0} params={{readOnly: false, allowClear: true, type: 12, kind: 'date', mode: '',
                            title: 'Ghi sổ đến ngày', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />   
                        <RowInput valueinput={SourceCode} List={listSrcCode} type={0} params={{
                            readOnly: false, allowClear: true,showSearch:true, type: 1, kind: 'select', id: 'P3', mode: 'multiple',
                            title: 'Chi nhánh', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ResponsibilityCenter} List={listRespon} type={0} params={{
                            readOnly: false, allowClear: true, type: 2,showSearch:true, kind: 'select', id: 'P4', mode: 'multiple',
                            title: 'TTPP', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={LocationCode} List={listLocation} type={0} params={{
                            readOnly: false, allowClear: true, type: 3,showSearch:true, kind: 'select', id: 'P5', mode: 'multiple',
                            title: 'Kho', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={SourceCodeManager} List={listSrcCode} type={0} params={{
                            readOnly: false, allowClear: true, type: 4, kind: 'select',showSearch:true, id: 'P6', mode: 'multiple',
                            title: 'Chi nhánh QL', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ResponsibilityCenterManager} List={listRespon} type={0} params={{
                            readOnly: false, allowClear: true, type: 5, kind: 'select',showSearch:true, id: 'P7', mode: 'multiple',
                            title: 'TTPP QL', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Location} List={listLocation} type={0} params={{
                            readOnly: false, allowClear: true, type: 6, kind: 'select',showSearch:true, id: 'P9', mode: 'multiple',
                            title: 'Kho QL', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={Banks} List={listBank} type={0} params={{
                            readOnly: false, allowClear: true, type: 7, kind: 'select',showSearch:true, id: 'P8', mode: 'multiple',
                            title: 'Ngân quỹ:', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'w-3/4 px-0 max-[450px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <div className="div2">
                            <div className="divtitle2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">isCustomer:</label>
                            </div>
                            <div className="divinputstyle2 border-[#d6d6d6] border rounded-md py-1">
                                {parseInt(rAdminstrator) !== 104 ? (
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { setrAdminstrator(104); }} />
                                ) : (
                                    <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { setrAdminstrator(0); }} />
                                )}
                            </div>
                        </div>
                        {parseInt(rAdminstrator) === 104 ? (
                            <div className="div2">
                                <div className="divtitle2">
                                    <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Khách hàng:</label>
                                </div>
                                <div className="w-3/4  max-[450px]:w-full">
                                    <div className="relative mt-auto">
                                        <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={CustomerNo} onChange={(value) => { setCustomerNo(value); }} >
                                            {listCustomer.map(({ label, value }) => (
                                                <Select.Option value={value} key={value}>{label}</Select.Option>
                                            ))}
                                        </Select >
                                    </div>
                                </div>
                            </div>
                        ) : (null)}
                        <div className="div2">
                            <div className="divtitle2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">isAdministrator:</label>
                            </div>
                            <div className="divinputstyle2 border-[#d6d6d6] border rounded-md py-1">
                                {parseInt(rAdminstrator) === 1 ? (
                                    <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { setrAdminstrator(0); }} />
                                ) : (
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { setrAdminstrator(1); }} />
                                )}
                            </div>
                        </div>
                        <div className="div2">
                            <div className="divtitle2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Default Ticket:</label>
                            </div>
                            <div className="divinputstyle2 border-[#d6d6d6] border rounded-md py-1">
                                {MasterTable7 === "1" ? (
                                    <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { setMasterTable7("0"); }} />
                                ) : (
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { setMasterTable7("1"); }} />
                                )}
                            </div>
                        </div>
                        <div className="div2">
                            <div className="divtitle2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Active:</label>
                            </div>
                            <div className="divinputstyle2 border-[#d6d6d6] border rounded-md py-1">
                                {parseInt(Active) === 1 ? (
                                    <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { setActive(0); }} />
                                ) : (
                                    parseInt(Active) === 104 ? (
                                        <MdBlockFlipped size={20} color='#ff0000' className="cursor-pointer" title='Click to active' onClick={() => { setActive(0); }} />
                                    ) : (
                                        <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { setActive(1); }} />
                                    )
                                )}
                            </div>
                        </div>
                        <div className="div2">
                            <div className="divtitle2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Mật khẩu:</label>
                            </div>
                            <div className="w-3/4 px-0 max-[450px]:w-full">
                                <input className="inputnoborder border-[#d6d6d6] border rounded-md focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="password" placeholder='' value={MasterTable9}
                                    onChange={(e) => { setMasterTable9(e.target.value) }} />
                            </div>
                        </div>

                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && rUserID.toString().length > 0 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                          
                        {parseInt(RowID) > 0 && rUserID.toString().length > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}                       
                        {/* <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal();ResetValueColumn(); }}>
                            Hủy bỏ
                        </button> */}
                    </div>
                </div>
            );
        } else if(typeModal===104){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => {Delete()},500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
                            No
                        </button>
                    </div>
                </div>
            );
        } else if(typeModal===3){//Grand
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 items-center justify-center max-w-[calc(100vw-300px)] md:w-screen flex-wrap pr-2">
                        <div className="flex flex-wrap max-h-10 items-center px-1 mb-1 w-full">
                            <div className='flex'>
                                <div className='divSearchH2 w-60 h-7'>
                                    <input type="text" id="txtsearchGrand" value={textSearchGrand} onChange={(e) => { searchListGrand(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0 bg-transparent" placeholder="Search here..." />
                                </div>
                                <div className='flex items-center w-60 h-7'>
                                    <div className="flex items-center px-1 py-1 cursor-pointer" onClick={debounce(() => { ActionClearCheckListGrand() },500)}>
                                        <AiOutlineClear size={16} color='#ff0d00' />
                                        <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px] text-[#ff0d00] underline underline-offset-1">
                                            Clear
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center justify-center px-1 mb-4 w-full">
                            <div className="max-h-[calc(100vh-200px)] w-full overflow-auto border-b border-l border-r border-[#e2e2e2]">
                                <table className="table-auto w-full">
                                    <thead className="sticky top-0">
                                        <tr>
                                            <th className='w-9 max-w-9'></th>
                                            <th className='w-24 max-w-24'>Code</th>
                                            <th className='w-64 max-w-64'>Name</th>                                            
                                            <th className='w-14 max-w-14'>Parent</th>                                            
                                            <th className='`w-14 max-w-28'>ParentMenu</th>                                            
                                            <th className='w-14 max-w-14'>All</th>
                                            <th className='w-14 max-w-14'>Read</th>
                                            <th className='w-14 max-w-14'>Add</th>
                                            <th className='w-14 max-w-14'>Edit</th>
                                            <th className='w-14 max-w-14'>Delete</th>
                                            <th className='w-14 max-w-14'>Check</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {listGrandF.map((item, i) => {
                                            let all = 0;
                                            let add = 0;
                                            let ed = 0;
                                            let re = 0;
                                            let de = 0;
                                            let ch = 0;
                                            all = parseInt(item.All);
                                            add = parseInt(item.Add);
                                            ed = parseInt(item.Edit);
                                            re = parseInt(item.Read);
                                            de = parseInt(item.Delete);
                                            ch = parseInt(item.Check);
                                            let colorcb = "#07008a";
                                            let cs = "";
                                            let csp = "";
                                            let lenpar = "";
                                            if (item.Parent > 0) { csp = "trparentmenu"; } else { csp = ""; } 
                                            if (item.ParentMenu.length > 0 && item.ParentMenu.length < 4) { lenpar = "tdchilmenu3"; } else if (item.ParentMenu.length > 4) { lenpar = "tdchilmenu4"; }
                                            if(ch === 1){cs = "trSelectGreen";}
                                            if(ch===2){
                                                cs = "trSelectExisted";
                                                return (
                                                    <tr key={item.RowID} className={`${cs +" "+ csp}`}>
                                                        <td className={`w-9 max-w-9 ${lenpar}`}>{i + 1}</td>
                                                        <td className={`w-24 max-w-24 ${lenpar}`}>{item.Code}</td>
                                                        <td className={`w-64 max-w-64 ${lenpar}`} >{item.Name}</td>                                                    
                                                        <td className={`${lenpar}`}>{parseInt(item.Parent)===1?(<MdOutlineCheckBox className="m-auto" size={18} color='#07008a'/>):(null)}</td>                                                    
                                                        <td className={`w-14 max-w-28 ${lenpar}`}>{item.ParentMenu}</td>
                                                        <td className='w-14 max-w-14'>{all !== 0 ? (<MdOutlineCheckBox className="m-auto" size={18} color={colorcb} />) : (<MdOutlineCheckBoxOutlineBlank  className="m-auto" size={18} color={colorcb}/>)}</td>
                                                        <td className='w-14 max-w-14'>{add !== 0 ? (<MdOutlineCheckBox className="m-auto" size={18} color={colorcb} />) : (<MdOutlineCheckBoxOutlineBlank  className="m-auto" size={18} color={colorcb}/>)}</td>
                                                        <td className='w-14 max-w-14'>{ed !== 0 ? (<MdOutlineCheckBox className="m-auto" size={18} color={colorcb} />) : (<MdOutlineCheckBoxOutlineBlank  className="m-auto" size={18} color={colorcb}/>)}</td>
                                                        <td className='w-14 max-w-14'>{re !== 0 ? (<MdOutlineCheckBox className="m-auto" size={18} color={colorcb} />) : (<MdOutlineCheckBoxOutlineBlank  className="m-auto" size={18} color={colorcb}/>)}</td>
                                                        <td className='w-14 max-w-14'>{de !== 0 ? (<MdOutlineCheckBox className="m-auto" size={18} color={colorcb} />) : (<MdOutlineCheckBoxOutlineBlank  className="m-auto" size={18} color={colorcb}/>)}</td>
                                                        <td className='w-14 max-w-14'>{"Added"}</td>
                                                    </tr>
                                                );
                                            }else{
                                                return (
                                                    <tr key={item.RowID} className={`${cs +" "+ csp}`}>
                                                        <td className={`w-9 max-w-9 ${lenpar}`}>{i + 1}</td>
                                                        <td className={`w-24 max-w-24 ${lenpar}`}>{item.Code}</td>
                                                        <td className={`w-64 max-w-64 ${lenpar}`} >{item.Name}</td>                                                    
                                                        <td className={`${lenpar}`}>{parseInt(item.Parent)===1?(<MdOutlineCheckBox className="m-auto" size={18} color='#07008a'/>):(null)}</td>                                                    
                                                        <td className={`w-14 max-w-28 ${lenpar}`}>{item.ParentMenu}</td>
                                                        <td className='w-14 max-w-14' onClick={() => {ActionCheckListGrand(item,"All",all)}}>{all !== 0 ? (<MdOutlineCheckBox className="m-auto" size={18} color={colorcb} />) : (<MdOutlineCheckBoxOutlineBlank  className="m-auto" size={18} color={colorcb}/>)}</td>
                                                        <td className='w-14 max-w-14' onClick={() => {ActionCheckListGrand(item,"Add",add)}}>{add !== 0 ? (<MdOutlineCheckBox className="m-auto" size={18} color={colorcb} />) : (<MdOutlineCheckBoxOutlineBlank  className="m-auto" size={18} color={colorcb}/>)}</td>
                                                        <td className='w-14 max-w-14' onClick={() => {ActionCheckListGrand(item,"Edit",ed)}}>{ed !== 0 ? (<MdOutlineCheckBox className="m-auto" size={18} color={colorcb} />) : (<MdOutlineCheckBoxOutlineBlank  className="m-auto" size={18} color={colorcb}/>)}</td>
                                                        <td className='w-14 max-w-14' onClick={() => {ActionCheckListGrand(item,"Read",re)}}>{re !== 0 ? (<MdOutlineCheckBox className="m-auto" size={18} color={colorcb} />) : (<MdOutlineCheckBoxOutlineBlank  className="m-auto" size={18} color={colorcb}/>)}</td>
                                                        <td className='w-14 max-w-14' onClick={() => {ActionCheckListGrand(item,"Delete",de)}}>{de !== 0 ? (<MdOutlineCheckBox className="m-auto" size={18} color={colorcb} />) : (<MdOutlineCheckBoxOutlineBlank  className="m-auto" size={18} color={colorcb}/>)}</td>
                                                        <td className='w-14 max-w-14'>{ch !== 0 ? (<FaCheck className="m-auto" size={14} color={colorcb} />) : (null)}</td>
                                                    </tr>
                                                );
                                            }                                            
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>  
                    </div>
                    <div className="footerModal">
                        {parseInt(itemSelect.RowID) > 0 && itemSelect.UserID.toString().length > 0 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { ActionInsertListGrand(); }, 500)}>
                                Xác nhận
                            </button>
                        ) : (null)}                          
                        {/* {parseInt(RowID) > 0 && rUserID.toString().length > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}                        */}
                        <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); }}>
                            Hủy bỏ
                        </button>
                    </div>
                </div>
            );
        } else if(typeModal===204){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();}}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => {ActionDeletRowGrand()},500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {CloseModal();}}>
                            No
                        </button>
                    </div>
                </div>
            );
        } 
        
        
        
        else if(typeModal===500){//Form filter
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        {/* <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                                    Full Name:
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="text" value="Jane Doe"/>
                            </div>
                        </div>
                        <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]" >
                                    Full Name:
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="text" value="Jane Doe"/>
                            </div>
                        </div> */}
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
        else if(typeModal===501){//Form filter 2
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        {/* <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                                    Full Name:
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="text" value="Jane Doe"/>
                            </div>
                        </div>
                        <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]" >
                                    Full Name:
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="text" value="Jane Doe"/>
                            </div>
                        </div> */}
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);GetListSystemGrand(1);}}>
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
                        <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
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
    //const [InsertTable, setInsertTable] = useState([]);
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
        setrUserID("");
        setName("");
        setEmployeeNo("");
        setSourceCode("");
        setSourceCodeManager("");
        setResponsibilityCenter("");
        setResponsibilityCenterManager("");
        setLocation("");
        setLocationCode("");
        setBanks("");
        setActive(0);
        setStatus(0);
        setMasterTable9("");
        setMasterTable8("");
        setMasterTable7("0");
        setrAdminstrator(0);
        setAllowPostingFrom(moment(new Date()).format('yyyy-MM-DD'));
        setAllowPostingTo(moment(new Date()).format('yyyy-MM-DD'));
        setCustomerNo('');
        setRowID(0);
        setItemSelect([]);
        (async () => {
            await getListBank();
            await getListSrcCode();
            await getListEmp();
            await getListRespon("");
            await getListLocation("","");
            await getListCustomer();
        })();
        setItemSelect([]);
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT * FROM [ViewUserSetup] ORDER BY [Status],[Active],[UserID],[Name],[RowID];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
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
            if(tr > list.length){tr=list.length;}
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
    const [rUserID, setrUserID] = useState("");
    const [Name, setName] = useState("");
    const [EmployeeNo, setEmployeeNo] = useState("");
    const [SourceCode, setSourceCode] = useState("");
    const [ResponsibilityCenter, setResponsibilityCenter] = useState("");
    const [Location, setLocation] = useState("");
    const [Banks, setBanks] = useState("");
    const [Active, setActive] = useState(0);
    const [Status, setStatus] = useState(0);
    const [MasterTable7, setMasterTable7] = useState("0");
    const [MasterTable8, setMasterTable8] = useState("");
    const [MasterTable9, setMasterTable9] = useState("123");
    const [LocationCode, setLocationCode] = useState("");
    const [ResponsibilityCenterManager, setResponsibilityCenterManager] = useState("");
    const [SourceCodeManager, setSourceCodeManager] = useState("");
    const [rAdminstrator, setrAdminstrator] = useState(0);
    const [AllowPostingFrom, setAllowPostingFrom] = useState(moment(new Date()).format('DD/MM/yyyy'));
    const [AllowPostingTo, setAllowPostingTo] = useState(moment(new Date()).format('DD/MM/yyyy'));
    const [CustomerNo, setCustomerNo] = useState("");
    const [RowID, setRowID] = useState(0);
    const AddNewRow = async () => { 
        setLoading(true);       
        let Codestr = rUserID.toString().trim().toUpperCase();
        let check = 0;
        let error = "";
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (!CodePattern.test(Codestr)) {
            check = 1;
            error += "User ID chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }        
        else if (Codestr.length < 1) {
            check = 1;
            error += "Mã " + Codestr + " không đúng!!!. ";
        } else {
            const CheckData = listDef.filter((item) => {
                const itemData = item.UserID ;
                const textData = Codestr;
                return itemData===textData;
            });
            if (CheckData.length > 0) {
                check = 1;
                error += "Mã " + Codestr + "  đã tồn tại!!!. ";
            }
        }
        if (EmployeeNo.length < 1) {
            check = 1;
            error += "Nhân viên không được rỗng!!!. ";
        }
        if (Name.length < 1) {
            check = 1;
            error += "Tên không được rỗng!!!. ";
        }  
        if (AccessData.CheckValidString(rUserID + EmployeeNo + Name) === false) {
            check = 1;
            error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!. ";
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `INSERT INTO [User Setup]([User ID],[Name],[Employee No_],[Email],[Allow Posting From],[Allow Posting To],[Register Time],[Module],
            [Feature],[Source Code],[Responsibility Center],[Location Code],[Cell Phone],[IMEI],[Active],[Interval],[Status],[MasterTable1],
            [MasterTable2],[MasterTable3],[MasterTable4],[MasterTable5],[MasterTable6],[MasterTable7],[MasterTable8],[MasterTable9],[GroupTable1],
            [GroupTable2],[GroupTable3],[GroupTable4],[GroupTable5],[GroupTable6],[GroupTable7],[GroupTable8],[GroupTable9],[LocationCode],[Location],
            [Responsibility Center Manager],[Source Code Manager],[Department Code],[Allow FA Posting From],[Allow FA Posting To],[Purchase Resp_ Ctr_ Filter],
            [Sales Resp_ Ctr_ Filter],[Service Resp_ Ctr_ Filter],[MasterTable10],[GroupTable10],[MasterTable11],[GroupTable11],[Area],[Adminstrator],[Last Date Modified],
            [Last User Modified]) VALUES(N'${Codestr}',N'${Name}',N'${EmployeeNo}',N'','${AllowPostingFrom}','${AllowPostingTo}',
            0,'','',N'${SourceCode.toString().replace(/,/g, "|")}',N'${ResponsibilityCenter.toString().replace(/,/g, "|")}',N'${LocationCode.toString().replace(/,/g, "|")}','','',${parseInt(Active)},0,0,N'${Banks.toString().replace(/,/g, "|")}','','','','','',N'${MasterTable7}',N'${MasterTable8}',N'${AccessData.FormatStringMD5(MasterTable9)}',
            '','','','','','','','','','',N'${Location .toString().replace(/,/g, "|")}',N'${ResponsibilityCenterManager.toString().replace(/,/g, "|")}',N'${SourceCodeManager.toString().replace(/,/g, "|")}','',null,null,'','','',N'${CustomerNo}','','','','',${rAdminstrator},GETDATE(),N'${userID}');`;
            
           let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã thêm mới "+Codestr.toString() +" - "+Name.toString()+" thành công!!!", 's', null);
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
        let Codestr = rUserID.toString().trim().toUpperCase();
        if (parseInt(Status) > 0) {
            check = 1;
            error += "Mã " + Codestr + " đã khóa không thể chỉnh sửa. ";
        }
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (!CodePattern.test(Codestr)) {
            check = 1;
            error += "User ID chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }        
        else if (Codestr.length < 1) {
            check = 1;
            error += "Mã " + Codestr + " không đúng!!!. ";
        } else {
            const CheckData = listDef.filter((item) => {
                return item.UserID === Codestr && parseInt(item.RowID) !== parseInt(RowID);
            });
            if (CheckData.length > 0) {
                check = 1;
                error += "Mã " + Codestr + "  đã tồn tại!!!. ";
            }
        }
        if (EmployeeNo.length < 1) {
            check = 1;
            error += "Nhân viên không được rỗng!!!. ";
        }
        if (Name.length < 1) {
            check = 1;
            error += "Tên không được rỗng!!!. ";
        }  
        if (AccessData.CheckValidString(rUserID + EmployeeNo + Name) === false) {
            check = 1;
            error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!. ";
        }    
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSQL = `UPDATE [User Setup] set [User ID]=N'${Codestr}',[Name]=N'${Name}',[Employee No_]=N'${EmployeeNo}',[Allow Posting From]='${AllowPostingFrom}', 
                [Allow Posting To]='${AllowPostingTo}',[Source Code]=N'${SourceCode.toString().replace(/,/g, "|")}',[Responsibility Center]=N'${ResponsibilityCenter.toString().replace(/,/g, "|")}',[Location Code]=N'${LocationCode.toString().replace(/,/g, "|")}', 
                [MasterTable1]=N'${Banks.toString().replace(/,/g, "|")}',[Active]=${Active},[MasterTable8]=N'${MasterTable8}',[MasterTable7]=N'${MasterTable7}',[Service Resp_ Ctr_ Filter]=N'${CustomerNo}', 
                ${AccessData.IsDBNULL(MasterTable9, "") !== "" && MasterTable9.length > 0 ? `[MasterTable9]=N'${AccessData.FormatStringMD5(MasterTable9)}',`:``}
                [Location]=N'${Location}',[Responsibility Center Manager]=N'${ResponsibilityCenterManager.toString().replace(/,/g, "|")}',[Source Code Manager]=N'${SourceCodeManager.toString().replace(/,/g, "|")}', 
                [Adminstrator]=${rAdminstrator},[Last User Modified]=N'${userID}',[Last Date Modified]=GETDATE() 
                WHERE [RowID] = ${RowID};`;             
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSQL);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+Codestr +" - "+Name.toString()+" thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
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
        if(!itemSelect){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần xóa!!! ';
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `UPDATE [User Setup] set [Active] = 104,[Status]= 104 WHERE [RowID] =${AccessData.IsDBNULL(itemSelect.RowID,0)};`;
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã xóa "+AccessData.IsDBNULL(itemSelect.UserID,'') +" - "+AccessData.IsDBNULL(itemSelect.Name,'')+" thành công!!!", 's', null);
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
    const [listEmp, setListEmp] = useState([]);
    const getListEmp = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[No_] [No],e.[Name],e.[E-Mail] [EMail],e.[Address] [Address],e.[Birth Date] [BirthDate],d.[Description] [genname] FROM [Employee] e 
                LEFT JOIN [DataIntLookup] d ON e.[Sex] = d.[Code]
                WHERE d.[YourReference] = N'gen' AND e.[Blocked] = 0 
                ORDER BY e.[No_];`;   
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    text: item.Name,
                    label: item.No + " " + item.Name,
                    value: item.No,
                    item:item
                }));
                setListEmp(ListData);
            }
        }
        setLoading(false);
    }
    const [listSrcCode, setListSrcCode] = useState([]);
    const getListSrcCode = async () => {
        setLoading(true);
        let strSQL = `SELECT s.[RowID],s.[Code],s.[Description],s.[Short Name] [ShortName],s.[Address],s.[Phone No_] [PhoneNo]--,d.[Description] [TypeName]
            FROM [Source Code] s --LEFT JOIN [DataIntLookup] d ON s.[Type] = d.[Code] WHERE d.[Type] =1 AND d.[YourReference] = 'sc'
            ORDER BY s.[Code];`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code
                }));
                setListSrcCode(ListData);
            }
        }
        setLoading(false);
    }
    const [listRespon, setListRespon] = useState([]);
    const getListRespon = async (sc) => {
        setLoading(true);
        let strSQL =`SELECT r.[RowID],r.[Code],r.[Name],r.[Address] [Address],r.[Phone No_] [PhoneNo],r.[Source Code] [SourceCode]  FROM [Responsibility Center] r
        WHERE 1=1 ${sc.toString().length > 0?`${AccessData.CheckRangeLike(" AND ", "r.[Source Code]", sc, 0)}`:``}
        ORDER BY r.[Code];`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code,
                    sourcecode: item.SourceCode
                }));
                setListRespon(ListData);
            }
        }
        setLoading(false);
    }
    const [listLocation, setListLocation] = useState([]);
    const getListLocation = async (sc,rp) => {
        setLoading(true);
        let strSQL = `SELECT r.[RowID],r.[Code],r.[Name],r.[Address] [Address],r.[Source Code] [SourceCode],r.[Responsibility Center] [ResponsibilityCenter]  FROM [Location] r
        WHERE 1=1
        ${sc.toString().length > 0?`${AccessData.CheckRangeLike(" AND ", "r.[Source Code]", sc, 0)}`:``}
        ${rp.toString().length > 0?`${AccessData.CheckRangeLike(" AND ", "r.[Responsibility Center]", rp, 0)}`:``}
        ORDER BY r.[Code];
        `;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code,                    
                    sourcecode: item.SourceCode,
                    respon: item.ResponsibilityCenter
                }));
                setListLocation(ListData);
            }
        }
        setLoading(false);
    }
    const [listBank, setListBank] = useState([]);
    const getListBank = async () => {
        setLoading(true);
        let strSQL = `SELECT r.[RowID],r.[No_] [Code],r.[Name],r.[Search Name] [SearchName],r.[Address] [Address],r.[Source Code] [SourceCode],r.[Responsibility Center] [ResponsibilityCenter] FROM [Bank Account] r 
        WHERE 1=1 ORDER BY r.[No_];`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code
                }));
                setListBank(ListData);
            }
        }
        setLoading(false);
    }
    const [listCustomer, setListCustomer] = useState([]);
    const getListCustomer = async () => {
        setLoading(true);
        let strSQL = `SELECT v.[RowID],v.[No_] [Code],v.[Name],v.[Search Name] [SearchName],v.[Address],v.[Reminder Terms Code] [ReminderTermsCode]
        FROM [Customer] v WITH (NOLOCK) WHERE 1=1 AND v.[No_] != '' ORDER BY v.[No_];`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.SearchName+ " " + item.Name,
                    value: item.Code
                }));
                setListCustomer(ListData);
            }
        }
        setLoading(false);
    }
    // const CaseEmployee = (v) =>{
    //     setEmployeeNo(v);
    //     if(v.toString().length >0){
    //         const Data = listEmp.filter((item) => {
    //             return item.value === v.toString();
    //         });
    //         if(Data.length >0){
    //             setName(Data[0].text);
    //         }
    //         else{
    //             setName("");
    //         }
    //     }
    //     else{
    //         setName("");
    //     }
    // }
    const [listSystemGrand, setListSystemGrand] = useState([]);
    const [listSystemGrandFilter, setListSystemGrandFilter] = useState([]);
    const [PageSGF, setPageSGF] = useState(1);    
    const [frRecordSG, setFrRecordSG] = useState(0);
    const [toRecordSG, setToRecordSG] = useState(0);
    const [ListRecordSG, setListRecordSG] = useState(0);
    const [textSearchSG, setTextSearchSG] = useState('');
    const [itemSelectSG, setItemSelectSG] = useState([]); 
    const GetListSystemGrand = async (p) =>{
        setLoading(true);
        let strSQL = `SELECT * FROM [ViewMenuGrand] WHERE 1=1 AND [UserID]=N'${AccessData.IsDBNULL(itemSelect.UserID,'')}' ORDER BY [Code],[Sort],[Name];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            let fp = 0;
            if (p <= 1) { fp = 0;setPageSGF(1); } else { fp = p - 1;setPageSGF(p);}            
            let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
            setListSystemGrand(list);
            setListSystemGrandFilter(list2);
            setListRecordSG(list.length);            
            setFrRecordSG(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * p);
            if(tr > list.length){tr=list.length;}
            setToRecordSG(tr);
        }
        setLoading(false);        
    }
    const NextPreviousListSystemGrand = (p) =>{
        setLoading(true); 
        let fp = p - 1;
        if(PageRecord * p > listSystemGrand.length){
            fp = Math.ceil((listSystemGrand.length/PageRecord))-1;
            p=listSystemGrand.length/PageRecord;
        }        
        if(fp<0){
            fp = 0;
            p = 1;
        }
        setPageF(p);
        let list2 = listSystemGrand.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
        setListSystemGrandFilter(list2);
        setFrRecordSG(parseInt((fp * PageRecord) + 1));
        let tr = parseInt(PageRecord * p);
        if (tr > listSystemGrand.length) { tr = listSystemGrand.length; }
        setToRecordSG(tr);    
        setLoading(false); 
    }
    const searchListSystemGrand = (text) => {
        setTextSearchSG(text);  
        let fp = PageSGF -1; 
        if (text) {
            const newData = listSystemGrand.filter((item) => {
                let te = ';';
                Object.keys(item).map(x => {
                    te += item[x] + ";";
                });    
                te = te.toString().toLowerCase();
                const textData = text.replaceAll('%','.*').toLowerCase();                
                let regex = new RegExp(textData);
                return regex.test(te)===true;
            });
            setListSystemGrandFilter(newData);
            setListRecordSG(newData.length);                     
            setFrRecordSG(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * PageSGF);
            if(tr > newData.length){tr=newData.length;}
            setToRecordSG(tr);
        }else{
            setListSystemGrandFilter(listDef);
            setListRecordSG(listDef.length);            
            setFrRecordSG(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * PageSGF);
            if(tr > listSystemGrand.length){tr=listSystemGrand.length;}
            setToRecordSG(tr);
        }
    }
    const [listGrand, setListGrand] = useState([]);
    const [listGrandF, setListGrandF] = useState([]);
    const [textSearchGrand, setTextSearchGrand] = useState('');
    const getListGrand = async () => {
        setLoading(true);
        setTextSearchGrand("");
        let strSQL = `SELECT RowID,Code,Name,Hide,Parent,ParentMenu,Link,Icon,Sort,[All],[Read],[Add],[Edit],[Delete],[Check] FROM(
                    SELECT RowID,Code,Name,Hide,Parent,ParentMenu,Link,Icon,Sort,0 as [All],0 [Read],0 [Add],0 [Edit],0 [Delete],0 [Check] 
                    FROM [SystemMenu] a WITH(NOLOCK) 
                    WHERE a.[Hide] = 0 AND a.[Code] NOT IN (SELECT [Code] FROM [SystemMenuGrand] WHERE [UserID] = N'${AccessData.IsDBNULL(itemSelect.UserID,'')}')
                    UNION ALL SELECT a.RowID,a.Code,a.Name,a.Hide,a.Parent,a.ParentMenu,a.Link,a.Icon,a.Sort,b.[All],b.[Read],b.[Add],b.[Edit],b.[Delete],2 [Check] 
                    FROM [SystemMenu] a WITH(NOLOCK) JOIN [SystemMenuGrand] b WITH(NOLOCK) ON a.[Code]=b.[Code]
                    WHERE a.[Hide] = 0 AND b.[UserID] = N'${AccessData.IsDBNULL(itemSelect.UserID,'')}' 
                    ) a ORDER BY [Code],[Sort],[Name];`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                setListGrand(p);
                setListGrandF(p);
            }
        }
        setLoading(false);
    }
    const searchListGrand = (text) => {
        setTextSearchGrand(text);  
        //let fp = PageF -1; 
        if (text) {
            const newData = listGrand.filter((item) => {
                let te = ';';
                Object.keys(item).map(x => {
                    te += item[x] + ";";
                });    
                te = te.toString().toLowerCase();
                const textData = text.replaceAll('%','.*').toLowerCase();                
                let regex = new RegExp(textData);
                return regex.test(te)===true;
            });
            setListGrandF(newData);
        }else{
            setListGrandF(listGrand);
        }
    }
    const ActionCheckListGrand = (item,column,value) => {
        if(listGrand && item){ 
            let v = 0;
            if(parseInt(value)===0){v=1;}else{v=0;}      
            let c = 0;
            let newList = ([]);
            if(column==="All"){
                if(parseInt(item.Add)===0 && parseInt(item.Read)===0 && parseInt(item.Edit)===0 && parseInt(item.Delete)===0 && v===0){c=0;}else{c=1;}
                if(v===1){
                    newList = listGrand.map((obj, i) => (obj.RowID === item.RowID  ? { ...obj, All: v, Add: 1, Read: 1, Edit: 1, Delete: 1, Check:c } : obj)); 
                } else if(v===0){
                    newList = listGrand.map((obj, i) => (obj.RowID === item.RowID  ? { ...obj, All: v, Check:c } : obj)); 
                }               
            }
            if(column==="Add"){      
                if(parseInt(item.All)===0 && parseInt(item.Read)===0 && parseInt(item.Edit)===0 && parseInt(item.Delete)===0 && v===0){c=0;}else{c=1;}  
                let _all=1;
                if(v===0){
                    _all=0;
                }   
                newList = listGrand.map((obj, i) => (obj.RowID === item.RowID ? { ...obj, Add: v, All: _all, Check:c }: obj));                
            }
            if(column==="Read"){  
                if(parseInt(item.All)===0 && parseInt(item.Add)===0 && parseInt(item.Edit)===0 && parseInt(item.Delete)===0 && v===0){c=0;}else{c=1;} 
                let _all=1;
                if(v===0){
                    _all=0;
                }  
                newList = listGrand.map((obj, i) => (obj.RowID === item.RowID ? { ...obj, Read: v, All: _all, Check:c }: obj));                
            }
            if(column==="Edit"){
                if(parseInt(item.All)===0 && parseInt(item.Read)===0 && parseInt(item.Add)===0 && parseInt(item.Delete)===0 && v===0){c=0;}else{c=1;} 
                let _all=1;
                if(v===0){
                    _all=0;
                }  
                newList = listGrand.map((obj, i) => (obj.RowID === item.RowID ? { ...obj, Edit: v, All: _all, Check:c }: obj));                
            }
            if(column==="Delete"){
                if(parseInt(item.All)===0 && parseInt(item.Read)===0 && parseInt(item.Edit)===0 && parseInt(item.Add)===0 && v===0){c=0;}else{c=1;} 
                let _all=1;
                if(v===0){
                    _all=0;
                }  
                newList = listGrand.map((obj, i) => (obj.RowID === item.RowID ? { ...obj, Delete: v, All: _all, Check:c }: obj));
            }
            setListGrand(newList);
            setListGrandF(newList);
            setTextSearchGrand('');
        }        
    }
    const ActionClearCheckListGrand = () => {
        setLoading(true);
        if(listGrand){ 
            let v = 0;   
            let c = 0;
            let newList = listGrand.map((obj, i) => ({ ...obj, All: v,  Add: v, Read: v, Edit: v, Delete: v, Check:c }));            
            setListGrand(newList);
            setListGrandF(newList);
            setTextSearchGrand('');
        }        
        setLoading(false);
    }
    const ActionInsertListGrand = async () =>{
        setLoading(true);   
        let check = 0;
        let error = "";
        let ui = AccessData.IsDBNULL(itemSelect.UserID,'');
        if(ui===""){
            check = 1;
            error += "Mã " + ui + " không đúng!!!.\r\n";
        }
        let newData = ([]);
        if(listGrand){
            newData = listGrand.filter((item) => {         
                return (parseInt(item.All)===1 || parseInt(item.Read)===1 || parseInt(item.Edit)===1 || parseInt(item.Add)===1 || parseInt(item.Delete)===1) && parseInt(item.Check)===1;
            });
        }
        if(newData.length < 1){
            check = 1;
            error += "Bạn chưa chọn phân quyền mới!!!.\r\n";
        }       
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = " ";
            strSql ="INSERT INTO [SystemMenuGrand]([Code],[UserID],[All],[Read],[Add],[Edit],[Delete],[Blocked],[Last Date Modified],[LoginID]) VALUES ";
            let v = "";
            let d = moment(new Date()).format('yyyy/MM/DD HH:mm:ss');
            for(let i=0;i<newData.length;i++){
                if (v === "") {
                    v="(N'"+AccessData.IsDBNULL(newData[i].Code,'')+"',N'"+ui+"',"+parseInt(newData[i].All)+","+parseInt(newData[i].Read)+","+parseInt(newData[i].Add)+","+parseInt(newData[i].Edit)+","+parseInt(newData[i].Delete)+",0,'"+d+"',N'"+userID+"')";   
                } else {
                    v+=",(N'"+AccessData.IsDBNULL(newData[i].Code,'')+"',N'"+ui+"',"+parseInt(newData[i].All)+","+parseInt(newData[i].Read)+","+parseInt(newData[i].Add)+","+parseInt(newData[i].Edit)+","+parseInt(newData[i].Delete)+",0,'"+d+"',N'"+userID+"')";
                }
            }
            if (v !== "") {
                strSql += v + ";";
                let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
                if (pC.value[0].toString() === "success") {
                    //OpenNotic(0, "Success", "Bạn đã thêm phân quyền thành công!!!", 's', null);
                    await GetListSystemGrand(1);
                    CloseModal();
                    setListGrand([]);
                    setListGrandF([]);
                    setTextSearchGrand("");
                } else {
                    console.log(pC.value[0].toString());
                    OpenNotic(0, "Error", "Lỗi không thể thêm phân quyền??? " + pC.value[0].toString(), 'e', null);
                }
            }
        }
        setLoading(false);   
    }
    const ActionDeletRowGrand = async () =>{
        setLoading(true);   
        let check = 0;
        let error = "";
        let ui = AccessData.IsDBNULL(itemSelectSG.RowID,0);
        if(ui < 1){
            check = 1;
            error += "Bạn chưa chọn dòng cần xóa!!!.\r\n";
        }          
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = " ";
            strSql ="";
            strSql +=  "DELETE FROM SystemMenuGrand WHERE Code = N'"+AccessData.IsDBNULL(itemSelectSG.Code,'')+"' AND UserID=N'"+AccessData.IsDBNULL(itemSelectSG.UserID,'')+"' AND RowID ="+ui+" ";
            //console.log(strSql);
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                //OpenNotic(0, "Success", "Bạn đã xóa phân quyền thành công!!!", 's', null);
                await GetListSystemGrand(1);
                CloseModal();
                setItemSelectSG([]);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể thêm phân quyền??? " + pC.value[0].toString(), 'e', null);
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
        }else if(Tabview==="d"){
            if(itemSelectSG===item){
                setItemSelectSG([]);
            }else{
                setItemSelectSG(item);
            }
        }
    }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } else if(type===1){
            NextPreviousListSystemGrand(p);
        }
    }

    const HandlerRowInputChange = (value,type, item) => {
        if(parseInt(type)===1){            
            let sc = AccessData.IsDBNULL(value,"");
            setSourceCode(sc);
            (async () => {
                await getListRespon(sc);
            })();
        }else if(parseInt(type)===2){
            let rp = AccessData.IsDBNULL(value,"");
            setResponsibilityCenter(rp);
            //window.confirm(rp);
            (async () => {
                await getListLocation(SourceCode,rp);
            })();
        }else if(parseInt(type)===3){
            setLocationCode(AccessData.IsDBNULL(value,""));
        }else if(parseInt(type)===4){            
            let sc = AccessData.IsDBNULL(value,"");
            (async () => {
                await getListRespon(sc);
            })();
            setSourceCodeManager(sc);
        }else if(parseInt(type)===5){            
            let rp = AccessData.IsDBNULL(value,"");
            setResponsibilityCenterManager(rp);
            (async () => {
                await getListLocation(SourceCodeManager,rp);
            })();
        }else if(parseInt(type)===6){            
            let sc = AccessData.IsDBNULL(value,"");
            setLocation(sc);
        }else if(parseInt(type)===7){            
            let sc = AccessData.IsDBNULL(value,"");
            setBanks(sc);
        }else if(parseInt(type)===8){            
            let sc = AccessData.IsDBNULL(value,"");
            setrUserID(sc);
        }else if(parseInt(type)===9){ 
            let sc = AccessData.IsDBNULL(value,"");
            setEmployeeNo(sc);    
            if(item){
                let t=item.item;
                setName(AccessData.IsDBNULL(t.Name,""));
            }       
        }
        else if(parseInt(type)===10){            
            let sc = AccessData.IsDBNULL(value,"");
            setName(sc);
        }
        else if(parseInt(type)===11){            
            let sc = moment(value).format("YYYY-MM-DD");;
            setAllowPostingFrom(sc);
        }
        else if(parseInt(type)===11){            
            let sc = moment(value).format("YYYY-MM-DD");;
            setAllowPostingTo(sc);
        }
        
       
    }

    useEffect(() => {       
        (async () => {
            await GetListDef(1);
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
        })(); 
        window.addEventListener('keydown', e => {
            // if (e.key === 'Escape') {
            //     if(Tabview==="g"){
            //         setItemSelect([]);                    
            //     } else if(Tabview==="d"){
            //         setItemSelectSG([]);                    
            //     }
            // }
        });
    }, []);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
            <div className="w-full h-7 flex">
                <HeaderPage type={0} scrname={scrname} handler={props.handler} />
            </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-full items-center cursor-pointer">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <BsArrowClockwise size={18} color='#fff' />
                        </div>                         
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1)?(
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={()=>{OpenModal(1,"Thêm mới dữ liệu","",'',null)}}>
                            <FaPlus size={18} color='#fff'/>
                        </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) >0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) !== 104 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.UserID, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)}      
                        {parseInt(itemSelect.RowID) > 0 ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Phân quyền user' onClick={() => { OpenTabview("d",1); }}>
                                <BsDiagram3Fill size={18} color='#fff' />
                            </div>
                        ) : (null)}    
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>                            
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e)=>{searchListDef(e.target.value)}} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..."/>
                            </div> */}
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className="h-[500px] w-full overflow-auto my-1">
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={false}
                            indexCol={false}
                            FixColumn={3}
                            ArrayColumn={{
                                Title: ['User ID','Mã NV','Họ, tên','GS từ ngày','GS đến ngày','Chi nhánh','TTPP','Mã Kho','Chi nhánh QL','TTPP QL','Mã Kho QL','NQ được chọn','?Adminstrator','?Customer','Mã KH','Tên KH','?Default Ticket','Actived','LoginID','Date'],
                                Column: ['UserID','EmployeeNo','Name','AllowPostingFrom','AllowPostingTo','SourceCode','ResponsibilityCenter','LocationCode','SourceCodeManager','ResponsibilityCenterManager','Location','Banks','Adminstrator','Adminstrator','CustomerNo','CustomerName','MasterTable7','Active','LastUserModified','LastDateModified'],
                                ColumnType: ['','','','d','d','','','','','','','','checkbox|1','checkbox|104','','','checkbox|1','checkbox|1','','dt'],
                                ColumnClass: ['left-0 min-w-40 max-w-40','left-40 min-w-20 max-w-20','left-60','','','min-w-20 max-w-20','min-w-20 max-w-20','min-w-20 max-w-20','min-w-20 max-w-20','min-w-20 max-w-20','min-w-20 max-w-20','min-w-20 max-w-20','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Active','Active'],
                                Logic: ['=','='],
                                ValueLogic: [1,104],
                                Style: ['trSt2','trDeleted']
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
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer pb-1">
                        <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1 bg-[#e0e0e0]'>
                            <MdOutlineClose className="self-center mr-1" size={18}  onClick={() => { OpenTabview("g");setItemSelect([]) }}/>
                            <p className="self-center font-medium text-[18px]">{"Phân quyền user (" + itemSelect.UserID +" " + itemSelect.Name +")"}</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListSystemGrand(1); }, 500)}>
                            <BsArrowClockwise size={18} color='#fff' />
                        </div> 
                        {parseInt(itemSelect.RowID) > 0  && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={() => { OpenModal(3, "Thêm mới phân quyền", "", '', null) }}>
                                <FaPlus size={18} color='#fff' />
                            </div>
                        ) : (null)} 
                        {parseInt(itemSelectSG.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(204, "Warning", "Bạn chắc chắn muốn xóa phân quyền???\r\n" + AccessData.IsDBNULL(itemSelectSG.Code, '') + " - " + AccessData.IsDBNULL(itemSelectSG.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)}        
                        <div className='flex ml-auto'>
                            <div className='divSearchH'>                            
                                <input type="text" id="txtsearchD" value={textSearchSG} onChange={(e)=>{searchListSystemGrand(e.target.value)}} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0 bg-transparent" placeholder="Search here..."/>
                            </div>
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(501, "Lọc dữ liệu phân quyền", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <table className="table-auto w-full">
                            <thead className="sticky top-0">
                                <tr>
                                    <th>Code</th>
                                    <th>Name</th>
                                    <th>Hide</th>
                                    <th>Parent</th>
                                    <th>Parent Menu</th>
                                    <th className='w-14 max-w-14'>All</th>
                                    <th className='w-14 max-w-14'>Read</th>
                                    <th className='w-14 max-w-14'>Add</th>
                                    <th className='w-14 max-w-14'>Edit</th>
                                    <th className='w-14 max-w-14'>Delete</th>
                                    <th>Login</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter.length >0 && listSystemGrandFilter.map((item, i) => {
                                    let cs = "";
                                    let csp = "";
                                    let lenpar = "";
                                    let valp = "";
                                    //let isRoles = AccessData.IsDBNULL(item.isRoles, '');
                                    if (item.Parent > 0) { csp = "trparentmenu"; valp = item.Parent } else { csp = ""; valp = ''; }
                                    if (item.ParentMenu.length > 0 && item.ParentMenu.length < 4) { lenpar = "tdchilmenu3"; } else if (item.ParentMenu.length > 4) { lenpar = "tdchilmenu4"; }
                                    let all = 0;
                                    let add = 0;
                                    let ed = 0;
                                    let re = 0;
                                    let de = 0;
                                    all = parseInt(item.All);
                                    add = parseInt(item.Add);
                                    ed = parseInt(item.Edit);
                                    re = parseInt(item.Read);
                                    de = parseInt(item.Delete);
                                    let colorcb = "#0b00d4";
                                    if (item.RowID === itemSelectSG.RowID) { cs = "trSelect"; colorcb = "#fff"; }
                                    return (
                                        <tr className={`${cs} ${csp}`} key={i} onClick={() => { ClickRow(item) }}>
                                            <td className={`${lenpar}`}>{item.Code}</td>
                                            <td className={`${lenpar}`}>{item.Name}</td>
                                            <td>{parseInt(item.Hide) === 1 ? (<MdOutlineCheckBox className="m-auto" size={16} color='#1c00d4' />) : (null)}</td>
                                            <td className={`${lenpar}`}>{valp}</td>
                                            <td className={`${lenpar}`}>{item.ParentMenu}</td>  
                                            <td className='w-14 max-w-14'>{all !== 0 ? (<FaCheck className="m-auto" size={14} color={colorcb} />) : (null)}</td>
                                            <td className='w-14 max-w-14'>{add !== 0 ? (<FaCheck className="m-auto" size={14} color={colorcb} />) : (null)}</td>
                                            <td className='w-14 max-w-14'>{ed !== 0 ? (<FaCheck className="m-auto" size={14} color={colorcb} />) : (null)}</td>
                                            <td className='w-14 max-w-14'>{re !== 0 ? (<FaCheck className="m-auto" size={14} color={colorcb} />) : (null)}</td>
                                            <td className='w-14 max-w-14'>{de !== 0 ? (<FaCheck className="m-auto" size={14} color={colorcb} />) : (null)}</td>    
                                            <td>{item.LoginID}</td>                                  
                                            <td>{moment(item.LastDateModified).format('DD/MM/yyyy HH:mm:ss')}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 1, List: listSystemGrand, ListRecord: ListRecordSG, frRecord: frRecordSG, toRecord: toRecordSG, PageF: PageSGF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>                   
                </div>            
            ) : (null)}        
            {showModal === true && showNotic === false ? (
                <>
                    <div className="modal" id="md1">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {showNotic === true ? (
                <>
                    <div className="modal" id="md2">
                        <div className="modaldiv2">
                            {ReturnNotic()}
                        </div>
                    </div>
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {loading === true && showModal === false && showNotic === false ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

