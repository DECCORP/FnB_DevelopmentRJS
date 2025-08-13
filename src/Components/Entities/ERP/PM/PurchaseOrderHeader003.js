import React, { useEffect, useState } from "react";
import * as Icons from "react-icons/bs";
// import * as IconsMd from "react-icons/md";
import AccessData from "../../../../AccessData/AccessData";
import moment from "moment";
//import { Loading } from "../../../Common/Loading";
import { debounce } from "lodash";
//import { Notic } from "../../../Common/Notic";
import Pagination from "../../../Views/Pagination/Pagination";
import HeaderPage from "../../../Views/Menu/HeaderPage";
// import { TabDetail, TabHeader } from "../../../Container/TabView";
import TabContent from "../../../Views/TabContent/TabContent";
import Filter from "../../../Container/Filter";
import InputContainer from "../../../Container/InputContainer";
import { Input, Label, Loading, Notic } from "../../../Common";
import { getEndOfMonth } from "../../../Helpers/filterHelpers";
import { Tab, TabHeader } from "../../../Container/TabView";
import { IoMdCheckbox } from "react-icons/io";
// import Button from "../../../Views/Button/Button";
import PurchaseOrderHeader003Update from "../../../Features/ERP/PM/PurchaseOrderHeader003/PurchaseOrderHeader003Update";
import PurchaseOrderHeader003Delete from "../../../Features/ERP/PM/PurchaseOrderHeader003/PurchaseOrderHeader003Delete";
import PurchaseOrderHeader003Add from "../../../Features/ERP/PM/PurchaseOrderHeader003/PurchaseOrderHeader003Add";

//Import Entity Details
import PurchaseOrderLine003 from '../../../EntityDetails/ERP/PM/PurchaseOrder/PurchaseOrderLine003'
//import { GiConsoleController } from "react-icons/gi";

// import RowInput from "../../../Views/RowInput/RowInput";
import Button from "../../../Views/Button/Button";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import Submit from "../../../Features/ERP/PM/PurchaseOrderHeader001/Submit";
import ReOpen from "../../../Features/ERP/PM/PurchaseOrderHeader001/ReOpen";
import RequireReceive from "../../../Features/ERP/PM/PurchaseOrderHeader001/RequireReceive";
import { TableAutomatic } from "../../../Common/TableAutomatic";


