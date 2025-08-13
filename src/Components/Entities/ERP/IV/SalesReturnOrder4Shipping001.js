import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/bs";
import * as IconsMd from "react-icons/md";
import moment from 'moment';
// import { Select } from 'antd';
import { debounce } from 'lodash';
import AccessData from '../../../../AccessData/AccessData';
import InputContainer from '../../../Container/InputContainer';
import { Tab, TabHeader, TabBody, TabFooter, TabDetail, TabSection2 } from '../../../Container/TabView';
import { Body, Cell, CellCheckBox, CellHighLight, Header, HeaderCell, HeaderRow, Row, Table } from '../../../Common/Table';
import {  Label, Loading, Notic, TextArea } from '../../../Common';
import SalesReturnOrder4ShippingLine001 from '../../../EntityDetails/ERP/IV/SalesReturnOrder4Shipping001/SalesReturnOrder4ShippingLine001';
import Pagination from '../../../Views/Pagination/Pagination';
import TabContent from '../../../Views/TabContent/TabContent';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import Button from '../../../Views/Button/Button';

const columnNames = ['', 'Số', 'Loại Áp', 'Áp Chứng Từ Số','Mã Hồ Sơ Thầu', 'Mã KH (Mua)', 'Tên Khách Hàng Mua', 'Tổng Thanh Toán', 'Đã + Tiền Hàng TL','Tuyến BH','Ghi Chú','Mã KH (Trả Tiền)','Mã KH Nhận Hóa Đơn','Mã Kho','Chứng Từ Ngoại','Số Tham Chiếu','Nhân Viên Bán Hàng','Ngày Ghi Sổ','Ngày Chứng Từ','Mã Tiền Tệ','Tỷ Giá','Loại Hóa Đơn','Trung Tâm Phân Phối','Chi Nhánh','Trạng Thái','Login ID', 'Ngày lập'];

