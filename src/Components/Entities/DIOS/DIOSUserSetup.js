import {useEffect, useState} from 'react';
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import { AiOutlineClear } from "react-icons/ai";
import AccessData from '../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../../Assets/Loading2.gif';
import { Select } from "antd";
import { Cell } from '../../Common/Table';
import { Label, Loading, Notic } from '../../Common';
import ModalImage from '../../Common/ModalImage';
import { getBeginOfMonth5YearsAgo, getEndOfMonth5YearsLater } from '../../Helpers/filterHelpers';
import CreateQRCodeSelectUser from '../../EntityDetails/DIOSUserSetup/CreateQRCodeSelectUser';
import validateCode from '../../Helpers/validateCode';
import HeaderPage from '../../Views/Menu/HeaderPage';
import InputSearchList from '../../Views/RowInput/InputSearchList';
import { BsArrowClockwise, BsFillSkipBackwardFill, BsFillSkipForwardFill, BsInfo, BsSearch } from 'react-icons/bs';
import { FaCheck, FaPlus } from 'react-icons/fa';
import { MdBlockFlipped, MdOutlineCheckBox, MdOutlineCheckBoxOutlineBlank, MdOutlineClose } from 'react-icons/md';
import { RiEdit2Line } from 'react-icons/ri';
import { TfiFilter } from 'react-icons/tfi';
import { IoQrCodeSharp } from 'react-icons/io5';

