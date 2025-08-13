import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/bs";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
import Loading from '../../../Common/Loading';
import { getBeginOfMonth, getEndOfMonth } from '../../../Helpers/filterHelpers';
import Filter from '../../../Container/Filter';
import InputContainer from '../../../Container/InputContainer';
import Label from '../../../Common/Label';
import Input from '../../../Common/Input';
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';

export default function SalesPriceShop(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    // const [userID] = useState(props.data.tb[0].UserID);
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
    // const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [Tabview] = useState('g');

    //filter state
    const [FFFromDate, setFFFromDate] = useState(getBeginOfMonth());
    const [FFToDate, setFFToDate] = useState(getEndOfMonth());

    // const [RowID, setRowID] = useState(0);

    // const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [itemSelect, setItemSelect] = useState({});

    const GetListDef = async (p) => {
        setLoading(true);
        let strSQL = `SELECT a.[RowID], a.[Item No_] [ItemNo], a.[Sales Type] [SalesType], a.[Sales Code] [SalesCode], a.[Vendor No_] [VendorNo], a.[Starting Date] [StartingDate], a.[Ending Date] [EndingDate], a.[Unit of Measure Code] [UnitofMeasureCode], a.[Minimum Quantity] [MinimumQuantity], a.[Unit Price] [UnitPrice], a.[Price Includes VAT] [PriceIncludesVAT], a.[Source Code] [SourceCode], a.[Responsibility Center] [ResponsibilityCenter], a.[Qty_ per Unit of Measure] [QtyperUnitofMeasure], a.[Last Date Modified] [LastDateModified], a.[LoginID]
                FROM [Sales Price] a
                where a.[Last Date Modified] >= '${FFFromDate} 0:0:0'
                AND '${FFToDate} 23:59:59:999' >= a.[Last Date Modified]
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

    const ClickRow = async (item) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect({});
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

    const handleFilter = async () => {
        try {
            if (FFToDate < FFFromDate) {
                return;
            }
            await GetListDef(1)
            return { status: 'success' }
        } catch (err) { console.log(err) }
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
                        {/* {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <ReadRow customer={itemSelect} idsql={idsql} pwsql={pwsql} />
                        ) : (null)} */}
                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            <Filter handleFilter={handleFilter}>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name="Từ Ngày: " right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <Input
                                            id="fffromdate"
                                            type="date"
                                            value={FFFromDate}
                                            onChange={(e) =>
                                                setFFFromDate(moment(e.target.value).format("YYYY-MM-DD"))
                                            }
                                        />
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name="Đến Ngày: " right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <Input
                                            id="ffToDate"
                                            type="date"
                                            value={FFToDate}
                                            onChange={(e) =>
                                                setFFToDate(moment(e.target.value).format("YYYY-MM-DD"))
                                            }
                                        />
                                    </div>
                                </InputContainer>
                            </Filter>
                        </div>
                    </div>
                    <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                        <table className="table-auto w-full">
                            <thead className="sticky top-0">
                                <tr>
                                    <th>Mã Tồn Kho</th>
                                    <th>Tên Hàng</th>
                                    <th>Loại Bán Hàng</th>
                                    <th>Mã Bán Hàng</th>
                                    <th>Mã NCC</th>
                                    <th>Ngày Bắt Đầu</th>
                                    <th>Ngày Kết Thúc</th>
                                    <th>Mã Đơn Vị</th>
                                    <th>Số Lượng Tối Thiểu</th>
                                    <th>Giá Bán</th>
                                    <th>Giá Gộp VAT</th>
                                    <th>Chi Nhánh</th>
                                    <th>TT Phân Phối</th>
                                    <th>Đơn vị quy đổi</th>
                                    <th>Ngày Cập Nhật</th>
                                    <th>Người Cập Nhật</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listDefFilter.map((item) => {
                                    let cla = "trData0";
                                    let st = parseInt(item.Status);
                                    if (st === 1) { cla = "trData2"; } else if (st > 2) { cla = "trData3"; } else { cla = "trData0"; }
                                    let cs = "";
                                    if (item.RowID === itemSelect.RowID) { cs = "trSelect"; }
                                    return (
                                        <tr className={cs} key={item.RowID} onClick={() => { ClickRow(item) }}>
                                            <td>{AccessData.IsDBNULL(item.ItemNo, "")}</td>
                                            {/* <td>{AccessData.IsDBNULL(item.FItemName, "")}</td> */}
                                            <td>{AccessData.IsDBNULL(item.SalesType, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.SalesCode, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.VendorNo, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.StartingDate, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.EndingDate, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.UnitofMeasureCode, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.MinimumQuantity, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.UnitPrice, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.PriceIncludesVAT, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.SourceCode, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.ResponsibilityCenter, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.QtyperUnitofMeasure, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.LastDateModified, "")}</td>
                                            <td>{AccessData.IsDBNULL(item.LoginID, "")}</td>
                                        </tr>
                                    )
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
            ) : (null)
            }
            {
                Tabview === "d" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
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
                                {/* <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                    <IconsTi.TfiFilter size={16} color='#000' />
                                </div> */}
                            </div>
                        </div>
                        <div className={`${AccessData.TableHO} w-screen overflow-auto my-2 flex items-start`}> {/* h-[calc(100vh-170px)] */}
                            <table className="table-auto w-full">
                                <thead className="sticky top-0">
                                    <tr>
                                        <th></th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {listDefFilter && listDefFilter.map((item, i) => {
                                        let cs = "";
                                        // if(item.RowID === itemSelect.RowID){cs = "trSelect";}
                                        return (
                                            <tr className={`${cs}`} key={i} onClick={() => { setItemSelect(item) }}>
                                                {/* <td className={`${lenpar}`}>{item.Code}</td>
                                            <td className={`${lenpar}`}>{item.Name}</td>
                                            <td>{item.Hide===0?(null):(<IconsMd.MdOutlineCheckBox className="m-auto" size={16} color='#07008a'/>)}</td>
                                            <td>{valp}</td>
                                            <td>{item.ParentMenu}</td>
                                            <td>{item.Link}</td>
                                            <td>{item.Icon!==''?(<DynamicIconMenu name={item.Icon}/>):(null)}</td>
                                            <td>{item.Sort}</td>
                                            <td>{moment(item.LastDateModified).format('DD/MM/yyyy HH:mm:ss')}</td>
                                            <td>{item.LoginID}</td> */}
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
