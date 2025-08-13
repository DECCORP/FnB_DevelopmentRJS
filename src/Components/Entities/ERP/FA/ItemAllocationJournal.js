import { useEffect, useState } from 'react';
import AccessData from '../../../../AccessData/AccessData';
import { debounce } from 'lodash';
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { BsArrowClockwise, BsInfo } from 'react-icons/bs';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import moment from 'moment';
import { useAppContext } from '../../../../Context/AppProvider';
import { Input, Label } from '../../../Common';
import { Filter, InputContainer } from '../../../Container';
import Button from '../../../Views/Button/Button';
import GenJournalLineItem from './GenJournalLineItem';
import TabContent from '../../../Views/TabContent/TabContent';
import ItemAllocationJournalAdd from '../../../Features/ERP/FA/ItemAllocationJournal/ItemAllocationJournalAdd';
import ItemAllocationJournalUpdate from '../../../Features/ERP/FA/ItemAllocationJournal/ItemAllocationJournalUpdate';
import RowInput from '../../../Views/RowInput/RowInput';
import ItemAllocationJournalDelete from '../../../Features/ERP/FA/ItemAllocationJournal/ItemAllocationJournalDelete';
import { MdOutlineCheckBoxOutlineBlank } from 'react-icons/md';
import { IoMdCheckbox } from 'react-icons/io';
import AllocationItemCharged2GL from '../../../Features/ERP/FA/ItemAllocationJournal/AllocationItemCharged2GL';
import AllocationItemApprove from '../../../Features/ERP/FA/ItemAllocationJournal/AllocationItemApprove';
import AllocationItemPost from '../../../Features/ERP/FA/ItemAllocationJournal/AllocationItemPost';
import AllocationItemReOpen from '../../../Features/ERP/FA/ItemAllocationJournal/AllocationItemReOpen';

