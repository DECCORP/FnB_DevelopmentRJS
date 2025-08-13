import { useEffect, useState } from 'react';
import { debounce, parseInt } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
//import { VscLaw } from 'react-icons/vsc';
import axios from 'axios';
import { GrClose } from "react-icons/gr";
import { IoIosTrash,IoMdCheckbox } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { Select } from "antd";
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { Label, Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from "../../../Common/TableAutomatic";
import { MdOutlineCheckBoxOutlineBlank } from 'react-icons/md';
import { BsArrowClockwise, BsSearch } from 'react-icons/bs';
import { FaPlus } from 'react-icons/fa';
import { RiEdit2Line } from 'react-icons/ri';
import { TfiFilter } from 'react-icons/tfi';


export default function Vendor(props) {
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
    const [Tabview] = useState('g');
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');

    //Data addnew
   
    // const [Open, setOpen] = useState("");
    // const [Open2, setOpen2] = useState("");
    const initVendor = {
        No: "",
        Name: "",
        SearchName: "",
        VendorTemplateCode: "",
        VendorGroup: "",
        VATRegistrationNo: "",
        Type: 0,
        TaxLiable: 0,
        VendorPostingGroup: "",
        VATBusPostingGroup: "",
        PaymentTermsCode: "",
        CreditLimit: "",
        PhoneNo: "",
        EMail: "",
        Address: "",
        County: "",
        City: "",
        CountryCode: "",
        CurrencyCode: "",
        No2: "",
        Blocked: 0,
        Status: 0,
        LastDateModified: moment(Date.now()).format('yyyy/MM/DD'),
        LoginID: userID,
        RowID: 0,
    }
    //const dataUpdate = Object.keys(initVendor);
    const [vendor, setVendor] = useState(initVendor);
    const handlerChange = (e) => {
        const { name, value } = e.target;
        setVendor(pre => ({
            ...pre,
            [name]: value,
        }));
    }
    const handlerChangeList = (name, value) => {
        if(name==="City"){
            let newData = listCounty.filter((item) => {                
                return item.item.City === value;
            }); 
            setListCountyF(newData);
        }else{
            setVendor(pre => ({
                ...pre,
                [name]: value,
            }));
        }
    }
    
    // const rowUpdate = [
    //     "[Name]",
    //     "[Search Name]",
    //     "[Vendor Template Code]",
    //     "[Vendor Group]",
    //     "[VAT Registration No_]",
    //     "[Type]",
    //     "[Tax Liable]",
    //     "[Vendor Posting Group]",
    //     "[VAT Bus_ Posting Group]",
    //     "[Payment Terms Code]",
    //     "[Credit Limit]",
    //     "[Phone No_]",
    //     "[E-Mail]",
    //     "[Address]",
    //     "[County]",
    //     "[City]",
    //     "[Country Code]",
    //     "[Currency Code]",
    //     "[No_ 2]",
    //     "[Blocked]",
    //     "[Status]",
    //     "[Last Date Modified]",
    //     "[Login ID]"
    // ]
    // const listTypeOfVendor = [   
    //     ""+ typeof initVendor.No,    
    //     ""+ typeof initVendor.Name,
    //     ""+ typeof initVendor.SearchName,
    //     ""+ typeof initVendor.VendorTemplateCode,
    //     ""+ typeof initVendor.VendorGroup,
    //     ""+ typeof initVendor.VATRegistrationNo,
    //     ""+ typeof initVendor.Type,
    //     ""+ typeof initVendor.TaxLiable,
    //     ""+ typeof initVendor.VendorPostingGroup,
    //     ""+ typeof initVendor.VATBusPostingGroup,
    //     ""+ typeof initVendor.PaymentTermsCode,
    //     ""+ typeof initVendor.CreditLimit,
    //     ""+ typeof initVendor.PhoneNo,
    //     ""+ typeof initVendor.EMail,
    //     ""+ typeof initVendor.Address,
    //     ""+ typeof initVendor.County,
    //     ""+ typeof initVendor.City,
    //     ""+ typeof initVendor.CountryCode,
    //     ""+ typeof initVendor.CurrencyCode,
    //     ""+ typeof initVendor.No2,
    //     ""+ typeof initVendor.Blocked,
    //     ""+ typeof initVendor.Status,
    //     ""+ typeof initVendor.LastDateModified,
    //     ""+ typeof initVendor.LoginID
    // ]
    
    //List  
    const [listVendorTemplateCode, setListVendorTemplateCode] = useState([]);
    const [listVendorGroup, setListVendorGroup] = useState([]);
    const [listVendorPostingGroup, setListVendorPostingGroup] = useState([]);
    const [listVATBusPostingGroup, setListVATBusPostingGroup] = useState([]);
    const [listPaymentTermsCode, setListPaymentTermsCode] = useState([]);
    const [listCounty, setListCounty] = useState([]);
    const [listCountyF, setListCountyF] = useState([]);
    const [listCity, setListCity] = useState([]);
    const [listCountryCode, setListCountryCode] = useState([]);
    const [listCurrencyCode, setListCurrencyCode] = useState([]);
    //Parameter
    const [FFName, setFFName] = useState("");
    const [FFVendorTemplate, setFFVendorTemplate] = useState("");
    //const [ListFFVendorTemplate, setListFFVendorTemplate] = useState([]);
    const [FFBlock,setFFBlock] = useState(0);
    //const [ListFFBlock, setListFFBlock] = useState([]);

    //Alert useState
    // const [strErr, setStrErr] = useState("");
    // const [strComp, setStrComp] = useState("");
    // const [mdAlert, setMdAlert] = useState(false);
    // const [hideCloseAlert, setHideCloseAlert] = useState(false);
    // const [titleAlert, setTitleAlert] = useState("");
    // const [desAlert, setDesAlert] = useState("");
    // const [typeAlert, setTypeAlert] = useState(0);
    // const [typeBGAlert, setTypeBGAlert] = useState(0);
    // const [mdAlertNotic, setMdAlertNotic] = useState(false);
    // const [hideCloseAlertNotic, setHideCloseAlertNotic] = useState(false);
    // const [titleAlertNotic, setTitleAlertNotic] = useState("");
    // const [desAlertNotic, setDesAlertNotic] = useState("");
    // const [typeAlertNotic, setTypeAlertNotic] = useState(0);

    //Other useState
    //const [SOLColumn, setSOLColumn] = useState([]);
    //const [srcOrder] = useState(props.data.srcOrder[0]);
    //const [pageRow, setPageRow] = useState(1);
    //const [URLAPI] = useState(props.data.URLAPI[0]);
    const [URLAPI] = useState(AccessData.getURLAPI());

    //Function List
    const getListVendorTemplateCode = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code], e.[Description] FROM [Vendor Template] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);


        if (h) {
            let p = h.value[0];
            if (p) {

                const ListData = p.map((item) => ({
                    label: item.Description,
                    value: item.Code
                }));
                setListVendorTemplateCode(ListData);
            }
        }
        setLoading(false);
    }
    const GetListVendorGroup = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code], e.[Description] FROM [Vendor Group] e ORDER BY e.[Code]`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Description,
                    value: item.Code
                }));
                setListVendorGroup(ListData);
            }
        }
        setLoading(false);
    }
    const GetListVendorPostingGroup = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code], e.[Description] FROM [Vendor Posting Group] e ORDER BY e.[Code]`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Description,
                    value: item.Code
                }));
                setListVendorPostingGroup(ListData);
            }
        }
        setLoading(false);
    }
    const getListVATBusPostingGroup = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code], e.[Description] FROM [VAT Business Posting Group] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Description,
                    value: item.Code
                }));
                setListVATBusPostingGroup(ListData);
            }
        }
        setLoading(false);
    }
    const getListPaymentTermsCode = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code], e.[Description] FROM [Payment Term] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " - " + item.Description,
                    value: item.Code
                }));
                setListPaymentTermsCode(ListData);
            }
        }
        setLoading(false);
    }
    const getListCounty = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Name],e.[City] FROM [County] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Name + " " + item.Code,
                    value: item.Code,
                    item:item
                }));
                setListCounty(ListData);
            }
        }
        setLoading(false);
    }
    const getListCity = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code], e.[City],e.[Search City] [Name] FROM [Post Code] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Name +" " +item.City,
                    value: item.City
                }));
                setListCity(ListData);
            }
        }
        setLoading(false);
    }
    const getListCountryCode = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code], e.[Description] FROM [Country] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Description,
                    value: item.Code
                }));
                setListCountryCode(ListData);
            }
        }
        setLoading(false);
    }
    const getListCurrencyCode = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code], e.[Description] FROM [Currency] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Description,
                    value: item.Code
                }));
                setListCurrencyCode(ListData);
            }
        }
        setLoading(false);
    }

    
    const ListFFBlock = [{value:0,label:"0.Không khóa"},{value:1,label:"1.Đã khóa"}];
    const OpenModal = (type, title, content, typeW, item) => {
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        if (type === 1) {

            setVendor(initVendor);
            // setOpen(false);
            // setOpen2(false);
        } else if (type === 2 || type === 22) {
            // setNo(AccessData.IsDBNULL(item.No, ""));
            // setTemp(AccessData.IsDBNULL(item.No, ""));
            // setName(AccessData.IsDBNULL(item.Name, ""));
            // setAddress(AccessData.IsDBNULL(item.Address, ""))
            // setTypeNo(AccessData.IsDBNULL(item.Type, 0));
            // setType(AccessData.IsDBNULL(item.eType, ""));
            // setPhoneNo(AccessData.IsDBNULL(item.PhoneNo, ""));
            // setSourceCode(AccessData.IsDBNULL(item.SourceCode, ""));
            // setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ""));
            // setAssetNo(AccessData.IsDBNULL(item.dAssetNo, ""));
            // setAssetNoCode(AccessData.IsDBNULL(item.AssetNo, 0));
            // setUseADCS(AccessData.IsDBNULL(item.UseADCS, 0));
            // setInventoryValueZero(AccessData.IsDBNULL(item.fInventoryValueZero, ""));
            // setInventoryValueZeroNo(AccessData.IsDBNULL(item.InventoryValueZero, 0));
            // setCheckApplyLocation(AccessData.IsDBNULL(item.CheckApplyLocation, 0));
            // setTransferDate(AccessData.IsDBNULL(item.CheckApplyLocation, 0));
            // setTotaling(AccessData.IsDBNULL(item.Totaling, 0));
            // setOpen(false);
            // setOpen2(false);
            // setRowID(AccessData.IsDBNULL(item.RowID, 0));
            
            setVendor(item);
        }
        else if (type === 500) {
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
        } else if (typeModal === 1 || typeModal === 2 || typeModal === 22) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        {/* <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Mã NCC(*):</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline02" type="text" value={No} onChange={(e) => setNo(e.target.value)} />
                            </div>
                        </div> */}
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name="Tên:" required />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.Name} name="Name" onChange={handlerChange} />
                            </div>
                        </div>                        
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name="Mã số thuế:" required />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.VATRegistrationNo} name="VATRegistrationNo" onChange={handlerChange} />
                            </div>
                        </div><div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name="Nhóm ĐK NCC:" required />
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" showSearch={true} optionFilterProp="children" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.VendorPostingGroup} onChange={(value) => { handlerChangeList("VendorPostingGroup", value) }}>
                                        {listVendorPostingGroup.map(({ label, value }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name="Nhóm ĐT VAT:" required />
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" showSearch={true} optionFilterProp="children" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.VATBusPostingGroup} onChange={(value) => { handlerChangeList("VATBusPostingGroup", value) }}>
                                        {listVATBusPostingGroup.map(({ label, value }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>               
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-1">
                                <Label name="Mã tiền tệ:" required />
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" showSearch={true} className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.CurrencyCode} onChange={(value) => { handlerChangeList("CurrencyCode", value) }}>
                                        {listCurrencyCode.map(({ label, value }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tên tìm nhanh:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.SearchName} name="SearchName" onChange={handlerChange} />
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Số điện thoại:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="number" value={vendor.PhoneNo} name="PhoneNo" onChange={handlerChange} />
                            </div>
                        </div><div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Địa chỉ:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.Address} name="Address" onChange={handlerChange} />
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Thành phố:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" showSearch={true} optionFilterProp="children" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.City} onChange={(value) => { handlerChangeList("City", value) }}>
                                        {listCity.map(({ label, value }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Quận/huyện:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" showSearch={true} optionFilterProp="children" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.County} onChange={(value) => { handlerChangeList("County", value) }}>
                                        {listCountyF.map(({ label, value }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Mã quốc gia:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" showSearch={true} optionFilterProp="children" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.CountryCode} onChange={(value) => { handlerChangeList("CountryCode", value) }}>
                                        {listCountryCode.map(({ label, value }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">E-mail:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.EMail} name="EMail" onChange={handlerChange} />
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Phân Loại NCC:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" showSearch={true} optionFilterProp="children" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.VendorTemplateCode} onChange={(value) => { handlerChangeList("VendorTemplateCode", value) }}>
                                        {listVendorTemplateCode.map(({ label, value }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Nhóm NCC:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" showSearch={true} optionFilterProp="children" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.VendorGroup} onChange={(value) => { handlerChangeList("VendorGroup", value) }}>
                                        {listVendorGroup.map(({ label, value }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Có hợp đồng:</label>
                            </div>
                            <div className="w-2/3 py-1 border-[#d6d6d6] border rounded-md">
                                {parseInt(vendor.Type) === 1 ? (
                                    <IoMdCheckbox size={20} color='#1c00d4' className="cursor-pointer" onClick={() => { handlerChangeList("Type", 0) }} />
                                ) : (
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#1c00d4' className="cursor-pointer" onClick={() => {handlerChangeList("Type", 1); }} />
                                )}
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Có hóa đơn:</label>
                            </div>
                            <div className="w-2/3 py-1 border-[#d6d6d6] border rounded-md">
                                {parseInt(vendor.TaxLiable) === 1 ? (
                                    <IoMdCheckbox size={20} color='#1c00d4' className="cursor-pointer" onClick={() => { handlerChangeList("TaxLiable",0); }} />
                                ) : (
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#1c00d4' className="cursor-pointer" onClick={() => { handlerChangeList("TaxLiable",1); }} />
                                )}
                            </div>
                        </div>                        
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Kỳ Hạn TT:</label>
                            </div>
                            <div className="w-3/4">
                                <div className="relative mt-auto">
                                    <Select mode="" showSearch={true} optionFilterProp="children" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.PaymentTermsCode} onChange={(value) => { handlerChangeList("PaymentTermsCode", value) }}>
                                        {listPaymentTermsCode.map(({ label, value }) => (
                                            <Select.Option value={value} key={label}>{label}</Select.Option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Hạn mức công nợ:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="number" value={vendor.CreditLimit} name="CreditLimit" onChange={handlerChange} />
                            </div>
                        </div>         
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Mã cũ:</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.No2} name="No2" onChange={handlerChange} />
                            </div>
                        </div>

                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Bị khóa:</label>
                            </div>
                            <div className="w-2/3 py-1 border-[#d6d6d6] border rounded-md">
                                {parseInt(vendor.Blocked) === 1 ? (
                                    <IoMdCheckbox size={20} color='#1c00d4' className="cursor-pointer" onClick={() => { handlerChangeList("Blocked" , 0) }} />
                                ) : (
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#1c00d4' className="cursor-pointer" onClick={() => { handlerChangeList("Blocked" , 1) }} />
                                )}
                            </div>
                        </div>
                        {/* <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Người dùng(*):</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={LoginID} onChange={(e) => setLoginID(e.target.value)} />
                            </div>
                        </div>
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Ngày điều chỉnh:</label>
                            </div>
                            <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline02" type="date" placeholder='' value={LastDateModified}
                                    onChange={(e) => { setLastDateModified(e.target.value) }} />
                            </div>
                        </div> */}
                        {/* <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Status(*):</label>
                            </div>
                            <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="number" value={vendor.Status} name="Status" onChange={handlerChange} />
                            </div>
                        </div> */}
                    </div>
                    <div className="footerModal">
                        {parseInt(vendor.RowID) < 1 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}
                        {parseInt(vendor.RowID) > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}
                        <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
                            Hủy bỏ
                        </button>
                    </div>
                </div>
            );
        }   else if(typeModal===104){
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
                            type="button" onClick={() => {CloseModal();setVendor(initVendor);}}>
                            No
                        </button>
                    </div>
                </div>
            );
        }



        else if (typeModal === 500) {//Form filter
            return (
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
                                    Tên:
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline-full-name" type="text" value={FFName} onChange={(e) => { setFFName(e.target.value) }} />
                            </div>
                        </div>
                        <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]" >
                                    Nhóm NCC:
                                </label>
                            </div>
                            <div className="md:w-2/3">
                                <div className="relative mt-auto">
                                    <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={FFVendorTemplate} onChange={(value) => { setFFVendorTemplate(value); }}>
                                        {listVendorTemplateCode.map(({ label, value }) => {
                                            return <Select.Option value={value} key={label}>{label}</Select.Option>
                                        })}
                                    </Select >
                                </div>
                            </div>
                        </div>
                        <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]" >
                                    Khóa:
                                </label>
                            </div>
                            <div className="md:w-2/3">
                                <div className="relative mt-auto">
                                    <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" value={FFBlock} onChange={(value) => { setFFBlock(value); }}>
                                        {ListFFBlock.map(({ label, value }) => {
                                            return <Select.Option value={value} key={label}>{label}</Select.Option>
                                        })}
                                    </Select >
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
        setTypeWNotic(typeW);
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

    //useState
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


    const ResetValueColumn = () => {//
        // setNo("");
        // setName("");
        // setSearchName("");
        // setVendorTemplateCode("");
        // setVendorGroup("");
        // setType(0);
        // setTaxLiable(0);
        // setVendorPostingGroup("");
        // setVATBusPostingGroup("");
        // setPaymentTermsCode("");
        // setCreditLimit(0);
        // setVATRegistrationNo("")
        // setPhoneNo("");
        // setEMail("");
        // setAddress("");
        // setCounty("");
        // setCity("");
        // setCountryCode("");
        // setCurrencyCode("VND");
        // setNo2("");
        // setBlocked(0);
        // setRowID(0);
        // setLastDateModified(moment(new Date()).format('yyyy/MM/DD'));
        // setStatus(0);
        setVendor(initVendor);
        setListCountyF([]);
        setItemSelect([]);
    }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT c.[RowID],c.[No_] [No],d.[Description] [dVendorGroup],e.[Description] [ePaymentTemplate],c.[Name],c.[Search Name] [SearchName],c.[Name 2] [Name2],c.[Address],c.[Address 2] [Address2],c.[City], c.[Contact],c.[Phone No_] [PhoneNo], 
                c.[Telex No_] [TelexNo],c.[Our Account No_] [OurAccountNo],c.[Territory Code] [TerritoryCode],c.[Budgeted Amount] [BudgetedAmount],c.[Credit Limit] [CreditLimit], 
                c.[Vendor Posting Group] [VendorPostingGroup],c.[Currency Code] [CurrencyCode],c.[Language Code] [LanguageCode],c.[Statistics Group] [StatisticsGroup], c.[Payment Terms Code] [PaymentTermsCode], 
                c.[Purchaser Code] [PurchaserCode],c.[Shipment Method Code] [Shipment Method Code],c.[Shipping Agent Code] [ShippingAgentCode],c.[Pay-to Vendor No_] [Pay-to Vendor No_], 
                c.[Country Code] [CountryCode],c.[Blocked],c.[Priority],c.[Payment Method Code] [PaymentMethodCode],c.[Account Type] [AccountType], 
                c.[Last Date Modified] [LastDateModified],c.[Prices Including VAT] [PricesIncludingVAT],c.[Fax No_] [FaxNo],c.[Telex Answer Back] [TelexAnswerBack],c.[VAT Registration No_] [VATRegistrationNo], 
                c.[Gen_ Bus_ Posting Group] [GenBusPostingGroup],c.[Post Code] [PostCode],c.[County],c.[E-Mail] [EMail],c.[Totaling],c.[Tax Area Code] [TaxAreaCode],c.[Tax Liable] [TaxLiable],c.[VAT Bus_ Posting Group] [VATBusPostingGroup], 
                c.[Vendor Template Code] [VendorTemplateCode],c.[Location Code] [LocationCode],c.[Responsibility Center] [ResponsibilityCenter], 
                c.[Pmt Discount Amount] [PmtDiscountAmount],c.[Picture],c.[Longitude],c.[Latitude],c.[MCP],c.[Days of Grace] [DaysofGrace],c.[Vendor Group] [VendorGroup],c.[No_ 2] [No2],c.[Login ID] [LoginID], 
                c.[Birth Date] [BirthDate],c.[Source Code] [SourceCode],c.[Default Bank Account] [DefaultBankAccount], 
                c.[Last User Modified] [LastUserModified],c.[Base On] [BaseOn],c.[Vendor Group 2] [VendorGroup2],f.[Description] [StatusName], 
                c.[Internal],c.[Type],c.[Default Bank Name] [DefaultBankName],c.[Debit Limit (LCY)] [DebitLimit(LCY)],c.[Status],c.[CreateDate]
                FROM [Vendor] c LEFT JOIN [Vendor Group] d ON c.[Vendor Group]= d.[Code] LEFT JOIN [Payment Term] e on c.[Payment Terms Code]= e.[Code]
                LEFT JOIN [DataIntLookup] f ON c.[Status]=f.[Code] AND f.[YourReference] = 'master' AND f.[Type]=0
                Where c.[Blocked] = ${parseInt(FFBlock)}
                ${FFName!==""?`AND c.[Name] like N'${FFName}'`:``}
                ${FFVendorTemplate!==""?`AND c.[Vendor Template Code] like N'${FFVendorTemplate}'`:``}
                ORDER BY c.[No_];
                `;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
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
    const CheckVendorExisted = async (vatno, rid) => {
        let result = ({ value: [] });
        let strSQL = `SELECT TOP 1 [No_] [No] FROM [Vendor] WHERE Lower([VAT Registration No_]) = N'${vatno.toLowerCase()}'
        ${rid > 0?`AND [RowID] NOT IN (${rid})`:``};
        `;
        let xmls = AccessData.GetxlmsgetDatatable(idsql, pwsql, strSQL);
        await axios.post(URLAPI + 'GetDataTable',
            xmls, { headers: { 'Content-Type': 'text/xml; charset=utf-8' } }
        ).then((response) => {
            var str = response.data;
            var nStart = str.indexOf(">{");
            var nEnd = str.indexOf("}<");
            let arr = str.substring(nStart + 1, nEnd + 1);
            let obj = JSON.parse(arr);
            if (obj.Table.length > 0) {
                let l = obj.Table;
                let dno = AccessData.IsDBNULL(l[0]["No"], '');
                result.value.push(dno);
            }
        }).catch(function (error) { console.log(error); }).then(function () { }
        );
        return result;
    }
    const AddNewRow = async () => {
        setLoading(true);
        let check = true;
        let Error = "";
        if (vendor.Name.length < 1) {
            check = false;
            Error += "Tên Nhà Cung Cấp bắt buộc nhập!!!. ";
        } else if (vendor.VendorPostingGroup.length < 1) {
            check = false;
            Error += "Nhóm định khoản NCC bắt buộc nhập!!!. ";
        } else if (vendor.VATBusPostingGroup.length < 1) {
            check = false;
            Error += "Nhóm thuế VAT NCC bắt buộc nhập!!!. ";
        } else if (vendor.CurrencyCode.length < 1) {
            check = false;
            Error += "Mã tiền tệ bắt buộc nhập!!!. ";
        } else if (vendor.VATRegistrationNo.length < 1) {
            check = false;
            Error += "Mã số thuế NCC bắt buộc nhập!!!. ";
        }
        let vatno = vendor.VATRegistrationNo.toString().replace(/ /g, '');
        if (vatno.length < 1) {
            check = false;
            Error += "Mã số thuế không được rỗng!!!. ";
        } else {
            //(async () => {
            let P = await CheckVendorExisted(vatno, 0);
            let c = '';
            if (P) {
                c = AccessData.IsDBNULL(P.value[0], '');
            }
            if (c.length > 0 || c !== '') {
                check = false;
                Error += "Mã số thuế " + vatno + " đã tồn tại!!!";
            }
            //})();
        }
        if (check === false) {
            //setStrErr(Error);
            //setStrComp("");
            OpenNotic(0, "Error", Error, "e", null);
        } else {
            //setStrErr("");
            let strcolin = "[No_], [Name], [Search Name], [Vendor Template Code], [Vendor Group], [VAT Registration No_], [Type], [Tax Liable], [Vendor Posting Group], [VAT Bus_ Posting Group], [Payment Terms Code], [Credit Limit], [Phone No_], [E-Mail], [Address], [County], [City], [Country Code], [Currency Code], [No_ 2], [Blocked], [Login ID], [Last Date Modified], [Status]";
            let sqlH2 = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Vendor", strcolin);
            let sqlH = sqlH2.value[0];
            let so = await AccessData.GenerateOrderNo(idsql, pwsql, 'Vendor', '');            
            //console.log(so);
            sqlH = sqlH.replaceAll("_0No_0_", so);
            sqlH = sqlH.replaceAll("_0Name0_", vendor.Name);
            sqlH = sqlH.replaceAll("_0Search Name0_", vendor.SearchName);
            sqlH = sqlH.replaceAll("_0Vendor Template Code0_", AccessData.IsDBNULL(vendor.VendorTemplateCode, ""));
            sqlH = sqlH.replaceAll("_0Vendor Group0_", AccessData.IsDBNULL(vendor.VendorGroupNo, ""));
            sqlH = sqlH.replaceAll("_0VAT Registration No_0_", vendor.VATRegistrationNo);
            sqlH = sqlH.replaceAll("_0Type0_", AccessData.IsDBNULL(vendor.Type, 0))
            sqlH = sqlH.replaceAll("_0Tax Liable0_", AccessData.IsDBNULL(vendor.TaxLiable, 0))
            sqlH = sqlH.replaceAll("_0Vendor Posting Group0_", AccessData.IsDBNULL(vendor.VendorPostingGroup, ""))
            sqlH = sqlH.replaceAll("_0VAT Bus_ Posting Group0_", AccessData.IsDBNULL(vendor.VATBusPostingGroup, ""))
            sqlH = sqlH.replaceAll("_0Payment Terms Code0_", AccessData.IsDBNULL(vendor.PaymentTermsCode, ""))
            sqlH = sqlH.replaceAll("_0Credit Limit0_", AccessData.IsDBNULL(vendor.CreditLimit, 0));
            sqlH = sqlH.replaceAll("_0Phone No_0_", AccessData.IsDBNULL(vendor.PhoneNo, ""));
            sqlH = sqlH.replaceAll("_0E-Mail0_", AccessData.IsDBNULL(vendor.EMail, ""));
            sqlH = sqlH.replaceAll("_0Address0_", AccessData.IsDBNULL(vendor.Address, ""));
            sqlH = sqlH.replaceAll("_0County0_", AccessData.IsDBNULL(vendor.County, ""));
            sqlH = sqlH.replaceAll("_0City0_", AccessData.IsDBNULL(vendor.City, ""));
            sqlH = sqlH.replaceAll("_0Country Code0_", AccessData.IsDBNULL(vendor.CountryCode, ""));
            sqlH = sqlH.replaceAll("_0Currency Code0_", AccessData.IsDBNULL(vendor.CurrencyCode, ""));
            sqlH = sqlH.replaceAll("_0No_ 20_", AccessData.IsDBNULL(vendor.No2, ""));
            sqlH = sqlH.replaceAll("_0Blocked0_", AccessData.IsDBNULL(vendor.Blocked, 0));
            sqlH = sqlH.replaceAll("_0Login ID0_", AccessData.IsDBNULL(vendor.userID, ""));
            sqlH = sqlH.replaceAll("_0Last Date Modified0_", moment(vendor.LastDateModified).format('yyyy/MM/DD'));
            sqlH = sqlH.replaceAll("_0Status0_", AccessData.IsDBNULL(vendor.Status, 0));
            let pC = await AccessData.SetDatabase(idsql, pwsql, sqlH);

            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0, "success", "Tạo mới mã " + so + " thành công!!!", "s", 0);
                await GetListDef(PageF);
                CloseModal();
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể tạo mới???", "e", 0);
            }
        }
        setLoading(false);
    }
    const UpdateRow = async () => {
        setLoading(true);
        let check = true;
        let Error = "";
        if (vendor.Name.length < 1) {
            check = false;
            Error += "Tên Nhà Cung Cấp bắt buộc nhập!!!. ";
        } else if (vendor.VendorPostingGroup.length < 1) {
            check = false;
            Error += "Nhóm định khoản NCC bắt buộc nhập!!!. ";
        } else if (vendor.CurrencyCode.length < 1) {
            check = false;
            Error += "Mã tiền tệ bắt buộc nhập!!!. ";
        } else if (vendor.VATBusPostingGroup.length < 1) {
            check = false;
            Error += "Nhóm thuế VAT NCC bắt buộc nhập!!!. ";
        } else if (vendor.VATRegistrationNo.length < 1) {
            check = false;
            Error += "Mã số thuế NCC bắt buộc nhập!!!. ";
        }
        let vatno = vendor.VATRegistrationNo.toString().replace(/ /g, '');
        if (vatno.length < 1) {
            check = false;
            Error += "Mã số thuế không được rỗng!!!. ";
        } else {
            //(async () => {
            let P = await CheckVendorExisted(vatno, 0);
            let c = '';
            if (P) {
                c = AccessData.IsDBNULL(P.value[0], '');
            }
            if (c.length > 0 || c !== '') {
                check = false;
                Error += "Mã số thuế " + vatno + " đã tồn tại!!!";
            }
            //})();
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", Error, 'e', null);
        } else {        
            let n = moment(new Date).format('yyyy-MM-DD HH:mm:ss');               
            //let sqlUpdate = await AccessData.sqlUpdate("[Vendor]", rowUpdate, vendor, dataUpdate, listTypeOfVendor);
            let sqlUpdate = `UPDATE [Vendor] set [Search Name] = N'${vendor.SearchName}',
            [Vendor Template Code] = N'${vendor.VendorTemplateCode}',[Vendor Group] = N'${vendor.VendorGroup}',
            [VAT Registration No_] = N'${vendor.VATRegistrationNo}',[Type] = ${vendor.Type},[Tax Liable] = ${vendor.TaxLiable},
            [Vendor Posting Group] = N'${vendor.VendorPostingGroup}',[VAT Bus_ Posting Group] = N'${vendor.VATBusPostingGroup}',
            [Payment Terms Code] = N'${vendor.PaymentTermsCode}',[Credit Limit] = ${vendor.CreditLimit},[Phone No_] = N'${vendor.PhoneNo}',
            [E-Mail] = N'${vendor.EMail}',[Address] = N'${vendor.Address}',[County] = N'${vendor.County}',
            [City] = N'${vendor.City}',[Country Code] = N'${vendor.CountryCode}',[Currency Code] = N'${vendor.CurrencyCode}',[No_ 2] = N'${vendor.No2}',
            [Blocked] =${vendor.Blocked},[Last Date Modified] = '${n}',[Login ID] = N'${userID}'
            Where [RowID] = ${vendor.RowID};`

            let pC = await AccessData.SetDatabase(idsql,pwsql, sqlUpdate);            
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+ vendor.No.toString() +" - "+ vendor.Name.toString()+" thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            } else {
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
        if (!itemSelect) {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần xóa!!!\r\n ';
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let strSql = `DELETE FROM [Vendor] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;           
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã xóa "+AccessData.IsDBNULL(itemSelect.Code,'') +" - "+AccessData.IsDBNULL(itemSelect.Name,'')+" thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        }
    }
   
    const ClickRow = async (item) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect([]);
            } else {
                setItemSelect(item);
            }
        }
        // else if(Tabview==="d"){
        //     if(itemSelectSG===item){
        //         setItemSelectSG([]);
        //     }else{
        //         setItemSelectSG(item);
        //     }
        // }
    }
    useEffect(() => {      
            
        (async () => {            
            await GetListDef(1);
            //await getListBlocked();
            await getListVendorTemplateCode();
            await GetListVendorGroup();
            await getListPaymentTermsCode();
            await getListVATBusPostingGroup();
            await GetListVendorPostingGroup();
            await getListCity();
            await getListCountryCode();
            await getListCounty();
            await getListCurrencyCode();               
        })();
        let t = AccessData.CheckRolesUser(UserRoles, codemenu);
        setMenuRoles(t[0]);
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return (
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                {/* <BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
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
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={() => { OpenModal(1, "Thêm mới dữ liệu", "", '', null) }}>
                                <FaPlus size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) >0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu #"+AccessData.IsDBNULL(itemSelect.No, ''), "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)} 
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div> 
                        ) : (null)}                
                        {/* {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin' onClick={() => { OpenModal(22, "Xem thông tin dữ liệu", "", '', itemSelect) }}>
                                <BsInfo size={20} color='#fff' />
                            </div>
                        ) : (null)} */}
                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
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
                            indexCol={true}
                            FixColumn={2}
                            ArrayColumn={{
                                Title: ['Mã NCC','Tên','Mã số thuế','Tên tìm nhanh','Số điện thoại','Email','Địa Chỉ','Quận/huyện','Thành phố','Mã quốc gia','Nhóm ĐK NCC','Nhóm thuế VAT','Phân loại NCC','Nhóm NCC','Kỳ Hạn TT','Mã Tiền Tệ','Hạn mức công nợ','Có hợp đồng','Có hóa đơn','Mã cũ','Bị khóa','Trạng thái','Người dùng','Ngày điều chỉnh'],
                                Column: ['No','Name','VATRegistrationNo','SearchName','PhoneNo','EMail','Address','County','City','CountryCode','VendorPostingGroup','VATBusPostingGroup','VendorTemplateCode','VendorGroup','PaymentTermsCode','CurrencyCode','CreditLimit','Type','TaxLiable','No2','Blocked','StatusName','LoginID','LastDateModified'],
                                ColumnType: ['','','','','','','','','','','','','','','','','n|2','checkbox|1','checkbox|1','','checkbox|1','','','d'],
                                ColumnClass: ['left-10 min-w-20 max-w-20','left-[120px]','','','','','','','','','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','','','','','','','','','','',''],
                                ColumnLookup: ['City','County','CountryCode'],
                                ListLookup: [listCity,listCounty,listCountryCode,]
                            }}
                            ArrayStyleRow={{
                                Column: ["Status","Status","Blocked"],
                                Logic: ["=","=","="],
                                ValueLogic: [2,104,1],
                                Style: ["trSt2","trDeleted","trDeleted"]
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
                <Loading />
            ) : (null)}
        </div>
    );
}

