import { useEffect, useState } from 'react';
//import * as IconsFa from "react-icons/fa6";
import { GrClose } from "react-icons/gr";
import { IoIosTrash } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
import { Select } from "antd";
import { DivInput, DivSelect } from '../../../Features/DivComponent/DivComponent';
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import { FaPlus } from 'react-icons/fa';
import { RiEdit2Line } from 'react-icons/ri';
import { BsArrowClockwise, BsInfo, BsSearch } from 'react-icons/bs';
import { MdOutlineCheckBox, MdOutlineCheckBoxOutlineBlank } from 'react-icons/md';
import { TfiFilter } from 'react-icons/tfi';
import RowInput from '../../../Views/RowInput/RowInput';
export default function BankAccount(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const [Tabview] = useState('g');
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    // const [SOLColumn, setSOLColumn] = useState([])

    const OpenModal = (type, title, content, typeW, item) => {
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        if (type === 1) {
            setTBBankAccount(initBankAccount);
            (async () => {
                await GetListAccountType();
                await GetListCurrency();
                await GetListTotaling();
                await GetListBankAccountPostingGroup();
                await GetListCity();
                await GetListSourceCode();
                await GetListResponsibility(AccessData.IsDBNULL(SourceCode, null));

            })();
        } else if (type === 2 || type === 22) {
            setTBBankAccount(item);
            (async () => {
                await GetListAccountType();
                await GetListCurrency();
                await GetListTotaling();
                await GetListBankAccountPostingGroup();
                await GetListCity();
                await GetListSourceCode();
                await GetListResponsibility(AccessData.IsDBNULL(item.SourceCode, null));

            })();
        }
        else if (type === 500) {
            (async () => {
                await GetListFFGroup();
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
                        <DivInput
                            label="Số:"
                            value={tbBankAccount.No}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, No: e.target.value })}
                            style={{ marginLeft: '10px' }}
                        />

                        <DivInput
                            label="Tên Ngân Hàng:"
                            value={tbBankAccount.Name}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, Name: e.target.value })}
                            style={{ marginLeft: '10px' }}
                        />
                        <DivInput
                            label="Tên Ngân Hàng 2"
                            value={tbBankAccount.Name2}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, Name2: e.target.value })}
                            style={{ marginLeft: '10px' }}
                        />
                        <DivInput
                            label="Tên Tài Khoản 2"
                            value={tbBankAccount.ChainName}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, ChainName: e.target.value })}
                            style={{ marginLeft: '10px' }}
                        />
                        <DivInput
                            label="Tên Tìm Nhanh"
                            value={tbBankAccount.SearchName}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, SearchName: e.target.value })}
                            style={{ marginLeft: '10px' }}
                        />
                        <DivInput
                            label="Chủ Tài Khoản"
                            value={tbBankAccount.Contact}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, Contact: e.target.value })}
                            style={{ marginLeft: '10px' }}
                        />
                        <DivInput
                            label="Địa Chỉ"
                            value={tbBankAccount.Address}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, Address: e.target.value })}
                            style={{ marginLeft: '10px' }}
                        />
                        <DivSelect
                            //checkRequire="1"
                            label="Mã Tiền Tệ:"
                            listOptions={listCurrency}
                            value={tbBankAccount.CurrencyCode}
                            defaultValue={tbBankAccount.CurrencyCode}
                            onChange={(value) => setTBBankAccount({ ...tbBankAccount, CurrencyCode: value })}
                            style={{ marginLeft: '10px' }}
                            allowClear={false}
                        />
                        <DivSelect
                            //checkRequire="1"
                            label="Loại Tài Khoản:"
                            listOptions={listAccountType}
                            value={tbBankAccount.AccountType.toString()}
                            defaultValue={tbBankAccount.AccountType.toString()}
                            onChange={(value) => setTBBankAccount({ ...tbBankAccount, AccountType: value })}
                            style={{ marginLeft: '10px' }}
                            allowClear={false}
                        />
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-2">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                    TK Cá Nhân:
                                </label>
                            </div>
                            <div className="w-3/4 px-2">
                                <div className="w-full border-[#d6d6d6] border-b-[1px]">
                                    {parseInt(tbBankAccount.CheckReportID) === 1 ? (
                                        <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { setTBBankAccount({ ...tbBankAccount, CheckReportID: 0 }); }} />
                                    ) : (
                                        <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { setTBBankAccount({ ...tbBankAccount, CheckReportID: 1 }); }} />
                                    )}
                                </div>
                            </div>
                        </div>
                        <DivSelect
                            //checkRequire="1"
                            label="Tổng Gộp:"
                            listOptions={listTotaling}
                            value={tbBankAccount.Totaling}
                            defaultValue={tbBankAccount.Totaling}
                            onChange={(value) => setTBBankAccount({ ...tbBankAccount, Totaling: value })}
                            style={{ marginLeft: '10px' }}
                            allowClear={false}
                        />
                        <DivSelect
                            checkRequire="1"
                            label="NĐK Ngân Quỹ:"
                            listOptions={listBankAccountPostingGroup}
                            value={tbBankAccount.BankAccPostingGroup}
                            defaultValue={tbBankAccount.BankAccPostingGroup}
                            onChange={(value) => setTBBankAccount({ ...tbBankAccount, BankAccPostingGroup: value })}
                            style={{ marginLeft: '10px' }}
                            allowClear={false}
                        />
                        <DivInput
                            label="Số TK Ngân Hàng"
                            value={tbBankAccount.BankAccountNo}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, BankAccountNo: e.target.value })}
                            style={{ marginLeft: '10px' }}
                        />
                        <DivSelect
                            label="Chi nhánh:"
                            listOptions={listSourceCode}
                            value={tbBankAccount.SourceCode}
                            allowClear={true}
                            onChange={(value) => { setTBBankAccount({ ...tbBankAccount, SourceCode: value }); GetListResponsibility(value) }}
                            style={{ marginLeft: '10px' }}
                            showSearch={true}
                        />
                        <DivSelect
                            label="Trung Tâm Phân Phối:"
                            listOptions={listResponsibility}
                            value={tbBankAccount.ResponsibilityCenter}
                            onChange={(value) => setTBBankAccount({ ...tbBankAccount, ResponsibilityCenter: value })}
                            style={{ marginLeft: '10px' }}
                            allowClear={true}
                            showSearch={true}
                        />
                        <DivInput
                            label="Ghi Sổ Từ Ngày:"
                            value={moment(tbBankAccount.StartingDate).format('yyyy-MM-DD')}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, StartingDate: e.target.value })}
                            style={{ marginLeft: '10px' }}
                            type='date'
                        />
                        <DivInput
                            label="Ghi Sổ Đến Ngày:"
                            value={moment(tbBankAccount.EndingDate).format('yyyy-MM-DD')}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, EndingDate: e.target.value })}
                            style={{ marginLeft: '10px' }}
                            type='date'
                        />
                        <DivInput
                            label="Số Điện Thoại"
                            value={tbBankAccount.PhoneNo}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, PhoneNo: e.target.value })}
                            style={{ marginLeft: '10px' }}
                        />
                        <DivSelect
                            //checkRequire="1"
                            label="Thành Phố:"
                            listOptions={listCity}
                            value={tbBankAccount.City}
                            defaultValue={tbBankAccount.City}
                            onChange={(value) => setTBBankAccount({ ...tbBankAccount, City: value })}
                            style={{ marginLeft: '10px' }}
                            allowClear={false}
                        />
                        <DivInput
                            label="Mua Chi Nhánh Ngân Hàng"
                            value={tbBankAccount.BankBranchNo}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, BankBranchNo: e.target.value })}
                            style={{ marginLeft: '10px' }}
                        />
                        <DivInput
                            label="Tỷ Lệ Ký Quỹ (%):"
                            value={tbBankAccount.DepositRate}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, DepositRate: e.target.value })}
                            style={{ marginLeft: '10px' }}
                            type='number'
                            className="text-right"
                        />
                        <DivInput
                            label="Tỷ Lệ Phí (%):"
                            value={tbBankAccount.ChargeRate}
                            onChange={(e) => setTBBankAccount({ ...tbBankAccount, ChargeRate: e.target.value })}
                            style={{ marginLeft: '10px' }}
                            type='number'
                            className="text-right"

                        />
                        <div className="md:flex md:items-end mb-4 w-full">
                            <div className="w-1/4 pl-0">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">
                                    Bị Khóa:
                                </label>
                            </div>
                            <div className="w-3/4 px-2">
                                <div className="w-full">
                                    {parseInt(tbBankAccount.Blocked) === 1 ? (
                                        <MdOutlineCheckBox size={20} color='#07008a' className="cursor-pointer" onClick={() => { setTBBankAccount({ ...tbBankAccount, Blocked: 0 }); }} />
                                    ) : (
                                        <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { setTBBankAccount({ ...tbBankAccount, Blocked: 1 }); }} />
                                    )}
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className="footerModal">
                        {parseInt(tbBankAccount.RowID) < 1 && tbBankAccount.No.length > 0 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}
                        {parseInt(tbBankAccount.RowID) > 0 && tbBankAccount.No.toString().length > 0 && typeModal === 2 ? (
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
        } else if (typeModal === 104) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => { Delete() }, 500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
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
                        <RowInput valueinput={FFGroup} List={listFFGroup} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 504, kind: "select", id: "FFRowInput504", mode: "multiple",
                            title: "Nhóm NQ", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />

                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { setShowModal(false); ResetValueColumn(); GetListDef(1); }}>
                            <BsSearch size={16} color='#fff' className='mr-1' />
                            Tìm kiếm
                        </button>
                    </div>
                </div>
            );
        }
    }
    const HandlerRowInputChange = (value, type, item) => {
        if (parseInt(type) === 504) {
            setFFGroup(value);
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
    // const [InsertTable, setInsertTable] = useState([]);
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

        //setTBEmployee(initEmployee);
        setTBBankAccount(initBankAccount)
        setItemSelect([]);
    }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT 
            e.[Description] AS [eAccountType],
            d.[Amount] AS [FFBalance],
            d.[Amount (LCY)] AS [FFBalancyLCY],
            c.[No_] AS [No],
            c.[Name] AS [Name],
            c.[Name 2] AS [Name2],
            c.[Chain Name] AS [ChainName],
            c.[Search Name] AS [SearchName],
            c.[Contact] AS [Contact],
            c.[Address] AS [Address],
            c.[Currency Code] AS [CurrencyCode],
            c.[Check Report ID] AS [CheckReportID],
            c.[Totaling] AS [Totaling],
            c.[Bank Acc_ Posting Group] AS [BankAccPostingGroup],
            c.[Bank Account No_] AS [BankAccountNo],
            c.[Source Code] AS [SourceCode],
            c.[Responsibility Center] AS [ResponsibilityCenter],
            c.[Starting Date] AS [StartingDate],
            c.[Ending Date] AS [EndingDate],
            c.[Phone No_] AS [PhoneNo],
            c.[City] AS [City],
            c.[Bank Branch No_] AS [BankBranchNo],
            c.[Deposit Rate] AS [DepositRate],
            c.[Charge Rate] AS [ChargeRate],
            c.[Blocked] AS [Blocked],
            c.[RowID]
            FROM [Bank Account] c
            LEFT JOIN (
            SELECT 
            [Bank Account No_],
            SUM([Amount]) AS [Amount],
            SUM([Amount (LCY)]) AS [Amount (LCY)]
            FROM [Bank Account Ledger Entry] 
            GROUP BY [Bank Account No_]
            ) d ON c.[No_] = d.[Bank Account No_]
            LEFT JOIN [DataIntLookup] e 
            ON c.[Account Type] = e.[Code] 
            AND e.[Type] = 23 
            AND e.[YourReference] = 'actype'
            where c.[Blocked] =0 
            ${FFGroup?` AND c.[BankAccPostingGroup] LIKE N'${AccessData.IsDBNULL(FFGroup.toLocaleUpperCase(), "")}'`:``}
             ORDER by c.[RowID] desc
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
        setLoading(false);
        }
        //console.log(strSQL);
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
        let Codestr = tbBankAccount.No.toString().trim();
        if (Codestr.length < 1 || AccessData.CheckValidString(Codestr) === false) {
            check = 1;
            error += "Mã " + Codestr + " không đúng!!!.\r\n";
        } else {
            let CheckResult = listDef.filter((item) => {
                return item.No === Codestr;
            });
            if (CheckResult.length > 0) {
                check = 1;
                error += "Mã " + Codestr + " đã tồn tại!!!.\r\n ";
            }
        }
        if (tbBankAccount.BankAccPostingGroup.length < 1) {
            check = 1;
            error += "Chưa nhập nhóm định khoản ngân quỹ!!!.\r\n";
        }

        if (AccessData.CheckValidString(tbBankAccount.Name + tbBankAccount.Name2 + tbBankAccount.ChainName + tbBankAccount.SearchName + tbBankAccount.Contact + tbBankAccount.Address + tbBankAccount.BankAccountNo + tbBankAccount.PhoneNo + tbBankAccount.BankBranchNo) === false) {
            check = false;
            Error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!. ";
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let strcolin = "[No_],[Name],[Name 2],[Chain Name],[Search Name],[Contact],[Address],[Currency Code],[Account Type],[Check Report ID],[Totaling],[Bank Acc_ Posting Group],[Bank Account No_],[Source Code],[Responsibility Center],[Starting Date],[Ending Date],[Phone No_],[City],[Bank Branch No_],[Deposit Rate],[Charge Rate],[Blocked],[Login ID]";
            let H = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Bank Account", strcolin);
            //setSOLColumn(H);
            let strSql = H.value[0];
            //pno = await AccessData.GenerateOrderNo(idsql, pwsql, "employee", "");
            strSql = strSql.replaceAll("_0No_0_", tbBankAccount.No);
            strSql = strSql.replaceAll("_0Name0_", AccessData.IsDBNULL(tbBankAccount.Name, ""));
            strSql = strSql.replaceAll("_0Name 20_", AccessData.IsDBNULL(tbBankAccount.Name2, ""))
            strSql = strSql.replaceAll("_0Chain Name0_", AccessData.IsDBNULL(tbBankAccount.ChainName, ""))
            strSql = strSql.replaceAll("_0Search Name0_", AccessData.IsDBNULL(tbBankAccount.SearchName, ""))
            strSql = strSql.replaceAll("_0Contact0_", AccessData.IsDBNULL(tbBankAccount.Contact, ""))
            strSql = strSql.replaceAll("_0Address0_", AccessData.IsDBNULL(tbBankAccount.Address, ""))
            strSql = strSql.replaceAll("_0Currency Code0_", AccessData.IsDBNULL(tbBankAccount.CurrencyCode, ""))
            strSql = strSql.replaceAll("_0Account Type0_", AccessData.IsDBNULL(tbBankAccount.AccountType, 0))
            strSql = strSql.replaceAll("_0Check Report ID0_", AccessData.IsDBNULL(tbBankAccount.CheckReportID, 0))
            strSql = strSql.replaceAll("_0Totaling0_", AccessData.IsDBNULL(tbBankAccount.Totaling, ""))
            strSql = strSql.replaceAll("_0Bank Acc_ Posting Group0_", AccessData.IsDBNULL(tbBankAccount.BankAccPostingGroup, ""))
            strSql = strSql.replaceAll("_0Bank Account No_0_", AccessData.IsDBNULL(tbBankAccount.BankAccountNo, ""))
            strSql = strSql.replaceAll("_0Starting Date0_", moment(tbBankAccount.StartingDate).format('yyyy/MM/DD'));
            strSql = strSql.replaceAll("_0Ending Date0_", AccessData.IsDBNULL(tbBankAccount.EndingDate, ""))
            strSql = strSql.replaceAll("_0Phone No_0_", AccessData.IsDBNULL(tbBankAccount.PhoneNo, ""))
            strSql = strSql.replaceAll("_0City0_", AccessData.IsDBNULL(tbBankAccount.City, ""))
            strSql = strSql.replaceAll("_0Bank Branch No_0_", AccessData.IsDBNULL(tbBankAccount.BankBranchNo, ""))
            strSql = strSql.replaceAll("_0Deposit Rate0_", AccessData.IsDBNULL(tbBankAccount.DepositRate, 0))
            strSql = strSql.replaceAll("_0Charge Rate0_", AccessData.IsDBNULL(tbBankAccount.ChargeRate, 0))
            strSql = strSql.replaceAll("_0Source Code0_", AccessData.IsDBNULL(tbBankAccount.SourceCode, ""))
            strSql = strSql.replaceAll("_0Responsibility Center0_", AccessData.IsDBNULL(tbBankAccount.ResponsibilityCenter, ""))
            strSql = strSql.replaceAll("_0Login ID0_", AccessData.IsDBNULL(userID));
            strSql = strSql.replaceAll("_0Blocked0_", AccessData.IsDBNULL(tbBankAccount.Blocked, 0));
            let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã thêm mới " + tbBankAccount.No.toString() + " - " + tbBankAccount.Name.toString() + " thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
                //setNo(await AccessData.GenerateOrderNo(idsql, pwsql, "employee", ""));

            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
            }

        }
        setLoading(false);
    }
    const UpdateRow = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let Codestr = tbBankAccount.No.toString().trim();
        if (Codestr.length < 1 || AccessData.CheckValidString(Codestr) === false) {
            check = 1;
            error += "Mã " + Codestr + " không đúng!!!.\r\n";
        } else {
            let CheckResult = listDef.filter((item) => {
                return item.No === Codestr && parseInt(item.RowID) !== parseInt(tbBankAccount.RowID);
            });
            if (CheckResult.length > 0) {
                check = 1;
                error += "Mã " + Codestr + " đã tồn tại!!!.\r\n ";
            }
        }
        if (tbBankAccount.BankAccPostingGroup.length < 1) {
            check = 1;
            error += "Chưa nhập nhóm định khoản ngân quỹ!!!.\r\n";
        }

        if (AccessData.CheckValidString(tbBankAccount.Name + tbBankAccount.Name2 + tbBankAccount.ChainName + tbBankAccount.SearchName + tbBankAccount.Contact + tbBankAccount.Address + tbBankAccount.BankAccountNo + tbBankAccount.PhoneNo + tbBankAccount.BankBranchNo) === false) {
            check = false;
            Error += "Dữ liệu nhập vào không được chứa ký tự đặc biệt!!!. ";
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let strSql = `UPDATE [Bank Account] set [Name] = N'${AccessData.IsDBNULL(tbBankAccount.Name, "")}',[Name 2] = N'${AccessData.IsDBNULL(tbBankAccount.Name2, "")}',[Chain Name]=N'${AccessData.IsDBNULL(tbBankAccount.ChainName, "")}', [Search Name] = N'${AccessData.IsDBNULL(tbBankAccount.SearchName, "")}',[Account Type] = ${AccessData.IsDBNULL(tbBankAccount.AccountType, 0)},[Contact] = N'${AccessData.IsDBNULL(tbBankAccount.Contact, "")}',[Starting Date]='${moment(tbBankAccount.StartingDate).format('yyyy/MM/DD')}',
            [Check Report ID] = ${AccessData.IsDBNULL(tbBankAccount.CheckReportID, 0)},[Address] = N'${AccessData.IsDBNULL(tbBankAccount.Address, "")}',[Currency Code] = N'${AccessData.IsDBNULL(tbBankAccount.CurrencyCode, "")}',[Totaling] = N'${AccessData.IsDBNULL(tbBankAccount.Totaling, "")}',[Bank Acc_ Posting Group] = N'${AccessData.IsDBNULL(tbBankAccount.BankAccPostingGroup, "")}',[Bank Account No_] = N'${AccessData.IsDBNULL(tbBankAccount.BankAccountNo, "")}',[Phone No_] = N'${AccessData.IsDBNULL(tbBankAccount.PhoneNo, "")}',
            [Blocked] = ${AccessData.IsDBNULL(tbBankAccount.Blocked, 0)},[City] = N'${AccessData.IsDBNULL(tbBankAccount.City, "")}',[Bank Branch No_] = N'${AccessData.IsDBNULL(tbBankAccount.BankBranchNo, "")}',[Ending Date]='${moment(tbBankAccount.EndingDate).format('yyyy/MM/DD')}',[Charge Rate] = ${AccessData.IsDBNULL(tbBankAccount.ChargeRate, 0)},[Deposit Rate] = ${AccessData.IsDBNULL(tbBankAccount.DepositRate, 0)},[Last Date Modified]='${moment(new Date()).format('yyyy/MM/DD')}',
            [No_] = N'${AccessData.IsDBNULL(tbBankAccount.No, "")}',[Login ID] = N'${AccessData.IsDBNULL(userID, "")}',[Source Code] = N'${AccessData.IsDBNULL(tbBankAccount.SourceCode, "")}',[Responsibility Center] = N'${AccessData.IsDBNULL(tbBankAccount.ResponsibilityCenter, "")}' WHERE [RowID] = ${tbBankAccount.RowID};`;

            let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã cập nhật " + tbBankAccount.No.toString() + " - " + tbBankAccount.Name.toString() + " thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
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
            let strSql = `DELETE FROM [Bank Account] WHERE [RowID] = ${AccessData.IsDBNULL(itemSelect.RowID, 0)};`;
            let pC = await AccessData.SetDatabase(idsql, idsql, strSql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã xóa " + AccessData.IsDBNULL(itemSelect.No, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, '') + " thành công!!!", 's', null);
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


    // const [No, setNo] = useState("");
    // const [Name, setName] = useState("");
    // const [FirstName, setFirstName] = useState("");
    // const [LastName, setLastName] = useState("");
    // const [Sex, setSex] = useState("0");
    // const [BirthDate, setBirthDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [Maritalstatus, setMaritalstatus] = useState("0");
    // const [JobTitle, setJobTitle] = useState("");
    // const [No3, setNo3] = useState("");
    // const [EducationLevel, setEducationLevel] = useState("");
    // const [QualificationCode, setQualificationCode] = useState("");
    // const [QualificationLevel, setQualificationLevel] = useState("");
    // const [Department, setDepartment] = useState("");
    // const [Address, setAddress] = useState("");
    // const [Address2, setAddress2] = useState("");
    // const [PlaceofBirth, setPlaceofBirth] = useState("");
    // const [NativeOfPlace, setNativeOfPlace] = useState("");
    // //const [Temp, setTemp] = useState("");
    // const [Race, setRace] = useState("");
    // const [Religion, setReligion] = useState("");
    // const [PhoneNo, setPhoneNo] = useState("");
    // const [MobilePhoneNo, setMobilePhoneNo] = useState("");
    // const [EMail, setEMail] = useState("");
    // const [WorkingDate, setWorkingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [EmploymentDate, setEmploymentDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [Category, setCategory] = useState("");
    // const [IDCardNo, setIDCardNo] = useState("");
    // const [PlaceofIssue, setPlaceofIssue] = useState("");
    // const [DateofIssue, setDateofIssue] = useState(moment(new Date()).format('yyyy-MM-DD'))
    // const [SocialInsuranceNo, setSocialInsuranceNo] = useState("");
    // const [SocialInsuranceDate, setSocialInsuranceDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [IncometaxCode, setIncometaxCode] = useState("");
    // const [Hospital, setHospital] = useState("");
    // const [BloodID, setBloodID] = useState("");
    // const [Height, setHeight] = useState(0);
    // const [Weight, setWeight] = useState(0);
    // const [HealthID, setHealthID] = useState("");
    // const [Home, setHome] = useState("");
    // const [ForeignLanguage, setForeignLanguage] = useState("");
    // const [OtherQualifications, setOtherQualifications] = useState("");
    // const [Politic, setPolitic] = useState("");
    // const [Nation, setNation] = useState("");
    // const [DefaultBankAccount, setDefaultBankAccount] = useState("");
    // const [DefaultBankName, setDefaultBankName] = useState("");
     const [SourceCode] = useState("");
    // const [ResponsibilityCenter, setResponsibilityCenter] = useState("");
    // const [Status, setStatus] = useState();
    // const [Blocked, setBlocked] = useState(0);
    // const [RowID, setRowID] = useState(0);
    //const [FFName, setFFName] = useState("");
    const [FFGroup, setFFGroup] = useState("");


    const initBankAccount = {
        No: "",
        Name: "",
        Name2: "",
        ChainName: "",
        SearchName: "",
        Contact: "",
        Address: "",
        CurrencyCode: "VND",
        AccountType: "0",
        CheckReportID: "",
        Totaling: "",
        BankAccPostingGroup: "",
        BankAccountNo: "",
        SourceCode: "",
        ResponsibilityCenter: "",
        StartingDate: moment(new Date()).format('yyyy-MM-DD'),
        EndingDate: moment(new Date()).format('yyyy-MM-DD'),
        PhoneNo: "",
        City: "",
        BankBranchNo: "",
        DepositRate: 0,
        ChargeRate: 0,
        Blocked: 0,
        RowID: 0,


    };

    // const [tbEmployee, setTBEmployee] = useState();
    const [tbBankAccount, setTBBankAccount] = useState();

    const [listAccountType, setListAccountType] = useState([]);
    const [listCurrency, setListCurrency] = useState([]);
    const [listTotaling, setListTotaling] = useState([]);
    const [listBankAccountPostingGroup, setListBankAccountPostingGroup] = useState([]);
    const [listCity, setListCity] = useState([]);
    const [listSourceCode, setListSourceCode] = useState([]);
    const [listResponsibility, setListResponsibility] = useState([]);

    const GetListAccountType = async () => {
        setLoading(true);
        let strSQL = ` SELECT e.[Code],e.[Description] FROM [DataIntLookup] e Where e.[Type] =23 AND e.[YourReference] = 'actype';`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code
                }));
                setListAccountType(ListData);
            }
        }
        setLoading(false);
    }
    const GetListCurrency = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Description] FROM [Currency] e;`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code
                }));
                setListCurrency(ListData);
            }
        }
        setLoading(false);
    }

    const GetListTotaling = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[No_] [No],e.[Name] FROM [Bank Account] e ;`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.No + " " + item.Name,
                    value: item.No
                }));
                setListTotaling(ListData);
            }
        }
        setLoading(false);
    }
    const GetListBankAccountPostingGroup = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Description] [Name] FROM [Bank Account Posting Group] e;`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code
                }));
                setListBankAccountPostingGroup(ListData);
            }
        }
        setLoading(false);
    }

    const GetListCity = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[City] [Code],e.[Search City] [Name] FROM [Post Code] e ORDER BY e.[Search City];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code
                }));
                setListCity(ListData);
            }
        }
        setLoading(false);
    }
    const GetListSourceCode = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Description] FROM [Source Code] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code
                }));
                setListSourceCode(ListData);
            }
        }
        setLoading(false);
    }
    const GetListResponsibility = async (pSourcCode) => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Name] FROM [Responsibility Center] e WHERE e.[Source Code]='${pSourcCode}' ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    sourcecode: item.SourceCode,
                    label: item.Code + " " + item.Name,
                    value: item.Code
                }));
                setListResponsibility(ListData);
            }
        }
        setLoading(false);
    }

    const [listFFGroup, setListFFGroup] = useState([]);
    const GetListFFGroup = async () => {
        setLoading(true);
        let strSQL = `SELECT e.[Code],e.[Description] FROM [Bank Account Posting Group] e ORDER BY e.[Code];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code
                }));
                setListFFGroup(ListData);
            }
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
    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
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
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <div className='divbutonH bg-[#02c41c]' title='Thêm mới dữ liệu' onClick={() => { OpenModal(1, "Thêm mới dữ liệu", "", '', null) }}>
                                <FaPlus size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin' onClick={() => { OpenModal(22, "Xem thông tin dữ liệu", "", '', itemSelect) }}>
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
                            SumColumn={true}
                            indexCol={true}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Số','Tên ngân Hàng','Tên viết tắt','Tên tài khoản','Tên tìm nhanh','Chủ tài khoản','Địa chỉ','Mã tiền tệ','Loại tài khoản','TK cá nhân','Tổng gộp','NĐK ngân quỹ','Số TK ngân hàng','Chi nhánh','TTPP','Ghi sổ từ ngày','Ghi số đến ngày','Số dư','Số dư (VNĐ)','Số điện thoại','Thành phố','Chi nhánh','Tỷ lệ ký quỹ (%)','Tỷ lệ phí (%)','Bị khóa'],
                                Column: ['No','Name','Name2','ChainName','SearchName','Contact','Address','CurrencyCode','eAccountType','CheckReportID','Totaling','BankAccPostingGroup','BankAccountNo','SourceCode','ResponsibilityCenter','StartingDate','EndingDate','FFBalance','FFBalancyLCY','PhoneNo','City','BankBranchNo','DepositRate','ChargeRate','Blocked'],
                                ColumnType: ['','','','','','','','','','checkbox|1','','','','','','d','d','n|2','n|2','','','','n|2','n|2','checkbox|1'],
                                ColumnClass: ['','','','','','','','','','','','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','','','','','FFBalance','FFBalancyLCY','','','','','',''],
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
                    <div className="flex flex-wrap w-full items-center">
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

