import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/bs";
import * as IconsMd from "react-icons/md";
import * as IconsIO5 from "react-icons/io5";
import moment from 'moment';
import { debounce } from 'lodash';
import AccessData from '../../../AccessData/AccessData';
import Filter from '../../Container/Filter';
import ModalImage from "../../Common/ModalImage";

import { Tab, TabHeader, TabBody, TabFooter, TabDetail,  TabSection2 } from '../../Container/TabView';
import { Body, Cell, CellCheckBox,  Header, HeaderCell, HeaderRow, Row, Table, CellText } from '../../Common/Table';
import { Input, Label, TextSearch, Loading, Notic, SelectList } from '../../Common';
import {  getBeginOfMonth, getEndOfMonth } from '../../Helpers/filterHelpers';
import AddDMeeting, { DeleteDMeeting, ReadRowDMeeting, UpdateDMeeting } from '../../Features/DMeeting/CRUDDMeeting';
import DMeetingLine from '../../EntityDetails/DMeeting/DMeetingLine';
import DMeetingDocumentEntry from "../../EntityDetails/DMeeting/DMeetingDocumentEntry"
import DMeetingVote from './DMeetingVote';
import ConfirmMeeting, { ApproveMeeting, BlockMeeting, CancelMeeting, CompleteMeeting, CreateQRCodeImageMeeting, ExtendingMeeting, OpenMeeting, ReOpenMeeting, UnlockMeeting } from '../../Features/DMeeting/FeaturesDMeeting';
import Pagination from '../../Views/Pagination/Pagination';
import TabContent from '../../Views/TabContent/TabContent';
import InputContainer from '../../Container/InputContainer';
import { strSQLBlocked, strSQLLocationAll, strSQLStatus } from '../../../SQLQueries/DMeetingQueries';
import HeaderPage from '../../Views/Menu/HeaderPage';
import InputSearchList from '../../Views/RowInput/InputSearchList';

