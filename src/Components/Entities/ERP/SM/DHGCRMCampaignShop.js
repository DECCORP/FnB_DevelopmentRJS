import { useEffect, useState } from 'react';
// import * as Icons from "react-icons/bs";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
import SelectList from '../../../Common/SelectList';
import Loading from '../../../Common/Loading';
import Filter from '../../../Container/Filter';
// import * as IconsMd from "react-icons/md";
// import { Body, Cell, CellCheckBox, Header, HeaderCell, HeaderRow, Row, Table } from '../../../Common/Table';
import InputContainer from '../../../Container/InputContainer';
import Label from '../../../Common/Label';
import { strSQLFFStatusCode } from '../../../../SQLQueries/DHGCRMCampaignShopQueries';
// import TextSearch from '../../../Common/TextSearch';
import { Tab, TabHeader, TabBody, TabFooter, TabDetail, TabSection2 } from '../../../Container/TabView';
// import DHGDiscountNormShop from '../../../EntityDetails/DHGCRMCampaignShop/DHGDiscountNormShop';
// import TRDSalesLineDiscountShop from '../../../EntityDetails/DHGCRMCampaignShop/TRDSalesLineDiscountShop';
// import SalesItemDiscountShop from '../../../EntityDetails/DHGCRMCampaignShop/SalesItemDiscountShop';
import Pagination from '../../../Views/Pagination/Pagination';
import TabContent from '../../../Views/TabContent/TabContent';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { MdClose } from 'react-icons/md';
import { BsArrowClockwise, BsInfo } from 'react-icons/bs';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import CampaignDiscountNorm from '../../../EntityDetails/DHGCRMCampaignShop/CampaignDiscountNorm';
import TRDSalesLineDiscount from '../../../EntityDetails/DHGCRMCampaignShop/TRDSalesLineDiscount';
import { Checkbox } from '../../../Common';

const columnNames = ['Mã', 'Tên', 'Loại hình bán',
    //'Kênh bán', 
    'Hình thức KM', 'Loại KM', 'Loại tính', 'Tính DS có VAT', 'Ngày bắt đầu', 'Ngày kết thúc',
    //'Kèm hợp đồng', 'Mẫu KH', 'vùng', 
    'Trạng thái',
    //'Phân loại hàng hóa', 
    'Chi nhánh', 'TTPP', 'User cập nhật', 'Ngày cập nhật', 'Trạng thái']
