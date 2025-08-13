import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/bs";
import * as IconsTi from "react-icons/tfi";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
import Modal from '../../../Common/Modal';
import Loading from '../../../Common/Loading';
import { Select } from 'antd';
import { convertToOptionList } from '../../../Helpers/filterHelpers';
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';

export default function SalesBarcodeHeaderRetailRun(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const Responsibility = props.data.tb[0].ResponsibilityCenter
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userID] = useState(props.data.tb[0].UserID);
    const [Tabview] = useState('g');

    const [FFFromDate, setFFFromDate] = useState(moment(new Date()).format('YYYY-MM-DD'));
    const [FFToDate, setFFToDate] = useState(moment().endOf('month').format('YYYY-MM-DD'));
    const [FFLogin, setFFLogin] = useState(props.data.tb[0].UserID);
    const [FFRespon, setFFRespon] = useState(Responsibility.split("|"));

    // const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [currentRow, setCurrentRow] = useState();

    const GetListDef = async (p) => {
        setLoading(true);
        let strSQL = `SELECT a.[RowID], a.[No_] [No],a.[Sell-to Customer No_] [SelltoCustomerNo],a.[Bill-to Name] [BilltoName],a.[Location Code] [LocationCode],a.[Posting Date] [PostingDate],a.[Document Date] [DocumentDate],a.[Posting Description] [PostingDescription],a.[Salesperson Code] [SalespersonCode], b.[Name] [SalespersonName], a.[Ship], c.[Description] [ShipType],a.[Invoice],a.[Source Code] [SourceCode],a.[Responsibility Center] [ResponsibilityCenter],a.[Status], d.[Description] [dStatus],a.[Login ID] [LoginID]
                    FROM [Sales Order Retail Header] a"
                    LEFT JOIN [Salesperson_Purchaser] b ON a.[Salesperson Code] = b.[Code]
                    LEFT JOIN [DataIntLookup] c ON a.[Ship] = c.[Code] and c.[Type] = 0 AND c.[YourReference] = 'ship'
                    LEFT JOIN [DataIntLookup] d ON a.[Status] = d.[Code] and d.[Type] = 49 AND d.[YourReference] = 'statussorh'
                    where CONVERT(Date,a.[Posting Date]) >= '${FFFromDate}'
                    AND '${FFToDate}' >= CONVERT(Date,a.[Posting Date])
                    AND a.[Login ID] LIKE N'%${FFLogin}%'
                    AND a.[Auto Created] = 0 ${AccessData.CheckRangeArr(" AND ", "a.[Responsibility Center]", FFRespon, 0)}
                    ORDER BY a.[RowID];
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

    const ClickRow = async (rowId) => {
        if (Tabview === "g") {
            if (currentRow === rowId) {
                setCurrentRow();
            } else {
                setCurrentRow(rowId);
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
                            <Modal>
                                <div className='divbtnFilterH bg-[#fff]'>
                                    <Modal.Open opens="filter" title={<IconsTi.TfiFilter size={16} color='#000' />}></Modal.Open>
                                </div>
                                <Modal.Body name="filter" title="Lọc dữ liệu" titleBtn="Tìm kiếm" iconBtn={<Icons.BsSearch size={16} color='#fff' className='mr-1' />} handleSubmit={async () => {
                                    try {
                                        await GetListDef(1)
                                        return { status: 'success' }
                                    } catch (err) { console.log(err) }
                                }}>
                                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                                        <div className="md:flex md:items-center mb-4 w-80">
                                            <div className="md:w-1/3">
                                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                                                    Từ ngày:
                                                </label>
                                            </div>
                                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                                <div className="relative mt-auto">
                                                    <input
                                                        className="input1 focus:border-[#8ad3fb] focus:border-[2px]"
                                                        type="date"
                                                        value={FFFromDate}
                                                        onChange={(e) => setFFFromDate(e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="md:flex md:items-center mb-4 w-80">
                                            <div className="md:w-1/3">
                                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                                                    Đến ngày:
                                                </label>
                                            </div>
                                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                                <input
                                                    className="input1 focus:border-[#8ad3fb] focus:border-[2px]"
                                                    type="date"
                                                    value={FFToDate}
                                                    onChange={(e) => setFFToDate(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <div className="md:flex md:items-center mb-4 w-80">
                                            <div className="md:w-1/3">
                                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                                                    Tài khoản:
                                                </label>
                                            </div>
                                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                                <input
                                                    className="input1 focus:border-[#8ad3fb] focus:border-[2px]"
                                                    id="login"
                                                    type="text"
                                                    value={FFLogin}
                                                    onChange={(e) => setFFLogin(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <div className="md:flex md:items-center mb-4 w-80">
                                            <div className="md:w-1/3">
                                                <label className="block md:text-right mb-1 md:mb-0 pr-4 text-[13px]">
                                                    TTPP:
                                                </label>
                                            </div>
                                            <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                                <Select
                                                    className="w-full flex-wrap text-[13px]"
                                                    name="FFRespon"
                                                    defaultValue={FFRespon}
                                                    allowClear
                                                    showSearch
                                                    mode="multiple"
                                                    onChange={setFFRespon}
                                                    options={convertToOptionList(Responsibility)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </Modal.Body>
                            </Modal>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <table className="table-auto w-full">
                            <thead className="sticky top-0">
                                <tr>
                                    <th>Số Bill</th>
                                    <th>Mã KH (Mua)</th>
                                    <th>Tên Khách Hàng</th>
                                    <th>Mã Kho</th>
                                    <th>Ngày Ghi sổ</th>
                                    <th>Ngày Chứng Từ</th>
                                    <th>Ghi Chú</th>
                                    <th>NVBH</th>
                                    <th>Lưu</th>
                                    <th>Trả Lại</th>
                                    <th>Chi nhánh</th>
                                    <th>TTPP</th>
                                    <th>Trạng Thái</th>
                                    <th>Login ID</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter?.map((item) => {
                                    let cla = "trData0";
                                    let st = parseInt(item.Status);
                                    if (st === 1) { cla = "trData2"; } else if (st > 2) { cla = "trData3"; } else { cla = "trData0"; }
                                    let cs = "";
                                    if (item.RowID === currentRow) { cs = "trSelect"; }
                                    return (
                                        <tr className={cs} key={item.RowID} onClick={() => { ClickRow(item.RowID) }}>
                                            <td>{AccessData.IsDBNULL(item.No, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.SelltoCustomerNo, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.BilltoName, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.LocationCode, "")}</td>
                                            <td>{AccessData.IsDBNULL(moment(item.PostingDate).format('DD/MM/YYYY'), "")}</td>
                                            <td>{AccessData.IsDBNULL(moment(item.DocumentDate).format('DD/MM/YYYY'), "")}</td>
                                            <td>{AccessData.IsDBNULL(item.PostingDescription, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.SalespersonName, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.ShipType, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.Invoice, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.SourceCode, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.ResponsibilityCenter, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.dStatus, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.LoginID, "")}</td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex flex-wrap w-screen items-center">
                        <div className='flex ml-auto'>
                            <div className='flex ml-auto'>
                                <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                            </div>
                            {/* <div className='divPagination'>
                                <div className='divbutonPag bg-[#3590d2] cursor-pointer' title='Xem thông tin' onClick={() => { NextPreviousList(parseInt(PageF - 1)) }}>
                                    <Icons.BsFillSkipBackwardFill size={14} color='#fff' />
                                </div>
                                <p className='pPagination'>{"Show record " + AccessData.FormatCurrency(frRecord, 0, ',') + "-" + AccessData.FormatCurrency(toRecord, 0, ',') + "/" + AccessData.FormatCurrency(ListRecord, 0, ',')}</p>
                                <div className='divbutonPag bg-[#3590d2] cursor-pointer' title='Xem thông tin' onClick={() => { NextPreviousList(parseInt(PageF + 1)) }}>
                                    <Icons.BsFillSkipForwardFill size={14} color='#fff' />
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
            ) : (null)
            }
            {
                loading === true ? (
                    <Loading />
                ) : (null)
            }
        </div >
    );
}
