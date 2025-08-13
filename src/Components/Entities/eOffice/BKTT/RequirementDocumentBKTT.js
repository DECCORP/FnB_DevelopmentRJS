import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/bs";
import * as IconsFa from "react-icons/fa6";
import * as IconsMd from "react-icons/md";
import * as IconsRi from "react-icons/ri";
import * as IconsTi from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import { Select as SelectAntd } from 'antd';
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import Loading from '../../../Common/Loading';
import { debounce } from 'lodash';
import RequirementDocumentBKTTDetail from './RequirementDocumentBKTTDetail';
import { Tab, TabHeader, TabBody, TabFooter, TabDetail, TabSection } from '../../../Container/TabView';
import { Body, Cell, CellCheckBox, CellHighLight, Header, HeaderCell, HeaderRow, Row, Table, CellDate } from '../../../Common/Table';
//import AddReport from '../../../Features/BKTT/AddReport';
import { AddBKTT, UpdateBKTT, DeleteBKTT, CancelBKTT, CopyBKTT, ReSendBKTT } from '../../../Features/eOffice/BKTT';
//import UpdateReport from '../../../Features/BKTT/UpdateReport';
//import UpdateBKTT from '../../../Features/eOffice/BKTT/UpdateBKTT';
import InputContainer from '../../../Container/InputContainer';
import { Label, Input, SelectList, TextSearch } from '../../../Common';
import { Filter } from '../../../Container';
// import RequirementTypeAddNewRow from '../../Features/RequirementType/RequirementTypeAddNewRow';
// import RequirementTypeUpdateRow from '../../Features/RequirementType/RequirementTypeUpdateRow';
// import RequirementTypeDeleteRow from '../../Features/RequirementType/RequirementTypeDeleteRow';
import { strSQLStatus, strSQLStatus2 } from '../../../../SQLQueries/eOffice/RequirementDocumentQueries';
// import RequirementTypeReadRow from '../../Features/RequirementType/RequirementTypeReadRow';
//import ProcessStep from '../../../EntityDetails/RequirementType/ProcessStep';
import { getEndOfMonth } from '../../../Helpers/filterHelpers';
// import { CancelBKTT } from '../../../Features/eOffice/BKTT/CancelBKTT';
import Notic from "../../../Common/Notic";
//import ReSendReport from '../../../Features/Report/ReSendReport';
import getColorRowByStatus from '../../../Helpers/getColorRowByStatus';
import { Tag } from 'antd';
import getColorTag from '../../../Helpers/getColorTag';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RequirementDocumentService from '../../../../Services/RequirementDocument.service';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
const columnNames = ['STT', "Số, Ký hiệu", "Tiêu đề", "Trạng thái phiếu", "Người trình", "Ngày phê duyệt", "Người tạo", "Ngày tạo", "Người cập nhật", "Ngày cập nhật"];
const RequirementNo = 'RMT00000003'
export default function RequirementDocumentBKTT(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);

    const handleFilter = async () => {
        try {
            if ((filters.FFToDate < filters.FFFromDate) || !moment(filters.FFToDate).isValid() || !moment(filters.FFFromDate).isValid()) {
                setNotic({
                    result: "Error",
                    message: "Ngày tìm kiếm không đúng!!!",
                });
                return;
            }
            await GetListDef(1)
            return { status: 'success' }
        } catch (err) { console.log(err) }
    }
    const handleChangeFilter = (e) => {
        const { name, value } = e.target;
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }

    const handleSelect = (name, value) => {
        setFilters((pre) => ({
            ...pre,
            [name]: value,
        }));
    };
    let listShare = [{ value: 0, label: 'Tất cả' }, { value: 1, label: 'Phiếu yêu cầu đã tạo' }, { value: 2, label: 'Phiếu yêu cầu được chia sẻ' }]
    const [filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-01-01'),
        FFToDate: getEndOfMonth(),
        FFNo: '',
        FFRequesterId: '',
        FFStatus: 0,
        FFStatus2: 0,
        FFShare: 0
    });
    //let pno = 0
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
    const [SOLColumn, setSOLColumn] = useState([])
    //const [isLoading, setIsLoading] = useState(false);

    // const handleChange = (e) => {
    //     const { name, value } = e.target;
    //     setTBSetting((pre) => ({
    //         ...pre,
    //         [name]: value,
    //     }));
    // };

    // const handleSelect = (name, value) => {
    //     setTBSetting((pre) => ({
    //         ...pre,
    //         [name]: value,
    //     }));
    // };

    // const handleCheckbox = (name) => {
    //     setTBSetting((pre) => ({
    //         ...pre,
    //         [name]: pre[name] === 1 ? 0 : 1,
    //     }));
    // };

    // const handleClearCustomer = () => {
    //     setTBSetting(initSetting);
    // };
    // // const OpenModal = (type, title, content, typeW, item) => {
    // //     setShowModal(true);
    // //     setTypeModal(type);
    // //     setTitleModal(title);
    // //     setContentModal(content);
    // //     setTypeWModal(typeW.toLowerCase());
    // //     if (type === 1) {
    // //         setTBSetting(initSetting);
    // //         // (async () => {
    // //         //     await GetListAccountType();
    // //         //     await GetListCurrency();
    // //         //     await GetListTotaling();
    // //         //     await GetListBankAccountPostingGroup();
    // //         //     await GetListCity();
    // //         //     await GetListSourceCode();
    // //         //     await GetListResponsibility(AccessData.IsDBNULL(SourceCode, null));

    // //         // })();
    // //     } else if (type === 2 || type === 22) {
    // //         setTBSetting(item);
    // //         // (async () => {
    // //         //     await GetListAccountType();
    // //         //     await GetListCurrency();
    // //         //     await GetListTotaling();
    // //         //     await GetListBankAccountPostingGroup();
    // //         //     await GetListCity();
    // //         //     await GetListSourceCode();
    // //         //     await GetListResponsibility(AccessData.IsDBNULL(item.SourceCode, null));

    // //         // })();
    // //     }
    // //     // else if (type === 500) {
    // //     //     (async () => {
    // //     //         await GetListFFGroup();
    // //     //     })();
    // //     // }
    // // }
    // // const CloseModal = () => {
    // //     setShowModal(false);
    // //     setTypeModal('');
    // //     setTitleModal('');
    // //     setContentModal('');
    // //     setTypeWModal('');
    // // }
    // const ReturnModal = () => {
    //     if (typeModal === 0) {
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal0 ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal0">
    //                     <p className="leading-relaxed">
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
    //     } else if (typeModal === 1 || typeModal === 2 || typeModal === 22) {
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">

    //                     <InputContainer>
    //                         <div className="w-1/4 pl-2">
    //                             <Label name="Nợ/Có" />
    //                         </div>
    //                         <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
    //                             <SelectList
    //                                 defaultValue={tbSetting.DebitCredit.toString()}
    //                                 name="DebitCredit"
    //                                 onChange={handleSelect}
    //                                 loading={setLoading}
    //                                 idsql={idsql}
    //                                 pwsql={pwsql}
    //                                 strSQL={strSQLDebitCredit}
    //                                 allowClear={false}
    //                                 showSearch={false}

    //                             />
    //                         </div>
    //                     </InputContainer>
    //                     <InputContainer>
    //                         <div className="w-1/4 pl-2">
    //                             <Label name="TK Kết Chuyển" />
    //                         </div>
    //                         <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
    //                             <SelectList
    //                                 defaultValue={tbSetting.SourceAccount}
    //                                 name="SourceAccount"
    //                                 onChange={handleSelect}
    //                                 loading={setLoading}
    //                                 idsql={idsql}
    //                                 pwsql={pwsql}
    //                                 strSQL={strSQLSourceAccount}
    //                             />
    //                         </div>
    //                     </InputContainer>
    //                     <InputContainer>
    //                         <div className="w-1/4 pl-2">
    //                             <Label name="TK Đích" />
    //                         </div>
    //                         <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
    //                             <SelectList
    //                                 defaultValue={tbSetting.TargetAccount}
    //                                 name="TargetAccount"
    //                                 onChange={handleSelect}
    //                                 loading={setLoading}
    //                                 idsql={idsql}
    //                                 pwsql={pwsql}
    //                                 strSQL={strSQLSourceAccount}
    //                             />
    //                         </div>
    //                     </InputContainer>
    //                     <InputContainer>
    //                         <div className="w-1/4 pl-2">
    //                             <Label name="Diễn Giải" />
    //                         </div>
    //                         <div className="w-3/4 border-[#d6d6d6] border-b-[1px]">
    //                             <Input
    //                                 //type="number"
    //                                 id="Description"
    //                                 name="Description"
    //                                 value={tbSetting.Description}
    //                                 onChange={handleChange}
    //                             />
    //                         </div>
    //                     </InputContainer>
    //                 </div>
    //                 <div className="footerModal">
    //                     {parseInt(tbSetting.RowID) < 1 && tbSetting.DebitCredit.toString().length > 0 && typeModal === 1 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
    //                             Thêm mới
    //                         </button>
    //                     ) : (null)}
    //                     {parseInt(tbSetting.RowID) > 0 && tbSetting.DebitCredit.toString().length > 0 && typeModal === 2 ? (
    //                         <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                             type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
    //                             Cập nhật
    //                         </button>
    //                     ) : (null)}
    //                     <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
    //                         Hủy bỏ
    //                     </button>
    //                 </div>
    //             </div>
    //         );
    //     } else if (typeModal === 104) {
    //         return (
    //             <div className="modaldiv3">
    //                 <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //                     <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //                     <button className="btnCloseModal"
    //                         onClick={() => { CloseModal(); ResetValueColumn(); }}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //                     </button>
    //                 </div>
    //                 <div className="bodyModal">
    //                     <p className="leading-relaxed">
    //                         {contentModal}
    //                     </p>
    //                 </div>
    //                 <div className="footerModal">
    //                     <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //                         type="button" onClick={debounce(() => { Delete() }, 500)}>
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
    //     // else if (typeModal === 500) {//Form filter
    //     //     return (
    //     //         <div className="modaldiv3">
    //     //             <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
    //     //                 <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
    //     //                 <button className="btnCloseModal"
    //     //                     onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
    //     //                 </button>
    //     //             </div>
    //     //             <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
    //     //                 <div className="md:flex md:items-center mb-4 w-80">
    //     //                     <div className="md:w-1/3">
    //     //                         <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
    //     //                             Tên:
    //     //                         </label>
    //     //                     </div>
    //     //                     <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
    //     //                         <input
    //     //                             className="input1 focus:border-[#8ad3fb] focus:border-[2px]"
    //     //                             id="inline-full-name"
    //     //                             type="text"
    //     //                             value={FFName}
    //     //                             onChange={(event) => setFFName(event.target.value)}
    //     //                         />
    //     //                     </div>
    //     //                 </div>
    //     //                 {/* <div className="md:flex md:items-center mb-4 w-80">
    //     //                     <div className="md:w-1/3">
    //     //                         <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
    //     //                             Mã Phòng Ban:
    //     //                         </label>
    //     //                     </div>
    //     //                     <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
    //     //                         <div className="relative mt-auto">
    //     //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={FFDepartmentCode} onChange={(value) => { setFFDepartmentCode(value); }} >
    //     //                                 {listFFDepartment.map(({ label, value }) => (
    //     //                                     <Select.Option value={value} key={label}>{label}</Select.Option>
    //     //                                 ))}
    //     //                             </Select >
    //     //                         </div>
    //     //                     </div>
    //     //                 </div> */}
    //     //                 <div className="md:flex md:items-center mb-4 w-80">
    //     //                     <div className="md:w-1/3">
    //     //                         <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]" >
    //     //                             Nhóm:
    //     //                         </label>
    //     //                     </div>
    //     //                     <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
    //     //                         <div className="relative mt-auto">
    //     //                             <Select mode="" className="w-full flex-wrap text-[13px]" id="select1" allowClear value={FFGroup} onChange={(value) => { setFFGroup(value); }}>
    //     //                                 {listFFGroup.map(({ label, value }) => {
    //     //                                     return <Select.Option value={value} key={label}>{label}</Select.Option>
    //     //                                 })}
    //     //                             </Select >
    //     //                         </div>
    //     //                     </div>
    //     //                 </div>

    //     //             </div>
    //     //             <div className="footerModal">
    //     //                 <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
    //     //                     type="button" onClick={() => { setShowModal(false); GetListDef(1); }}>
    //     //                     <Icons.BsSearch size={16} color='#fff' className='mr-1' />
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
    //                     <p className="leading-relaxed">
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

        //setTBSetting(initSetting)
        setItemSelect([]);
    }
    const GetListDef = async (p) => {
        setLoading(true);
        setTextSearch('');
        let strSQL = " ";
        const h = await RequirementDocumentService.getAllByTypeNoAndUserAndFilter({ idsql, pwsql, typeNo: RequirementNo, userId: userID, filters });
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

    const initRequirementDocumentBKTT = {

        No: "",
        Description: "",
        RequesterID: "",
        LoginID: userID,
        ApprovedDate: moment(new Date()).format("yyyy-MM-DD HH:mm"),
        PostingDate: moment(new Date()).format("yyyy-MM-DD HH:mm"),
        LastUserModified: userID,
        LastDateModified: moment(new Date()).format("yyyy-MM-DD HH:mm"),
        RowID: 0,

    }
    //const [tbSetting, setTBSetting] = useState();

    const ClickRow = async (item) => {
        if (Tabview === "g" || Tabview === "d") {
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
    const OpenDetail = async () => {
        if (itemSelect) {
            // setItem(itemSelect);
            setTabview("d");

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
            {Tabview === "g" && <div className="w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
                <div className="w-full h-7 flex">
                <HeaderPage type={0} scrname={scrname} handler={props.handler}/>
            </div>
            {/* <div className="w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
                <Icons.BsArrowLeft
                    className="self-center mr-2"
                    size={16}
                    onClick={() => {
                        props.handler("", -1);
                    }}
                />
                <p className="self-center font-medium">{scrname}</p>
            </div> */}
            </div>}
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <Tab>
                    <TabHeader>
                        <div
                            className="divbutonH bg-[#0F3ED5]"
                            title="Reload dữ liệu"
                            onClick={debounce(() => {
                                GetListDef(1);
                                //CheckList(1)

                            }, 500)}
                        >
                            <Icons.BsArrowClockwise size={18} color="#fff" />
                        </div>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <AddBKTT
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                setIsLoading={setLoading}
                                //initRequirementDocumentBKTT={initRequirementDocumentBKTT}
                                //ResetValueColumn={ResetValueColumn}
                                // GetListDef={GetListDef}
                                userID={userID}
                                RequirementTypeNo={RequirementNo}
                                PageF={PageF}
                                setNotic={setNotic}
                            />
                        ) : (null)}
                        {itemSelect.LoginID === userID && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 5) && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            // <RequirementTypeUpdateRow
                            //     idsql={idsql}
                            //     pwsql={pwsql}
                            //     initRequirementDocumentBKTT={itemSelect}
                            //     GetListDef={GetListDef}
                            //     setNotic={setNotic}
                            //     ResetValueColumn={ResetValueColumn}
                            //     PageF={PageF}
                            //     userID={userID}
                            // />
                            <UpdateBKTT
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                setIsLoading={setLoading}
                                itemSelect={itemSelect}
                                //ResetValueColumn={ResetValueColumn}
                                // GetListDef={GetListDef}
                                userID={userID}
                                RequirementTypeNo={RequirementNo}
                                PageF={PageF}
                                setNotic={setNotic}

                            />
                        ) : (null)}
                        {itemSelect.LoginID === userID && parseInt(itemSelect.Status) === 0 && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <DeleteBKTT
                                itemSelect={itemSelect}
                                idsql={idsql}
                                setNotic={setNotic}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF} />
                        ) : (null)}
                        {itemSelect.LoginID === userID && parseInt(itemSelect.Status) !== 2 && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <CancelBKTT
                                itemSelect={itemSelect}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                            />
                        ) : (null)}
                        {itemSelect.LoginID === userID && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <CopyBKTT
                                itemSelect={itemSelect}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                            />
                        ) : (null)}
                        {/* {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <RequirementTypeReadRow initRequirementType={itemSelect} idsql={idsql} pwsql={pwsql} />
                        ) : (null)} */}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin bản kiểm tuân thủ BKTT"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <Icons.BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}

                        {/* <UploadFileTest idsql={idsql} pwsql={pwsql} path={URLUploadFile} /> */}
                        {parseInt(itemSelect.RowID) > 0 && (itemSelect.LoginID === userID) && (itemSelect.Status === 5) ? (
                            <ReSendBKTT itemSelect={itemSelect} ResetValueColumn={ResetValueColumn} GetListDef={GetListDef} PageF={PageF} />
                        ) : null}
                        <div className="flex ml-auto">
                            {/* <TextSearch1 value={textSearch} onChange={searchListDef} /> */}
                                          <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            <Filter handleFilter={handleFilter}
                            // handleFilter={async () => {
                            //     try {
                            //         await GetListDef(1);
                            //         ResetValueColumn();
                            //         return { status: "success" };
                            //     } catch (err) {
                            //         console.log(err);
                            //     }
                            // }}
                            >
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Số, Ký hiệu:' left />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='FFNo'
                                                name='FFNo'
                                                value={filters.FFNo}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>
                                {/* <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Loại' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='Type'
                                                name='Type'
                                                value={filters.Type}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer> */}

                                {/* <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Loại phiếu yêu cầu' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='RequirementType'
                                                name='RequirementType'
                                                value={filters.RequirementType}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer> */}

                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Người trình:' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='FFRequesterId'
                                                name='FFRequesterId'
                                                value={filters.FFRequesterId}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>


                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Từ ngày:' left />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='FFFromDate'
                                                type="date"
                                                name='FFFromDate'
                                                value={filters.FFFromDate}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>

                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Đến ngày:' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='FFToDate'
                                                type="date"
                                                name='FFToDate'
                                                value={filters.FFToDate}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name="Trạng thái phiếu:" left />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <SelectList
                                            name="FFStatus"
                                            value={
                                                filters.FFStatus ? filters.FFStatus : []
                                            }

                                            onChange={handleSelect}
                                            loading={setLoading}
                                            idsql={idsql}
                                            pwsql={pwsql}
                                            strSQL={strSQLStatus}
                                            showSearch
                                            allowClear
                                            mode="multiple"
                                        />
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name="Kỳ hạn phiếu:" right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <SelectList
                                            name="FFStatus2"
                                            value={
                                                filters.FFStatus2.toString() ? filters.FFStatus2.toString() : []
                                            }
                                            onChange={handleSelect}
                                            loading={setLoading}
                                            idsql={idsql}
                                            pwsql={pwsql}
                                            strSQL={strSQLStatus2}
                                            showSearch
                                        //allowClear
                                        //mode="multiple"
                                        />
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name="Loại phiếu:" left />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <SelectAntd
                                            //name="FFShare"
                                            value={
                                                filters.FFShare
                                            }
                                            options={listShare}
                                            style={{ width: '100%' }}
                                            onChange={value => {
                                                setFilters(pre => {
                                                    return {
                                                        ...pre,
                                                        FFShare: value
                                                    }
                                                })
                                            }}

                                        />
                                    </div>
                                </InputContainer>

                            </Filter>
                        </div>
                    </TabHeader>
                    <TabBody>

                        <Table>
                            <Header className="z-10">                                <HeaderRow>
                                {columnNames.map((item, index) => {
                                    return <HeaderCell key={index}>{item}</HeaderCell>;
                                })}
                            </HeaderRow>
                            </Header>
                            <Body>
                                {
                                    listDefFilter.map((item, index) => {
                                        //console.log("B", listDefFilter)

                                        let st = parseInt(item.Status);
                                        let cs = "";
                                        if (item.RowID === itemSelect.RowID) {
                                            cs = "trSelect";
                                        }

                                        return (

                                            <Row
                                                className={`${cs}`}
                                                key={item.RowID}
                                                onClick={() => {
                                                    ClickRow(item);
                                                }}
                                            >
                                                <Cell>{index + 1}</Cell>
                                                <Cell>{AccessData.IsDBNULL(item.No, "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(item.Title, "")}</Cell>
                                                <Cell>
                                                    <Tag className='w-full text-center' color={getColorTag(st)}>{item.bStatus}</Tag></Cell>
                                                <Cell>{AccessData.IsDBNULL(item.RequesterID, "")}</Cell>
                                                {!item.ApprovedDate ? (
                                                    <CellDate fullDate>{AccessData.IsDBNULL(item.ApprovedDate, "")}</CellDate>

                                                ) : (
                                                    <Cell>{AccessData.IsDBNULL(moment(item.ApprovedDate).format('DD/MM/yyyy HH:mm'), "")}</Cell>

                                                )}
                                                <Cell>{AccessData.IsDBNULL(item.LoginID, "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(moment(item.PostingDate).format('DD/MM/yyyy HH:mm'), "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(item.LastUserModified, "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(moment(item.LastDateModified).format('DD/MM/yyyy HH:mm'), "")}</Cell>

                                            </Row>
                                        );
                                    })}
                            </Body>
                        </Table>
                    </TabBody>
                    <TabFooter>
                        <div className="flex ml-auto">
                            <div className="divPagination">
                                <div
                                    className="divbutonPag bg-[#3590d2] cursor-pointer"
                                    title="Xem thông tin"
                                    onClick={() => {
                                        NextPreviousList(parseInt(PageF - 1));
                                    }}
                                >
                                    <Icons.BsFillSkipBackwardFill size={14} color="#fff" />
                                </div>
                                <p className="pPagination">
                                    {"Show record " +
                                        AccessData.FormatCurrency(frRecord, 0, ",") +
                                        "-" +
                                        AccessData.FormatCurrency(toRecord, 0, ",") +
                                        "/" +
                                        AccessData.FormatCurrency(ListRecord, 0, ",")}
                                </p>
                                <div
                                    className="divbutonPag bg-[#3590d2] cursor-pointer"
                                    title="Xem thông tin"
                                    onClick={() => {
                                        NextPreviousList(parseInt(PageF + 1));
                                    }}
                                >
                                    <Icons.BsFillSkipForwardFill size={14} color="#fff" />
                                </div>
                            </div>
                        </div>
                    </TabFooter>
                </Tab>
            ) : (null)}
            {
                Tabview === "d" &&
                    (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                    <div className='bg-transparent'>
                        <TabHeader>
                            <div className="w-full flex justify-between mx-4 my-2">
                                <span className='text-blue-500 font-semibold'>Chi tiết phiếu yêu cầu số {itemSelect.No}</span>
                                <div
                                    className="divbutonH text-gray-400 hover:text-gray-500"
                                    title="Đóng tab"
                                    onClick={() => {
                                        setTabview("g");
                                        ResetValueColumn();
                                        GetListDef(1);
                                    }}
                                >
                                    <IconsMd.MdClose size={18} />
                                </div>
                            </div>
                        </TabHeader>

                        <div className='bg-[#fff] mx-4 my-2'>
                            <RequirementDocumentBKTTDetail report={itemSelect} setReport={setItemSelect} GetListDef={GetListDef} />
                        </div>
                    </div >
                ) : null
            }
            {/* {showModal === true && showNotic === false ? (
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
            ) : (null)} */}
            {
                loading === true ? (
                    <Loading />
                ) : (null)
            }
            {
                notic?.result ? (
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
                        <div className="opacity-70 fixed inset-0 z-40"></div>
                    </>
                ) : null
            }

        </div>
    );
}