export default function DMeeting(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    //const ResponsibilityCenter = props.data.tb[0].ResponsibilityCenter;
    const [URLQRCode] = useState(props.data.tb[0].URLQRCode);
    const [openImage, setOpenImage] = useState(null);
    const [GetListDMeetingLine, setGetListDMeetingLine] = useState();
    const [listDMeetingLine, setListDMeetingLine] = useState();
    //const [PhysicalPathQRCode] = useState(props.data.tb[0].PhysicalPathQRCode);
    // const [Location] = useState(props.data.tb[0].LocationCode);
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    //const [Employee] = useState(props.data.tb[0].EmployeeNo);
    const [Tabview, setTabview] = useState('g');
    const [isLoading, setLoading] = useState(true);
    const [notic, setNotic] = useState(null);
    //const [sumTotalAmount, setSumTotalAmount] = useState(0);
    // filter states
    const [filters, setFilters] = useState({
        FFFromDate: getBeginOfMonth(),
        FFToDate: getEndOfMonth(),
        FFLogin: userID,
        FFLocation: "",
        FFStatus: "",
        FFBlocked: 0,
    });

    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});
    //const [feature, setFeature] = useState('');
    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }
    const columnNames = [
        '#',
        'Mã',
        'Tên',
        'Trạng thái',
        'Người chủ trì',
        'Ngày bắt đầu',
        'Ngày kết thúc',
        'Số phiên họp',
        'Địa điểm',
        'Phân loại',
        'Chỉ định NTD',
        'T.hạn h.thị',
        'QRCode',
        'Đã khóa',
        'Ngày cập nhật',
        'Người cập nhật',
        'Người tạo',
    ];
    const GetListDef = async (p) => {
        setLoading(true);
        setTextSearch('');
        let strSQL = ` SELECT * FROM [ViewDMeeting] a
        where 1=1 AND CONVERT(Date, a.[StartingDate]) >= '${filters.FFFromDate }'
        AND '${filters.FFToDate }' >= CONVERT(Date, a.[EndingDate]) 
        AND a.[LoginID] LIKE N'%${AccessData.IsDBNULL(filters.FFLogin, "") }%'
        AND a.[LocationCode] LIKE N'%${AccessData.IsDBNULL(filters.FFLocation,"") }%'
        ${!filters.FFStatus?`AND a.[Status] LIKE N'%${AccessData.IsDBNULL(filters.FFStatus,"")}%'`:``}
        AND a.[Status] =${AccessData.IsDBNULL(filters.FFStatus, 0)}
        AND a.[Blocked] = ${AccessData.IsDBNULL(filters.FFBlocked, 0)}
        ORDER BY a.[RowID] DESC;`;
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
            // let sumTA = 0;
            // for(let i = 0; i < list.length; i++) {
            //     sumTA += list[i].TotalAmount;
            // }
            // if(sumTA>0) setSumTotalAmount(AccessData.FormatCurrency(parseFloat(sumTA), 2, ","));
            // else setSumTotalAmount(0);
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

    // const searchListDef = (e) => {
    //     const text = e.target.value;
    //     setTextSearch(text);
    //     let fp = PageF - 1;
    //     if (text) {
    //         const newData = listDef.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).forEach(x => {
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

    const ClickRow = async (item, indexTable) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect([]);
            } else {
                setItemSelect(item);
            }
        }
        // else if (Tabview === "d") {}
    }

    const OpenDetail = async () => {
        if (itemSelect) {
            // setItem(itemSelect);
            setTabview("d");
        }
    }

    const handleChangeFilter = (e) => {
        const { name, value } = e.target;
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }
    const handleSelect = (name, value) => {
        setFilters((pre) => ({
          ...pre,
          [name]: value ? value : '',
        }));
      };
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    const ChangeDMeetingSelect = async () => {
        let rid = parseInt(itemSelect.RowID);
        //console.log("itemSelect",itemSelect);
        setItemSelect([]);
        setListDef([]);
        setListDefFilter([]);
        await GetListDef(PageF);
        let strSQL = ` SELECT * FROM [ViewDMeeting] a
        where a.[RowID]=`+rid;
        
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            setItemSelect(list[0]);
            //console.log("ChangeDMeetingSelect",list[0]);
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
        <div className="flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1">
            <div className="w-full h-7 flex">
                <HeaderPage type={0} scrname={scrname} handler={props.handler}/>
            </div>
            {/* <div className="w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
                <Icons.BsArrowLeft
                    className="self-center mr-2"
                    size={16}
                    onClick={() => {
                        props.handler("", -1);
                    }}
                />
                <p className="self-center font-medium">{scrname}</p>
            </div> */}
            {Tabview === "g" &&
                (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <Tab>
                    <TabHeader>
                        <div
                            className="divbutonH bg-[#0F3ED5]"
                            title="Reload dữ liệu"
                            onClick={debounce(() => {
                                GetListDef(1);
                            }, 500)}
                        >
                            <Icons.BsArrowClockwise size={18} color="#fff" />
                        </div>
                        <div title="Thêm dữ liệu"> 
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <AddDMeeting
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}                               
                                userID={userID}
                            />
                        ) : (null)}
                        </div>
                        <div title="Chỉnh sửa dữ liệu"> 
                        {parseInt(itemSelect.RowID) > 0 && 
                        (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && 
                        (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) &&
                        (parseInt(itemSelect.Blocked) === 0) ? (
                            <UpdateDMeeting
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                itemSelect={itemSelect}
                                setNotic={setNotic}
                                userID={userID}
                            />
                        ) : (null)}
                        </div>
                        <div title="Xóa dữ liệu"> 
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <DeleteDMeeting
                                itemSelect={itemSelect}
                                idsql={idsql}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                                setNotic={setNotic}
                            />
                        ) : (null)}
                        </div>                        
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <Icons.BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}
                        <div className="flex ml-auto">
                            {/* <TextSearch1 value={textSearch} onChange={searchListDef} /> */}
                                          <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            <Filter
                                handleFilter={async () => {
                                    if(filters.FFFromDate > filters.FFToDate)
                                       {
                                        setNotic({ 
                                            result: 'error',
                                            message: "Ngày bắt đầu phải nhỏ hơn ngày kết thúc!" });
                                        return { status: "error" };
                                       }
                                       else{
                                        try {
                                        await GetListDef(1);
                                        ResetValueColumn();
                                        return { status: "success" };
                                    } catch (err) {
                                        console.log(err);
                                    }
                                       }
                                    
                                }}
                            >
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Từ Ngày' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Đến Ngày' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='UserID' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px] rounded-md">
                                        <div className="relative mt-auto">
                                            <Input id='FFLogin' name='FFLogin' value={filters.FFLogin} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Địa điểm' right />
                                    </div>
                                    <div className="md:w-2/3 ">
                                        <div className="relative mt-auto">                                         
                                            <SelectList
                                                value={filters.FFLocation}
                                                name={"FFLocation"}
                                                onChange={handleSelect}
                                                loading={setLoading}
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                strSQL={strSQLLocationAll}
                                                allowClear
                                                />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Trạng thái' right />
                                    </div>
                                    <div className="md:w-2/3">
                                        <div className="relative mt-auto">                                         
                                            <SelectList
                                                value={filters.FFStatus}
                                                name={"FFStatus"}
                                                onChange={handleSelect}
                                                loading={setLoading}
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                strSQL={strSQLStatus}
                                                allowClear
                                                placeholder={"Tất cả"}
                                                />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Khóa' right />
                                    </div>
                                    <div className="md:w-2/3">
                                        <div className="relative mt-auto">                                         
                                            <SelectList
                                                value={filters.FFBlocked}
                                                name={"FFBlocked"}
                                                onChange={handleSelect}
                                                loading={setLoading}
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                strSQL={strSQLBlocked}
                                                allowClear
                                                placeholder={"Tất cả"}
                                                />
                                        </div>
                                    </div>
                                </InputContainer>
                            </Filter>
                        </div>
                    </TabHeader>
                    <TabBody>
                        <Table>
                            <Header>
                                <HeaderRow>
                                    {columnNames.map((item, index) => {
                                        // if(index === 6) {
                                        //     return <HeaderCell key={index}>{item}<br />{sumTotalAmount}</HeaderCell>;
                                        // }
                                        // else
                                        return <HeaderCell key={index}>{item}</HeaderCell>;
                                    })}
                                </HeaderRow>
                            </Header>
                            <Body>
                                {listDefFilter.map((item, index) => {
                                    let cs = "";
                                    let st = parseInt(item.Status);
                                    switch (st) {                                     
                                        case 2: cs = "trSt2"; break;
                                        case 3: cs = "trSt2"; break;
                                        case 4: cs = "trSt3"; break;
                                        case 5: cs = "trSt5"; break;
                                        case 404: cs = "trDeleted"; break;
                                        case 100: cs = "trSt100"; break;
                                        // case 8: cs = "bg-info text-maroon"; break;
                                        // case 9: cs = "bg-info text-[#C00000]"; break;
                                        default: cs = "";
                                    }
                                    if(parseInt(item.Blocked) === 1) cs = "trBlocked"
                                    let StD = moment(item.StartingDate).format("DD/MM/yyyy HH:mm");
                                    let EDD = moment(item.EndingDate).format("DD/MM/yyyy HH:mm");
                                    let LDM = moment(item.LastDateModified).format("DD/MM/yyyy HH:mm");
                                    let FND = moment(item.FinishDate).format("DD/MM/yyyy HH:mm");
                                    let host = AccessData.IsDBNULL(item.HostName,"") +" "+ AccessData.IsDBNULL(item.HostCode,"");
                                    if (item.RowID === itemSelect.RowID) {
                                        cs = "trSelect";
                                    }
                                    return (
                                        <Row
                                            className={`${cs}`}
                                            key={item.RowID}
                                            onClick={() => {
                                                ClickRow(item);
                                            }}
                                        >
                                            <Cell nowrap={true}>{index + 1}</Cell>      
                                            <CellText nowrap={true}>{item.Code}</CellText>
                                            <CellText nowrap={true}>{item.Name}</CellText>
                                            <CellText nowrap={true}>{item.DescriptionS}</CellText>
                                            <CellText nowrap={true}>{host}</CellText>
                                            <CellText nowrap={true}>{StD}</CellText>     
                                            <CellText nowrap={true}>{EDD}</CellText>       
                                            <Cell nowrap={true} className={'text-right pr-1'}>{item.TurnNumber}</Cell>      
                                            {/* <CellDate fullDate>{item.StartingDate}</CellDate>
                                            <CellDate fullDate>{item.EndingDate}</CellDate> */}
                                            <CellText nowrap={true}>{item.NameLocation}</CellText>
                                            <CellText nowrap={true}>{item.DescriptionT}</CellText>
                                            {parseInt(item.Ref)===1?(<CellCheckBox nowrap={true} value={parseInt(item.Ref)} />):(<CellText>{""}</CellText>)}                                   
                                            {/* <CellDate fullDate>{item.FinishDate}</CellDate> */}
                                            <CellText nowrap={true}>{FND}</CellText>                                           
                                            <Cell nowrap={true} >{ item.FileName ? <IconsIO5.IoQrCodeSharp className='m-auto cursor-pointer' size={12} onClick={() => {setOpenImage(item.FileName);}} /> : null}</Cell>
                                            {parseInt(item.Blocked)===1?(<CellCheckBox nowrap={true} value={item.Blocked} />):(<CellText>{""}</CellText>)}  
                                            <CellText nowrap={true}>{LDM}</CellText>
                                            {/* <CellDate fullDate>{item.LastDateModified}</CellDate> */}
                                            <CellText nowrap={true}>{item.LastUserModified}</CellText>
                                            <CellText nowrap={true}>{item.LoginID}</CellText>
                                        </Row>
                                    );
                                })}
                            </Body>
                        </Table>
                    </TabBody>
                    <TabFooter>
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </TabFooter>
                </Tab>
            ) : null
            }
            {Tabview === "d" &&
                    (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                    <Tab>
                        <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                            <div className="flex flex-wrap w-full items-center mb-1">
                                <TabHeader>
                                    <div className='flex w-full'>
                                        <div className='flex flex-wrap w-1/4'>
                                            <div className='divbutonH bg-[#fc0b03] hover:bg-[#c20600]' title='Đóng tab' onClick={() => { setTabview("g"); ResetValueColumn(); }}>
                                                <IconsMd.MdClose size={16} color='#fff' />
                                            </div>
                                            <div                                     
                                            className="divbutonH bg-[#0F3ED5]"
                                                title="Reload dữ liệu"
                                                onClick={debounce(() => {
                                                    GetListDef(1);
                                                    setItemSelect(pre => listDef.find(item => item.Code === pre.Code));
                                                }, 500)}
                                            >
                                                <Icons.BsArrowClockwise size={18} color="#fff" />
                                            </div>
                                        </div>
                                        <div className='flex flex-wrap w-3/4 px-1 justify-center'>
                                            {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && 
                                            (parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3) && 
                                            (parseInt(itemSelect.Blocked) === 0)
                                            ? (
                                                <div className='' title='Mở lại cuộc họp'>
                                                    <ReOpenMeeting
                                                        idsql={idsql}
                                                        pwsql={pwsql}
                                                        GetListDef={GetListDef}
                                                        PageF={PageF}    
                                                        setNotic={setNotic}
                                                        userID={userID}
                                                        docNo={itemSelect.Code}
                                                        status={itemSelect.Status}
                                                        setItemSelect={setItemSelect}
                                                    />
                                                </div>
                                             ) : (<></>)}
                                             {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && 
                                             (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) && 
                                             (parseInt(itemSelect.Blocked) === 0)
                                             ? (
                                                <div className='' title='Xác nhận cuộc họp'>
                                                    <ConfirmMeeting
                                                        idsql={idsql}
                                                        pwsql={pwsql}                                                        
                                                        GetListDef={GetListDef}
                                                        PageF={PageF}    
                                                        setNotic={setNotic}
                                                        userID={userID}
                                                        docNo={itemSelect.Code}
                                                        propsitem={itemSelect}
                                                        status={itemSelect.Status}
                                                        setItemSelect={setItemSelect}
                                                    />
                                                </div>
                                            ) : (null)}
                                            {(parseInt(MenuRoles.All) === 1 && (parseInt(itemSelect.Status) === 2)) && 
                                            (parseInt(itemSelect.Blocked) === 0) ? (
                                            <div className='' title='Tạo mã QR Code cho người tham dự'>
                                                <CreateQRCodeImageMeeting
                                                    idsql={idsql}
                                                    pwsql={pwsql}                                
                                                    GetListDef={GetListDef}
                                                    PageF={PageF}    
                                                    setNotic={setNotic}
                                                    userID={userID}
                                                    docNo={itemSelect.Code}
                                                    //status={itemSelect.Status}
                                                    setListDMeetingLine={setGetListDMeetingLine}
                                                />
                                            </div>
                                                ) : (<></>)}
                                            {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) 
                                            && (parseInt(itemSelect.Status) === 2) && 
                                            (parseInt(itemSelect.Blocked) === 0)
                                            ? (
                                                <div className='' title='Duyệt và khóa thông tin'>
                                                    <ApproveMeeting
                                                        idsql={idsql}
                                                        pwsql={pwsql}                                                      
                                                        GetListDef={GetListDef}
                                                        PageF={PageF}    
                                                        setNotic={setNotic}
                                                        userID={userID}
                                                        itemSelect={itemSelect}
                                                        setItemSelect={setItemSelect}
                                                    />
                                                </div>
                                            ) : (<></>)}
                                            {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) &&
                                             (parseInt(itemSelect.Status) === 3) && 
                                             (parseInt(itemSelect.Blocked) === 0)
                                             ? (
                                                <div className='' title='Bắt đầu họp' >
                                                    <OpenMeeting
                                                        idsql={idsql}
                                                        pwsql={pwsql}                                            
                                                        GetListDef={GetListDef}
                                                        PageF={PageF}    
                                                        setNotic={setNotic}
                                                        userID={userID}
                                                        itemSelect={itemSelect}
                                                        docNo={itemSelect.Code}
                                                        status={itemSelect.Status}
                                                        setItemSelect={setItemSelect}
                                                    />
                                                </div>
                                            ) : (<></>)}
                                            {(parseInt(MenuRoles.All) === 1) && 
                                            (parseInt(itemSelect.Blocked) === 0) && 
                                            (parseInt(itemSelect.Status) === 4) && (parseInt(itemSelect.Blocked) === 0) ? (
                                                <div className='' title='Gia hạn' >
                                                    <ExtendingMeeting
                                                        idsql={idsql}
                                                        pwsql={pwsql}                                        
                                                        GetListDef={GetListDef}
                                                        PageF={PageF}    
                                                        setNotic={setNotic}
                                                        userID={userID}
                                                        docNo={itemSelect.Code}
                                                        item={itemSelect}
                                                        setItemSelect={setItemSelect}
                                                    />
                                                </div>
                                            ) : (<></>)}
                                            {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) &&
                                             (parseInt(itemSelect.Status) === 4) && 
                                             (parseInt(itemSelect.Blocked) === 0)
                                             ? (
                                                <div className='' title='Hoàn thành' >
                                                    <CompleteMeeting
                                                        idsql={idsql}
                                                        pwsql={pwsql}
                                                        GetListDef={GetListDef}
                                                        PageF={PageF}    
                                                        setNotic={setNotic}
                                                        userID={userID}
                                                        docNo={itemSelect.Code}
                                                        status={itemSelect.Status}
                                                        setItemSelect={setItemSelect}
                                                    />
                                                </div>
                                            ) : (<></>)}
                                            {(parseInt(MenuRoles.All) === 1) && 
                                            (parseInt(itemSelect.Blocked) === 0) && 
                                            (parseInt(itemSelect.Status) !== 100 && parseInt(itemSelect.Status) !== 404) ? (
                                                <div className='' title='Hủy' >
                                                    <CancelMeeting
                                                        idsql={idsql}
                                                        pwsql={pwsql}                                        
                                                        GetListDef={GetListDef}
                                                        PageF={PageF}    
                                                        setNotic={setNotic}
                                                        userID={userID}
                                                        docNo={itemSelect.Code}
                                                        status={itemSelect.Status}
                                                        setItemSelect={setItemSelect}
                                                    />
                                                </div>
                                            ) : (<></>)}
                                            {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && 
                                            (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1 || parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3) && 
                                            (parseInt(itemSelect.Blocked) === 0)
                                            ? (
                                                <div className='' title='Khóa cuộc họp'>
                                                    <BlockMeeting
                                                        idsql={idsql}
                                                        pwsql={pwsql}                                                        
                                                        GetListDef={GetListDef}
                                                        PageF={PageF}    
                                                        setNotic={setNotic}
                                                        userID={userID}
                                                        docNo={itemSelect.Code}
                                                        status={itemSelect.Status}
                                                        setItemSelect={setItemSelect}
                                                    />
                                                </div>
                                            ) : (null)}
                                            {/* {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && 
                                            (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1 || parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3) && 
                                            (parseInt(itemSelect.Blocked) === 1)
                                            ? (
                                                <div className='' title='Mở khóa cuộc họp'>
                                                    <UnlockMeeting
                                                        idsql={idsql}
                                                        pwsql={pwsql}                                                        
                                                        GetListDef={GetListDef}
                                                        PageF={PageF}    
                                                        setNotic={setNotic}
                                                        userID={userID}
                                                        docNo={itemSelect.Code}
                                                        status={itemSelect.Status}
                                                        setItemSelect={setItemSelect}
                                                    />
                                                </div>
                                            ) : (null)} */}
                                        </div>
                                    </div>
                                </TabHeader>
                            </div>
                            <div className="flex flex-wrap w-full items-center mb-1">
                                <TabContent type={0} title={"[#"+itemSelect.Code+"] " + itemSelect.Name} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[500px]:text-[12px] max-[500px]:whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <TabDetail>
                                                <ReadRowDMeeting {...props}
                                                    itemSelect={itemSelect}
                                                    URLQRCode={URLQRCode}/>
                                            </TabDetail>
                                        </div>
                                    }
                                />
                            </div>
                            <div className="flex flex-wrap w-full items-center mb-1">
                                <TabContent type={0} title={"Danh sách người tham dự"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            { }
                                            {/* DMeetingLine */}
                                            <TabSection2>
                                                <DMeetingLine idsql={idsql}
                                                    pwsql={pwsql}
                                                    PageRecord={PageRecord}
                                                    MenuRoles={MenuRoles}
                                                    setLoading={setLoading}
                                                    docNo={itemSelect.Code}
                                                    userID={userID}
                                                    // NameMeeting={itemSelect.Name}
                                                    // statusDML={itemSelect.Status}
                                                    itemSelectDMeeting={itemSelect}
                                                    setList={setListDMeetingLine}  
                                                    ChangeDMeetingSelect={ChangeDMeetingSelect}
                                                    QRTrigger={GetListDMeetingLine}                                                 
                                                />
                                            </TabSection2>
                                        </div>
                                    }
                                />
                            </div>
                            <div className="flex flex-wrap w-full items-center mb-1">
                                <TabContent type={0} title={"Danh sách biểu quyết"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <TabSection2>
                                                <DMeetingVote
                                                    idsql={idsql}
                                                    pwsql={pwsql}
                                                    PageRecord={PageRecord}
                                                    MenuRoles={MenuRoles}
                                                    UserRoles={UserRoles}
                                                    setLoading={setLoading}
                                                    docNo={itemSelect.Code}
                                                    userID={userID}
                                                    setNotic={setNotic}
                                                    status={itemSelect.Status}
                                                    itemheader = {itemSelect}
                                                />
                                            </TabSection2>
                                        </div>
                                    }
                                />
                            </div>
                            {/* DMeetingDocumentEntry */}
                            <div className="flex flex-wrap w-full items-center mb-1">
                                <TabContent type={0} title={"Tài liệu cuộc họp, hội nghị"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <TabSection2>
                                                <DMeetingDocumentEntry
                                                    idsql={idsql}
                                                    pwsql={pwsql}
                                                    PageRecord={PageRecord}
                                                    MenuRoles={MenuRoles}
                                                    setLoading={setLoading}
                                                    docDMeeting={itemSelect.Code}
                                                    statusDMeeting={itemSelect.Status}
                                                    itemSelectDMeeting={itemSelect}
                                                    userID={userID}
                                                    setNotic={setNotic}
                                                    Blocked={itemSelect.Blocked}
                                                    QRTrigger={GetListDMeetingLine}
                                                    ListTrigger={listDMeetingLine}
                                                />
                                            </TabSection2>
                                        </div>
                                    }
                                />
                            </div>
                        </div>
                    </Tab>
                ) : null
            }
            {isLoading === true ? <Loading /> : null}
            {notic?.result ? (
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
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : null}
            {openImage ?
                <ModalImage
                    close={setOpenImage}
                    title={"[#" + itemSelect.Code + "] " + itemSelect.Name}
                >
                    <div
                        className={`w-auto h-auto`}
                    >
                        {openImage ? <img src={`${URLQRCode}${openImage}.png`} alt={"QRCode"} className='w-auto h-auto mx-auto' /> : null}
                        <div className='mt-10'>
                            <div className="flex justify-between">
                                <Label name={"Ngày bắt đầu:"}></Label>
                                <Label className={'font-bold'} name={moment(itemSelect.StartingDate).format('DD-MM-YYYY HH:mm:ss')}></Label>
                            </div>
                            <div className="flex justify-between">
                                <Label name={"Ngày kết thúc:"}></Label>
                                <Label className={'font-bold'} name={moment(itemSelect.EndingDate).format('DD-MM-YYYY HH:mm:ss')}></Label>
                            </div>
                            <div className="flex justify-between">
                                <Label name={"Người chủ trì:"}></Label>
                                <Label className={'font-bold'} name={itemSelect.HostCode}></Label>
                            </div>
                            <div className="flex justify-between">
                                <Label name={"Địa điểm cuộc họp:"}></Label>
                                <Label className={'font-bold'} name={itemSelect.NameLocation}></Label>
                            </div>

                        </div>
                    </div>

                </ModalImage> : null}
        </div >
    );
}