export default function SalesReturnOrder4Shipping001(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const ResponsibilityCenter = props.data.tb[0].ResponsibilityCenter;
    // const [Location] = useState(props.data.tb[0].LocationCode);
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    // const [Employee] = useState(props.data.tb[0].EmployeeNo);
    // const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);

    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(true);
    const [notic, setNotic] = useState(null);

    // filter states
    const [filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-MM-DD'),
        FFToDate: moment(new Date()).format('YYYY-MM-DD'),
        FFLogin: userID,
        FFRespon: ResponsibilityCenter.split("|"),
    });

    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});

    const ResetValueColumn = () => {//
        if (Tabview === "g") {
      setItemSelect([]);
    }
    }

    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT a.RowID,a.[No_] No, a.[Location Code] LocationCode, b.Description ApplyName, a.[Applies-to Doc_ Type] ApplytoDocType, a.[Applies-to Doc_ No_] ApplytoDocNo, a.[Sell-to Customer No_] SelltoCustomerNo, a.[Line % Discount] LineDiscount, a.[IC Status] ICStatus, a.[Area] Area, a.[Bill-to Customer No_] BilltoCustomerNo, a.[Invoice Customer Code] InvoiceCustomerCode, a.[External Document No_] ExternalDocumentNo, a.[Your Reference] YourReference, a.[Salesperson Code] SalespersonCode, a.[Posting Date] PostingDate, a.[Document Date] DocumentDate, a.[Job No_] JobNo, a.[Currency Code] CurrencyCode, a.[Currency Factor] CurrencyFactor, a.[Invoice Type] InvoiceType, a.[Responsibility Center] ResponsibilityCenter, a.[Source Code] SourceCode,e.[Name] FieldCustomerName, c.Description InvoiceTypeDesc, a.Status, d.Description StatusDesc, a.[Login ID] [LoginID], a.[System Date] [SystemDate]
                FROM [Sales Return Order Header] a
                LEFT JOIN [DataIntLookup] c ON a.[Invoice Type] = c.[Code] and c.[Type] =1 AND c.[YourReference] = 'sales'
                LEFT JOIN [DataIntLookup] d ON a.Status = d.[Code] and d.[Type] =0 AND d.[YourReference] = 'srohtt'
                LEFT JOIN [DataIntLookup] b ON a.[Applies-to Doc_ Type] = b.[Code] and b.[Type] =0 AND b.[YourReference] = 'SROH'
                LEFT JOIN [Customer] e ON a.[Sell-to Customer No_] = e.No_
                WHERE a.[Login ID] LIKE N'${filters.FFLogin}'
                AND a.[Status] = 4 ${AccessData.CheckRangeArr(" AND ", "a.[Responsibility Center]", filters.FFRespon, 0)}
                ORDER BY a.[Posting Date];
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
                setItemSelect({});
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

    // const handleChangeFilter = (e) => {
    //     const { name, value } = e.target;
    //     setFilters(pre => ({
    //         ...pre,
    //         [name]: value,
    //     }))
    // }

    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
        setTabview("g"); 
        ResetValueColumn();
        setItemSelect([]);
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
            <div className="w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
            <div className="w-full h-7 flex">
                <HeaderPage type={0} scrname={scrname} handler={props.handler} />
            </div>
            </div>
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
                        
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin đơn hàng bán trả lại"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <Icons.BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}

                        {/* <UploadFileTest idsql={idsql} pwsql={pwsql} path={URLUploadFile} /> */}

                        {/* <div className="flex ml-auto">
                            <TextSearch1 value={textSearch} onChange={searchListDef} />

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
                                        <Label name='Tài Khoản' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input id='FFLogin' name='FFLogin' value={filters.FFLogin} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='TTPP' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Select
                                                className="w-full flex-wrap text-[13px]"
                                                name="FFRespon"
                                                defaultValue={filters.FFRespon}
                                                allowClear
                                                showSearch
                                                mode="multiple"
                                                onChange={(value) => {
                                                    setFilters(pre => ({
                                                        ...pre,
                                                        FFRespon: value
                                                    }))
                                                }}
                                                options={convertToOptionList(ResponsibilityCenter)}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>
                            </Filter>
                        </div> */}
                    </TabHeader>
                    <TabBody>
                        <Table>
                            <Header>
                                <HeaderRow>
                                    {columnNames.map((item, index) => {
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
                                        case 3: cs = "rowStt3"; break;
                                        case 4: cs = "rowStt4"; break;
                                        case 5: cs = "rowStt5"; break;
                                        case 6: cs = "rowStt6"; break;
                                        case 7: cs = "rowStt7"; break;
                                        case 8: cs = "rowStt8"; break;
                                        case 9: cs = "rowStt9"; break;
                                        default: cs = "";
                                    }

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
                                            <Cell>{index + 1}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.No, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.ApplyName, "")}</Cell>
                                            <Cell nowrap>{AccessData.IsDBNULL(item.ApplytoDocNo, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.JobNo, "")}</Cell>
                                            <Cell nowrap>{AccessData.IsDBNULL(item.SelltoCustomerNo, "")}</Cell>
                                            
                                            <Cell>{AccessData.IsDBNULL(item.FieldCustomerName, "")}</Cell>
                                            <CellHighLight>{AccessData.FormatCurrency(item.LineDiscount, 0, ",")}</CellHighLight>
                                            <CellCheckBox value={item.ICStatus} />
                                            <Cell>{AccessData.IsDBNULL(item.Area, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.PostingDescription, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.BilltoCustomerNo, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.InvoiceCustomerCode, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.LocationCode, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.ExternalDocumentNo, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.YourReference, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.SalespersonCode, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(moment(item.PostingDate).format('DD/MM/yyyy'), "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(moment(item.DocumentDate).format('DD/MM/yyyy'), "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.CurrencyCode, "")}</Cell>
                                            <Cell className="text-right">{AccessData.FormatCurrency(item.CurrencyFactor, 2, ",")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.InvoiceTypeDesc, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.ResponsibilityCenter, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.SourceCode, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.StatusDesc, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.LoginID, "")}</Cell>
                                            <Cell nowrap>{AccessData.IsDBNULL(moment(item.SystemDate).format('DD/MM/yyyy hh:mm:ss A'), "")}</Cell>
                            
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
            {
                Tabview === "d" && itemSelect ? (
                        <Tab>
                            <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                                <div className="flex flex-wrap w-full items-center mb-1">
                                    <div className='flex w-full'>
                                        <div className='flex flex-wrap w-3/12'>
                                            <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-wrap w-full items-center mb-1">
                                    <TabContent type={0} title={"Chi tiết đơn hàng"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                        Content={
                                            <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                                <TabDetail>
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Số' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-bold text-[#fc0b03]' name={itemSelect.No} />
                                                        </div>
                                                    </InputContainer>
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Loại Áp' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.ApplyName} />
                                                        </div>
                                                    </InputContainer>
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Áp Chứng Từ Số' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.ApplytoDocNo} />
                                                        </div>
                                                    </InputContainer>

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Mã Hồ Sơ Thầu' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.JobNo} />
                                                        </div>
                                                    </InputContainer>
                                                    
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Mã KH (Mua)' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.SelltoCustomerNo} />
                                                        </div>
                                                    </InputContainer>

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Tên KH Mua' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <TextArea className='font-medium' readOnly={true} value={itemSelect.FieldCustomerName} name={itemSelect.FieldCustomerName} />
                                                        </div>
                                                    </InputContainer>
                                                    
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Tổng thanh toán' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-bold text-[#fc0b03] bg-yellow-400' name={itemSelect.LineDiscount} right />
                                                        </div>
                                                    </InputContainer>
                                                  
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Đã + Tiền Hàng TL' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.ICStatus} />
                                                        </div>
                                                    </InputContainer>

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Tuyến BH' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.Area} />
                                                        </div>
                                                    </InputContainer>

                         

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Ghi Chú' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.PostingDescription} />
                                                        </div>
                                                    </InputContainer>

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Mã KH (Trả Tiền)' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.BilltoCustomerNo} />
                                                        </div>
                                                    </InputContainer>

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Mã KH Nhận Hóa Đơn' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.InvoiceCustomerCode} />
                                                        </div>
                                                    </InputContainer>

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Mã Kho' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.LocationCode} />
                                                        </div>
                                                    </InputContainer>

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Chứng Từ Ngoại' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.ExternalDocumentNo} />
                                                        </div>
                                                    </InputContainer>

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Số Tham Chiếu' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.YourReference} />
                                                        </div>
                                                    </InputContainer>

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Phụ Trách Bán Hàng' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.SalespersonCode} />
                                                        </div>
                                                    </InputContainer>

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Ngày Ghi Số' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={moment(itemSelect.PostingDate).format("DD-MM-yyyy")} />
                                                        </div>
                                                    </InputContainer>
                                                    
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Ngày Chứng Từ' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={moment(itemSelect.DocumentDate).format("DD-MM-yyyy")} />
                                                        </div>
                                                    </InputContainer>                                                                                                  

                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Mã Tiền Tệ' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.CurrencyCode} />
                                                        </div>
                                                    </InputContainer>
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Tỷ Giá' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={AccessData.FormatCurrency(itemSelect.CurrencyFactor, 2, ",")} right />
                                                        </div>
                                                    </InputContainer>
                                                    
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Loại Hóa Đơn' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.InvoiceTypeDesc} />
                                                        </div>
                                                    </InputContainer>
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Trung Tâm Phân Phối' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.ResponsibilityCenter} />
                                                        </div>
                                                    </InputContainer>
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Chi Nhánh' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.SourceCode} />
                                                        </div>
                                                    </InputContainer>
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Trạng Thái' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.StatusDesc} />
                                                        </div>
                                                    </InputContainer>
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Login ID' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={itemSelect.LoginID} />
                                                        </div>
                                                    </InputContainer>
                                                    <InputContainer type='detail'>
                                                        <div className='w-2/5 pl-2'>
                                                            <Label name='Ngày lập' />
                                                        </div>
                                                        <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                            <Label className='font-medium' name={moment(itemSelect.SystemDate).format("DD-MM-yyyy HH:mm:ss A")} />
                                                        </div>
                                                    </InputContainer>
                                                </TabDetail>
                                            </div>
                                        }
                                    />
                                </div>
                                {/* Sales Order Line 001 Shop */}
                                <div className="flex flex-wrap w-full items-center mb-1">
                                    <TabContent type={0} title={"Chi tiết hàng hóa"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                        Content={
                                            <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                                <TabSection2>
                                                    <SalesReturnOrder4ShippingLine001 idsql={idsql}
                                                        pwsql={pwsql}
                                                        PageRecord={PageRecord}
                                                        MenuRoles={MenuRoles}
                                                        setLoading={setLoading}
                                                        docNo={itemSelect.No}
                                                        mainResponsibilityCenter={itemSelect.ResponsibilityCenter}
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
            {loading === true ? <Loading /> : null}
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
        </div >
    );
}
