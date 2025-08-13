import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/bs";
// import * as IconsFa from "react-icons/fa6";
// import * as IconsMd from "react-icons/md";
// import * as IconsRi from "react-icons/ri";
// import * as IconsTi from "react-icons/tfi";
// import { GrClose } from "react-icons/gr";
// import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
// import moment from 'moment';
import Loading from '../../../Common/Loading';
import { debounce } from 'lodash';
// import Loading2 from '../Assets/Loading2.gif';
//import { DivInput, DivSelect } from '../Features/DivComponent/DivComponent';

//import AddNewRow from '../Features/FinancialBalanceSheet/AddNewRow';
import VendorPostingGroupAddNewRow from '../../../Features/VendorPostingGroup/VendorPostingGroupAddNewRow';
import VendorPostingGroupDeleteRow from '../../../Features/VendorPostingGroup/VendorPostingGroupDeleteRow';
import VendorPostingGroupUpdateRow from '../../../Features/VendorPostingGroup/VendorPostingGroupUpdateRow';
import VendorPostingGroupReadRow from '../../../Features/VendorPostingGroup/VendorPostingGroupReadRow';
import Notic from "../../../Common/Notic";
// import { ImOpt } from 'react-icons/im';
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';
export default function VendorPostingGroup(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);
    // const [listSourceCode, setListSourceCode] = useState([]);
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);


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
    const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);
    const ResetValueColumn = () => {

        setItemSelect([]);
    }
    const GetListDef = async (p) => {
        setLoading(true);
        setTextSearch('');
        let strSQL = `select c.[Code][Code],c.[Description][Description],c.[Payables Account][PayablesAccount],c.[Service Charge Acc_][ServiceChargeAcc],c.[Payment Disc_ Debit Acc_][PaymentDiscDebitAcc],c.[Invoice Rounding Account][InvoiceRoundingAccount],c.[Prepaid Account][PrepaidAccount],c.[Deposite Account][DepositeAccount]
                        ,c.[Payment Discount Account][PaymentDiscountAccount],c.[Trade Discount Account][TradeDiscountAccount],c.[Debit Rounding Account][DebitRoundingAccount],c.[Credit Memo Account][CreditMemoAccount],c.[Payment Tolerance Account][PaymentToleranceAccount],c.[Long term AP][LongtermAP],c.[Payables VAT Account][PayablesVATAccount]
                        ,c.[Payables Including VAT][PayablesIncludingVAT],c.[Payables not Including VAT][PayablesnotIncludingVAT],c.[Reason Code][ReasonCode],c.[Interim Payables Account][InterimPayablesAccount],c.[Purchase Expense Account][PurchaseExpenseAccount],c.[Commission Payable Account][CommissionPayableAccount],c.[Agent Payable Account][AgentPayableAccount]
                        ,c.[Other Payable Account][OtherPayableAccount],c.[Other Receivable Account][OtherReceivableAccount],c.[Payment Tolerance Surplus Account][PaymentToleranceSurplusAccount],c.[LC Account][LCAccount],c.[LC Expense Account][LCExpenseAccount],c.[Revenue Account][RevenueAccount],c.[RowID][RowID],c.[Source Code][SourceCode]
                        FROM [Vendor Posting Group] c
                        ORDER by c.[RowID];`;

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

    const initVendorPostingGroup = {
        Code: "",
        Description: "",
        PayablesAccount: "",
        PrepaidAccount: "",
        DepositeAccount: "",
        RevenueAccount: "",
        LCAccount: "",
        LCExpenseAccount: "",
        OtherPayableAccount: "",
        OtherReceivableAccount: "",
        PaymentDiscountAccount: "",
        TradeDiscountAccount: "",
        ServiceChargeAcc: "",
        PurchaseExpenseAccount: "",
        PaymentToleranceAccount: "",
        PaymentToleranceSurplusAccount: "",
        AgentPayableAccount: "",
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
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <VendorPostingGroupAddNewRow
                                idsql={idsql}
                                pwsql={pwsql}
                                initVendorPostingGroup={initVendorPostingGroup}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                listDef={listDef}
                                PageF={PageF}
                                userID={userID}

                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <VendorPostingGroupUpdateRow
                                idsql={idsql}
                                pwsql={pwsql}
                                initVendorPostingGroup={itemSelect}
                                GetListDef={GetListDef}
                                //listSourceCode={listSourceCode}
                                listDef1={listDef}
                                ResetValueColumn={ResetValueColumn}
                                setNotic={setNotic}
                                PageF={PageF}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <VendorPostingGroupDeleteRow
                                itemSelect={itemSelect}
                                idsql={idsql}
                                setNotic={setNotic}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF} />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <VendorPostingGroupReadRow initVendorPostingGroup={itemSelect} idsql={idsql} pwsql={pwsql} />

                        ) : (null)}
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
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <IconsTi.TfiFilter size={16} color='#000' />
                            </div> */}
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
                                Title: ['Mã','Diễn giải','Tài khoản phải trả','Tài khoản trả trước','Tài khoản đặt cược','TK doanh thu','TK mở LC','TK chi phí mở LC','TK phải trả khác','TK phải thu khác','TK CK thanh toán','TK CK thương mại','TK chi phí DV','TK chi phí mua hàng','TK chi thừa','TK chi thiếu','TK phải trả (trích trước)'],
                                Column: ['Code','Description','PayablesAccount','PrepaidAccount','DepositeAccount','RevenueAccount','LCAccount','LCExpenseAccount','OtherPayableAccount','OtherReceivableAccount','PaymentDiscountAccount','TradeDiscountAccount','ServiceChargeAcc','PurchaseExpenseAccount','PaymentToleranceAccount','PaymentToleranceSurplusAccount','AgentPayableAccount'],
                                ColumnType: ['','','','','','','','','','','','','','','','',''],
                                ColumnClass: ['left-10 min-w-20 max-w-20','left-[120px]','','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','','','',''],
                                ColumnLookup: ['','','','','','','','','','','','','','','','',''],
                                ListLookup: ['','','','','','','','','','','','','','','','','']
                            }}
                            ArrayStyleRow={{
                                Column: [],
                                Logic: [],
                                ValueLogic: [],
                                Style: []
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

