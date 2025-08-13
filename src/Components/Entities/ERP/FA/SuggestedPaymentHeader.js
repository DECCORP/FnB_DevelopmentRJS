import { useEffect, useState } from 'react';
import {BsArrowClockwise,BsInfo} from "react-icons/bs";
import {MdOutlineCheckBoxOutlineBlank} from "react-icons/md";
import {IoMdCheckbox} from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import Loading from '../../../Common/Loading';
import { debounce } from 'lodash';
import { Filter } from '../../../Container';
import { Tab2, TabHeader2, TabDetail } from '../../../Container/TabView';//, TabSection
import TabContent from '../../../Views/TabContent/TabContent';
import InputContainer from '../../../Container/InputContainer';
import { Label, Input } from '../../../Common';//, SelectList, TextArea
import SuggestedPaymentLine from '../../../EntityDetails/ERP/FA/SuggestedPayment/SuggestedPaymentLine';
import { getEndOfMonth } from '../../../Helpers/filterHelpers';
import Notic from "../../../Common/Notic";
import HeaderPage from '../../../Views/Menu/HeaderPage';
import Button from '../../../Views/Button/Button';
import Pagination from '../../../Views/Pagination/Pagination';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import SuggestedPaymentHeaderAddNewRow from '../../../Features/ERP/FA/SuggestedPayment/SuggestedPaymentHeaderAddNewRow';
import SuggestedPaymentHeaderUpdateRow from '../../../Features/ERP/FA/SuggestedPayment/SuggestedPaymentHeaderUpdateRow';
import SuggestedPaymentHeaderDeleteRow from '../../../Features/ERP/FA/SuggestedPayment/SuggestedPaymentHeaderDeleteRow';
import Submit from '../../../Features/ERP/FA/SuggestedPayment/Submit';
import ReOpen from '../../../Features/ERP/FA/SuggestedPayment/ReOpen';
import SuggestedPaymentPrint from '../../../Features/ERP/FA/SuggestedPayment/SuggestedPaymentPrint';
import RowInput from '../../../Views/RowInput/RowInput';
export default function SuggestedPaymentHeader(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);
    const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    const [srcOrder] = useState(props.data.tb[0].SourceCode);
    //const [master, setMaster] = useState('');
    //const [MasterTable1] = useState(props.data.tb[0].MasterTable1);
    //console.log('NCHECK', props.data.tb[0])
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

    const [filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-MM-DD'),
        FFToDate: getEndOfMonth(),
        FFUser: userID,
        FFSourceCode: srcOrder,
        FFRespon: resOrder
    });

    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);
    const [itemSelectLine, setItemSelectLine] = useState([]);
    const [listLine, setListLine] = useState([]);

    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }
    const GetListDef = async (p) => {
        setLoading(true);
        //const result = await AccessData.GetDataTable(idsql, pwsql, strMasterTable1(userID));
        let strSQL = `SELECT a.[RowID] [RowID]
                    ,a.[Document Type] [DocumentType]
                    ,a.[No_] [No]
                    ,a.[Order Date] OrderDate
                    ,a.[Posting Date] PostingDate
                    ,a.[Expected Receipt Date] ExpectedReceiptDate
                    ,a.[Posting Description] PostingDescription
                    ,a.[Payment Terms Code] PaymentTermsCode
                    ,a.[Due Date] DueDate
                    ,a.[Currency Code] CurrencyCode
                    ,a.[Currency Factor] CurrencyFactor
                    ,a.[Invoice Disc_ Code] InvoiceDiscCode
                    ,a.[Purchaser Code] PurchaserCode
                    ,a.[Order Class] OrderClass
                    ,a.[No_ Printed] NoPrinted
                    ,a.[On Hold] OnHold
                    ,a.[Applies-to Doc_ No_] AppliestoDocNo
                    ,a.[Account No_] AccountNo
                    ,a.[Job No_] JobNo
                    ,a.[Invoice] Invoice
                    ,a.[External Document No_] ExternalDocumentNo
                    ,a.[Reason Code] ReasonCode
                    ,a.[Account Type] AccountType
                    ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
                    ,a.[Status] [Status]
                    ,a.[Responsibility Center] ResponsibilityCenter
                    ,a.[Requested Receipt Date] RequestedReceiptDate
                    ,a.[Login ID] LoginID
                    ,a.[Suggested No_] SuggestedNo
                    ,a.[Applies-to Doc_ Type] AppliestoDocType
                    ,a.[Bal_ Account Type] BalAccountType
                    ,a.[Bal_ Account No_] BalAccountNo
                    ,a.[Header GL Account] HeaderGLAccount
                    ,a.[InternalAR No_] InternalARNo
                    ,a.[InternalAP No_] InternalAPNo
                    ,a.[System Date] SystemDate
                    ,a.[User1] User1
                    ,a.[User2] User2
                    ,a.[User3] User3
                    ,a.AdvanceAmount
                    ,a.TotalAmount
                    -- ,a.[User4] User4
                    -- ,a.[User5] User5
                    -- ,a.[Bank No_] BankNo
                    -- ,a.[Buy-from Vendor No_] BuyfromVendorNo
                    -- ,a.[Pay-to Vendor No_] PaytoVendorNo
                    -- ,a.[Pay-to Name] PaytoName
                    -- ,a.[Pay-to Address] PaytoAddress
                    -- ,a.[Your Reference] YourReference
                    -- ,a.[Ship-to Code] ShiptoCode
                    -- ,a.[Ship-to Name] ShiptoName
                    -- ,a.[Payment Discount %] PaymentDiscountPer
                    -- ,a.[Pmt_ Discount Date] PmtDiscountDate
                    -- ,a.[Shipment Method Code] ShipmentMethodCode
                    -- ,a.[Location Code] LocationCode
                    -- ,a.[VAT Registration No_] VATRegistrationNo
                    -- ,a.[Entry Point] EntryPoint
                    -- ,a.[Correction] Correction
                    ,a.[Document Date] DocumentDate
                    -- ,a.[Area] Area
                    -- ,a.[Transaction Specification] TransactionSpecification
                    -- ,a.[Campaign No_] CampaignNo
                    -- ,a.[Promised Receipt Date] PromisedReceiptDate
                    -- ,a.[Lead Time Calculation] LeadTimeCalculation
                    ,a.[Source Code] SourceCode
                    ,s.[Type] [SourceType]
                    -- ,a.[VAT Description] VATDescription
                    -- ,a.[Date Received] DateReceived
                    -- ,a.[Time Received] TimeReceived
                    -- ,a.[Date Sent] DateSent
                    -- ,a.[Time Sent] TimeSent
                    -- ,a.[Original Country] OriginalCountry
                    -- ,a.[Bank Name] BankName
                    -- ,a.[Bank Code] BankCode
                    -- ,a.[Bank Address] BankAddress
                    -- ,a.[Person Incharge] PersonIncharge
                    -- ,a.[Issue Date] IssueDate
                    -- ,a.[Place of Issue] PlaceofIssue
                    -- ,a.[Certificate No_] CertificateNo
                    -- ,a.[Posting Group Code] PostingGroupCode
                    -- ,a.[Per_ VAT Registration No_] PerVATRegistrationNo
                    -- ,a.[Contract No_] ContractNo
                    -- ,a.[Indenture No_] IndentureNo
                    -- ,a.[Line No_] [LineNo]                    
                    -- ,a.[Transaction Type] TransactionType
                    -- ,a.[Transport Method] TransportMethod
                    -- ,a.[Payment Method Code] PaymentMethodCode
                    -- ,b.[Name] [bName]
                    ,a.[DepartmentCode],m.[Name] [DepartmentName]
                    ,p.[Name] PurchaserName,c.[Name] [UserName1],d.[Name] [UserName2],f.[Name] [UserName3],e.[Description] [eStatus],j.[Name] [ProjectName]
                    FROM [Suggested Payment Header] a 
                    -- LEFT JOIN [Bank Account] b ON a.[Account No_] = b.[No_]                    
                    LEFT JOIN [Employee] p ON p.[No_] = a.[Purchaser Code]
                    LEFT JOIN [Employee] c ON c.[No_] = a.[User1]
                    LEFT JOIN [Employee] d ON d.[No_] = a.[User2]
                    LEFT JOIN [Employee] f ON f.[No_] = a.[User3]
                    LEFT JOIN [Project] j ON j.[No_] = a.[Job No_]
                    LEFT JOIN [Department] m ON m.[Code] = a.[DepartmentCode]
                    LEFT JOIN [Source Code] s ON a.[Source Code] = s.[Code]
                    LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] and e.[Type] =0 AND e.[YourReference] = 'SuggestedPayment'
                    WHERE a.[Posting Date] BETWEEN '${filters.FFFromDate} 0:0:0' AND '${filters.FFToDate} 23:59:59:999'
                    AND a.[Login ID] LIKE N'${filters.FFUser}'
                    ${ffDeleted===1?`AND a.[Status]=104`:`AND 100 > a.[Status]`}
                    ${filters.FFSourceCode.toString().length > 0 ? AccessData.CheckRangeLike(" AND ", "a.[Source Code]", filters.FFSourceCode.toString(), 0) : ""}                    
                    AND 3 >= a.[Document Type]
                    ORDER by a.[Posting Date];`;  
                    //console.log(strSQL);      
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
        if (Tabview === "g" || Tabview === "d") {
            if (itemSelect === item) {
                setItemSelect([]);
            } else {
                setItemSelect(item);
            }
        }

    }
    const OpenDetail = async () => {
        if (itemSelect) {
            // setItem(itemSelect);
            setTabview("d");

        }
    }
    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect(null);
        let strSQL = `SELECT TOP 1 a.[RowID] [RowID]
                    ,a.[Document Type] [DocumentType]
                    ,a.[No_] [No]
                    ,a.[Order Date] OrderDate
                    ,a.[Posting Date] PostingDate
                    ,a.[Expected Receipt Date] ExpectedReceiptDate
                    ,a.[Posting Description] PostingDescription
                    ,a.[Payment Terms Code] PaymentTermsCode
                    ,a.[Due Date] DueDate
                    ,a.[Currency Code] CurrencyCode
                    ,a.[Currency Factor] CurrencyFactor
                    ,a.[Invoice Disc_ Code] InvoiceDiscCode
                    ,a.[Purchaser Code] PurchaserCode
                    ,a.[Order Class] OrderClass
                    ,a.[No_ Printed] NoPrinted
                    ,a.[On Hold] OnHold
                    ,a.[Applies-to Doc_ No_] AppliestoDocNo
                    ,a.[Account No_] AccountNo
                    ,a.[Job No_] JobNo
                    ,a.[Invoice] Invoice
                    ,a.[External Document No_] ExternalDocumentNo
                    ,a.[Reason Code] ReasonCode
                    ,a.[Account Type] AccountType
                    ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
                    ,a.[Status] [Status]
                    ,a.[Responsibility Center] ResponsibilityCenter
                    ,a.[Requested Receipt Date] RequestedReceiptDate
                    ,a.[Login ID] LoginID
                    ,a.[Suggested No_] SuggestedNo
                    ,a.[Applies-to Doc_ Type] AppliestoDocType
                    ,a.[Bal_ Account Type] BalAccountType
                    ,a.[Bal_ Account No_] BalAccountNo
                    ,a.[Header GL Account] HeaderGLAccount
                    ,a.[InternalAR No_] InternalARNo
                    ,a.[InternalAP No_] InternalAPNo
                    ,a.[System Date] SystemDate
                    ,a.[User1] User1
                    ,a.[User2] User2
                    ,a.[User3] User3
                    ,a.AdvanceAmount
                    ,a.TotalAmount
                    -- ,a.[User4] User4
                    -- ,a.[User5] User5
                    -- ,a.[Bank No_] BankNo
                    -- ,a.[Buy-from Vendor No_] BuyfromVendorNo
                    -- ,a.[Pay-to Vendor No_] PaytoVendorNo
                    -- ,a.[Pay-to Name] PaytoName
                    -- ,a.[Pay-to Address] PaytoAddress
                    -- ,a.[Your Reference] YourReference
                    -- ,a.[Ship-to Code] ShiptoCode
                    -- ,a.[Ship-to Name] ShiptoName
                    -- ,a.[Payment Discount %] PaymentDiscountPer
                    -- ,a.[Pmt_ Discount Date] PmtDiscountDate
                    -- ,a.[Shipment Method Code] ShipmentMethodCode
                    -- ,a.[Location Code] LocationCode
                    -- ,a.[VAT Registration No_] VATRegistrationNo
                    -- ,a.[Entry Point] EntryPoint
                    -- ,a.[Correction] Correction
                    ,a.[Document Date] DocumentDate
                    -- ,a.[Area] Area
                    -- ,a.[Transaction Specification] TransactionSpecification
                    -- ,a.[Campaign No_] CampaignNo
                    -- ,a.[Promised Receipt Date] PromisedReceiptDate
                    -- ,a.[Lead Time Calculation] LeadTimeCalculation
                    ,a.[Source Code] SourceCode
                    ,s.[Type] [SourceType]
                    -- ,a.[VAT Description] VATDescription
                    -- ,a.[Date Received] DateReceived
                    -- ,a.[Time Received] TimeReceived
                    -- ,a.[Date Sent] DateSent
                    -- ,a.[Time Sent] TimeSent
                    -- ,a.[Original Country] OriginalCountry
                    -- ,a.[Bank Name] BankName
                    -- ,a.[Bank Code] BankCode
                    -- ,a.[Bank Address] BankAddress
                    -- ,a.[Person Incharge] PersonIncharge
                    -- ,a.[Issue Date] IssueDate
                    -- ,a.[Place of Issue] PlaceofIssue
                    -- ,a.[Certificate No_] CertificateNo
                    -- ,a.[Posting Group Code] PostingGroupCode
                    -- ,a.[Per_ VAT Registration No_] PerVATRegistrationNo
                    -- ,a.[Contract No_] ContractNo
                    -- ,a.[Indenture No_] IndentureNo
                    -- ,a.[Line No_] [LineNo]                    
                    -- ,a.[Transaction Type] TransactionType
                    -- ,a.[Transport Method] TransportMethod
                    -- ,a.[Payment Method Code] PaymentMethodCode
                    -- ,b.[Name] [bName]
                    ,a.[DepartmentCode],m.[Name] [DepartmentName]
                    ,p.[Name] PurchaserName,c.[Name] [UserName1],d.[Name] [UserName2],f.[Name] [UserName3],e.[Description] [eStatus],j.[Name] [ProjectName]
                    FROM [Suggested Payment Header] a 
                    -- LEFT JOIN [Bank Account] b ON a.[Account No_] = b.[No_]                    
                    LEFT JOIN [Employee] p ON p.[No_] = a.[Purchaser Code]
                    LEFT JOIN [Employee] c ON c.[No_] = a.[User1]
                    LEFT JOIN [Employee] d ON d.[No_] = a.[User2]
                    LEFT JOIN [Employee] f ON f.[No_] = a.[User3]
                    LEFT JOIN [Project] j ON j.[No_] = a.[Job No_]
                    LEFT JOIN [Source Code] s ON a.[Source Code] = s.[Code]
                    LEFT JOIN [Department] m ON m.[Code] = a.[DepartmentCode]
                    LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] and e.[Type] =0 AND e.[YourReference] = 'SuggestedPayment'
                    WHERE a.[No_] LIKE N'${docno}';`;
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
    const OpenDetailACreate = async (docno) => {
        await ReloadDataSelected(docno);
        setTabview("d");
    }
    const [ffDeleted, setFFDeleted] = useState(0);
    const HandlerRowInputChange = (value, type, item) => {
        if (type === 503) {
            let t = parseInt(AccessData.IsDBNULL(value, 0));
            if (t === 1) {
                t = 0;
            } else if (t === 0) {
                t = 1;
            }
            setFFDeleted(t);
        }
    }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    const RollBackMainPage = async () =>{
        setTabview("g"); 
        setItemSelect([]);
        ResetValueColumn();
      }
    const [listSourceCode, setListSourceCode] = useState([]);
     const handleChange = async (e, type, item) => {
        if (type === 1) {
            setFilters((pre) => ({
                ...pre,
                FFSourceCode :AccessData.IsDBNULL(e,""),
            }));
        }   
    }
    useEffect(() => {
        (async () => {
            await GetListDef(1);
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            let OSc = "";
           if (srcOrder.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", srcOrder.toString(), 0); }
           let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
           if (h) {
               let l = h.value[0];
               setListSourceCode(l);
           }
        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return (
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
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
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <SuggestedPaymentHeaderAddNewRow
                                idsql={idsql}
                                pwsql={pwsql}
                                userID={userID}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                OpenDetailACreate={OpenDetailACreate}
                            />
                        ) : (null)}
                        {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            <Filter handleFilter={handleFilter}>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Từ ngày:' />
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Đến ngày:' />
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>                                
                                <RowInput valueinput={filters.FFSourceCode} List={listSourceCode} type={0} params={{
                                    readOnly: false, allowClear: true, type: 1, kind: 'select', mode: 'multiple', showSearch: true,
                                    title: 'Công ty', bgstyle1: 'flex md:items-center min-w-80 mb-4', bgstyle2: 'w-1/3', titlestyle: '', bgstyle3: 'w-2/3 ', borderfull: '', inputstyle: ''
                                }} HandlerChange={handleChange} />
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name="Login ID:" />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFUser' name='FFUser' readOnly={userID!=="ADMIN"?true:false} value={filters.FFUser} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name="Đã xóa/hủy:" />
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
                                </InputContainer>
                                <InputContainer type="filter"></InputContainer>
                            </Filter>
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
                            indexCol={false}
                            FixColumn={2}
                            ArrayColumn={{
                                Title: ['Số','Tổng tiền','Tạm ứng','Hoàn ứng','Nội dung','Dự án','Ngày chứng từ','Nhân viên đề nghị','Trưởng bộ phận','Trưởng phòng KT-TC','Giám Đốc','Bộ phận','Ngày ghi sổ','Công ty','Mã tiền tệ','Tỷ giá','Trạng thái','Người lập'],
                                Column: ['No','TotalAmount','AdvanceAmount','+AdvanceAmount-TotalAmount','PostingDescription','ProjectName','DocumentDate','PurchaserName','UserName1','UserName2','UserName3','DepartmentName','PostingDate','SourceCode','CurrencyCode','CurrencyFactor','eStatus','LoginID'],
                                ColumnType: ['','n|0','n|0','n|0','','','d','','','','','','d','','','n|2','',''],
                                ColumnClass: ['left-0 min-w-32 max-w-32','left-32 bg2Light2 font-bold','bg2Light2 font-bold','bg2Light2 font-bold','min-w-48 max-w-48','min-w-48 max-w-48','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','TotalAmount','AdvanceAmount','+AdvanceAmount-TotalAmount','','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt3','trSt4','trSt5','trSt6','trSt7','trSt8','trSt9','trDeleted','trDeleted','trSt100']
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
                Tabview === "d" && itemSelect ? (
                    <Tab2>
                        <TabHeader2>
                            <div className="flex w-full">
                                <div className='flex flex-wrap w-3/12'>
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />

                                    <div className="flex w-5 max-[599px]:w-0"></div>
                                    {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <SuggestedPaymentHeaderUpdateRow
                                            idsql={idsql}
                                            pwsql={pwsql}
                                            userID={userID}
                                            itemSelect={itemSelect}
                                            GetListDef={GetListDef}
                                            RollBackMainPage={RollBackMainPage}
                                            ResetValueColumn={ResetValueColumn}
                                            ReloadDataSelected={ReloadDataSelected}
                                            PageF={PageF}
                                        />
                                    ) : (null)}
                                    {itemSelect &&  parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                                        <SuggestedPaymentHeaderDeleteRow
                                            itemSelect={itemSelect}
                                            idsql={idsql}
                                            userID={userID}
                                            setNotic={setNotic}
                                            pwsql={pwsql}
                                            GetListDef={GetListDef}
                                            ResetValueColumn={ResetValueColumn}
                                            ReloadDataSelected={ReloadDataSelected}
                                            PageF={PageF} />
                                    ) : (null)}


                                </div>
                                {itemSelect ? (
                                    <div className='flex flex-wrap items-center justify-end w-full px-1'>                                       
                                        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                            <Submit
                                                itemSelect={itemSelect}
                                                GetListDef={GetListDef}
                                                ReloadDataSelected={ReloadDataSelected}
                                                PageF={PageF}
                                            />
                                        ) : (null)}
                                        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 5 && parseInt(itemSelect.Status) > 1 ? (
                                            <ReOpen
                                                itemSelect={itemSelect}
                                                GetListDef={GetListDef}
                                                ReloadDataSelected={ReloadDataSelected}
                                                PageF={PageF}
                                            />
                                        ) : (null)}                                        
                                        {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) > 1 &&  parseInt(itemSelect.Status) !== 104 ? (
                                            <SuggestedPaymentPrint
                                                itemSelect={itemSelect}
                                                listLine={listLine}
                                            />
                                        ) : (null)}
                                    </div>
                                ) : (<></>)}
                            </div>
                        </TabHeader2>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={`#${itemSelect.No + " " + itemSelect.PostingDescription}`} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200 max-md:w-screen max-md:pr-0 max-md:py-2">
                                        <TabDetail>                                            
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tổng tiền: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label right className='text-base block md:mb-0 pr-3 pl-1 min-h-8 content-end font-bold bg2Light2' name={AccessData.FormatCurrency(itemSelect.TotalAmount, 0, ",")} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tạm ứng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label right className='text-base block md:mb-0 pr-3 pl-1 min-h-8 content-end font-bold bg2Light2' name={AccessData.FormatCurrency(itemSelect.AdvanceAmount, 0, ",")} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Hoàn ứng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label right className='text-base block md:mb-0 pr-3 pl-1 min-h-8 content-end font-bold bg2Light2' name={AccessData.FormatCurrency(parseFloat(itemSelect.AdvanceAmount)-parseFloat(itemSelect.TotalAmount), 0, ",")} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Dự án: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                <textarea rows={1} spellCheck="false" readOnly={true} className={`text-[13px] block mb-0 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline01`}
                                                    type="textarea" value={AccessData.IsDBNULL(itemSelect.JobNo,"") +" "+ AccessData.IsDBNULL(itemSelect.ProjectName,"")} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày chứng từ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhân viên ĐN: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={AccessData.IsDBNULL(itemSelect.PurchaserName,"")} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Trưởng bộ phận: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={AccessData.IsDBNULL(itemSelect.UserName1,"")} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Phòng KT-TC: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={AccessData.IsDBNULL(itemSelect.UserName2,"")} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Giám đốc: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={AccessData.IsDBNULL(itemSelect.UserName3,"")} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Bộ phận: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                <textarea rows={1} spellCheck="false" readOnly={true} className={`text-[13px] block mb-0 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline01`}
                                                    type="textarea" value={AccessData.IsDBNULL(itemSelect.DepartmentName,"")} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày ghi sổ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã tiền tệ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={AccessData.IsDBNULL(itemSelect.CurrencyCode,"")} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tỷ giá: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-1 min-h-7 content-end' right name={AccessData.FormatCurrency(itemSelect.CurrencyFactor, 2, ",")} /></div></InputContainer>
                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'><Label name='Trạng thái: ' /></div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end
                                                        ${parseInt(itemSelect.Status) === 104 ? "BoxSt104" :
                                                            (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ? "BoxSt2" : ((parseInt(itemSelect.Status) === 3 ? "BoxSt3" :
                                                                ((parseInt(itemSelect.Status) === 4 ? "BoxSt4" : (parseInt(itemSelect.Status) === 5 ? "BoxSt5" : (parseInt(itemSelect.Status) === 6 ? "BoxSt6" : 
                                                                (parseInt(itemSelect.Status) === 7 ? "BoxSt7" : (parseInt(itemSelect.Status) === 8 ? "BoxSt8" : (parseInt(itemSelect.Status) === 9 ? "BoxSt9" : (
                                                                    parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ("")
                                                                )))))))))))))}
                                                    `} name={itemSelect.eStatus} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Người lập: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={AccessData.IsDBNULL(itemSelect.LoginID,"")} /></div></InputContainer>
                                            <>
                                                {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.No} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã ngân quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.AccountNo} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên Ngân Quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold text-[#fc0b03]' name={itemSelect.bName} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên ngân quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'> 
                                                    <textarea rows={1} spellCheck="false" className={`text-[13px] block mb-0 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline01`}
                                                                type="textarea" value={itemSelect.bName} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='TK Có: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.HeaderGLAccount} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã Dự Án: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.JobNo} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Chứng từ kèm theo: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'> 
                                                    <textarea rows={1} spellCheck="false" className={`text-[13px] block mb-0 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline01`}
                                                                type="textarea" value={itemSelect.YourReference} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số đề nghị TT: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.YourReference} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã nhân viên: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.SalespersonCode} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='MS Người Nhận: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'> <textarea rows={1} spellCheck="false" className={`text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline01`}
                                                                type="textarea" value={itemSelect.PaytoVendorNo + " " + itemSelect.PaytoName + " " + itemSelect.PaytoName} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên Người Nhận: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BilltoName} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Áp Chứng Từ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.AppliestoDocNo} /></div></InputContainer>
                                                <InputContainer type='detail'>
                                                    <div className='w-2/5 pl-2'>
                                                        <Label name='Áp Chứng Từ' />
                                                    </div>
                                                    <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <textarea rows={1} spellCheck="false" className={`text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline01`}
                                                                type="textarea" value={itemSelect.AppliestoDocNo} />                                                </div>
                                                </InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Địa Chỉ Người Nhận: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><textarea rows={1} spellCheck="false" className={`text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline01`}
                                                                type="textarea" value={itemSelect.PaytoAddress} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số CMND: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.CertificateNo} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày Cấp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={moment(itemSelect.IssueDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nơi Cấp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.PlaceofIssue} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='MST Cá Nhân/Tổ Chức: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.VATRegistrationNo} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='TK Ngân Hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankNo} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên TK Ngân hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankName} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Địa Chỉ Ngân Hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankAddress} /></div></InputContainer> */}
                                            </>
                                        </TabDetail>
                                    </div>
                                }
                            />
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"Chi tiết ĐNTT"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <SuggestedPaymentLine
                                            PageRecord={PageRecord}
                                            MenuRoles={MenuRoles}
                                            parentRow={itemSelect}
                                            docNo={itemSelect.No}
                                            setItemSelectLine={setItemSelectLine}
                                            itemSelectLine={itemSelectLine}
                                            ResetValueColumn={ResetValueColumn}
                                            setListLine= {setListLine}
                                        />
                                    </div>
                                }
                            />
                        </div>                        
                    </Tab2>
                ) : null
            }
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

