import React, { useEffect, useState } from 'react';
import { debounce, parseInt } from 'lodash';
import Loading2 from '../../../Assets/Loading2.gif';
// import { VscLaw } from 'react-icons/vsc';
// import axios from 'axios';
import * as Icons from "react-icons/bs";
import * as IconsFa from "react-icons/fa6";
// import * as IconsMd from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
// import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { Select } from "antd";
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';


export default function HistoryCostItemReceipt(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    // const [userID] = useState(props.data.tb[0].UserID);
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
    const [Tabview, setTabview] = useState('g');
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');

    //Data addnew
   
    // const [Open, setOpen] = useState("");
    // const [Open2, setOpen2] = useState("");
    // const initHistoryCostItem = {
    //     ItemNo: "",
    //     FItemName: "",
    //     SourceNo: "",
    //     FVendorName: "",
    //     UnitCost: 0,
    //     UnitofMeasure: "",
    //     Quantity: 0,
    //     Amount: 0,
    //     PostingDate: moment(Date.now()).format('yyyy/MM/DD'),        
    //     RowID: 0,
    // }
    // const dataUpdate = Object.keys(initHistoryCostItem);
    // const [historyCostItem, setHistoryCostItem] = useState(initHistoryCostItem);
    // const handlerChange = (e) => {
    //     const { name, value } = e.target;
    //     setHistoryCostItem(pre => ({
    //         ...pre,
    //         [name]: value,
    //     }));
    // }
    // const handlerChangeList = (name, value) => {
    //     setHistoryCostItem(pre => ({
    //         ...pre,
    //         [name]: value,
    //     }));
    // }
    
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
    // ]
    // const listTypeOfVendor = [       
    //     ""+ typeof initHistoryCostItem.Name,
    //     ""+ typeof initHistoryCostItem.SearchName,
    //     ""+ typeof initHistoryCostItem.VendorTemplateCode,
    //     ""+ typeof initHistoryCostItem.VendorGroup,
    //     ""+ typeof initHistoryCostItem.VATRegistrationNo,
    //     ""+ typeof initHistoryCostItem.Type,
    //     ""+ typeof initHistoryCostItem.TaxLiable,
    //     ""+ typeof initHistoryCostItem.VendorPostingGroup,
    //     ""+ typeof initHistoryCostItem.VATBusPostingGroup,
    //     ""+ typeof initHistoryCostItem.PaymentTermsCode,
    //     ""+ typeof initHistoryCostItem.CreditLimit,
    //     ""+ typeof initHistoryCostItem.PhoneNo,
    //     ""+ typeof initHistoryCostItem.EMail,
    //     ""+ typeof initHistoryCostItem.Address,
    //     ""+ typeof initHistoryCostItem.County,
    //     ""+ typeof initHistoryCostItem.City,
    //     ""+ typeof initHistoryCostItem.CountryCode,
    //     ""+ typeof initHistoryCostItem.CurrencyCode,
    //     ""+ typeof initHistoryCostItem.No2,
    //     ""+ typeof initHistoryCostItem.Blocked,
    // ]
    

    //Parameter
    const [FFNo, setFFNo] = useState("%");
    const [ListFFNo, setListFFNo] = useState([]);
    const [FFVendor, setFFVendor] = useState("%");
    const [ListFFVendor, setListFFVendor] = useState([]);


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
    // const [SOLColumn, setSOLColumn] = useState([]);
    // //const [srcOrder] = useState(props.data.srcOrder[0]);
    // const [pageRow, setPageRow] = useState(1);
    // //const [URLAPI] = useState(props.data.URLAPI[0]);
    // const [URLAPI] = useState(AccessData.getURLAPI());


    //Function Parameter
    const getListFFVendor = async () => {
        setLoading(true);
        let strSQL =`SELECT e.[No_] [Code], e.[Name] [Description] FROM [Vendor] e Where e.[Blocked] = 0 ORDER BY e.[No_];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {

                const ListData = p.map((item) => ({
                    label: item.Code + " - " + item.Description,
                    value: item.Code
                }));
                setListFFVendor(ListData);
            }
        }
        setLoading(false);
    }
    const getListFFNo = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[No_] [Code], e.[Name] [Description] FROM [Item] e where e.[Blocked] = 0 ORDER BY e.[No_];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " - " + item.Description,
                    value: item.Code
                }));
                setListFFNo(ListData);
            }
        }
        setLoading(false);
    }
    const OpenModal = (type, title, content, typeW, item) => {
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        // if (type === 1) {

        //     setVendor(initVendor);
        //     setOpen(false);
        //     setOpen2(false);
        //     (async () => {
        //         await getListVendorTemplateCode();
        //         await GetListVendorGroup();
        //         await getListPaymentTermsCode();
        //         await getListVATBusPostingGroup();
        //         await GetListVendorPostingGroup();
        //         await getListCity();
        //         await getListCountryCode();
        //         await getListCounty();
        //         await getListCurrencyCode();               
        //     })();
        // } else if (type === 2 || type === 22) {
        //     // setNo(AccessData.IsDBNULL(item.No, ""));
        //     // setTemp(AccessData.IsDBNULL(item.No, ""));
        //     // setName(AccessData.IsDBNULL(item.Name, ""));
        //     // setAddress(AccessData.IsDBNULL(item.Address, ""))
        //     // setTypeNo(AccessData.IsDBNULL(item.Type, 0));
        //     // setType(AccessData.IsDBNULL(item.eType, ""));
        //     // setPhoneNo(AccessData.IsDBNULL(item.PhoneNo, ""));
        //     // setSourceCode(AccessData.IsDBNULL(item.SourceCode, ""));
        //     // setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ""));
        //     // setAssetNo(AccessData.IsDBNULL(item.dAssetNo, ""));
        //     // setAssetNoCode(AccessData.IsDBNULL(item.AssetNo, 0));
        //     // setUseADCS(AccessData.IsDBNULL(item.UseADCS, 0));
        //     // setInventoryValueZero(AccessData.IsDBNULL(item.fInventoryValueZero, ""));
        //     // setInventoryValueZeroNo(AccessData.IsDBNULL(item.InventoryValueZero, 0));
        //     // setCheckApplyLocation(AccessData.IsDBNULL(item.CheckApplyLocation, 0));
        //     // setTransferDate(AccessData.IsDBNULL(item.CheckApplyLocation, 0));
        //     // setTotaling(AccessData.IsDBNULL(item.Totaling, 0));
        //     // setOpen(false);
        //     // setOpen2(false);
        //     // setRowID(AccessData.IsDBNULL(item.RowID, 0));
            
        //     setVendor(item);
            
        //     (async () => {
        //         await getListVendorTemplateCode();
        //         await GetListVendorGroup();
        //         await getListPaymentTermsCode();
        //         await getListVATBusPostingGroup();
        //         await GetListVendorPostingGroup();
        //         await getListCity();
        //         await getListCountryCode();
        //         await getListCounty();
        //         await getListCurrencyCode();    
        //     })();
        // }
        if (type === 500) {
            (async () => {
                await getListFFNo();
                await getListFFVendor();
            })();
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
        } 
        // else if (typeModal === 1 || typeModal === 2 || typeModal === 22) {
        //     return (
        //         <div className="modaldiv3">
        //             <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
        //                 <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
        //                 <button className="btnCloseModal"
        //                     onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
        //                 </button>
        //             </div>
        //             <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
        //                 {/* <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Mã NCC(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline02" type="text" value={No} onChange={(e) => setNo(e.target.value)} />
        //                     </div>
        //                 </div> */}
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tên(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                     <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.Name} name="Name" onChange={handlerChange} />
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Tên tìm nhanh(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.SearchName} name="SearchName" onChange={handlerChange} />
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Phân Loại NCC(*):</label>
        //                     </div>
        //                     <div className="w-3/4">
        //                         <div className="relative mt-auto">
        //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.VendorTemplateCode} onChange={(value) => { handlerChangeList("VendorTemplateCode", value) }}>
        //                                 {listVendor.map(({ label, value }) => (
        //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
        //                                 ))}
        //                             </Select>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Nhóm NCC(*):</label>
        //                     </div>
        //                     <div className="w-3/4">
        //                         <div className="relative mt-auto">
        //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.VendorGroup} onChange={(value) => { handlerChangeList("VendorGroup", value) }}>
        //                                 {listVendorGroup.map(({ label, value }) => (
        //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
        //                                 ))}
        //                             </Select>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Mã số thuế(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.VATRegistrationNo} name="VATRegistrationNo" onChange={handlerChange} />
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Có hợp đồng(*):</label>
        //                     </div>
        //                     <div className="w-2/3 border-[#d6d6d6] border-b-[1px]">
        //                         {parseInt(vendor.Type) === 1 ? (
        //                             <IconsMd.MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { handlerChangeList("Type", 0) }} />
        //                         ) : (
        //                             <IconsMd.MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => {handlerChangeList("Type", 1); }} />
        //                         )}
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Có hóa đơn(*):</label>
        //                     </div>
        //                     <div className="w-2/3 border-[#d6d6d6] border-b-[1px]">
        //                         {parseInt(vendor.TaxLiable) === 1 ? (
        //                             <IconsMd.MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { handlerChangeList("TaxLiable",0); }} />
        //                         ) : (
        //                             <IconsMd.MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { handlerChangeList("TaxLiable",1); }} />
        //                         )}
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Nhóm Định Khoản NCC(*):</label>
        //                     </div>
        //                     <div className="w-3/4">
        //                         <div className="relative mt-auto">
        //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.VendorPostingGroup} onChange={(value) => { handlerChangeList("VendorPostingGroup", value) }}>
        //                                 {listVendorPostingGroup.map(({ label, value }) => (
        //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
        //                                 ))}
        //                             </Select>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Nhóm đối tượng thuế GTGT(*):</label>
        //                     </div>
        //                     <div className="w-3/4">
        //                         <div className="relative mt-auto">
        //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.VATBusPostingGroup} onChange={(value) => { handlerChangeList("VATBusPostingGroup", value) }}>
        //                                 {listVATBusPostingGroup.map(({ label, value }) => (
        //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
        //                                 ))}
        //                             </Select>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Kỳ Hạn Thanh Toán(*):</label>
        //                     </div>
        //                     <div className="w-3/4">
        //                         <div className="relative mt-auto">
        //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.PaymentTermsCode} onChange={(value) => { handlerChangeList("PaymentTermsCode", value) }}>
        //                                 {listPaymentTermsCode.map(({ label, value }) => (
        //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
        //                                 ))}
        //                             </Select>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Hạn mức công nợ(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="number" value={vendor.CreditLimit} name="CreditLimit" onChange={handlerChange} />
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Số điện thoại(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="number" value={vendor.PhoneNo} name="PhoneNo" onChange={handlerChange} />
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Email(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.EMail} name="EMail" onChange={handlerChange} />
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Địa chỉ(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.Address} name="Address" onChange={handlerChange} />
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Quận/huyện(*):</label>
        //                     </div>
        //                     <div className="w-3/4">
        //                         <div className="relative mt-auto">
        //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.County} onChange={(value) => { handlerChangeList("County", value) }}>
        //                                 {listCounty.map(({ label, value }) => (
        //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
        //                                 ))}
        //                             </Select>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Thành phố(*):</label>
        //                     </div>
        //                     <div className="w-3/4">
        //                         <div className="relative mt-auto">
        //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.City} onChange={(value) => { handlerChangeList("City", value) }}>
        //                                 {listCity.map(({ label, value }) => (
        //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
        //                                 ))}
        //                             </Select>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Mã quốc gia(*):</label>
        //                     </div>
        //                     <div className="w-3/4">
        //                         <div className="relative mt-auto">
        //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.CountryCode} onChange={(value) => { handlerChangeList("CountryCode", value) }}>
        //                                 {listCountryCode.map(({ label, value }) => (
        //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
        //                                 ))}
        //                             </Select>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Mã tiền tệ(*):</label>
        //                     </div>
        //                     <div className="w-3/4">
        //                         <div className="relative mt-auto">
        //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={vendor.CurrencyCode} onChange={(value) => { handlerChangeList("CurrencyCode", value) }}>
        //                                 {listCurrencyCode.map(({ label, value }) => (
        //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
        //                                 ))}
        //                             </Select>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Mã cũ(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={vendor.No2} name="No2" onChange={handlerChange} />
        //                     </div>
        //                 </div>

        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Bị khóa(*):</label>
        //                     </div>
        //                     <div className="w-2/3 border-[#d6d6d6] border-b-[1px]">
        //                         {parseInt(vendor.Blocked) === 1 ? (
        //                             <IconsMd.MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { handlerChangeList("Blocked" , 0) }} />
        //                         ) : (
        //                             <IconsMd.MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { handlerChangeList("Blocked" , 1) }} />
        //                         )}
        //                     </div>
        //                 </div>
        //                 {/* <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Người dùng(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="text" value={LoginID} onChange={(e) => setLoginID(e.target.value)} />
        //                     </div>
        //                 </div>
        //                 <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Ngày điều chỉnh:</label>
        //                     </div>
        //                     <div className="w-4/5 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline02" type="date" placeholder='' value={LastDateModified}
        //                             onChange={(e) => { setLastDateModified(e.target.value) }} />
        //                     </div>
        //                 </div> */}
        //                 {/* <div className="md:flex md:items-end mb-4 w-full">
        //                     <div className="w-1/4 pl-2">
        //                         <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">Status(*):</label>
        //                     </div>
        //                     <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
        //                         <input className="input1 focus:border-[#8ad3fb] focus:border-[2px]" id="inline03" type="number" value={vendor.Status} name="Status" onChange={handlerChange} />
        //                     </div>
        //                 </div> */}
        //             </div>
        //             <div className="footerModal">
        //                 {parseInt(vendor.RowID) < 1 && typeModal === 1 ? (
        //                     <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                         type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
        //                         Thêm mới
        //                     </button>
        //                 ) : (null)}
        //                 {parseInt(vendor.RowID) > 0 && typeModal === 2 ? (
        //                     <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                         type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
        //                         Cập nhật
        //                     </button>
        //                 ) : (null)}
        //                 <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                     type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
        //                     Hủy bỏ
        //                 </button>
        //             </div>
        //         </div>
        //     );
        // }   else if(typeModal===104){
        //     return(
        //         <div className="modaldiv3">
        //             <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
        //                 <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
        //                 <button className="btnCloseModal"
        //                     onClick={() => {CloseModal();ResetValueColumn();}}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
        //                 </button>
        //             </div>
        //             <div className="bodyModal">
        //                 <p className="leading-relaxed text-wrap">
        //                     {contentModal}
        //                 </p>
        //             </div>
        //             <div className="footerModal">
        //                 <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                     type="button" onClick={debounce(() => {Delete()},500)}>
        //                     Yes
        //                 </button>
        //                 <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                     type="button" onClick={() => {CloseModal();setVendor(initVendor);}}>
        //                     No
        //                 </button>
        //             </div>
        //         </div>
        //     );
        // }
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
                                    Mã Hàng Hóa
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={FFNo} onChange={(value) => { setFFNo(value); }}>
                                        {ListFFNo.map(({ label, value }) => {
                                            return <Select.Option value={value} key={label}>{label}</Select.Option>
                                        })}
                                    </Select >
                            </div>
                        </div>
                        <div className="md:flex md:items-center mb-4 w-80">
                            <div className="md:w-1/3">
                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]" >
                                   Nhà Cung Cấp
                                </label>
                            </div>
                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                <div className="relative mt-auto">
                                    <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={FFVendor} onChange={(value) => { setFFVendor(value); }}>
                                        {ListFFVendor.map(({ label, value }) => {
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
                            <Icons.BsSearch size={16} color='#fff' className='mr-1' />
                            Tìm kiếm
                        </button>
                    </div>
                </div>
            );
        }
    }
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
    //     setTypeWNotic(typeW);
    // }
    // const CloseNotic = () => {
    //     setShowNotic(false);
    //     setTypeNotic(0);
    //     setTitleNotic('');
    //     setContentNotic('');
    //     setTypeWNotic('');
    // }
    // const ReturnNotic = () => {

    //     if (typeNotic === 0) {

    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal">
    //                     <p className="leading-relaxed text-wrap">
    //                         {contentNotic}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal">
    //                     <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => CloseNotic()}>
    //                         Close
    //                     </button>
    //                 </div>
    //             </div>
    //         );
    //     }
    // }

    //useState
    //const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);


    // const ResetValueColumn = () => {
    //     setHistoryCostItem(initHistoryCostItem);
    //     setItemSelect([]);
    // }
    const GetListDef = async (p) => {
        setLoading(true);
        setTextSearch('');
        let strSQL = `select 
        a.[Item No_] [ItemNo], 
        I.[Name] [FItemName], 
        a.[Source No_] [SourceNo], 
        V.[Name] [FVendorName], 
        a.[Unit Cost] [UnitCost], 
        a.[Unit of Measure] [UnitofMeasure], 
        a.[Quantity] [Quantity], 
        a.[Amount] [Amount], 
        a.[Posting Date] [PostingDate],
        a.RowID,u.[Description] [UOMName]
        from [Cost Purchase View] a
        Left join Item I on I.[No_] = a.[Item No_]
        Left join Vendor V on V.[No_] = a.[Source No_] 
        Left join [Unit of Measure] u on u.Code = a.[Unit of Measure]  
        Where a.[Item No_] Like N'${AccessData.IsDBNULL(FFNo, "%")}' and a.[Source No_] Like N'${AccessData.IsDBNULL(FFVendor, "%")}' 
        Order by a.[Item No_];`;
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


    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    useEffect(() => {
        GetListDef(1);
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
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
            <div className="w-full h-7 flex">
                <HeaderPage type={0} scrname={scrname} handler={props.handler} />
            </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <Icons.BsArrowClockwise size={18} color='#fff' />
                        </div>
                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <IconsTi.TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <table className="table-auto w-full">
                            <thead className="sticky top-0">
                                <tr>
                                <th></th>
                                <th>Mã hàng hóa</th>
                                <th>Tên hàng hóa</th>
                                <th>Mã NCC</th>
                                <th>Tên NCC</th>
                                <th>Số lượng</th>
                                <th>Đơn vị tính</th>
                                <th>Giá mua</th>
                                <th>Thành tiền</th>
                                <th>Ngày ghi sổ</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter && listDefFilter.map((item, i) => {
                                    let cs = "";
                                    if(item.RowID === itemSelect.RowID){cs = "trSelect";}
                                    return (
                                        <tr className={`${cs}`} key={i} onClick={()=>{ClickRow(item)}}>     
                                            <td className='w-11 max-w-11'>{i+1}</td>                                                                        
                                            <td>{AccessData.IsDBNULL(item.ItemNo, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.FItemName, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.SourceNo, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.FVendorName, "")}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right'>{AccessData.FormatCurrency(item.Quantity, 2,",")}</td>
                                            <td>{AccessData.IsDBNULL(item.UOMName, "")}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right font-bold'>{AccessData.FormatCurrency(item.UnitCost, 2,",")}</td>
                                            <td className='colnowrap w-28 max-w-28 text-right font-bold'>{AccessData.FormatCurrency(item.Amount, 2,",")}</td>
                                            <td>{AccessData.IsDBNULL(moment(new Date(item.PostingDate)).format('DD/MM/yyyy'), "")}</td>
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
            {showModal === true  ? (
                <>
                    <div className="modal" id="md1">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {loading === true && showModal === false ? (
                <Loading />
            ) : (null)}
        </div>
    );
}

