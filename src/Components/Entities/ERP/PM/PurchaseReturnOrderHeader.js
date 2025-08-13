import { useEffect, useState } from 'react';
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import Loading from '../../../Common/Loading';
import { debounce } from 'lodash';
import PurchaseReturnAddNewRow from '../../../Features/ERP/PM/PurchaseReturnOrderHeader/PurchaseReturnAddNewRow';
//import PurchaseReturnUpdate from '../../../Features/PurchaseReturn/PurchaseReturnUpdate';
import PurchaseReturnDeleteRow from '../../../Features/ERP/PM/PurchaseReturnOrderHeader/PurchaseReturnDeleteRow';
//import PurchaseReturnReadRow from '../../../Features/PurchaseReturn/PurchaseReturnReadRow';
import Notic from "../../../Common/Notic";
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { TabHeader } from "../../../Container/TabView";
import TabContent from "../../../Views/TabContent/TabContent";
import Filter from '../../../Container/Filter';
import InputContainer from '../../../Container/InputContainer';
import { Input, Label } from '../../../Common';
import { getBeginOfMonth, getEndOfMonth } from '../../../Helpers/filterHelpers';
import { Tab } from '../../../Container/TabView';
import PurchaseReturnOrderLine from '../../../EntityDetails/ERP/PM/PurchaseReturnOrderLine/PurchaseReturnOrderLine';
import Button from '../../../Views/Button/Button';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { BsArrowClockwise, BsInfo } from 'react-icons/bs';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import RowInput from '../../../Views/RowInput/RowInput';
import PurchaseReturnUpdateRow from '../../../Features/ERP/PM/PurchaseReturnOrderHeader/PurchaseReturnUpdateRow';
import SubmitPRO from '../../../Features/ERP/PM/PurchaseReturnOrderHeader/SubmitPRO';
import ReOpenPRO from '../../../Features/ERP/PM/PurchaseReturnOrderHeader/ReOpenPRO';
import RequireShipmentPRO from '../../../Features/ERP/PM/PurchaseReturnOrderHeader/RequireShipmentPRO';


