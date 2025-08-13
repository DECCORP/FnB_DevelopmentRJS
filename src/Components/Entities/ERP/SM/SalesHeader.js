import { useEffect, useState } from "react";
import HeaderPage from "../../../Views/Menu/HeaderPage";
import { debounce } from "lodash";
import { Input, Label, Loading } from "../../../Common";
import AccessData from "../../../../AccessData/AccessData";
import moment from "moment";
// import Pagination from "../../../Views/Pagination/Pagination";
import TabContent from "../../../Views/TabContent/TabContent";
import { IoMdCheckbox } from "react-icons/io";
import { Filter, InputContainer } from "../../../Container";
import RowInput from "../../../Views/RowInput/RowInput";
import Notic from "../../../Common/Notic";
import { Tab2, TabHeader2 } from '../../../Container/TabView';//, TabDetail, TabSection
import Pagination from "../../../Views/Pagination/Pagination";
import Button from "../../../Views/Button/Button";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";
import { BsArrowClockwise, BsInfo } from "react-icons/bs";
import SalesLine from "../../../EntityDetails/ERP/SM/SalesLine/SalesLine";
import Submit from "../../../Features/ERP/SM/SalesHeader/Submit";
import ReOpen from "../../../Features/ERP/SM/SalesHeader/ReOpen";
import Update from "../../../Features/ERP/SM/SalesHeader/Update";
import Delete from "../../../Features/ERP/SM/SalesHeader/Delete";
import SalesInvoicePost from "../../../Features/ERP/SM/SalesHeader/SalesInvoicePost";