export default function UserSetup(props) {
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const codemenu = props.codemenu; 
    const scrname = props.scrname;       
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [openImage, setOpenImage] = useState(null);
    const [notic, setNotic] = useState(null);
    const table = "User Setup";
    // const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    const [URLUploadFile] = useState(props.data.tb[0].URLUploadFile);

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
    
        //parseInt(RowID) < 1 && rUserID.toString().length > 0 && typeModal
        if (type === 1) {
            setrUserID("");
            setName("");
            setEmployeeNo([]);
            setSourceCode([]);
            setSourceCodeManager([]);
            setResponsibilityCenter([]);
            setResponsibilityCenterManager([]);
            setLocation([]);
            setLocationCode([]);
            setBanks([]);
            setActive("");
            setStatus("");
            setMasterTable9("");
            setMasterTable8("");
            setMasterTable7("0");
            setrAdminstrator(0);
            setAllowPostingFrom(moment(new Date()).format('yyyy-MM-DD'));
            setAllowPostingTo(moment(new Date()).format('yyyy-MM-DD'));
            setCustomerNo('');
            setOrganizationCode("");
            setOrganizationLevel("");
            setMasterTable11("");
            setMasterTable11(`${rUserID}+${EmployeeNo}+${Name}+` + AccessData.IsDBNULL(OrganizationLevel, "") + "+END");           
            setRowID(0);
            setItemSelect([]);
            (async () => {
                await getListBank();
                await getListSrcCode();
                await getListEmp();
                await getListRespon();
                await getListLocation();
                await getListCustomer();
                await getListOrganizationCode();
                await getListOrganizationLevel();
            })();
        } else if (type === 2 || type === 22) {
            let item = itemSelect;
            if (item) {
                // setrUserID(AccessData.IsDBNULL(item.UserID, ""));
                setName(AccessData.IsDBNULL(item.Name, ""));
                setEmployeeNo(AccessData.IsDBNULL(item.EmployeeNo, ""));
                setSourceCode(item.SourceCode ? item.SourceCode.toString().split('|') : []);
                setSourceCodeManager(item.SourceCodeManager ? item.SourceCodeManager.toString().split('|') : []);
                setResponsibilityCenter(item.ResponsibilityCenter ? item.ResponsibilityCenter.toString().split('|') : []);
                setLocationCode(item.LocationCode ? item.LocationCode.toString().split('|') :[]);
                setResponsibilityCenterManager(item.ResponsibilityCenterManager ? item.ResponsibilityCenterManager.toString().split('|'):[]);
                setLocation(item.Location? item.Location.toString().split('|') :[]);
                setBanks(item.Banks? item.Banks.toString().split('|'): []);
                setMasterTable7(AccessData.IsDBNULL(item.MasterTable7, ""));
                setMasterTable8(item.MasterTable8);
                setMasterTable9("");
                setStatus(AccessData.IsDBNULL(item.Status, 0));
                setrAdminstrator(AccessData.IsDBNULL(item.Adminstrator, 0));
                setActive(AccessData.IsDBNULL(item.Active, 0));
                setAllowPostingFrom(moment(item.AllowPostingFrom).format('yyyy-MM-DD'));
                setAllowPostingTo(moment(item.AllowPostingTo).format('yyyy-MM-DD'));
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setCustomerNo(item.CustomerNo? item.CustomerNo.toString().split('|'): []);
                setOrganizationCode(AccessData.IsDBNULL(item.OrganizationCode, ""));
                setOrganizationLevel(AccessData.IsDBNULL(parseInt(item.OrganizationLevel), ""));
                setMasterTable11(`${item.UserID}+${item.EmployeeNo}+${item.Name}+` + AccessData.IsDBNULL(item.OrganizationLevel, "") + "+END");
                (async () => {
                    await getListBank();
                    await getListSrcCode();
                    await getListEmp();
                    await getListRespon();
                    await getListLocation();
                    await getListCustomer();
                    await getListOrganizationCode();
                    await getListOrganizationLevel();
                })();
            }
        } else if (type === 3) {
            (async () => {
                await getListGrand();                
            })();
        } 
        else if (type === 500) {
            (async () => {
                await getFFListOrganizationLevel(); 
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
                        {typeModal === 1 ? <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name={'User ID'} required></Label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline0" type="text" readOnly={typeModal === 22 ? true : false} placeholder='' value={rUserID}

                                    onChange={(e) => { setrUserID(e.target.value) }} />
                            </div>
                        </div> : null}
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name={'Mã nhân viên'} required></Label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" value={EmployeeNo} disabled={typeModal === 22 ? true : false}
                                        onChange={(value) => { CaseEmployee(value); }} showSearch optionFilterProp="children">
                                        {listEmp.map(({ label, value, text }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select >
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name={'Họ tên'} required></Label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline000" type="text" readOnly={typeModal === 22 ? true : false} placeholder='' value={Name}
                                    onChange={(e) => { setName(e.target.value) }} />
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name={'Mã chi, Đảng bộ'} required></Label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" value={OrganizationCode} disabled={typeModal === 22 ? true : false} onChange={(value) => { setOrganizationCode(value); }} >
                                        {ListOrganizationCode.map(({ label, value, text }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select >
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name={'Cấp bậc'} required></Label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" value={OrganizationLevel.toString()} disabled={typeModal === 22 ? true : false} onChange={(value) => { setOrganizationLevel(value); }} >
                                        {ListOrganizationLevel.map(({ label, value, text }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Chuỗi thông tin QR Code:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px] bg-gray-200" id="inline00" type="text" placeholder='' value={'************'}
                                    // onChange={(e) => { setMasterTable11(e.target.value) }} 
                                    readOnly />
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Ghi sổ từ ngày:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline01" type="date" readOnly={typeModal === 22 ? true : false} placeholder='' value={AllowPostingFrom}
                                    onChange={(e) => { setAllowPostingFrom(e.target.value) }} />
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Ghi sổ đến ngày:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline02" type="date" readOnly={typeModal === 22 ? true : false} placeholder='' value={AllowPostingTo}
                                    onChange={(e) => { setAllowPostingTo(e.target.value) }} />
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Chi nhánh:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="multiple" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={SourceCode} disabled={typeModal === 22 ? true : false} onChange={(value) => { setSourceCode(value); }} >
                                        {listSrcCode.map(({ label, value }) => (
                                            <Select.Option value={value} key={value}>{label}</Select.Option>
                                        ))}
                                    </Select >
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">TTPP:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="multiple" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={ResponsibilityCenter} disabled={typeModal === 22 ? true : false} onChange={(value) => { setResponsibilityCenter(value); }} >
                                        {listRespon.map(({ label, value, sourcecode }) => {
                                            if (SourceCode.includes(sourcecode) === true) {
                                                return (
                                                    <Select.Option value={value} key={value}>{label}</Select.Option>
                                                );
                                            }
                                        })}
                                    </Select >
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Kho:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="multiple" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={LocationCode} disabled={typeModal === 22 ? true : false} onChange={(value) => { setLocationCode(value); }} >
                                        {listLocation.map(({ label, value, sourcecode, respon }) => {
                                            if (SourceCode.includes(sourcecode) === true && ResponsibilityCenter.includes(respon) === true) {
                                                return (
                                                    <Select.Option value={value} key={value}>{label}</Select.Option>
                                                );
                                            }
                                        })}
                                    </Select >
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Chi nhánh QL:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="multiple" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={SourceCodeManager} disabled={typeModal === 22 ? true : false} onChange={(value) => { setSourceCodeManager(value); }} >
                                        {listSrcCode.map(({ label, value }) => (
                                            <Select.Option value={value} key={value}>{label}</Select.Option>
                                        ))}
                                    </Select >
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">TTPP QL:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="multiple" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={ResponsibilityCenterManager} disabled={typeModal === 22 ? true : false} onChange={(value) => { setResponsibilityCenterManager(value); }} >
                                        {listRespon.map(({ label, value, sourcecode }) => {
                                            if (SourceCodeManager.includes(sourcecode) === true) {
                                                return (
                                                    <Select.Option value={value} key={value}>{label}</Select.Option>
                                                );
                                            }
                                        })}
                                    </Select >
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Kho QL:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="multiple" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={Location} disabled={typeModal === 22 ? true : false} onChange={(value) => { setLocation(value); }} >
                                        {listLocation.map(({ label, value, sourcecode, respon }) => {
                                            if (SourceCodeManager.includes(sourcecode) === true && ResponsibilityCenterManager.includes(respon) === true) {
                                                return (
                                                    <Select.Option value={value} key={value}>{label}</Select.Option>
                                                );
                                            }
                                        })}
                                    </Select >
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Ngân quỹ:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="multiple" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={Banks} disabled={typeModal === 22 ? true : false} onChange={(value) => { setBanks(value); }} >
                                        {listBank.map(({ label, value }) => (
                                            <Select.Option value={value} key={value}>{label}</Select.Option>
                                        ))}
                                    </Select >
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">isCustomer:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                {parseInt(rAdminstrator) !== 104 ? (
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { typeModal === 22 ? setrAdminstrator() : setrAdminstrator(104); }} />
                                ) : (
                                    <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { typeModal === 22 ? setrAdminstrator() : setrAdminstrator(0); }} />
                                )}
                            </div>
                        </div>
                        {parseInt(rAdminstrator) === 104 ? (
                            <div className="md:flex md:items-end mb-4 w-full">
                                <div className="w-1/4 pl-2">
                                    <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Khách hàng:</label>
                                </div>
                                <div className="w-3/4">
                                    <div className="relative mt-auto">
                                        <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={CustomerNo} disabled={typeModal === 22 ? true : false} onChange={(value) => { setCustomerNo(value); }} >
                                            {listCustomer.map(({ label, value }) => (
                                                <Select.Option value={value} key={value}>{label}</Select.Option>
                                            ))}
                                        </Select >
                                    </div>
                                </div>
                            </div>
                        ) : (null)}
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">isAdministrator:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                {parseInt(rAdminstrator) === 1 ? (
                                    <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { typeModal === 22 ? setrAdminstrator() : setrAdminstrator(0); }} />
                                ) : (
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { typeModal === 22 ? setrAdminstrator() : setrAdminstrator(1); }} />
                                )}
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Default Ticket:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                {MasterTable7 === "1" ? (
                                    <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { typeModal === 22 ? setMasterTable7() : setMasterTable7("0"); }} />
                                ) : (
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { typeModal === 22 ? setMasterTable7() : setMasterTable7("1"); }} />
                                )}
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Active:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                {parseInt(Active) === 1 ? (
                                    <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { typeModal === 22 ? setActive() : setActive(0); }} />
                                ) : (
                                    parseInt(Active) === 104 ? (
                                        <MdBlockFlipped size={20} color='#ff0000' className="cursor-pointer" title='Click to active' onClick={() => { typeModal === 22 ? setActive() : setActive(0); }} />
                                    ) : (
                                        <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { typeModal === 22 ? setActive() : setActive(1); }} />
                                    )
                                )}
                            </div>
                        </div>
                        {typeModal === 1 ? <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name={'Mật khẩu'} required></Label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" readOnly={typeModal === 22 ? true : false} type="password" placeholder='' value={MasterTable9}
                                    onChange={(e) => { setMasterTable9(e.target.value) }} />
                            </div>
                        </div> : null}
                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && rUserID.toString().length > 0 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                          
                        {parseInt(RowID) > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}                       
                        <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal();ResetValueColumn(); }}>
                            Hủy bỏ
                        </button>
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
                                    <thead className="sticky -top-[1px]">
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
                        <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                                    Ghi sổ từ ngày:
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="date" value={FFFromDate} onChange={(e) => { setFFFromDate(e.target.value) }} />
                            </div>
                        </div>                   
                        <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                                    Ghi sổ đến ngày:
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="date" value={FFToDate} onChange={(e) => { setFFToDate(e.target.value) }} />
                            </div>
                        </div>   
                        
                            <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]" >
                                    Chức vụ:
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <div className="relative mt-auto">
                                    <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={FFOrganizationLevel} onChange={(value) => { setFFOrganizationLevel(value); }}>
                                        {FFlistOrganizationLevel.map(({ label, value }) => {
                                            return <Select.Option value={value} key={label}>{label}</Select.Option>
                                        })}
                                    </Select >
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {
                                if(FFFromDate > FFToDate) {
                                    OpenNotic(0,"Error", "Ngày bắt đầu phải nhỏ hơn ngày kết thúc", 'e', null);
                                }
                                else{
                                     setShowModal(false);GetListDef(1);
                                }                            
                                }}>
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
    //Filter
    const [FFFromDate, setFFFromDate] = useState(getBeginOfMonth5YearsAgo());
    const [FFToDate, setFFToDate] = useState(getEndOfMonth5YearsLater());
    const [FFOrganizationLevel, setFFOrganizationLevel] = useState('');
    const [FFlistOrganizationLevel, setFFListOrganizationLevel] = useState([]);
    const getFFListOrganizationLevel = async () => {
        setLoading(true);
        let strSQL = `select [Code], [Description] from DataIntLookup where [YourReference] = 'OrganizationLevel' and [Type] = 70;`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code
                }));
                setFFListOrganizationLevel(ListData);
            }
        }
        setLoading(false);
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
    const [InsertTable, setInsertTable] = useState([]);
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
        setrUserID("");
        setName("");
        setEmployeeNo([]);
        setSourceCode([]);
        setSourceCodeManager([]);
        setResponsibilityCenter([]);
        setResponsibilityCenterManager([]);
        setLocation([]);
        setLocationCode([]);
        setBanks([]);
        setActive("");
        setStatus("");
        setMasterTable9("");
        setMasterTable8("");
        setMasterTable7("0");
        setrAdminstrator(0);
        setAllowPostingFrom(moment(new Date()).format('yyyy-MM-DD'));
        setAllowPostingTo(moment(new Date()).format('yyyy-MM-DD'));
        setCustomerNo('');
        setOrganizationCode("");
        setOrganizationLevel(0);
        setMasterTable11("");
        setRowID(0);
        setItemSelect([]);
        // (async () => {
        //     await getListBank();
        //     await getListSrcCode();
        //     await getListEmp();
        //     await getListRespon();
        //     await getListLocation();
        //     await getListCustomer();
        // })();                                                                        
        // setItemSelect([]);
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        setTextSearch('');
       let ffo = AccessData.IsDBNULL(FFOrganizationLevel, "");
        let strSQL = `SELECT u.[RowID] [RowID],u.[OrganizationCode] ,u.[OrganizationLevel], DP.[Description], u.[MasterTable11], u.[QRCodeFile], u.[User ID] [UserID],u.[Name] [Name],u.[Employee No_] [EmployeeNo],u.[Email] [Email],u.[Allow Posting From] [AllowPostingFrom],
                u.[Allow Posting To] [AllowPostingTo],u.[Source Code] [SourceCode],u.[Responsibility Center] [ResponsibilityCenter],u.[Location Code] [LocationCode],u.[MasterTable1] [Banks],
                u.[Cell Phone] [CellPhone],u.[IMEI] [IMEI],u.[Active] [Active],u.[Status] [Status],u.[MasterTable7] [MasterTable7],u.[MasterTable8] [MasterTable8],u.[MasterTable9] [MasterTable9],d.[Description] [Statusname],
                u.[Location] [Location],u.[Responsibility Center Manager] [ResponsibilityCenterManager],u.[Source Code Manager] [SourceCodeManager],u.[Service Resp_ Ctr_ Filter] [CustomerNo],c.[Name] [CustomerName],
                u.[Department Code] [DepartmentCode],u.[Area] [Area],u.[Adminstrator] [Adminstrator],u.[Last User Modified] [LastUserModified],u.[Last Date Modified] [LastDateModified]
                FROM [User Setup] u LEFT JOIN [DataIntLookup] d ON u.[Status]=d.[Code] AND d.[YourReference] =N'us' 
                LEFT JOIN [Customer] c ON u.[Service Resp_ Ctr_ Filter]=c.[No_] 
                LEFT JOIN [DataIntLookup] DP ON DP.[Code]= u.[OrganizationLevel] and DP.YourReference = 'OrganizationLevel'        
                WHERE CONVERT(Date, u.[Allow Posting From]) >= '${FFFromDate}'
                AND '${FFToDate}' >= CONVERT(Date, u.[Allow Posting To])
                ${ffo!==""?`AND u.[OrganizationLevel] = N'${ffo}'`:``}
                ORDER BY u.[Active] DESC,u.[Employee No_],u.[RowID] DESC;
                `;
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
    const [rUserID, setrUserID] = useState("");
    const [Name, setName] = useState("");
    const [EmployeeNo, setEmployeeNo] = useState([]);
    const [SourceCode, setSourceCode] = useState([]);
    const [ResponsibilityCenter, setResponsibilityCenter] = useState([]);
    const [Location, setLocation] = useState([]);
    const [Banks, setBanks] = useState([]);
    const [Active, setActive] = useState(0);
    const [Status, setStatus] = useState(0);
    const [MasterTable7, setMasterTable7] = useState("0");
    const [MasterTable8, setMasterTable8] = useState("");
    const [MasterTable9, setMasterTable9] = useState("123");
    const [LocationCode, setLocationCode] = useState("");
    const [ResponsibilityCenterManager, setResponsibilityCenterManager] = useState([]);
    const [SourceCodeManager, setSourceCodeManager] = useState([]);
    const [rAdminstrator, setrAdminstrator] = useState(0);
    const [AllowPostingFrom, setAllowPostingFrom] = useState(moment(new Date()).format('DD/MM/yyyy'));
    const [AllowPostingTo, setAllowPostingTo] = useState(moment(new Date()).format('DD/MM/yyyy'));
    const [CustomerNo, setCustomerNo] = useState([]);
    const [OrganizationCode, setOrganizationCode] = useState();
    const [OrganizationLevel, setOrganizationLevel] = useState(0);
    const [MasterTable11, setMasterTable11] = useState('');
    const [RowID, setRowID] = useState(0);
    const AddNewRow = async () => { 
        setLoading(true);       
        let Codestr = rUserID.toString().trim();     
        let check = 0;
        let error = "";
        if (Codestr.trim().length < 1 || !validateCode(Codestr)) {
            check = 1;
            error += "Vui lòng nhập mã UserID không chứa kí tự đặc biệt!!!. ";
        } else {
            const CheckData = listDef.filter((item) => {
                const itemData = item.UserID.toLowerCase();
                const textData = Codestr.toLowerCase();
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
        
        if (Name.trim().length < 1) {
            check = 1;
            error += "Tên không được rỗng!!!. ";
        }  
        if (OrganizationCode.length < 1) {
            check = 1;
            error += "Mã chi, bộ không được rỗng!!!. ";
        }  
        if (OrganizationLevel.length < 1) {
            check = 1;
            error += "Cấp bậc, chức vụ không được rỗng!!!. ";
        }  
        if (AllowPostingFrom >= AllowPostingTo) {
            check = 1;
            error += "Ghi sổ từ ngày phải nhỏ hơn ghi sổ đến ngày!!!. ";
        }
        if (MasterTable9.length < 1) {
            check = 1;
            error += "Mật khẩu không được trống!!!. ";
        }
        if (AccessData.CheckValidString(rUserID + EmployeeNo + Name) === false) {
            check = 1;
            error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!. ";
        }
        let masterTable11 = `${rUserID}+${EmployeeNo}+${Name}+${OrganizationLevel}+END`;
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `INSERT INTO [${table}]([User ID],[Name],[Employee No_],[Email],[OrganizationCode],[OrganizationLevel],[MasterTable11],[Allow Posting From],[Allow Posting To],[Register Time],[Module],
                    [Feature],[Source Code],[Responsibility Center],[Location Code],[Cell Phone],[IMEI],[Active],[Interval],[Status],[MasterTable1],
                    [MasterTable2],[MasterTable3],[MasterTable4],[MasterTable5],[MasterTable6],[MasterTable7],[MasterTable8],[MasterTable9],[GroupTable1],
                    [GroupTable2],[GroupTable3],[GroupTable4],[GroupTable5],[GroupTable6],[GroupTable7],[GroupTable8],[GroupTable9],[LocationCode],[Location],
                    [Responsibility Center Manager],[Source Code Manager],[Department Code],[Allow FA Posting From],[Allow FA Posting To],[Purchase Resp_ Ctr_ Filter],
                    [Sales Resp_ Ctr_ Filter],[Service Resp_ Ctr_ Filter],[MasterTable10],[GroupTable10],[GroupTable11],[Area],[Adminstrator],[Last Date Modified],
                    [Last User Modified])VALUES(N'${Codestr}',N'${Name}',N'${EmployeeNo}',N'',N'${OrganizationCode}',${OrganizationLevel},N'${masterTable11}','${AllowPostingFrom}','${AllowPostingTo}',
                    0,'','',N'${SourceCode}',N'${ResponsibilityCenter.toString().replace(/,/g, "|")}',N'${LocationCode.toString().replace(/,/g, "|")}','','',0,0,0,N'${Banks.toString().replace(/,/g, "|")}','','','','','',N'${MasterTable7}',N'${MasterTable8}',N'${AccessData.FormatStringMD5(MasterTable9)}',
                    '','','','','','','','','','',N'${Location.toString().replace(/,/g, "|")}',N'${ResponsibilityCenterManager.toString().replace(/,/g, "|")}',N'${SourceCodeManager.toString().replace(/,/g, "|")}','',null,null,'','','',N'${CustomerNo}','','','',${rAdminstrator},GETDATE(),N'${userID}');`;           
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Thành công", "Bạn đã thêm mới "+Codestr.toString() +" - "+Name.toString()+" thành công!!!", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
                setShowModal(false);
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
        let Codestr = rUserID.toString().trim().toLowerCase();
        if (EmployeeNo.length < 1) {
            check = 1;
            error += "Nhân viên không được rỗng!!!. ";
        }
        if (Name.trim().length < 1) {
            check = 1;
            error += "Tên không được rỗng!!!. ";
        }  
        if (OrganizationCode.length < 1) {
            check = 1;
            error += "Mã chi, bộ không được rỗng!!!. ";
        }  
        if (OrganizationLevel.length < 1) {
            check = 1;
            error += "Cấp bậc, chức vụ không được rỗng!!!. ";
        }  
        if (AllowPostingFrom >= AllowPostingTo) {
            check = 1;
            error += "Ghi sổ từ ngày phải nhỏ hơn ghi sổ đến ngày!!!. ";
        }
        // if (MasterTable9.length < 1) {
        //     check = 1;
        //     error += "Mật khẩu không được trống!!!. ";
        // }
        if (AccessData.CheckValidString(rUserID + EmployeeNo + Name) === false) {
            check = 1;
            error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!. ";
        }    
        let masterTable11 = `${rUserID}+${EmployeeNo}+${Name}+${OrganizationLevel}+END`;
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSQL = `UPDATE [${table}] set [Name]=N'${Name}',[Employee No_]=N'${EmployeeNo}',[Allow Posting From]='${AllowPostingFrom}', 
                [Allow Posting To]='${AllowPostingTo}',[Source Code]=N'${SourceCode}',[Responsibility Center]=N'${ResponsibilityCenter.toString().replace(/,/g, "|")}',[Location Code]=N'${LocationCode.toString().replace(/,/g, "|")}', 
                [MasterTable1]=N'${Banks.toString().replace(/,/g, "|")}',[Active]=${Active},[MasterTable8]=N'${MasterTable8}',[MasterTable7]=N'${MasterTable7}',[Service Resp_ Ctr_ Filter]=N'${CustomerNo}', 
                ${AccessData.IsDBNULL(MasterTable9, "") !== "" && MasterTable9.length > 0?`[MasterTable9]=N'${AccessData.FormatStringMD5(MasterTable9)}',`:``}
                [Location]=N'${Location.toString().replace(/,/g, "|")}',[Responsibility Center Manager]=N'${ResponsibilityCenterManager.toString().replace(/,/g, "|")}',[Source Code Manager]=N'${SourceCodeManager}', 
                [Adminstrator]=${rAdminstrator},[Last User Modified]=N'${userID}',[Last Date Modified]=GETDATE(), 
                [OrganizationCode] = N'${OrganizationCode}', [OrganizationLevel]='${OrganizationLevel}', [MasterTable11] = N'${masterTable11}'
                WHERE [RowID] = ${RowID};`;              
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSQL);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Thành công", "Bạn đã cập nhật "+ Codestr +" - "+Name.toString()+" thành công!!!", 's', null);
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
            let strSql = `UPDATE [${table}] set [Active] = 104,[Status]= 104
            WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID,0)};`;
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Thành công", "Bạn đã xóa "+AccessData.IsDBNULL(itemSelect.UserID,'') +" - "+AccessData.IsDBNULL(itemSelect.Name,'')+" thành công!!!", 's', null);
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
        LEFT JOIN [DataIntLookup] d ON e.[Sex] = d.[Code] WHERE d.[YourReference] = N'gen'
        ORDER BY e.[No_];`;       
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    text: item.Name,
                    label: item.No + " " + item.Name,
                    value: item.No
                }));
                setListEmp(ListData);
            }
        }
        setLoading(false);
    }
    const [listSrcCode, setListSrcCode] = useState([]);
    const getListSrcCode = async () => {
        setLoading(true);
        let strSQL = `SELECT s.[RowID],s.[Code],s.[Description],s.[Short Name] [ShortName],d.[Description] [TypeName],s.[Address],s.[Phone No_] [PhoneNo]
        FROM [Source Code] s LEFT JOIN [DataIntLookup] d ON s.[Type] = d.[Code] WHERE d.[Type] =1 AND d.[YourReference] = 'sc'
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
    const getListRespon = async () => {
        setLoading(true);
        let strSQL = `SELECT r.[RowID],r.[Code],r.[Name],r.[Address] [Address],r.[Phone No_] [PhoneNo],r.[Source Code] [SourceCode]  FROM [Responsibility Center] r
        ORDER BY r.[Code]`;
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
    const getListLocation = async () => {
        setLoading(true);
        let strSQL = `SELECT r.[RowID],r.[Code],r.[Name],r.[Address] [Address],r.[Source Code] [SourceCode],r.[Responsibility Center] [ResponsibilityCenter]  FROM [Location] r
         ORDER BY r.[Code];`;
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
        ORDER BY r.[No_];`;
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
        FROM [Customer] v WHERE 1=1 AND v.[No_] != '' ORDER BY v.[No_];`;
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
    const CaseEmployee = (v) =>{
        setEmployeeNo(v);
        if(v.toString().length >0){
            const Data = listEmp.filter((item) => {
                return item.value === v.toString();
            });
            if(Data.length >0){
                setName(Data[0].text);
            }
            else{
                setName("");
            }
        }
        else{
            setName("");
        }
    }
    const [ListOrganizationCode, setListOrganizationCode] = useState([]);
    const getListOrganizationCode = async () => {
        setLoading(true);
        let strSQL = `select [OrganizationCode] [Code], [OrganizationName] [Description] from [Organization];`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code
                }));
                setListOrganizationCode(ListData);
            }
        }
        setLoading(false);
    }
    const [ListOrganizationLevel, setListOrganizationLevel] = useState([]);
    const getListOrganizationLevel = async () => {
        setLoading(true);
        let strSQL = `select [Code], [Description] from DataIntLookup where [YourReference] = 'OrganizationLevel' and [Type] = 70;`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code
                }));
                setListOrganizationLevel(ListData);
            }
        }
        setLoading(false);
    }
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
        setTextSearch('');
        let strSQL = `SELECT b.[RowID],a.[Code],a.[Name],a.[Hide],a.[Parent],a.[ParentMenu],a.[Link],a.[Icon],a.[Sort],
                b.[All],b.[Read],b.[Add],b.[Edit],b.[Delete],b.[Blocked],b.[Last Date Modified],b.[LoginID],b.[UserID]
                FROM [SystemMenu] a WITH(NOLOCK) JOIN [SystemMenuGrand] b WITH(NOLOCK) ON a.[Code]=b.[Code]
                WHERE 1=1 AND b.[UserID]=N'${AccessData.IsDBNULL(itemSelect.UserID,'')}'        
                ORDER BY a.[Code],a.[Sort],a.[Name];`;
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
        let fp = PageF -1; 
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
                    OpenNotic(0, "Thành công", "Bạn đã thêm phân quyền thành công!!!", 's', null);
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

            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Thành công", "Bạn đã xóa phân quyền thành công!!!", 's', null);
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
    // const CreateQRCodeImage = async () => {
    //     setLoading(true);       
    //         let strSQL = `select [User ID] [UserID],[MasterTable11] [QRCode] from [User Setup]`;
    //         let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    //         if (h) {
    //         let list = h.value[0];
    //         let listImageName = [""];
    //         let listContent = "";
    //         for(let i = 0; i < list.length;i++){
    //         listImageName[i] = await AccessData.GetTextWithOutSpecialCharacter(list[i].UserID);
    //       }                  
    //       for(let i =0;i<list.length;i++) {
    //           if(i === list.length - 1) {
    //           listContent += list[i].QRCode + "|" + listImageName[i];
    //           }
    //           else {
    //           listContent += list[i].QRCode + "|" + listImageName[i] +";";
    //           }
    //       }
    //         let pC = await AccessData.APICreateImageCodeToServer(idsql,pwsql,1,listContent,"",userID);
    //         if(pC.value[0].toString() === "success"){
    //             let strSql = "";
    //             for(let i=0;i<listImageName.length;i++){                   
    //                 strSql += `UPDATE [User Setup] set [QRCodeFile] = '${listImageName[i]}' where [User ID] = '${list[i].UserID}';`;
    //             }
    //             let pD = await AccessData.SetDatabase(idsql,pwsql, strSql);
    //             if (pD.value[0].toString() === "success") 
    //                 {
    //                 OpenNotic(0,"Success", "Bạn đã tạo QRCode thành công!!!", 's', null);
    //                 await GetListDef(PageF);
    //                 CloseModal();
    //                 ResetValueColumn();
    //                 }
    //             else{
    //                 console.log(pD.value[0].toString());
    //                 OpenNotic(0,"Error", "Lỗi không thể tạo??? " + pD.value[0].toString(), 'e', null);
    //                 }    
    //         }               
    // }
    //     setLoading(false);
    // }
    // const CreateQRCodeImageUser = async (itemUser) => {
    //     setLoading(true);
    //     let imageName = await AccessData.GetTextWithOutSpecialCharacter(itemUser.UserID);
    //     let content = itemUser.MasterTable11;
    //     console.log(content ,"-", imageName);
    //     let pC = await AccessData.APICreateImageCodeToServer(idsql,pwsql,0,content,imageName,userID);                                  
    //             if(pC.value[0].toString() === "success"){                          
    //                 let strSql = `UPDATE [User Setup] set [QRCodeFile] = '${imageName}' where [User ID] = '${itemUser.UserID}';`; 
    //                 let pD = await AccessData.SetDatabase(idsql,pwsql, strSql);
    //                 if (pD.value[0].toString() === "success") 
    //                     {
    //                     OpenNotic(0,"Success", "Bạn đã tạo QRCode thành công!!!", 's', null);
    //                     await GetListDef(PageF);
    //                     CloseModal();
    //                     ResetValueColumn();
    //                     }
    //                 else{
    //                     console.log(pD.value[0].toString());
    //                     OpenNotic(0,"Error", "Lỗi không thể tạo??? " + pD.value[0].toString(), 'e', null);
    //                     }    
    //             }        
    //     setLoading(false);
    // }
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
    useEffect(() => {       
        GetListDef(1);
        let t =AccessData.CheckRolesUser(UserRoles,codemenu);
        setMenuRoles(t[0]);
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
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                {/* <BsArrowLeft
                    className="self-center mr-2"
                    size={16}
                    onClick={() => {
                        props.handler("", -1);
                    }}
                />
                <p className="self-center font-medium">{scrname}</p> */}
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <BsArrowClockwise size={18} color='#fff' />
                        </div>                         
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1)?(
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={()=>{OpenModal(1,"Thêm mới dữ liệu","",'',null) }}>
                            <FaPlus size={18} color='#fff'/>
                        </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) >0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect)}}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Cảnh báo", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.UserID, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)}      
                        {parseInt(itemSelect.RowID) > 0 ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin' onClick={() => { OpenModal(22, "Xem dữ liệu", "", '', itemSelect) }}>
                                <BsInfo size={20} color='#fff' />
                            </div>
                        ) : (null)}   
                        {/* {parseInt(itemSelect.RowID) > 0 ? (
                            <div className='divbutonH bg-[#02c41c]' title='Tạo QRCode cho user' 
                            onClick={() => { OpenModal(5, "Warning", `Bạn chắc chắn muốn tạo QRCode cho User - ${itemSelect.UserID}???\r\n `, 'w', null) }}
                            >
                                <IoQrCodeSharp size={16} color='#fff' />
                            </div>
                        ) : (null)}   
                        {parseInt(MenuRoles.All) === 1 ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Tạo QRCode cho toàn bộ user' 
                            onClick={() => { OpenModal(4, "Warning", "Bạn chắc chắn muốn tạo QRCode???\r\n ", 'w', null) }}
                            >
                                <IoQrCodeSharp size={16} color='#fff' />
                            </div>
                        ) : (null)}   */}
                        <div title='Tạo mã QRCode'>
                           {(parseInt(MenuRoles.All) === 1) ? (
                            <CreateQRCodeSelectUser
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={() => GetListDef(1)}
                                PageRecord={PageRecord}
                                //mainNo={docNo}
                                setNotic={setNotic}
                                //itemSelect={itemSelect}
                                userID={userID}
                            />
                            ) : null}
                        </div>  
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
                    <div className="h-[500px] w-screen overflow-auto my-1">
                        <table className="table-auto w-full">
                            <thead className="sticky -top-[1px]">
                                <tr>                                   
                                    <th className='whitespace-nowrap '>{"STT"}</th>
                                    <th className='whitespace-nowrap '>{"User ID"}</th>
                                    <th className='whitespace-nowrap '>{"Mã NV"}</th>
                                    <th className='whitespace-nowrap '>{"Họ & tên"}</th>
                                    <th className='whitespace-nowrap '>{"Mã chi, đảng bộ"}</th>
                                    <th className='whitespace-nowrap '>{"Chức vụ"}</th>
                                    <th className='whitespace-nowrap '>{"QR Code"}</th>
                                    <th className='whitespace-nowrap '>{"GS từ ngày"}</th>
                                    <th className='whitespace-nowrap '>{"GS đến ngày"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-16'>{"Chi nhánh"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"TTPP"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"Mã Kho"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"Chi nhánh QL"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"TTPP QL"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"Mã Kho QL"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"NQ được chọn"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"User password"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"?Adminstrator"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"?Customer"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"Khách hàng"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"?Default Ticket"}</th>
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"Actived"}</th>
                                    {/* <th className='w-20 max-w-20'>{"Status"}</th> */}
                                    <th className='whitespace-nowrap w-20 max-w-20'>{"LoginID"}</th>
                                    <th className='whitespace-nowrap '>{"Date"}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter.map((item,i) => {
                                    let cs = ""; 
                                    if(parseInt(item.Active)===104 || parseInt(item.Active)===0){cs = "trDeleted";} 
                                    if(item.RowID === itemSelect.RowID){cs = "trSelect";}
                                    return(
                                        <tr className={`${cs}`} key={i} onClick={()=>{ClickRow(item)}}>
                                            <td>{i+1}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.UserID, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.EmployeeNo, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.Name, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.OrganizationCode, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.Description, "")}</td>
                                            {/* <td>{AccessData.IsDBNULL(item.MasterTable11, "")}</td> */}
                                            <Cell >{item.QRCodeFile ? <IoQrCodeSharp size={12} className='m-auto cursor-pointer' onClick={() => {
                                            setOpenImage(item.QRCodeFile);
                                            }} color='blue'/> : null}</Cell>
                                            <td className='whitespace-nowrap'>{moment(new Date(item.AllowPostingFrom)).format('DD/MM/yyyy')}</td>
                                            <td className='whitespace-nowrap'>{moment(new Date(item.AllowPostingTo)).format('DD/MM/yyyy')}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{AccessData.IsDBNULL(item.SourceCode, "")}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{AccessData.IsDBNULL(item.ResponsibilityCenter, "")}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{AccessData.IsDBNULL(item.LocationCode, "")}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{AccessData.IsDBNULL(item.SourceCodeManager, "")}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{AccessData.IsDBNULL(item.ResponsibilityCenterManager, "")}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{AccessData.IsDBNULL(item.Location, "")}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{AccessData.IsDBNULL(item.Banks, "")}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{AccessData.isHidePwd(item.MasterTable9)}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{parseInt(item.Adminstrator)===1?(<MdOutlineCheckBox className="m-auto" size={16} color='#1c00d4'/>):(null)}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{parseInt(item.Adminstrator)===104?(<MdOutlineCheckBox className="m-auto" size={16} color='#1c00d4'/>):(null)}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{AccessData.IsDBNULL(item.CustomerName, "") + " " + AccessData.IsDBNULL(item.CustomerNo, "")}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{parseInt(item.MasterTable7) === 1 ? (<MdOutlineCheckBox className="m-auto" size={16} color='#1c00d4'/>):(null)}</td>
                                            <td className='whitespace-nowrap w-20 max-w-20'>{parseInt(item.Active)===1?(<MdOutlineCheckBox className="m-auto" size={16} color='#1c00d4'/>):(parseInt(item.Active)===104?(<MdBlockFlipped title='Deleted' className="m-auto" size={16} color='#ff0000'/>):(null))}</td>
                                            {/* <td className='w-20 max-w-20'>{AccessData.IsDBNULL(item.Statusname, 0)}</td> */}
                                            <td className='whitespace-nowrap w-20 max-w-20'>{AccessData.IsDBNULL(item.LastUserModified, "")}</td>
                                            <td className='whitespace-nowrap '>{moment(new Date(item.LastDateModified)).format('DD/MM/yyyy HH:mm:ss')}</td>
                                        </tr>
                                    );                                
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <div className='divPagination'>
                                <div className='divbutonPag bg-[#3590d2] cursor-pointer' title='Xem thông tin' onClick={()=>{NextPreviousList(parseInt(PageF-1))}}>
                                    <BsFillSkipBackwardFill size={14} color='#fff' />
                                </div>
                                <p className='pPagination'>{"Show record " + AccessData.FormatCurrency(frRecord, 0, ',') + "-" + AccessData.FormatCurrency(toRecord, 0, ',') + "/" + AccessData.FormatCurrency(ListRecord, 0, ',')}</p>
                                <div className='divbutonPag bg-[#3590d2] cursor-pointer' title='Xem thông tin'  onClick={()=>{NextPreviousList(parseInt(PageF+1))}}>
                                    <BsFillSkipForwardFill size={14} color='#fff' />
                                </div>
                            </div>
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
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(204, "Cảnh báo", "Bạn chắc chắn muốn xóa phân quyền???\r\n" + AccessData.IsDBNULL(itemSelectSG.Code, '') + " - " + AccessData.IsDBNULL(itemSelectSG.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)}                
                        {/* <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin'>
                            <BsInfo size={20} color='#fff'/>
                        </div>                   
                        <div className='divbutonH bg-[#0F3ED5]' title='Xác nhận thông tin'>
                            <p className='pbutonH'>1</p>
                        </div>                   
                        <div className='divbutonH bg-[#0F3ED5]' title='Xác nhận thông tin'>
                            <p className='pbutonH'>2</p>
                        </div>                 
                        <div className='divbutonH bg-[#0F3ED5]' title='Xác nhận thông tin'>
                            <p className='pbutonH'>3</p>
                        </div>                 
                        <div className='divbutonH bg-[#0F3ED5]' title='Xác nhận thông tin'>
                            <p className='pbutonH'>4</p>
                        </div> */}
                        <div className='flex ml-auto'>
                            <div className='divSearchH'>                            
                                <input type="text" id="txtsearchD" value={textSearchSG} onChange={(e)=>{searchListSystemGrand(e.target.value)}} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0 bg-transparent" placeholder="Search here..."/>
                            </div>
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(501, "Lọc dữ liệu phân quyền", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className="h-[500px] w-screen overflow-auto my-1">
                        <table className="table-auto w-full">
                            <thead className="sticky -top-[1px]">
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
                                    let isRoles = AccessData.IsDBNULL(item.isRoles, '');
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
                            <div className='divPagination'>
                                <div className='divbutonPag bg-[#3590d2] cursor-pointer' title='Xem thông tin' onClick={() => { NextPreviousListSystemGrand(parseInt(PageSGF - 1)) }}>
                                    <BsFillSkipBackwardFill size={14} color='#fff' />
                                </div>
                                <p className='pPagination'>{"Show record " + AccessData.FormatCurrency(frRecordSG, 0, ',') + "-" + AccessData.FormatCurrency(toRecordSG, 0, ',') + "/" + AccessData.FormatCurrency(ListRecordSG, 0, ',')}</p>
                                <div className='divbutonPag bg-[#3590d2] cursor-pointer' title='Xem thông tin' onClick={() => { NextPreviousListSystemGrand(parseInt(PageSGF + 1)) }}>
                                    <BsFillSkipForwardFill size={14} color='#fff' />
                                </div>
                            </div>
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
            {notic?.result ? (
                <>
                    <div className="modal" id="md1">
                        <div className="modaldiv2">
                            <Notic
                                type={0}
                                title={notic.result === "success" ? "Thành công" : "Lỗi"}
                                content={notic.message}
                                typeW={notic.result === "success" ? "s" : "e"}
                                clear={() => setNotic(null)}
                            />
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : null}
            {loading === true && showModal === false && showNotic === false ? (
                <>
                    <Loading />
                </>
            ) : (null)}
            {openImage ? 
            <ModalImage
            close={setOpenImage}
            title={`[#${itemSelect.UserID}]`}
            >
                <div
                        className={`w-auto h-auto`}
                    >
                            {openImage ? <img src={`${URLUploadFile}QRCode/${openImage}.png`} alt={"QRCodeFile"} className='w-auto h-auto mx-auto' /> : null}
                        <div className='mt-10'>                       
                        <div className="flex justify-between">
                        <Label name={"Người tham dự:"}></Label>
                        <Label className={'font-bold'} name={itemSelect.Name}></Label>
                        </div>   
                        <div className="flex justify-between">
                        <Label name={"Mã người tham dự:"}></Label>
                        <Label className={'font-bold'} name={itemSelect.EmployeeNo}></Label>
                        </div> 
                        <div className="flex justify-between">
                        <Label name={"Cấp bậc, chức vụ:"}></Label>
                        <Label className={'font-bold'} name={itemSelect.Description}></Label>
                        </div>
                        {/* <div className="flex justify-between">
                        <Label name={"Số ghế:"}></Label>
                        <Label className={'font-bold'} name={itemSelect.Seat}></Label>
                        </div> */}
                        </div>  
                    </div>  

            </ModalImage> : null}
        </div>
    );
}