export default function PurchaseReturnOrderHeader(props) {
    const ResponsibilityCenter = props.data.tb[0].ResponsibilityCenter;
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);

    const [Tabview, setTabview] = useState('g');

    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});
    


    const [filters, setFilters] = useState({
        FFFromDate: getBeginOfMonth(),
        FFToDate: getEndOfMonth(),
        FFLogin: userID,
        FFRespon: ResponsibilityCenter.split('|'),
    });


    const handleChangeFilter = (e) => {
        const { name, value } = e.target; //html gồm thuộc tính name và value
        //...pre === {...pre, begin: x} ghi đè giá trị thay đổi vào filters
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }

    const ResetValueColumn = () => {

        //setTBSetting(initSetting)
        setItemSelect([]);
    }

    const GetListDef = async (p) => {
        setLoading(true);
        let strSQL = `SELECT c.[RowID], c.[No_],c.[Applies-to Doc_ No_] [AppliestoDoc_No_],c.[Buy-from Vendor No_][BuyfromVendorNo_],c.[Pay-to Vendor No_][PaytoVendorNo_],a.[Name] FNameBuyFrom,a.[Address] [Address],c.[Posting Description][PostingDescription], c.[External Document No_][ExternalDocumentNo_],c.[Document Date][DocumentDate],c.[Posting Date][PostingDate],c.[Purchaser Code][PurchaserCode],c.[Receive],c.[Invoice],c.[Payment Discount %][PaymentDiscount],a.[Location Code] VendorLocationCode,c.[Source Code][SourceCode],c.[Responsibility Center][ResponsibilityCenter],l.[Description][DesStatus],c.[Status],c.[Login ID][LoginID], c.[Pay-to Vendor No_][PaytoVendorNo_], c.[Currency Code][CurrencyCode], c.[Currency Factor][CurrencyFactor], c.[Shipment Method Code][ShipmentMethodCode],c.[Payment Terms Code][PaymentTermsCode], c.[Payment Method Code][PaymentMethodCode],c.[Invoice Disc_ Code][InvoiceDisc_Code],c.[VAT Bus_ Posting Group][VATBus_PostingGroup],c.[Pay-to Name][PaytoName],c.[VAT Registration No_][VATRegistrationNo_],c.[Location Code][LocationCode],c.[Pay-to Address][PaytoAddress]
            FROM [Purchase Return Order Header] c
            LEFT JOIN [DataIntLookup] l ON c.[Status] = l.[Code] AND l.[YourReference] = 'pr'
            LEFT JOIN [Vendor] a ON c.[Buy-from Vendor No_] = a.[No_]
            WHERE c.[Document Date] >= '${(filters.FFFromDate + " 0:0:0")}'
            AND '${(filters.FFToDate + " 23:59:59")}' >= c.[Posting Date] 
            AND  5 > c.[Status] AND c.[Receive] = 0 AND c.[Invoice] = 0
            ORDER BY c.[RowID] DESC; `;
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

    const ReloadDataSelected = async (docno) => {
        setLoading(true);        
        setItemSelect(null);
        let strSQL = `SELECT c.[RowID], c.[No_],c.[Applies-to Doc_ No_] [AppliestoDoc_No_],c.[Buy-from Vendor No_][BuyfromVendorNo_],c.[Pay-to Vendor No_][PaytoVendorNo_],a.[Name] FNameBuyFrom,a.[Address] [Address],c.[Posting Description][PostingDescription], c.[External Document No_][ExternalDocumentNo_],c.[Document Date][DocumentDate],c.[Posting Date][PostingDate],c.[Purchaser Code][PurchaserCode],c.[Receive],c.[Invoice],c.[Payment Discount %][PaymentDiscount],a.[Location Code] VendorLocationCode,c.[Source Code][SourceCode],c.[Responsibility Center][ResponsibilityCenter],l.[Description][DesStatus],c.[Status],c.[Login ID][LoginID], c.[Pay-to Vendor No_][PaytoVendorNo_], c.[Currency Code][CurrencyCode], c.[Currency Factor][CurrencyFactor], c.[Shipment Method Code][ShipmentMethodCode],c.[Payment Terms Code][PaymentTermsCode], c.[Payment Method Code][PaymentMethodCode],c.[Invoice Disc_ Code][InvoiceDisc_Code],c.[VAT Bus_ Posting Group][VATBus_PostingGroup],c.[Pay-to Name][PaytoName],c.[VAT Registration No_][VATRegistrationNo_],c.[Location Code][LocationCode],c.[Pay-to Address][PaytoAddress]
            FROM [Purchase Return Order Header] c
            LEFT JOIN [DataIntLookup] l ON c.[Status] = l.[Code] AND l.[YourReference] = 'pr'
            LEFT JOIN [Vendor] a ON c.[Buy-from Vendor No_] = a.[No_]
            WHERE c.[No_] = N'${docno}'
            ORDER by c.[No_]; `;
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

    const RollBackMainPage = async () => {
        setTabview("g");
        ResetValueColumn();         
    }

    useEffect(() => {

        (async () => {
            await GetListDef(1);
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            window.addEventListener('keydown', e => {

            });
        })();
    }, []);

    return (

        <div className='flex flex-wrap w-full h-full px-1 py-1 bg-transparent bg-cover'>
            <div className='w-[100%] h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                <div className="flex w-full h-7">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>

            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap items-center w-screen cursor-pointer">
                        <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <BsArrowClockwise size={18} color='#fff' />
                        </div>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <PurchaseReturnAddNewRow
                                ReloadDataSelected={ReloadDataSelected}
                                GetListDef={GetListDef}
                                listDef={listDef}
                                PageF={PageF}
                            />
                        ) : (null)}

                        {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin chi tiết"
                                onClick={() => {
                                    if (itemSelect) {
                                        setItemSelect(itemSelect);
                                        setTabview("d");
                                    }
                                }}
                            >
                                <BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}

                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
                            <Filter
                                handleFilter={async () => {
                                    try {
                                        await GetListDef(1);
                                        ResetValueColumn();
                                        return { status: "success" };
                                    } catch (err) {
                                        console.log(err);
                                    }
                                }}
                            >
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Từ ngày' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Đến ngày' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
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
                            SumColumn={false}
                            FixColumn={3}
                            ArrayColumn={{
                                Title: ['Số', 'Chứng từ áp', 'Mã NCC(Mua)', 'Tên NCC', 'Mã NCC(TT)', 'Ghi chú', 'Số hóa đơn(VAT)', 'Mã kho', 'Ngày ghi sổ', 'Ngày chứng từ', 'NV mua', 'Xuất kho', 'Hóa đơn', 'Mã tiền tệ', 'Tỷ giá', 'Chi nhánh', 'TTPP', 'Trạng thái', 'Login ID'],
                                Column: ['No_', 'AppliestoDoc_No_', 'BuyfromVendorNo_', 'FNameBuyFrom', 'PaytoVendorNo_', 'PostingDescription', 'ExternalDocumentNo_', 'LocationCode', 'PostingDate', 'DocumentDate', 'PurchaserCode', 'Receive', 'Invoice', 'CurrencyCode', 'CurrencyFactor', 'SourceCode', 'ResponsibilityCenter', 'DesStatus', 'LoginID'],
                                ColumnType: ['', '', '', '', '', '', '', '', 'd', 'd', '', 'checkbox|1', 'checkbox|1', '', 'n|2', '', '', '', ''],
                                ColumnClass: ['left-0 min-w-24 max-w-24','left-24 min-w-24 max-w-24','left-48', '', '', 'min-w-40 max-w-40', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnFormat: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ReturnSumColumn: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status', 'Status'],
                                Logic: ['=', '=', '=', '=', '=', '=', '=', '=', '=', '=', '='],
                                ValueLogic: [2, 3, 4, 5, 6, 7, 8,9,10, 104, 100],
                                Style: ['trSt2', 'trSt4', 'trSt3', 'trSt5', 'trSt5', 'trSt5', 'trSt5', 'trSt5', 'trSt5', 'trDeleted', 'trSt100']
                            }}
                        />
                    </div>
                    <div className="flex flex-wrap items-center w-screen">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
            ) : (null)}

            {itemSelect && 
                Tabview === "d" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                    <Tab>
                        <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                            <div className="flex flex-wrap items-center w-full mb-1">
                                <TabHeader>
                                    <div className="flex w-full">
                                        <div className='flex flex-wrap w-3/12'>
                                            <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />
                                            <div className="flex w-5 max-[599px]:w-0"></div>
                                            {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                <PurchaseReturnUpdateRow
                                                    GetListDef={GetListDef}
                                                    listDef={listDef}
                                                    PageF={PageF}
                                                    ReloadDataSelected={ReloadDataSelected}
                                                    itemSelect={itemSelect}
                                                />
                                            ) : (null)}
                                            {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                                                <PurchaseReturnDeleteRow
                                                    idsql={idsql}
                                                    pwsql={pwsql}
                                                    itemSelect={itemSelect}
                                                    RollBackMainPage={RollBackMainPage}
                                                    GetListDef={GetListDef}
                                                    PageF={PageF}
                                                />
                                            ) : (null)}
                                        </div>
                                        <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                            {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                <SubmitPRO
                                                    GetListDef={GetListDef}
                                                    PageF={PageF}
                                                    ReloadDataSelected={ReloadDataSelected}
                                                    itemSelect={itemSelect}
                                                />
                                            ) : (null)}
                                            {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                <ReOpenPRO
                                                    GetListDef={GetListDef}
                                                    PageF={PageF}
                                                    ReloadDataSelected={ReloadDataSelected}
                                                    itemSelect={itemSelect}
                                                />
                                            ) : (null)}
                                            {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                <RequireShipmentPRO
                                                    GetListDef={GetListDef}
                                                    PageF={PageF}
                                                    ReloadDataSelected={ReloadDataSelected}
                                                    itemSelect={itemSelect}
                                                />
                                            ) : (null)}
                                        </div>
                                    </div>
                                </TabHeader>
                            </div>
                            <div className="flex flex-wrap items-center w-full mb-1">
                                <TabContent type={0} title={"#" + itemSelect.No_} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200 max-md:w-screen max-md:pr-0 max-md:py-2">
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.AppliestoDoc_No_, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 1, kind: 'lable', mode: '', 
                                                title: 'Chứng từ áp', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.BuyfromVendorNo_, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 2, kind: 'lable', mode: '', 
                                                title: 'Mã NCC(Mua)', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.FNameBuyFrom, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 3, kind: 'textarea', mode: '', 
                                                title: 'Tên NCC', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.PaytoVendorNo_, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 4, kind: 'lable', mode: '', 
                                                title: 'Mã NCC(TT)', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.PostingDescription, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 5, kind: 'textarea', mode: '', 
                                                title: 'Ghi chú', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.ExternalDocumentNo_, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 6, kind: 'lable', mode: '', 
                                                title: 'Số hóa đơn(VAT)', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={moment(itemSelect.PostingDate).format('DD/MM/YYYY')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 7, kind: 'lable', mode: '', 
                                                title: 'Ngày ghi sổ', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={moment(itemSelect.DocumentDate).format('DD/MM/YYYY')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 8, kind: 'lable', mode: '', 
                                                title: 'Ngày chứng từ', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.PurchaserCode, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 9, kind: 'lable', mode: '', 
                                                title: 'NV mua', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.Receive, 0)} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 10, kind: 'checkbox', mode: '',hideIcon:true, checked:AccessData.IsDBNULL(itemSelect.Receive, 0)===1? true:false,
                                                title: 'Xuất kho', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.Invoice, 0)} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 11, kind: 'checkbox', mode: '',hideIcon:true, checked:AccessData.IsDBNULL(itemSelect.Invoice, 0)===1? true:false,
                                                title: 'Hóa đơn', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.LocationCode, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 12, kind: 'lable', mode: '', 
                                                title: 'Mã kho', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.SourceCode, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 13, kind: 'lable', mode: '', 
                                                title: 'Chi nhánh', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.ResponsibilityCenter, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 14, kind: 'lable', mode: '', 
                                                title: 'TTPP', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />
                                            <RowInput valueinput={itemSelect.DesStatus} List={null} type={0} params={{ readOnly: false, allowClear: false, type: 14, kind: 'lable', mode: '', 
                                                title: 'Trạng thái', bgstyle1: "div3 ", bgstyle2: "divtitle3", titlestyle: "", bgstyle3: "divinputstyle3 ", borderfull: '', 
                                                    inputstyle: `text-[13px] mb-1 md:mb-0 font-medium block pt-2 px-1 w-auto rounded-sm border-[#d6d6d6] border-b ${parseInt(itemSelect.Status) === 404 ? "BoxSt404" :
                                                    (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ?"BoxSt2":
                                                    (parseInt(itemSelect.Status) === 3?"BoxSt4":(parseInt(itemSelect.Status) === 4 ? "BoxSt3":(
                                                    parseInt(itemSelect.Status) === 5|| parseInt(itemSelect.Status) === 6|| parseInt(itemSelect.Status) === 7|| parseInt(itemSelect.Status) === 8|| parseInt(itemSelect.Status) === 9 ? "BoxSt5" : 
                                                    (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : ("")))))))))}`}} />
                                            <RowInput valueinput={AccessData.IsDBNULL(itemSelect.LoginID, '')} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 16, kind: 'lable', mode: '', 
                                                title: 'Login ID', bgstyle1: 'div3 ', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: '', inputstyle: 'inputstyle1 w-full' }} />                                         
                                        </div>
                                    }
                                />
                            </div>

                            <div className="flex flex-wrap items-center w-full mb-1">
                                <TabContent type={0} title={"Chi tiết đơn hàng"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200 max-md:w-screen max-md:pr-0 max-md:py-2">
                                            <PurchaseReturnOrderLine
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                MenuRoles={MenuRoles}
                                                setLoading={setLoading}
                                                docNo={itemSelect.No_}
                                                PageRecord={PageRecord}
                                                parentRow={itemSelect}

                                            />
                                        </div>
                                    }
                                />
                            </div>
                        </div>
                    </Tab>
                ) : null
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
                        <div className="fixed inset-0 z-40 opacity-70"></div>
                    </>
                ) : null
            }
            {
                loading === true ? (
                    <Loading />
                ) : (null)
            }

        </div>
    );
}