export default function SalesHeader(props) {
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

    //xu ly filter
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

    const [ListRespon, setListRespon] = useState([]);
    const HandlerRowInputChange = (value, type, item) => {
        if (parseInt(type) === 504) {
            setFilters(pre => ({
                ...pre,
                FFRespon: value
            }));
        }
    }

    const handleChangeFilter = (e) => {
        const { name, value } = e.target;
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }

    const [filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('yyyy-MM-DD'),
        FFToDate: moment(new Date()).format('yyyy-MM-DD'),
        //ffuser is Acount
        FFUser: userID,
        FFSourceCode: srcOrder,
        //ffrespon is TTPP
        FFRespon: resOrder

        // FFRespon: props.data.tb[0].ResponsibilityCenter,
    });

    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);
    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }
    //const [sumC, setSumC] = useState([]);
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');

        let strSQL = `
            SELECT a.[RowID] RowID
            ,a.[Document Type] DocumentType
            ,a.[No_] No
            ,a.[Sell-to Customer No_] SelltoCustomerNo
            ,a.[Bill-to Name] BilltoName
            ,a.[Your Reference] YourReference
            ,a.[Ship-to Address] ShiptoAddress
            ,a.[Posting Date] PostingDate
            ,a.[Posting Description] PostingDescription
            ,a.[Payment Terms Code] PaymentTermsCode
            ,a.[Due Date] DueDate
            ,a.[Location Code] LocationCode
            ,a.[Currency Code] CurrencyCode
            ,a.[Currency Factor] CurrencyFactor
            ,a.[Customer Price Group] CustomerPriceGroup
            ,a.[Invoice Customer Code] InvoiceCustomerCode
            ,a.[Salesperson Code] SalespersonCode
            ,a.[Ship] Ship
            ,a.[Invoice] Invoice
            ,a.[Sell-to Contact] SelltoContact
            ,a.[Ship-to Post Code] ShiptoPostCode
            ,a.[Correction] Correction
            ,a.[Area] Area
            ,a.[Payment Method Code] PaymentMethodCode
            ,a.[Source Code] SourceCode
            ,a.[Status] Status
            ,a.[Responsibility Center] ResponsibilityCenter
            ,a.[Service Mgt_ Document] ServiceMgtDocument
            ,a.[Login ID] LoginID
            ,a.[System Date] SystemDate
            ,a.[Invoice Type] InvoiceType
            ,b.[Name] AS [bName]
            ,c.[Description] [cCorrection]
            ,c.[Code] [StatusCode]
            ,d.[Description] [dInvoiceType]
            ,e.[Description] [eStatus]            
            ,a.[Document Date] DocumentDate
            ,a.[External Document No_] ExternalDocumentNo
            ,a.[Job No_] JobNo
            ,p.[Name] JobName
            ,a.[Shipment Date] ShipmentDate
            ,a.[Shipment Method Code] ShipmentMethodCode
            ,a.[Sell-to County] SelltoCounty
            ,a.[Shipping Agent Code] ShippingAgentCode
            ,a.[Bill-to Customer No_] BilltoCustomerNo            
            ,a.[Requested Delivery Date] RequestedDeliveryDate
            FROM [${tb}] a
            LEFT JOIN [Project] p ON a.[Job No_] = p.[No_]            
            LEFT JOIN [Customer] b ON a.[Bill-to Customer No_] = b.[No_]
            LEFT JOIN [DataIntLookup] c ON a.[Correction] = c.[Code] AND c.[type] = 76 and c.[YourReference] = 'Correction'
            LEFT JOIN [DataIntLookup] d ON a.[Invoice Type] = d.[Code] AND d.[type] = 1 and d.[YourReference] = 'sales'
            LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] AND e.[type] = 82 and e.[YourReference] = 'SOHstatus'
            WHERE a.[Posting Date] BETWEEN '${moment(filters.FFFromDate).format("yyyy-MM-DD 0:0:0")}' AND '${moment(filters.FFToDate).format("yyyy-MM-DD 23:59:59")}'
            --${filters.FFUser !== "" ? ` AND a.[LoginID] LIKE N'${filters.FFUser}'` : ``}
            ${filters.FFRespon !== "" ? AccessData.CheckRange(" AND ", "a.[Responsibility Center]", filters.FFRespon, 0) : ``}
            AND a.[Document Type] != 10
            ORDER BY a.[RowID] DESC`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (!h || !h.value || !Array.isArray(h.value) || h.value.length === 0) {
            console.error("Invalid data structure returned:", h);
            return; // Ngừng xử lý nếu dữ liệu không hợp lệ
        }

        if (h) {
            let list = h.value[0];
            //console.log("Dữ liệu lấy từ cơ sở dữ liệu: ", list);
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
    const tb = "Sales Header";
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
    const LoadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect(null);
        let strSQL = `
            SELECT a.[RowID] RowID
            ,a.[Document Type] DocumentType
            ,a.[No_] No
            ,a.[Sell-to Customer No_] SelltoCustomerNo
            ,a.[Bill-to Name] BilltoName
            ,a.[Your Reference] YourReference
            ,a.[Ship-to Address] ShiptoAddress
            ,a.[Posting Date] PostingDate
            ,a.[Posting Description] PostingDescription
            ,a.[Payment Terms Code] PaymentTermsCode
            ,a.[Due Date] DueDate
            ,a.[Location Code] LocationCode
            ,a.[Currency Code] CurrencyCode
            ,a.[Currency Factor] CurrencyFactor
            ,a.[Customer Price Group] CustomerPriceGroup
            ,a.[Invoice Customer Code] InvoiceCustomerCode
            ,a.[Salesperson Code] SalespersonCode
            ,a.[Ship] Ship
            ,a.[Invoice] Invoice
            ,a.[Sell-to Contact] SelltoContact
            ,a.[Ship-to Post Code] ShiptoPostCode
            ,a.[Correction] Correction
            ,a.[Area] Area
            ,a.[Payment Method Code] PaymentMethodCode
            ,a.[Source Code] SourceCode
            ,a.[Status] Status
            ,a.[Responsibility Center] ResponsibilityCenter
            ,a.[Service Mgt_ Document] ServiceMgtDocument
            ,a.[Login ID] LoginID
            ,a.[System Date] SystemDate
            ,a.[Invoice Type] InvoiceType
            ,b.[Name] AS [bName]
            ,c.[Description] [cCorrection]
            ,c.[Code] [StatusCode]
            ,d.[Description] [dInvoiceType]
            ,e.[Description] [eStatus]            
            ,a.[Document Date] DocumentDate
            ,a.[External Document No_] ExternalDocumentNo
            ,a.[Job No_] JobNo
            ,p.[Name] JobName
            ,a.[Shipment Date] ShipmentDate
            ,a.[Shipment Method Code] ShipmentMethodCode
            ,a.[Sell-to County] SelltoCounty
            ,a.[Shipping Agent Code] ShippingAgentCode
            ,a.[Bill-to Customer No_] BilltoCustomerNo            
            ,a.[Requested Delivery Date] RequestedDeliveryDate
            FROM [${tb}] a
            LEFT JOIN [Project] p ON a.[Job No_] = p.[No_]            
            LEFT JOIN [Customer] b ON a.[Bill-to Customer No_] = b.[No_]
            LEFT JOIN [DataIntLookup] c ON a.[Correction] = c.[Code] AND c.[type] = 76 and c.[YourReference] = 'Correction'
            LEFT JOIN [DataIntLookup] d ON a.[Invoice Type] = d.[Code] AND d.[type] = 1 and d.[YourReference] = 'sales'
            LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] AND e.[type] = 82 and e.[YourReference] = 'SOHstatus'
            WHERE a.[No_]= N'${docno}'`;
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
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            await GetListDef(1);
            let OSc = "";
            if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
            let h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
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
            <div className='w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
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
                            <BsArrowClockwise size={18} color='#fff' />
                        </div>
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
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
                            <Filter handleFilter={handleFilter}>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Từ Ngày:' />
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Đến Ngày:' />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>

                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Tài khoản:' />
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFUser' name='FFUser' value={filters.FFUser} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <RowInput valueinput={filters.FFRespon} List={ListRespon} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 504, kind: "select", id: "FFRowInput504", mode: "multiple",
                                    title: "TTPP", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} />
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
                            SumColumn={false}
                            indexCol={false}
                            FixColumn={3}
                             ArrayColumn={{
                                Title: ['Số', 'Mã KH (TT)', 'Tên KH (TT)', 'Ghi chú', 'Mã kho','Số hóa đơn VAT', 'Có hóa đơn VAT', 'Ngày ghi số', 'Số đơn hàng','Mã dự án', 'Tên dự án', 'PT thanh toán', 'Ngày chứng từ', 'Điều khoản TT', 'Ngày thanh toán', 'Địa chỉ', 'SĐT', 'Tuyến BH', 'NV bán hàng', 'Mã KH (trả tiền)', 'Mã KH nhận hóa đơn', 'Nhóm giá bán', 'Mã tiền tệ', 'Tỷ giá', 'Xuất kho', 'Hóa đơn', 'Loại hóa đơn', 'Chi nhánh', 'TTPP', 'Trạng thái', 'Login ID', 'Ngày lập'],
                                Column: ['No', 'BilltoCustomerNo', 'bName', 'PostingDescription', 'LocationCode','ExternalDocumentNo', 'ServiceMgtDocument', 'PostingDate', 'YourReference', 'JobNo', 'JobName', 'PaymentMethodCode', 'DocumentDate', 'PaymentTermsCode', 'DueDate', 'ShiptoAddress', 'SelltoContact', 'Area', 'SalespersonCode', 'BilltoCustomerNo', 'InvoiceCustomerCode', 'CustomerPriceGroup', 'CurrencyCode', 'CurrencyFactor', 'Ship', 'Invoice', 'dInvoiceType', 'SourceCode', 'ResponsibilityCenter', 'eStatus', 'LoginID', 'SystemDate'],
                                ColumnType: ['', '', '', '', '','', 'checkbox|1', 'd', '', '', '', '', 'd', '', 'd', '', '', '', '', '', '', '', '', 'n|2', 'checkbox|1', 'checkbox|1', '', '', '', '', '', 'dt'],
                                ColumnClass: ['left-0 min-w-24 max-w-24', 'left-24 min-w-24 max-w-24', 'left-48 min-w-52 max-w-52','', 'max-w-20', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnFormat: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', '', ''],
                                ReturnSumColumn: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status', 'Status', 'Status', 'Status', 'Status','Status', 'Status', 'Status', 'Status'],
                                Logic: ['=', '=', '=', '=', '=', '=','=', '=', '='],
                                ValueLogic: [2, 3, 4, 5, 7,8, 104, 404, 100],
                                Style: ['trSt2', 'trSt3', 'trSt100', 'trSt5', 'trSt6', 'trSt100', 'trDeleted', 'trDeleted', 'trSt100']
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
            {itemSelect && Tabview === "d" &&
                (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <Tab2>
                    <TabHeader2>
                        <div className="flex w-full">
                            <div className='flex flex-wrap w-3/12'>
                                <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />

                                <div className="flex w-5 max-[599px]:w-0"></div>
                                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                    <Update
                                        idsql={idsql}
                                        pwsql={pwsql}
                                        itemSelect={itemSelect}
                                        GetListDef={GetListDef}
                                        ResetValueColumn={ResetValueColumn}
                                        PageF={PageF}
                                        LoadDataSelected={LoadDataSelected}
                                    />
                                ) : (null)}
                                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                    <Delete
                                        itemSelect={itemSelect}
                                        idsql={idsql}
                                        pwsql={pwsql}
                                        GetListDef={GetListDef}
                                        setItemSelect={setItemSelect}
                                        ResetValueColumn={setTabview}
                                        PageF={PageF} />
                                ) : (null)}
                            </div>
                            <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                {itemSelect && itemSelect.Status < 2 && itemSelect.Invoice === 0 ?
                                    <Submit
                                        itemSelect={itemSelect}
                                        LoadDataSelected={LoadDataSelected}
                                        GetListDef={GetListDef}
                                        PageF={PageF} />
                                    : <></>}
                                {itemSelect && itemSelect.Status > 1 && itemSelect.Invoice === 0 ?
                                    <ReOpen
                                        itemSelect={itemSelect}
                                        LoadDataSelected={LoadDataSelected}
                                        GetListDef={GetListDef}
                                        PageF={PageF} />
                                    : <></>}
                                {itemSelect && itemSelect.Status > 1 && itemSelect.Invoice === 0 ?
                                    <SalesInvoicePost
                                        itemSelect={itemSelect}
                                        ResetValueColumn={setTabview}
                                        GetListDef={GetListDef}
                                        PageF={PageF} />
                                    : <></>}

                            </div>
                        </div>
                    </TabHeader2>

                    {itemSelect ?
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={`#${itemSelect.No} - ${moment(itemSelect.PostingDate).format('DD/MM/yyyy')} - #${itemSelect.BilltoCustomerNo} ${itemSelect.bName}`} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                     <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-1 border border-t-0 border-blue-200">
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.No} /></div></InputContainer> */}
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã KH (mua): ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SelltoCustomerNo} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên KH mua: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline01`}
                                                    type="textarea" value={itemSelect.bName} /></div>
                                            </InputContainer> */}                                            
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số HĐ VAT: ' required /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end font-bold text-red-600' name={itemSelect.ExternalDocumentNo} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ghi chú: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline02`}
                                                type="textarea" value={itemSelect.PostingDescription} />
                                        </div>
                                        </InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tổng thanh toán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label right className='text-base block md:mb-0 pr-3 pl-1 min-h-8 content-end font-bold bg2Light2' name={AccessData.FormatCurrency(itemSelect.AmountTE, 0, ",")} /></div></InputContainer> */}
                                       {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tiền hàng trả lại: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label right className='text-base block md:mb-0 pr-3 pl-1 min-h-8 content-end font-bold bg2Light2' name={AccessData.FormatCurrency(itemSelect.ScrapPercent,0,",")} /></div></InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã kho: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline02`}
                                                type="textarea" value={itemSelect.LocationCode} />
                                        </div>
                                        </InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số hóa đơn VAT: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ExternalDocumentNo} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Có hóa đơn VAT: ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end'>
                                                {parseInt(itemSelect.ServiceMgtDocument) === 1 ? (<IoMdCheckbox size={20} color='#1c00d4' />) : (null)}
                                            </div>
                                        </InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Xuất ký gửi: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.cCorrection} /></div></InputContainer> */}
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày ghi số: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} /></div></InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số đơn hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.YourReference} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã dự án: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.JobNo} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên dự án: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline01`}
                                                type="textarea" value={itemSelect.JobName} />
                                        </div></InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='KM trị giá bill: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ShiptoPostCode} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày YC giao: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.RequestedDeliveryDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày xuất hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.ShipmentDate).format('DD/MM/yyyy')} /></div></InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='PT thanh toán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.PaymentMethodCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày ghi số: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã Điều khoản TT: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.PaymentTermsCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày thanh toán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.DueDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Địa chỉ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline01`}
                                                type="textarea" value={itemSelect.ShiptoAddress} />
                                            </div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='SĐT: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SelltoContact} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tuyến BH: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.Area} /></div></InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='CQ giao nhận: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ShippingAgentCode} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='PT giao hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ShipmentMethodCode} /></div></InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='NV bán hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SalespersonCode} /></div></InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã KH (trả tiền): ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.BilltoCustomerNo} /></div></InputContainer> */}
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã KH nhận HĐ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.InvoiceCustomerCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nhóm giá bán: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.CustomerPriceGroup} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã tiền tệ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.CurrencyCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tỷ giá: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label right className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={AccessData.FormatCurrency(itemSelect.CurrencyFactor, 0, ",")} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Xuất kho: ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end'>
                                                {parseInt(itemSelect.Ship) === 1 ? (<IoMdCheckbox size={20} color='#1c00d4' />) : (null)}
                                            </div>
                                        </InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Hóa đơn: ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end'>
                                                {parseInt(itemSelect.Invoice) === 1 ? (<IoMdCheckbox size={20} color='#1c00d4' />) : (null)}
                                            </div>
                                        </InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Loại hóa đơn: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.InvoiceType + '.' + itemSelect.dInvoiceType} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Chi nhánh: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SourceCode} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='TTPP: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.ResponsibilityCenter} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Trạng thái: ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                    (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3 || parseInt(itemSelect.Status) === 4 || parseInt(itemSelect.Status) === 5 || parseInt(itemSelect.Status) === 6 || parseInt(itemSelect.Status) === 7 || parseInt(itemSelect.Status) === 8 || parseInt(itemSelect.Status) === 9 ? "BoxSt2" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))}`}
                                                    name={itemSelect.eStatus} />
                                            </div>
                                        </InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Login ID: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.LoginID} /></div></InputContainer>
                                        <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày lập: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={moment(itemSelect.SystemDate).format('DD/MM/yyyy HH:mm:ss')} /></div></InputContainer>
                                        {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='TT trả về: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.OutboundWhseHandlingTime} /></div></InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Check số lượng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end' name={itemSelect.SelltoCounty} /></div></InputContainer> */}
                                    </div>
                                }
                            />
                        </div>
                        : <></>}
                    {itemSelect ?
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"Danh sách hàng hóa"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <SalesLine
                                            PageRecord={PageRecord}
                                            MenuRoles={MenuRoles}
                                            parentRow={itemSelect}
                                            docNo={itemSelect.No}
                                            ResetValueColumn={ResetValueColumn}
                                            data={props.data}
                                        />
                                    </div>
                                }
                            />
                        </div>
                        : <></>}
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