export default function ItemAllocationJournal(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userID] = useState(props.data.tb[0].UserID);
    const {setLoading,setNotic} = useAppContext();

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
    const [srcOrder] = useState(props.data.tb[0].SourceCode);
    const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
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
    const [Tabview,setTabview] = useState('g');

    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState([]);
    const GetListDef = async (p) => {
        setLoading(true);
        let strSQL = `SELECT a.[RowID] RowID
                        ,a.[Journal Template Name] JournalTemplateName
                        ,a.[Journal Batch Name] JournalBatchName
                        ,a.[Document No_] DocumentNo
                        ,a.[Description] Description
                        ,a.[Item No_] ItemNo
                        ,a.[Line No_] [LineNo]
                        ,a.[Allocation Type] AllocationType
                        ,a.[Document Type] DocumentType
                        ,a.[Account Type] AccountType
                        ,a.[Bal_ Account Type] BalAccountType
                        ,a.[Account No_] AccountNo
                        ,a.[Bal_ Account No_] BalAccountNo
                        ,a.[Currency Code] CurrencyCode
                        ,a.[Currency Factor] CurrencyFactor
                        ,a.[Unit Cost] UnitCost
                        ,a.[Amount] Amount
                        ,a.[Amount (LCY)] AmountLCY
                        ,a.[External Document No_] ExternalDocumentNo
                        ,a.[Document Date] DocumentDate
                        ,a.[Posting Date] PostingDate
                        ,a.[VAT Registration No_] VATRegistrationNo
                        ,a.[Bill to Name] BilltoName
                        ,a.[Bill to Address] BilltoAddress
                        ,a.[VAT Prod_ Posting Group] VATProdPostingGroup
                        ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
                        ,a.[VAT Base Amount] VATBaseAmount
                        ,a.[VAT %] VATPer
                        ,a.[VAT Amount] VATAmount
                        ,a.[VAT Description] VATDescription
                        ,a.[Originally Ordered No_] OriginallyOrderedNo
                        ,a.[Applies to Doc_ No_] AppliestoDocNo
                        ,a.[Applies to Entry] AppliestoEntry
                        ,a.[Status] Status
                        ,a.[Source Code] SourceCode
                        ,a.[Responsibility Center] ResponsibilityCenter
                        ,a.[Applies to Doc_ Type] AppliestoDocType
                        ,a.[Applies to Entry No_] AppliestoEntryNo
                        ,a.[Open],a.[Login ID] [LoginID],a.[Last Date Modified] [LastDateModified]
                        ,CASE WHEN a.[Account Type] = 0 THEN gl.[Name]
                            WHEN a.[Account Type] = 1 THEN bank.[Name]
                            WHEN a.[Account Type] = 2 THEN cust.[Name]
                            WHEN a.[Account Type] = 3 THEN vend.[Name]
                            WHEN a.[Account Type] = 4 THEN item.[Name]
                            WHEN a.[Account Type] = 5 THEN emp.[Name]
                            WHEN a.[Account Type] = 6 THEN asset.[Name]
                            ELSE ''
                        END AS [AccountName],
                        CASE WHEN a.[Bal_ Account Type] = 0 THEN gl2.[Name]
                            WHEN a.[Bal_ Account Type] = 1 THEN bank2.[Name]
                            WHEN a.[Bal_ Account Type] = 2 THEN cust2.[Name]
                            WHEN a.[Bal_ Account Type] = 3 THEN vend2.[Name]
                            WHEN a.[Bal_ Account Type] = 4 THEN item2.[Name]
                            WHEN a.[Bal_ Account Type] = 5 THEN emp2.[Name]
                            WHEN a.[Bal_ Account Type] = 6 THEN asset2.[Name]
                            ELSE ''
                        END AS [BalAccountName]
                        ,d.[Description] [StatusName]
                    FROM [Item Allocation Journal] a
                    LEFT JOIN [G_L Account] gl ON a.[Account Type] = 0 AND a.[Account No_] = gl.[No_]
                    LEFT JOIN [Bank Account] bank ON a.[Account Type] = 1 AND a.[Account No_] = bank.[No_]
                    LEFT JOIN Customer cust ON a.[Account Type] = 2 AND a.[Account No_] = cust.[No_]
                    LEFT JOIN Vendor vend ON a.[Account Type] = 3 AND a.[Account No_] = vend.[No_]
                    LEFT JOIN Item item ON a.[Account Type] = 4 AND a.[Account No_] = item.[No_]
                    LEFT JOIN Employee emp ON a.[Account Type] = 5 AND a.[Account No_] = emp.[No_]
                    LEFT JOIN Asset asset ON a.[Account Type] = 6 AND a.[Account No_] = asset.[No_]
                    LEFT JOIN [G_L Account] gl2 ON a.[Bal_ Account Type] = 0 AND a.[Bal_ Account No_] = gl2.[No_]
                    LEFT JOIN [Bank Account] bank2 ON a.[Bal_ Account Type] = 1 AND a.[Bal_ Account No_] = bank2.[No_]
                    LEFT JOIN Customer cust2 ON a.[Bal_ Account Type] = 2 AND a.[Bal_ Account No_] = cust2.[No_]
                    LEFT JOIN Vendor vend2 ON a.[Bal_ Account Type] = 3 AND a.[Bal_ Account No_] = vend2.[No_]
                    LEFT JOIN Item item2 ON a.[Bal_ Account Type] = 4 AND a.[Bal_ Account No_] = item2.[No_]
                    LEFT JOIN Employee emp2 ON a.[Bal_ Account Type] = 5 AND a.[Bal_ Account No_] = emp2.[No_]
                    LEFT JOIN Asset asset2 ON a.[Bal_ Account Type] = 6 AND a.[Bal_ Account No_] = asset2.[No_]
                    LEFT JOIN [DataIntLookup] d ON a.[Status]=d.[Code] AND d.[YourReference]=N'ItemAllocationJournal'
                    WHERE a.[Posting Date] BETWEEN '${Filters.FFFromDate} 0:0:0' AND '${Filters.FFToDate} 23:59:59'
                    ${srcOrder !== "" ? (AccessData.CheckRangeLike(" AND ", "a.[Source Code]", srcOrder, 0)) : ""}
                    ${resOrder !== "" ? (AccessData.CheckRangeLike(" AND ", "a.[Responsibility Center]", resOrder, 0)) : ""}
                    ${Filters.FFDeleted!==0?" AND a.[Status]="+Filters.FFDeleted:" AND a.[Status]!=104"}
                    ORDER BY a.[RowID];`;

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
    const initFilters = {
        FFFromDate: moment(new Date()).format("YYYY-MM-01"),
        FFToDate: moment(new Date()).endOf('month').format("YYYY-MM-DD"),
        FFDeleted:0,
        FFRespon:resOrder,
        FFSourceCode:srcOrder,
    }
    const [Filters, setFilters] = useState(initFilters);
    const handleChangeFilter = (e) => {
        const { name, value } = e.target;
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }
    const handleFilter = async () => {
        try {
            if ((Filters.FFToDate < Filters.FFFromDate) || !moment(Filters.FFToDate).isValid() || !moment(Filters.FFFromDate).isValid()) {
                setNotic({
                    result: "Error",
                    message: "Ngày tìm kiếm không đúng!!!",
                });
                return;
            }
            await GetListDef(1);
            return { status: 'success' }
        } catch (err) { console.log(err) }
    }
    const HandlerRowInputChange = (value, type, item) => {
        if (parseInt(type) === 501) {
            setFilters(pre => ({
                ...pre,
                FFSourceCode: value
            }));
        }else if (parseInt(type) === 502) {
            setFilters(pre => ({
                ...pre,
                FFRespon: value
            }));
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
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    const ListAccountType = AccessData.ListAccountTypeItemAllocationJournal;
    const ListAllocationType = AccessData.ListAllocationType;
    const OpenInfoDetail = (item) => {
        setItemSelect(item);
        setTabview("d");
    }
    const RollBackMainPage = async () => {
        //await GetListDef(PageF);
        setTabview("g");
        setItemSelect([]);
    }
    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect(null);
        let strSQL = " ";
        strSQL = `SELECT a.[RowID] RowID
                        ,a.[Journal Template Name] JournalTemplateName
                        ,a.[Journal Batch Name] JournalBatchName
                        ,a.[Document No_] DocumentNo
                        ,a.[Description] Description
                        ,a.[Item No_] ItemNo
                        ,a.[Line No_] [LineNo]
                        ,a.[Allocation Type] AllocationType
                        ,a.[Document Type] DocumentType
                        ,a.[Account Type] AccountType
                        ,a.[Bal_ Account Type] BalAccountType
                        ,a.[Account No_] AccountNo
                        ,a.[Bal_ Account No_] BalAccountNo
                        ,a.[Currency Code] CurrencyCode
                        ,a.[Currency Factor] CurrencyFactor
                        ,a.[Unit Cost] UnitCost
                        ,a.[Amount] Amount
                        ,a.[Amount (LCY)] AmountLCY
                        ,a.[External Document No_] ExternalDocumentNo
                        ,a.[Document Date] DocumentDate
                        ,a.[Posting Date] PostingDate
                        ,a.[VAT Registration No_] VATRegistrationNo
                        ,a.[Bill to Name] BilltoName
                        ,a.[Bill to Address] BilltoAddress
                        ,a.[VAT Prod_ Posting Group] VATProdPostingGroup
                        ,a.[VAT Bus_ Posting Group] VATBusPostingGroup
                        ,a.[VAT Base Amount] VATBaseAmount
                        ,a.[VAT %] VATPer
                        ,a.[VAT Amount] VATAmount
                        ,a.[VAT Description] VATDescription
                        ,a.[Originally Ordered No_] OriginallyOrderedNo
                        ,a.[Applies to Doc_ No_] AppliestoDocNo
                        ,a.[Applies to Entry] AppliestoEntry
                        ,a.[Status] Status
                        ,a.[Source Code] SourceCode
                        ,a.[Responsibility Center] ResponsibilityCenter
                        ,a.[Applies to Doc_ Type] AppliestoDocType
                        ,a.[Applies to Entry No_] AppliestoEntryNo
                        ,a.[Open]
                        ,CASE WHEN a.[Account Type] = 0 THEN gl.[Name]
                            WHEN a.[Account Type] = 1 THEN bank.[Name]
                            WHEN a.[Account Type] = 2 THEN cust.[Name]
                            WHEN a.[Account Type] = 3 THEN vend.[Name]
                            WHEN a.[Account Type] = 4 THEN item.[Name]
                            WHEN a.[Account Type] = 5 THEN emp.[Name]
                            WHEN a.[Account Type] = 6 THEN asset.[Name]
                            ELSE ''
                        END AS [AccountName],
                        CASE WHEN a.[Bal_ Account Type] = 0 THEN gl2.[Name]
                            WHEN a.[Bal_ Account Type] = 1 THEN bank2.[Name]
                            WHEN a.[Bal_ Account Type] = 2 THEN cust2.[Name]
                            WHEN a.[Bal_ Account Type] = 3 THEN vend2.[Name]
                            WHEN a.[Bal_ Account Type] = 4 THEN item2.[Name]
                            WHEN a.[Bal_ Account Type] = 5 THEN emp2.[Name]
                            WHEN a.[Bal_ Account Type] = 6 THEN asset2.[Name]
                            ELSE ''
                        END AS [BalAccountName]
                        ,d.[Description] [StatusName]
                    FROM [Item Allocation Journal] a
                    LEFT JOIN [G_L Account] gl ON a.[Account Type] = 0 AND a.[Account No_] = gl.[No_]
                    LEFT JOIN [Bank Account] bank ON a.[Account Type] = 1 AND a.[Account No_] = bank.[No_]
                    LEFT JOIN Customer cust ON a.[Account Type] = 2 AND a.[Account No_] = cust.[No_]
                    LEFT JOIN Vendor vend ON a.[Account Type] = 3 AND a.[Account No_] = vend.[No_]
                    LEFT JOIN Item item ON a.[Account Type] = 4 AND a.[Account No_] = item.[No_]
                    LEFT JOIN Employee emp ON a.[Account Type] = 5 AND a.[Account No_] = emp.[No_]
                    LEFT JOIN Asset asset ON a.[Account Type] = 6 AND a.[Account No_] = asset.[No_]
                    LEFT JOIN [G_L Account] gl2 ON a.[Bal_ Account Type] = 0 AND a.[Bal_ Account No_] = gl2.[No_]
                    LEFT JOIN [Bank Account] bank2 ON a.[Bal_ Account Type] = 1 AND a.[Bal_ Account No_] = bank2.[No_]
                    LEFT JOIN Customer cust2 ON a.[Bal_ Account Type] = 2 AND a.[Bal_ Account No_] = cust2.[No_]
                    LEFT JOIN Vendor vend2 ON a.[Bal_ Account Type] = 3 AND a.[Bal_ Account No_] = vend2.[No_]
                    LEFT JOIN Item item2 ON a.[Bal_ Account Type] = 4 AND a.[Bal_ Account No_] = item2.[No_]
                    LEFT JOIN Employee emp2 ON a.[Bal_ Account Type] = 5 AND a.[Bal_ Account No_] = emp2.[No_]
                    LEFT JOIN Asset asset2 ON a.[Bal_ Account Type] = 6 AND a.[Bal_ Account No_] = asset2.[No_]
                    LEFT JOIN [DataIntLookup] d ON a.[Status]=d.[Code] AND d.[YourReference]=N'ItemAllocationJournal'
                    WHERE a.[Document No_] = N'${docno}';`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let item = list[0];
                setItemSelect(item); 
                setTabview("d");               
            }
        }
        setLoading(false);
    }
   const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    useEffect(() => {
        (async () => {
            await GetListDef(1);
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            let OSc = "";
            if (props.data.tb[0].SourceCode.toString().length > 0) {
                OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].SourceCode.toString(), 0);
            }
            let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListSourceCode(l);
            }
            OSc = "";
            if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
            h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListRespon(l);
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
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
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
                            <ItemAllocationJournalAdd
                                GetListDef={GetListDef}
                                PageF={PageF}
                                ReloadDataSelected={ReloadDataSelected}
                            />
                        ) : (null)} 
                        {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <div className="divbutonH bg-[#0F3ED5]" title="Xem thông tin"  onClick={() => {OpenInfoDetail(itemSelect);}}>
                                <BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}                     
                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
                            <Filter handleFilter={handleFilter}>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Từ ngày:'/>
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={Filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Đến ngày:'/>
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={Filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>                                  
                                <RowInput valueinput={Filters.FFSourceCode} List={ListSourceCode} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 501, kind: "select", id: "FFRowInput504", mode: "multiple",
                                    title: "Chi nhánh", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} />
                                <RowInput valueinput={Filters.FFRespon} List={ListRespon} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 502, kind: "select", id: "FFRowInput504", mode: "multiple",
                                    title: "TTPP", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} /> 
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name="Đã hủy:" />
                                    </div>
                                    <div className="w-2/3 px-1">
                                        <div className="flex w-full px-1 py-1 border-[#d6d6d6] border rounded-md">
                                            {parseInt(Filters.FFDeleted) === 104 ? (
                                                <IoMdCheckbox size={22} color='#07008a' className="cursor-pointer" onClick={() => { setFilters(pre => ({...pre,["FFDeleted"]: 0,})); }} />
                                            ) : (
                                                <MdOutlineCheckBoxOutlineBlank size={22} color='#07008a' className="cursor-pointer" onClick={() => { setFilters(pre => ({...pre,["FFDeleted"]: 104,})); }} />
                                            )}
                                        </div>
                                    </div>
                                </InputContainer>      
                                <InputContainer type="filter"><div className="w-1/3"> </div><div className="w-2/3 px-1"></div></InputContainer>          
                            </Filter>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}>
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
                                Title: ['Số chứng từ','Số tiền','Ngày ghi sổ','Loại đối tượng','Đối tượng','Tên','Loại ĐT đối ứng','ĐT đối ứng','Tên','Số đơn hàng','Loại phân bổ','Tiền tệ','Tỷ giá','Ngày chứng từ','Chi nhánh','TTPP','Trạng thái','Người dùng','Ngày cập nhật'],
                                Column: ['DocumentNo','Amount','PostingDate','AccountType','AccountNo','AccountName','BalAccountType','BalAccountNo','BalAccountName','OriginallyOrderedNo','AllocationType','CurrencyCode','CurrencyFactor','DocumentDate','SourceCode','ResponsibilityCenter','StatusName','LoginID','LastDateModified'],
                                ColumnType: ['','n|2','d','','','','','','','','','','n|2','d','','','','','dt'],
                                ColumnClass: ['left-0 min-w-32 max-w-32','left-32 bg2Light2 font-bold','','','','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','Amount','','','','','','','','','','','','','','','','',''],
                                ColumnLookup: ['AccountType','BalAccountType','AllocationType'],
                                ListLookup: [ListAccountType,ListAccountType,ListAllocationType]
                            }}
                             ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,10,104,404,100],
                                Style: ['trSt2','trSt3','trSt4','trSt5','trSt6','trSt7','trSt6','trSt6','trSt100','trDeleted','trDeleted','trSt100']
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
                <>
                    <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                        <div className="flex flex-wrap w-screen items-center py-2">
                            <div className='flex w-full'>
                                <div className='flex flex-wrap w-3/12'>
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />
                                    <div className="flex w-5 max-[599px]:w-0"></div>
                                    {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                        <ItemAllocationJournalUpdate
                                            GetListDef={GetListDef}
                                            PageF={PageF}
                                            ReloadDataSelected={ReloadDataSelected}
                                            itemSelect={itemSelect}
                                        />
                                    ) : (null)}
                                     {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                        <ItemAllocationJournalDelete
                                            GetListDef={GetListDef}
                                            PageF={PageF}
                                            RollBackMainPage={RollBackMainPage}
                                            itemSelect={itemSelect}
                                        />
                                    ) : (null)}
                                </div>
                                {itemSelect ? (
                                    <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                            <AllocationItemCharged2GL
                                                GetListDef={GetListDef}
                                                PageF={PageF}
                                                ReloadDataSelected={ReloadDataSelected}
                                                itemSelect={itemSelect}
                                            />
                                        ) : (null)}
                                         {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 ? (
                                            <AllocationItemReOpen
                                                GetListDef={GetListDef}
                                                PageF={PageF}
                                                ReloadDataSelected={ReloadDataSelected}
                                                itemSelect={itemSelect}
                                            />
                                        ) : (null)}
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                            <AllocationItemApprove
                                                GetListDef={GetListDef}
                                                PageF={PageF}
                                                ReloadDataSelected={ReloadDataSelected}
                                                itemSelect={itemSelect}
                                            />
                                        ) : (null)}
                                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 ? (
                                            <AllocationItemPost
                                                GetListDef={GetListDef}
                                                PageF={PageF}
                                                RollBackMainPage={RollBackMainPage}
                                                itemSelect={itemSelect}
                                            />
                                        ) : (null)}
                                    </div>
                                ) : (<></>)}
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + itemSelect.DocumentNo + "] "} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-1 border border-t-0 border-blue-200">
                                            <RowInput valueinput={AccessData.FormatCurrency(itemSelect.Amount,2,',')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 18, kind: 'lable', mode: '', title: 'Số tiền', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1 bg2Light2 font-bold' }} />
                                            <RowInput valueinput={moment(itemSelect.PostingDate).format('DD/MM/YYYY')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 22, kind: 'lable', mode: '', title: 'Ngày ghi sổ', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={ListAccountType.find(x => parseInt(x.value) === parseInt(itemSelect.AccountType))?.label || ""} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 11, kind: 'lable', mode: '', title: 'Loại đối tượng', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={itemSelect.AccountNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 13, kind: 'textarea', mode: '', title: 'Đối tượng', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={ListAccountType.find(x => parseInt(x.value) === parseInt(itemSelect.BalAccountType))?.label || ""} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 12, kind: 'lable', mode: '', title: 'Loại ĐT Đối ứng', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={itemSelect.BalAccountNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 14, kind: 'textarea', mode: '', title: 'ĐT Đối ứng', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={itemSelect.OriginallyOrderedNo} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 32, kind: 'textarea', mode: '', title: 'Số đơn hàng', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={ListAllocationType.find(x => parseInt(x.value) === parseInt(itemSelect.AllocationType))?.label || ""} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 9, kind: 'lable', mode: '', title: 'Loại phân bổ', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={itemSelect.CurrencyCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 15, kind: 'lable', mode: '', title: 'Tiền tệ', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={AccessData.FormatCurrency(itemSelect.CurrencyFactor,2,',')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 16, kind: 'lable', mode: '', title: 'Tỷ giá', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={itemSelect.Description} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 6, kind: 'textarea', mode: '', title: 'Ghi chú', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={moment(itemSelect.DocumentDate).format('DD/MM/YYYY')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 21, kind: 'lable', mode: '', title: 'Ngày chứng từ', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={itemSelect.SourceCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 36, kind: 'lable', mode: '', title: 'Chi nhánh', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={itemSelect.ResponsibilityCenter} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 37, kind: 'lable', mode: '', title: 'TTPP', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 35, kind: 'lable', mode: '', title: 'Trạng thái', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', 
                                                inputstyle: `inputstyle1 ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                                (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ? "BoxSt2" : ((parseInt(itemSelect.Status) === 3 ? "BoxSt3" :
                                                                    ((parseInt(itemSelect.Status) === 4 ? "BoxSt4" : (parseInt(itemSelect.Status) === 104 || parseInt(itemSelect.Status) === 104 ? "BoxSt404" : 
                                                                    (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (parseInt(itemSelect.Status) === 5 ? "BoxSt5" : (parseInt(itemSelect.Status) === 6 ? "BoxSt6" : 
                                                                    (parseInt(itemSelect.Status) === 7 ? "BoxSt7" : (parseInt(itemSelect.Status) === 8 || parseInt(itemSelect.Status) === 9 ? "BoxSt6" : (""))))))))))))))}
                                                    ` }} />
                                            <RowInput valueinput={itemSelect.LoginID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 35, kind: 'lable', mode: '', title: 'Người cập nhật', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                            <RowInput valueinput={moment(itemSelect.LastDateModified).format('DD/MM/YYYY HH:mm:ss')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 35, kind: 'lable', mode: '', title: 'Ngày cập nhật', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        </div>
                                    }
                                />
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Chi tiết phân bổ"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <GenJournalLineItem type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    } />
                            ) : (<></>)}
                        </div>
                    </div>
                </>
            ) : (null)}  
        </div>
        
    );
}

