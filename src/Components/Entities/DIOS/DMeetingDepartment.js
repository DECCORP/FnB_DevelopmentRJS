import { useEffect, useState } from 'react';
// import * as Icons from "react-icons/bs";
// // import * as IconsFa from "react-icons/fa6";
// import * as IconsMd from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
// import * as IconsTi from "react-icons/tfi";
// import { GrClose } from "react-icons/gr";
// import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../AccessData/AccessData';
import moment from 'moment';
import Loading from '../../Common/Loading';
import { debounce } from 'lodash';
// import Loading2 from '../../Assets/Loading2.gif';

//import { DivInput, DivSelect } from '../Features/DivComponent/DivComponent';
// import DimensionValueAddNewRow from '../../Features/DimensionValue/DimensionValueAddNewRow';
// import DimensionValueUpdateRow from '../../Features/DimensionValue/DimensionValueUpdateRow';
// import DimensionValueDeleteRow from '../../Features/DimensionValue/DimensionValueDeleteRow';
// import DimensionValueReadRow from '../../Features/DimensionValue/DimensionValueReadRow';


import { strSQLArea ,strSQLStructureCode} from '../../../SQLQueries/DMeetingDepartmentQueries';
import DMeetingDepartmentUpdateRow from '../../Features/DMeetingDepartment/DMeetingDepartmentUpdateRow';
import DMeetingDepartmentAddNewRow from '../../Features/DMeetingDepartment/DMeetingDepartmentAddNewRow';
import DMeetingDepartmentDeleteRow from '../../Features/DMeetingDepartment/DMeetingDepartmentDeleteRow';
import DMeetingDepartmentApproveRow from '../../Features/DMeetingDepartment/DMeetingDepartmentApproveRow';
// import { Input, Label, TextSearch, Notic, Checkbox,SelectList } from '../../Common';
import {SelectList,Label} from '../../Common';
import InputContainer from '../../Container/InputContainer';
import Filter from '../../Container/Filter';