export default function (props) {
    //Các biến cơ bản
    const ResponsibilityCenter = props.data.tb[0].ResponsibilityCenter;
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([])
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);
    const [loading, setLoading] = useState(true);

    const [Tabview, setTabview] = useState('g'); // TAB Màn hình đầu tiên

    //Các biến liên quan đến table, row data,...
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});


    const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    //Khai báo các biến tìm kiếm
    const [filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-01-01'),
        FFToDate: getEndOfMonth(),
        FFLogin: userID,
        FFRespon: ResponsibilityCenter.split('|'),
        //ffuser is Acount
        FFUser: userID,
        // FFSourceCode: srcOrder,
        //ffrespon is TTPP
        FFRespon: resOrder
    });


    const [ListRespon, setListRespon] = useState([]);


    //Hàm lọc dữ liệu
    const handleChangeFilter = (e) => {
        const { name, value } = e.target; //html gồm thuộc tính name và value
        //...pre === {...pre, begin: x} ghi đè giá trị thay đổi vào filters
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }


    //Click và Unclick 1 dòng của bảng
    const ClickRow = async (item) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect([]);
            } else {
                setItemSelect(item);
            }
        }
    }

    //Hàm tạo chức năng chuyển trang dữ liệu
    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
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



    //Hàm reset dữ liệu
    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }

    // const HandlerRowInputChange = (value, type, item) => {
    //     if (parseInt(type) === 504) {
    //         setFilters(pre => ({
    //             ...pre,
    //             FFRespon: value
    //         }));
    //     }
    // }



    //Hàm lọc dữ liệu tìm kiếm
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



    //Lẫy dữ liệu hiển thị lên table

    //const [sumC, setSumC] = useState([]);
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');

        //Gọi câu truy vấn lấy dữ liệu
        let strSQL = `SELECT 
            a.RowID,
            a.[No_] AS No,
            a.[Buy-from Vendor No_] AS BuyfromVendorNo,
            v.[Name] AS FBuyfromVendorName,
            a.[Posting Description] AS PostingDescription,
            a.[Posting Date] AS PostingDate,
            a.[Document Date] AS DocumentDate,
            a.[TotalAmount],
            a.[Location Code] AS LocationCode,
            a.[Currency Code] AS CurrencyCode,
            a.[Currency Factor] AS CurrencyFactor,
            a.[Overhead Rate] AS OverheadRate,
            a.[Order Date] AS OrderDate,
            a.[Requested Receipt Date] AS RequestedReceiptDate,
            a.[Customs Department] AS CustomsDepartment,
            a.[Transport Method] AS TransportMethod,
            a.[Payment Method Code] AS PaymentMethodCode,
            a.[Payment Terms Code] AS PaymentTermsCode,
            a.[Due Date] AS DueDate,
            a.[Order Address Code] AS OrderAddressCode,
            a.[Vendor Shipment No_] AS VendorShipmentNo,
            a.[Pay-to Vendor No_] AS PaytoVendorNo,
            a.[Tax Vendor No_] AS TaxVendorNo,
            a.[Tax Due Date] AS TaxDueDate,
            a.[Invoice],
            a.[Receive],
            a.[External Document No_] AS ExternalDocumentNo,
            a.[Purchaser Code] AS PurchaserCode,
            s.[Name] AS FPurchaseName,
            a.[Source Code] AS SourceCode,
            a.[Responsibility Center] AS ResponsibilityCenter,
            a.[Reason Code] AS ReasonCode,
            d.[Description] AS DesStatus,
            a.[Status],
            a.[Login ID] AS LoginID
        FROM [Purchase Order Header] a
        LEFT JOIN [Vendor] v ON a.[Buy-from Vendor No_] = v.[No_]
        LEFT JOIN [Employee] s ON a.[Purchaser Code] = s.[No_]
        LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] AND d.[YourReference] = 'POH001'
         WHERE a.[Posting Date] >= '${moment(filters.FFFromDate).format("yyyy-MM-DD 0:0")}' AND '${moment(filters.FFToDate).format("yyyy-MM-DD 23:59:59")}' >= a.[Posting Date]
         AND a.[Login ID] LIKE N'${filters.FFUser}'  AND a.[Currency Factor] > 1         
        AND a.[Invoice] = 0 AND a.[Receive] = 0
         ORDER by a.[Posting Date] DESC,a.[No_] DESC`;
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
            // let res = ({ Sum1: [] });
            // let s1 = 0;
            // for (let i = 0; i < list.length; i++) {
            //     let item = list[i];
            //     s1 += parseFloat(AccessData.IsDBNULL(item.TotalAmount, 0));
            // }
            // if (s1 !== 0) { res.Sum1.push(AccessData.FormatCurrency(s1, 2, ',')); } else { res.Sum1.push(''); }
            // setSumC(res);
        }

        setLoading(false);
    }
    const ReloadDataSelected = async (docno) => {
        setItemSelect(null);
        let strSQL = `SELECT 
            a.RowID,
            a.[No_] AS No,
            a.[Buy-from Vendor No_] AS BuyfromVendorNo,
            v.[Name] AS FBuyfromVendorName,
            a.[Posting Description] AS PostingDescription,
            a.[Posting Date] AS PostingDate,
            a.[Document Date] AS DocumentDate,
            a.[TotalAmount],
            a.[Location Code] AS LocationCode,
            a.[Currency Code] AS CurrencyCode,
            a.[Currency Factor] AS CurrencyFactor,
            a.[Overhead Rate] AS OverheadRate,
            a.[Order Date] AS OrderDate,
            a.[Requested Receipt Date] AS RequestedReceiptDate,
            a.[Customs Department] AS CustomsDepartment,
            a.[Transport Method] AS TransportMethod,
            a.[Payment Method Code] AS PaymentMethodCode,
            a.[Payment Terms Code] AS PaymentTermsCode,
            a.[Due Date] AS DueDate,
            a.[Order Address Code] AS OrderAddressCode,
            a.[Vendor Shipment No_] AS VendorShipmentNo,
            a.[Pay-to Vendor No_] AS PaytoVendorNo,
            a.[Tax Vendor No_] AS TaxVendorNo,
            a.[Tax Due Date] AS TaxDueDate,
            a.[Invoice],
            a.[Receive],
            a.[External Document No_] AS ExternalDocumentNo,
            a.[Purchaser Code] AS PurchaserCode,
            s.[Name] AS FPurchaseName,
            a.[Source Code] AS SourceCode,
            a.[Responsibility Center] AS ResponsibilityCenter,
            a.[Reason Code] AS ReasonCode,
            d.[Description] AS DesStatus,
            a.[Status],
            a.[Login ID] AS LoginID
                    FROM [Purchase Order Header] a
                    LEFT JOIN [Vendor] v ON a.[Buy-from Vendor No_] = v.[No_]
                    LEFT JOIN [Employee] s ON a.[Purchaser Code] = s.[No_]
                    LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] AND d.[YourReference] = 'POH001'
        WHERE a.[No_] = N'${docno}'`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let item = list[0];
                setItemSelect(item);
                setTabview("d");
            }
        }
        // setLoading(false);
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
                            <Icons.BsArrowClockwise size={18} color='#fff' />
                        </div>

                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <PurchaseOrderHeader003Add
                                idsql={idsql}
                                pwsql={pwsql}
                                setItemSelect={setItemSelect}
                                GetListDef={GetListDef}
                                listDef={listDef}
                                //setNotic={setNotic}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                                userID={userID}
                                nameOfTable={"Purchase Order Header"}
                                ReloadDataSelected={ReloadDataSelected}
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
                                <Icons.BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}

                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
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
                                        <Label name='Từ ngày' />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Đến ngày' />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>

                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Tài khoản:' />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFUser' name='FFUser' value={filters.FFUser} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>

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
                            FixColumn={4}
                            ArrayColumn={{
                                Title: ['Số','Mã NCC(Mua)','Tên NCC(Mua)','Tổng thanh toán','Ghi chú','Ngày ghi sổ','Ngày chứng từ','Mã kho','Mã tiền tệ','Tỷ giá','Tỷ giá hải quan','Ngày hợp đồng',
                                    'Ngày YC nhận hàng','Cục hải quan','PT vận chuyển','PT thanh toán','Điều khoản TT','Ngày thanh toán','Số tờ khai HQ','Số vận tải đơn',
                                    'NCC thanh toán','Cục hải quan (Thuế)','Ngày nộp thuế','Hóa đơn','Đã nhận','Số chứng từ ngoại','Mã NV','Tên NV',
                                    'Chi nhánh','TTPP','Mã nguyên do','Trạng thái','Login ID'],
                                Column: ['No','BuyfromVendorNo','FBuyfromVendorName','TotalAmount','PostingDescription','PostingDate','DocumentDate','LocationCode','CurrencyCode',
                                    'CurrencyFactor','OverheadRate','OrderDate','RequestedReceiptDate','CustomsDepartment','TransportMethod','PaymentMethodCode',
                                    'PaymentTermsCode','DueDate','OrderAddressCode','VendorShipmentNo','PaytoVendorNo','TaxVendorNo','TaxDueDate','Invoice','Receive',
                                    'ExternalDocumentNo','PurchaserCode','FPurchaseName','SourceCode','ResponsibilityCenter','ReasonCode','DesStatus','LoginID'],
                                ColumnType: ['', '', '','n|2', '', 'd', 'd', '', '', 'n|2', 'n|2', 'd','d', '', '', '', '', 'd', '', '', '', '', 'd','checkbox|1', 'checkbox|1', '', '', '', '', '', '', '', ''],
                                ColumnClass: ['left-0','left-20 min-w-24 max-w-24','left-44 min-w-52 max-w-52','left-96 bg2Light2 font-bold', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', ''],
                                ColumnFormat: ['', '', '', '', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', ''],
                                ReturnSumColumn: ['', '', '','TotalAmount', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', '', '','', '', '', '', '', '', '', '', '', '']
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,104,100],
                                Style: ['trSt2','trSt3','trSt4','trSt5','trDeleted','trSt100']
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

            {
                itemSelect && Tabview === "d" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (

                    <Tab>
                        <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                            <div className="flex flex-wrap items-center w-full mb-1">
                                <TabHeader>
                                    <div className="flex w-full">
                                        <div className='flex flex-wrap w-3/12'>
                                            <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />

                                            <div className="flex w-5 max-[599px]:w-0"></div>
                                            {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) <2 ? (
                                                <PurchaseOrderHeader003Update
                                                    idsql={idsql}
                                                    pwsql={pwsql}
                                                    itemSelect={itemSelect}
                                                    setItemSelect={setItemSelect}
                                                    ReloadDataSelected={ReloadDataSelected}
                                                    GetListDef={GetListDef}
                                                    PageF={PageF}
                                                    //setNotic={setNotic}
                                                    nameOfTable={"Purchase Order Header"}
                                                    RowIDSeclect={itemSelect.RowID}
                                                />
                                            ) : (null)}

                                            {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 ? (
                                                <PurchaseOrderHeader003Delete
                                                    itemSelect={itemSelect}
                                                    idsql={idsql}
                                                    setNotic={setNotic}
                                                    //initItem={itemSelect}
                                                    //setItemSelect={setItemSelect}
                                                    pwsql={pwsql}
                                                    GetListDef={GetListDef}
                                                    RollBackMainPage={RollBackMainPage}
                                                    PageF={PageF}
                                                />
                                            ) : (null)}
                                            
                                        </div>
                                        <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                            {itemSelect.Status < 2 && itemSelect.Receive === 0 && itemSelect.Invoice === 0 ?
                                                <Submit
                                                    itemSelect={itemSelect}
                                                    ReloadDataSelected={ReloadDataSelected}
                                                    GetListDef={GetListDef}
                                                    PageF={PageF}
                                                    Type={1} />
                                                : <></>}
                                            {itemSelect.Status > 1 && itemSelect.Status < 5 && itemSelect.Receive === 0 && itemSelect.Invoice === 0 ?
                                                <ReOpen
                                                    itemSelect={itemSelect}
                                                    ReloadDataSelected={ReloadDataSelected}
                                                    GetListDef={GetListDef}
                                                    PageF={PageF}
                                                    Type={1} />
                                                : <></>}
                                            {itemSelect.Status > 1  ?
                                                <RequireReceive
                                                    itemSelect={itemSelect}
                                                    ReloadDataSelected={ReloadDataSelected}
                                                    GetListParent={GetListDef}
                                                    PageP={PageF}
                                                    Type={0} />
                                                : <></>}
                                        </div>
                                    </div>
                                </TabHeader>
                            </div>
                            <div className="flex flex-wrap items-center w-full mb-1">
                                <TabContent type={0} title={"[#" + itemSelect.No + "] " + AccessData.IsDBNULL(itemSelect.BuyfromVendorNo, "") + " " + AccessData.IsDBNULL(itemSelect.FBuyfromVendorName, "")} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-1 border border-t-0 border-blue-200">
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ghi chú: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline02`}
                                                    type="textarea" value={itemSelect.PostingDescription} />
                                            </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Tổng thanh toán' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px]'>
                                                    <Label right className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full font-bold bg2Light2`} name={AccessData.FormatCurrency(itemSelect.TotalAmount, 2, ",")} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Ngày ghi sổ' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={moment(itemSelect.PostingDate).format('DD/MM/YYYY')} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Ngày chứng từ' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={moment(itemSelect.DocumentDate).format('DD/MM/YYYY')} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Mã kho' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.LocationCode} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Mã tiền tệ' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.CurrencyCode} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Tỷ giá' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.CurrencyFactor} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Tỷ giá hải quan' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.OverheadRate} />
                                                </div>
                                            </InputContainer>

                                            {/* <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Chịu thuế' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white seft-start'>
                                                    <IoMdCheckbox className="" size={16} color='#1c00d4' />
                                                </div>
                                            </InputContainer> */}

                                            {/* <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Mã hồ sơ thầu' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.JobNo} />
                                                </div>
                                            </InputContainer> */}

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Ngày hợp đồng' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={moment(itemSelect.OrderDate).format('DD/MM/YYYY')} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Ngày YC nhận hàng' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={moment(itemSelect.RequestedReceiptDate).format('DD/MM/YYYY')} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Cục hải quan' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.CustomsDepartment} />
                                                </div>
                                            </InputContainer>

                                            {/* <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='PT giao hàng' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.ShipmentMethodCode} />
                                                </div>
                                            </InputContainer> */}

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='PT vận chuyển' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.TransportMethod} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='PT thanh toán' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.PaymentMethodCode} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Điều khoản TT' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.PaymentTermsCode} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Ngày thanh toán' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={moment(itemSelect.DueDate).format('DD/MM/YYYY')} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Số tờ khai HQ' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.OrderAddressCode} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Số vận tải đơn' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.VendorShipmentNo} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='NCC thanh toán' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.PaytoVendorNo} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Chi cục hải quan (thuế)' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.TaxVendorNo} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Ngày nộp thuế' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={moment(itemSelect.TaxDueDate).format('DD/MM/YYYY')} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Đã nhập kho ' /></div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end'>
                                                    {parseInt(itemSelect.Receive) === 1 ? (<IoMdCheckbox size={20} color='#1c00d4' />) : (null)}
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Hóa đơn ' /></div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end'>
                                                    {parseInt(itemSelect.Invoice) === 1 ? (<IoMdCheckbox size={20} color='#1c00d4' />) : (null)}
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Số chứng từ ngoại' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.ExternalDocumentNo} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='NV mua hàng' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.PurchaserCode + " " + itemSelect.FPurchaseName} />
                                                </div>
                                            </InputContainer>

                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Chi nhánh' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.SourceCode} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='TTPP' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.ResponsibilityCenter} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Mã nguyên do' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.ReasonCode} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Trạng thái: ' /></div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                        (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3 || parseInt(itemSelect.Status) === 5 || parseInt(itemSelect.Status) === 6 || parseInt(itemSelect.Status) === 7 || parseInt(itemSelect.Status) === 8 || parseInt(itemSelect.Status) === 9 ? "BoxSt2" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (parseInt(itemSelect.Status) === 4 ? "BoxSt4" : (parseInt(itemSelect.Status) === 5 ? "BoxSt5" : (""))))))))}`}
                                                        name={itemSelect.DesStatus} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail'>
                                                <div className='w-2/5 pl-2'>
                                                    <Label name='Đăng nhập' />
                                                </div>
                                                <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} name={itemSelect.LoginID} />
                                                </div>
                                            </InputContainer>
                                        </div>
                                    }
                                />
                            </div>
                            <div className="flex flex-wrap items-center w-full mb-1">
                                <TabContent type={0} title={"Chi tiết"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200 max-md:w-screen max-md:pr-0 max-md:py-2">
                                            <PurchaseOrderLine003
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                initItem={itemSelect}
                                                MenuRoles={MenuRoles}
                                                setLoading={setLoading}
                                                docNo={itemSelect.No}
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
    )
}