export default function DHGCRMCampaignShop(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);

    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(true);
    const [FFStatusCode, setFFStatusCode] = useState(0);

    //default value state
    const [campaign, setCampaign] = useState({});
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});

    //relation state
    //const [SLDGifCode, setSLDGifCode] = useState(""); // Relationship TRDSalesLineDiscountShop and SalesItemDiscountShop

    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }

    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT a.RowID, a.[No_] No, a.Description, a.[Sales Type] SalesType, c.Description SalesTypeDesc, a.Channel, d.Description ChannelDesc, a.[Club No_] ClubNo, e.Description ClubNoDesc, a.Type, f.Description TypeDesc, a.[Campaign Type] CampaignType, g.Description CampaignTypeDesc, a.[Starting Date] StartingDate, a.[Ending Date] EndingDate, a.isContract, a.[Customer Template Code] CustomerTemplateCode, a.Area, a.[Status Code] StatusCode, b.Description StatusCodeDesc, a.[Item Category Code] ItemCategoryCode, a.[Source Code] SourceCode, a.[Responsibility Center] ResponsibilityCenter, a.[Last Date Modified] LastDateModified, a.Block, h.Description BlockDesc
            FROM [Campaign] a
            LEFT JOIN [DataIntLookup] b ON a.[Status Code] = b.[Code] and b.[Type] =52 AND b.[YourReference] = 'campaignStatus'
            LEFT JOIN [DataIntLookup] c ON a.[Sales Type] = c.[Code] and c.[Type] =53 AND c.[YourReference] = 'salesType'
            LEFT JOIN [DataIntLookup] d ON a.Channel = d.[Code] and d.[Type] =54 AND d.[YourReference] = 'Channel'
            LEFT JOIN [DataIntLookup] e ON a.[Club No_] = e.[Code] and e.[Type] =55 AND e.[YourReference] = 'clubNo'
            LEFT JOIN [DataIntLookup] f ON a.Type = f.[Code] and f.[Type] =56 AND f.[YourReference] = 'promotionType'
            LEFT JOIN [DataIntLookup] g ON a.[Campaign Type] = g.[Code] and g.[Type] =57 AND g.[YourReference] = 'campaignType'
            LEFT JOIN [DataIntLookup] h ON a.Block = h.[Code] and h.[Type] =58 AND h.[YourReference] = 'campaignBlock'
            WHERE a.[Status Code]=${AccessData.IsDBNULL(FFStatusCode, 0)}
            ORDER BY a.[No_];`;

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
        else if (Tabview === "d") {

        }
    }

    const OpenDetail = async () => {
        if (itemSelect) {
            setCampaign(itemSelect);
            setTabview("d");
        }
    }

    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    useEffect(() => {
        (async () => {
            await GetListDef(1);
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);


    return (
        <div className="flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1">
            <div className="w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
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
                            <BsArrowClockwise size={18} color="#fff" />
                        </div>
                        {parseInt(itemSelect.RowID) > 0 &&
                            (parseInt(MenuRoles.All) === 1 ||
                                parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin chương trình khuyến mãi"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}
                        <div className="flex ml-auto">
                                      <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                        setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <TextSearch1 value={textSearch} onChange={searchListDef} /> */}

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
                                        <Label name="Lọc theo Trạng thái:" right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <SelectList
                                                defaultValue={FFStatusCode}
                                                onChange={setFFStatusCode}
                                                loading={setLoading}
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                strSQL={strSQLFFStatusCode}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>
                            </Filter>
                        </div>
                    </TabHeader>
                    <TabBody>
                        <TableAutomatic
                            List={listDef}
                            ListFilter={listDefFilter}
                            ClickRow={ClickRow}
                            RowSelect={itemSelect}
                            ColumnKey={"RowID"}
                            SumColumn={false}
                            indexCol={false}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: columnNames,
                                Column: ['No', 'Description', 'SalesTypeDesc', 'ClubNoDesc', 'TypeDesc', 'CampaignTypeDesc', 'CheckVAT', 'StartingDate', 'EndingDate', 'SourceCode', 'ResponsibilityCenter', 'StatusCodeDesc', 'LastUserModified', 'LastDateModified', 'BlockDesc'],
                                ColumnType: ['', '', '', '', '', '', 'checkbox|1', 'd', 'd', '', '', '', '', 'd', ''],
                                ColumnClass: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnFormat: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ReturnSumColumn: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Block', 'Block', 'Block', 'Block'],
                                Logic: ['=', '=', '=', '='],
                                ValueLogic: [2, 100, 404, 104],
                                Style: ['trSt2', 'trSt100', 'trDeleted', 'trDeleted']
                            }}
                        />
                    </TabBody>
                    <TabFooter>
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </TabFooter>
                </Tab>
            ) : null}
            {Tabview === "d" &&
                (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                    <Tab>
                        <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                            <div className="flex flex-wrap w-full items-center mb-1">
                                <TabHeader>
                                    <div className="flex">
                                        <div
                                            className="divbutonH bg-[#fc0b03] hover:bg-[#c20600]"
                                            title="Đóng tab"
                                            onClick={() => {
                                                setTabview("g");
                                                ResetValueColumn();
                                            }}
                                        >
                                            <MdClose size={18} color="#fff" />
                                        </div>
                                    </div>
                                </TabHeader>
                            </div>
                            <div className="flex flex-wrap w-full items-center mb-1">
                                 <TabContent type={0} title={"#" + itemSelect.No + " " + itemSelect.Description} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <TabDetail>
                                            {/* <InputContainer type='detail1'>
                                                    <div className='divtitle3'>
                                                        <Label name='Mã' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className=' text-[#fc0b03]' name={itemSelect.No} />
                                                    </div>
                                                </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Tên CTKM' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <TextArea name={itemSelect.Description} value={itemSelect.Description} readOnly />
                                                </div>
                                            </InputContainer> */}
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Loại hình bán' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.SalesTypeDesc} />
                                                </div>
                                            </InputContainer>
                                            {/* <InputContainer type='detail1'>
                                                    <div className='divtitle3'>
                                                        <Label name='Kênh bán' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className='' name={itemSelect.ChannelDesc} />
                                                    </div>
                                                </InputContainer> */}
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Hình thức KM' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.ClubNoDesc} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Loại tính' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.CampaignTypeDesc} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Loại KM' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.TypeDesc} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Tính doanh số sau VAT' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Checkbox className='' value={itemSelect.CheckVAT} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Ngày bắt đầu' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={moment(itemSelect.StartingDate).format('DD/MM/yyyy')} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Ngày kết thúc' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={moment(itemSelect.EndingDate).format('DD/MM/yyyy')} />
                                                </div>
                                            </InputContainer>
                                            {/* <InputContainer type='detail'>
                                                    <div className='divtitle3'>
                                                        <Label name='Kèm Hợp Đồng' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className='' name={itemSelect.isContract === 0 ? 'Không' : 'Có'} />
                                                    </div>
                                                </InputContainer>
                                                <InputContainer type='detail'>
                                                    <div className='divtitle3'>
                                                        <Label name='Mẫu KH' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className='' name={itemSelect.CustomerTemplateCode} />
                                                    </div>
                                                </InputContainer>
                                                <InputContainer type='detail'>
                                                    <div className='divtitle3'>
                                                        <Label name='Vùng' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className='' name={itemSelect.Area} />
                                                    </div>
                                                </InputContainer> */}
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Trạng thái' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.StatusCodeDesc} />
                                                </div>
                                            </InputContainer>
                                            {/* <InputContainer type='detail'>
                                                    <div className='divtitle3'>
                                                        <Label name='Phân Loại Hàng Hóa' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className='' name={itemSelect.ItemCategoryCode} />
                                                    </div>
                                                </InputContainer> */}
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Chi nhánh' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.SourceCode} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='TTPP' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.ResponsibilityCenter} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='User cập nhật' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.LastUserModified} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Ngày cập nhật' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={moment(itemSelect.LastDateModified).format('DD/MM/yyyy')} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Trạng Thái' />
                                                </div>
                                                <div className='w-2/3 px-0 max-[450px]:w-full border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`${itemSelect.Block === 2 ? "BoxSt100" : (itemSelect.Block === 3 ? "BoxSt2" : (itemSelect.Block === 104 ? "trDeleted" : ""))}`} name={itemSelect.BlockDesc} />
                                                </div>
                                            </InputContainer>
                                        </TabDetail>
                                    </div>
                                }
                            />
                            </div>
                            <div className="flex flex-wrap w-full items-center mb-1">
                                {/* Discount Norm */}
                                <TabContent type={0} title={"Chiết khấu bậc thang"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <TabSection2>
                                                <CampaignDiscountNorm idsql={idsql}
                                                pwsql={pwsql}
                                                userID={userID}
                                                PageRecord={PageRecord}
                                                MenuRoles={MenuRoles}
                                                setLoading={setLoading}
                                                parentRow={itemSelect}
                                                docNo={itemSelect.No}
                                                block={itemSelect.Block}
                                            />
                                            </TabSection2>
                                        </div>
                                    }
                                />
                            </div>
                            <div className="flex flex-wrap w-full items-center mb-1">
                                {/* TRD Sales Line Discount Shop */}
                                <TabContent type={0} title={"Danh sách hàng bán khuyến mãi"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <TabSection2>
                                                <TRDSalesLineDiscount idsql={idsql}
                                                pwsql={pwsql}
                                                PageRecord={PageRecord}
                                                MenuRoles={MenuRoles}
                                                setLoading={setLoading}
                                                docNo={itemSelect.No}
                                                parentRow={itemSelect}
                                                //setSLDGifCode={setSLDGifCode}
                                                block={itemSelect.Block}
                                            />
                                            </TabSection2>
                                        </div>
                                    }
                                />
                            </div>
                            
                                {/* Sales Item Discount Shop */}
                            {/* <div className="flex flex-wrap w-full items-center mb-1">
                                <TabContent type={0} title={"Danh sách hàng chiết khấu"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <TabSection2>
                                                <SalesItemDiscountShop
                                                    idsql={idsql}
                                                    pwsql={pwsql}
                                                    PageRecord={PageRecord}
                                                    MenuRoles={MenuRoles}
                                                    setLoading={setLoading}
                                                    docNo={SLDGifCode}
                                                />
                                            </TabSection2>
                                        </div>
                                    }
                                />
                            </div> */}
                        </div>
                    </Tab>
            ) : null}
            {loading === true ? <Loading /> : null}
        </div>
    );
}