import Notic from "../../Common/Notic";
import HeaderPage from '../../Views/Menu/HeaderPage';
import InputSearchList from '../../Views/RowInput/InputSearchList';
import { BsArrowClockwise } from 'react-icons/bs';
import { MdOutlineCheckBox } from 'react-icons/md';
import Pagination from '../../Views/Pagination/Pagination';
export default function DMeetingDepartment(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);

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
    const [Tabview] = useState('g');
    // const [showModal, setShowModal] = useState(false);
    // const [typeModal, setTypeModal] = useState('');
    // const [typeWModal, setTypeWModal] = useState('');
    // const [titleModal, setTitleModal] = useState('');
    // const [contentModal, setContentModal] = useState('');
    // const [SOLColumn, setSOLColumn] = useState([])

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
    // const handleChangeFilter = (e) => {
    //     const { name, value } = e.target;
    //     setFilters(pre => ({
    //         ...pre,
    //         [name]: value,
    //     }))
    // }
    const handleSelectFilter = (name, value) => {
        setFilters((pre) => ({
            ...pre,
            [name]: value?value:"",
        }));
    };
    const [filters, setFilters] = useState({
      
        FFArea: "",
        FFStructureCode:""
        // FFComplete:0
    });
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
    //                     <p className="leading-relaxed text-wrap">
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

        //setTBSetting(initSetting)
        setItemSelect([]);
    }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `select f.[Description] [fBlockedReason],e.[OrganizationName],d.[Description] [dArea],c.[RowID],c.[Code],c.[Name],c.[StructureCode],c.[Volume],c.[Area],c.[Contact],c.[PhoneNumber],c.[OrganizationCode],c.[Blocked],
        c.[BlockedReason],c.[Actived],c.[LastDateModified],c.[LastUserModified],c.[LoginID]
        FROM [DMeetingDepartment] c LEFT JOIN [DataIntLookup] d ON c.[Area] = d.[Code] and d.[Type] =71 AND d.[YourReference] = 'Area' LEFT JOIN [Organization] e on e.[OrganizationCode]=c.[OrganizationCode] LEFT JOIN [Reason Code] f ON f.[Code]=c.[BlockedReason]
        WHERE 1=1 ${filters.FFStructureCode===""?` AND c.[StructureCode] LIKE N'%'`:`c.[StructureCode] LIKE N'${filters.FFStructureCode}'`}
        ${filters.FFStructureCode===""?` AND c.[Area] LIKE N'%'`:`AND c.[Area] LIKE N'${filters.FFArea}'`}
        ORDER by c.[RowID] DESC;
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
    // const AddNewRow = async () => {
    //     setLoading(true);
    //     let check = 0;
    //     let error = '';
    //     // let Codestr = tbBankAccount.No.toString().trim();
    //     // if (Codestr.length < 1 || AccessData.CheckValidString(Codestr) === false) {
    //     //     check = 1;
    //     //     error += "Mã " + Codestr + " không đúng!!!.\r\n";
    //     // } else {
    //     //     let CheckResult = listDef.filter((item) => {
    //     //         return item.No === Codestr;
    //     //     });
    //     //     if (CheckResult.length > 0) {
    //     //         check = 1;
    //     //         error += "Mã " + Codestr + " đã tồn tại!!!.\r\n ";
    //     //     }
    //     // }
    //     // if (tbBankAccount.BankAccPostingGroup.length < 1) {
    //     //     check = 1;
    //     //     error += "Chưa nhập nhóm định khoản ngân quỹ!!!.\r\n";
    //     // }

    //     if (AccessData.CheckValidString(tbSetting.Description) === false) {
    //         check = false;
    //         Error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!. ";
    //     }
    //     if (check > 0) {
    //         OpenNotic(0, "Lỗi", error, 'e', null);
    //     } else {
    //         let strcolin = "[Debit_Credit],[Source Account],[Target Account],[Description]";
    //         let H = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Setting Para_ for Transfer", strcolin);
    //         //setSOLColumn(H);
    //         let strSql = H.value[0];
    //         //pno = await AccessData.GenerateOrderNo(idsql, pwsql, "employee", "");
    //         strSql = strSql.replaceAll('_0Debit_Credit0_', AccessData.IsDBNULL(tbSetting.DebitCredit, 0));
    //         strSql = strSql.replaceAll('_0Source Account0_', AccessData.IsDBNULL(tbSetting.SourceAccount, ''));
    //         strSql = strSql.replaceAll('_0Target Account0_', AccessData.IsDBNULL(tbSetting.TargetAccount, ''));
    //         strSql = strSql.replaceAll('_0Description0_', AccessData.IsDBNULL(tbSetting.Description, ''));

    //         let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
    //         if (pC.value[0].toString() === "success") {
    //             OpenNotic(0, "Success", "Bạn đã thêm mới " + tbSetting.DebitCredit.toString() + " - " + tbSetting.Description.toString() + " thành công!!!\r\n", 's', null);
    //             ResetValueColumn();
    //             await GetListDef(PageF);
    //             //setNo(await AccessData.GenerateOrderNo(idsql, pwsql, "employee", ""));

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
    //     // let Codestr = tbBankAccount.No.toString().trim();
    //     // if (Codestr.length < 1 || AccessData.CheckValidString(Codestr) === false) {
    //     //     check = 1;
    //     //     error += "Mã " + Codestr + " không đúng!!!.\r\n";
    //     // } else {
    //     //     let CheckResult = listDef.filter((item) => {
    //     //         return item.No === Codestr && parseInt(item.RowID) !== parseInt(tbBankAccount.RowID);
    //     //     });
    //     //     if (CheckResult.length > 0) {
    //     //         check = 1;
    //     //         error += "Mã " + Codestr + " đã tồn tại!!!.\r\n ";
    //     //     }
    //     // }
    //     // if (tbBankAccount.BankAccPostingGroup.length < 1) {
    //     //     check = 1;
    //     //     error += "Chưa nhập nhóm định khoản ngân quỹ!!!.\r\n";
    //     // }

    //     if (AccessData.CheckValidString(tbSetting.Description) === false) {
    //         check = false;
    //         Error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!. ";
    //     }
    //     if (check > 0) {
    //         OpenNotic(0, "Lỗi", error, 'e', null);
    //     } else {
    //         let strSql = " UPDATE [Setting Para_ for Transfer] set [Debit_Credit] = " + AccessData.IsDBNULL(tbSetting.DebitCredit, 0) + ",[Source Account] = N'" + AccessData.IsDBNULL(tbSetting.SourceAccount, "") + "',[Target Account]=N'" + AccessData.IsDBNULL(tbSetting.TargetAccount, "") + "', [Description] = N'" + AccessData.IsDBNULL(tbSetting.Description, "") + "'";
    //         strSql = " WHERE [RowID] = " + tbSetting.RowID;

    //         let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
    //         if (pC.value[0].toString() === "success") {
    //             OpenNotic(0, "Success", "Bạn đã cập nhật " + tbSetting.DebitCredit.toString() + " - " + tbSetting.Description.toString() + " thành công!!!\r\n", 's', null);
    //             await GetListDef(PageF);
    //             CloseModal();
    //             ResetValueColumn();
    //         } else {
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0, "Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }
    // const Delete = async () => {
    //     setLoading(true);
    //     let check = 0;
    //     let error = '';
    //     if (!itemSelect) {
    //         check = 1;
    //         error += 'Bạn chưa chọn dữ liệu cần xóa!!!\r\n ';
    //     }
    //     if (check > 0) {
    //         OpenNotic(0, "Lỗi", error, 'e', null);
    //     } else {
    //         let strSql = "";
    //         strSql = "DELETE FROM [Setting Para_ for Transfer] ";
    //         strSql = " WHERE [RowID] = " + AccessData.IsDBNULL(itemSelect.RowID, 0) + "";
    //         let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
    //         if (pC.value[0].toString() === "success") {
    //             OpenNotic(0, "Success", "Bạn đã xóa " + AccessData.IsDBNULL(itemSelect.dDebitCredit, '') + " - " + AccessData.IsDBNULL(itemSelect.Description, '') + " thành công!!!", 's', null);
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
    const initDMeetingDepartment = {
        Code: "",
        Name: "",
        StructureCode: "",
        Volume: 0,
        Area: 0,
        Contact: "",
        PhoneNumber: "",
        OrganizationCode: "",
        Blocked: 0,
        BlockedReason: "",
        Actived: 0,
        LastDateModified: moment(new Date()).format('yyyy-MM-DD'),
        LastUserModified: userID,
        LoginID: userID,
        RowID: 0

    }
    //const [tbSetting, setTBSetting] = useState();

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
                {/* <Icons.BsArrowLeft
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
                        <div className='divbutonH' title='Thêm mới dữ liệu'>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <DMeetingDepartmentAddNewRow
                                idsql={idsql}
                                pwsql={pwsql}
                                initDMeetingDepartment={initDMeetingDepartment}
                                //ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                listDef={listDef}
                                PageF={PageF}
                            />
                        ) : (null)}                        
                        </div>
                        <div className='divbutonH' title='Chỉnh sửa dữ liệu'>
                        {parseInt(itemSelect.RowID) > 0 && parseInt(AccessData.IsDBNULL(itemSelect.Blocked,0))===0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <DMeetingDepartmentUpdateRow
                                idsql={idsql}
                                pwsql={pwsql}
                                initDMeetingDepartment={itemSelect}
                                GetListDef={GetListDef}
                                listDef={listDef}
                                setNotic={setNotic}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                                userID={userID}
                            />
                        ) : (null)}
                        </div>
                        <div className='divbutonH' title='Xóa dữ liệu'>

                        {parseInt(itemSelect.RowID) > 0 && parseInt(AccessData.IsDBNULL(itemSelect.Blocked,0))===0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <DMeetingDepartmentDeleteRow
                                itemSelect={itemSelect}
                                idsql={idsql}
                                setNotic={setNotic}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF} />
                        ) : (null)}
                        </div>
                        <div className='divbutonH' title='Xác nhận dữ liệu đưa vào sử dụng'>
                        {parseInt(itemSelect.Actived)===0 && parseInt(itemSelect.RowID) > 0 && parseInt(AccessData.IsDBNULL(itemSelect.Blocked,0))===0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <DMeetingDepartmentApproveRow
                                itemSelect={itemSelect}
                                idsql={idsql}
                                setNotic={setNotic}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF} />
                        ) : (null)}
                        </div>
                        {/* <div className='divbutonH bg-[#0F3ED5]' title='Xác nhận thông tin'>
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
                        <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <Filter handleFilter={handleFilter}>
                                    
                                    <InputContainer type="filter">
                                        <div className="md:w-3/5">
                                            <Label name="Mã kiểu sơ đồ chỗ ngồi:"  />
                                        </div>
                                        <div className="md:w-4/5 border-[#d6d6d6] border-b-[1px]">
                                            <SelectList
                                                name="FFStructureCode"
                                                value={filters.FFStructureCode}
                                                onChange={handleSelectFilter}
                                                loading={setLoading}
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                strSQL={strSQLStructureCode}
                                                showSearch
                                                allowClear
                                            />
                                        </div>
                                    </InputContainer>
                                    <InputContainer type="filter">
                                        <div className="md:w-3/5">
                                            <Label name="Khu vực:"  />
                                        </div>
                                        <div className="md:w-4/5 border-[#d6d6d6] border-b-[1px]">
                                            <SelectList
                                                name="FFArea"
                                                value={filters.FFArea}
                                                onChange={handleSelectFilter}
                                                loading={setLoading}
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                strSQL={strSQLArea}
                                                showSearch
                                                allowClear
                                            />
                                        </div>
                                    </InputContainer>
                                </Filter>
                            {/* <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <IconsTi.TfiFilter size={16} color='#000' />
                            </div> */}
                        </div>
                    </div>
                    <div className="h-[500px] w-screen overflow-auto my-1">
                        <table className="table-auto w-full">
                            <thead className="sticky -top-[1px]">
                                <tr>
                                    {/* <th>{"STT"}</th> */}
                                    <th className='whitespace-nowrap'>{"Mã"}</th>
                                    <th className='whitespace-nowrap'>{"Tên"}</th>
                                    <th className='whitespace-nowrap'>{"Mã kiểu sơ đồ"}</th>
                                    <th className='whitespace-nowrap'>{"Sức chứa tối đa"}</th>
                                    <th className='whitespace-nowrap'>{"Khu vực"}</th>
                                    <th className='whitespace-nowrap'>{"Tên quản lý"}</th>
                                    <th className='whitespace-nowrap'>{"SĐT quản lý"}</th>
                                    <th className='whitespace-nowrap'>{"Chi, đảng bộ"}</th>
                                    <th className='whitespace-nowrap'>{"Đã xác nhận ?"}</th>
                                    <th className='whitespace-nowrap'>{"Khóa không sử dụng"}</th>
                                    <th className='whitespace-nowrap'>{"Lý do không sử dụng"}</th>
                                    <th className='whitespace-nowrap'>{"Ngày cập nhật"}</th>
                                    <th className='whitespace-nowrap'>{"Người cập nhật"}</th>
                                    <th className='whitespace-nowrap'>{"Người tạo"}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter.length > 0 && listDefFilter.map((item, i) => {
                                    let cs = "";
                                    let st = parseInt(item.Actived);
                                    switch (st) {
                                        case 1: cs = "trSt2"; break;
                                        default: cs = "";
                                    }
                                    if(parseInt(item.Blocked)===1){cs = "trDeleted";} 

                                    if (item.RowID === itemSelect.RowID) { cs = "trSelect"; }
                                    return (
                                        <tr className={`${cs}`} key={i} onClick={() => { ClickRow(item) }}>
                                            {/* <td>{i + 1}</td> */}
                                            {/* {/* <td className='tdfulltext'>{AccessData.IsDBNULL(item.No, "")}</td> */}
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.Code, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.Name, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.StructureCode, "")}</td>
                                            <td className='whitespace-nowrap text-right'>{AccessData.FormatCurrency(item.Volume, -0, ",")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.dArea, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.Contact, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.PhoneNumber, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.OrganizationName, "")}</td>
                                            <td className='whitespace-nowrap w-16 max-w-16'>{parseInt(item.Actived) === 1 ? (<MdOutlineCheckBox className="m-auto" size={16} color='#1c00d4' />) : (<></>)}</td>
                                            <td className='whitespace-nowrap w-16 max-w-16'>{parseInt(item.Blocked) === 1 ? (<MdOutlineCheckBox className="m-auto" size={16} color='#1c00d4' />) : (<></>)}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.fBlockedReason, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(moment(item.LastDateModified).format('DD/MM/yyyy'), "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.LastUserModified, "")}</td>
                                            <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.LoginID, "")}</td>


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

