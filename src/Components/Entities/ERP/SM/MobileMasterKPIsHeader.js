import { useEffect, useState } from 'react';
import AccessData from '../../../../AccessData/AccessData';
import Loading from '../../../Common/Loading';
import { debounce } from 'lodash';
import Notic from "../../../Common/Notic";
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import { BsArrowClockwise, BsInfo } from 'react-icons/bs';
import TabContent from '../../../Views/TabContent/TabContent';
import { Tab2, TabHeader2 } from '../../../Container/TabView';
import Button from "../../../Views/Button/Button";
import RowInput from '../../../Views/RowInput/RowInput';
import moment from 'moment';
import MobileMasterKPIsLine from '../../../EntityDetails/ERP/SM/MobileMasterKPIsLine/MobileMasterKPIsLine';
import MMKPIsHeaderDelete from '../../../Features/ERP/SM/MobileMasterKPIsHeader/MMKPIsHeaderDelete';
import MMKPIsHeaderAdd from '../../../Features/ERP/SM/MobileMasterKPIsHeader/MMKPIsHeaderAdd';
import MMKPIsHeaderUpdate from '../../../Features/ERP/SM/MobileMasterKPIsHeader/MMKPIsHeaderUpdate';
import { Filter } from '../../../Container';
import MMKSubmit from '../../../Features/ERP/SM/MobileMasterKPIsHeader/MMKSubmit';
import MMKReOpen from '../../../Features/ERP/SM/MobileMasterKPIsHeader/MMKReOpen';

export default function MobileMasterKPIsHeader(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    const [srcOrder] = useState(props.data.tb[0].SourceCode);
    //const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);

    const [Tabview, setTabview] = useState('g');
    // const [showModal, setShowModal] = useState(false);
    // const [typeModal, setTypeModal] = useState('');
    // const [typeWModal, setTypeWModal] = useState('');
    // const [titleModal, setTitleModal] = useState('');
    // const [contentModal, setContentModal] = useState('');
    // const [SOLColumn, setSOLColumn] = useState([])


    // const [InsertTable, setInsertTable] = useState([]);
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);



    const ResetValueColumn = () => {

        //setTBSetting(initSetting)
        setItemSelect([]);
    }
    const GetListDef = async (p) => {
        setLoading(true);
        let strSQL = `SELECT a.[RowID] RowID
                            ,a.[No_] No
                            ,a.[Version] Version
                            ,a.[Posting Date] PostingDate
                            ,a.[Description] Description
                            ,a.[From Date] FromDate
                            ,a.[To Date] ToDate
                            ,a.[Month] Month
                            ,a.[Year] Year
                            ,a.[Source Code] SourceCode
                            ,a.[Responsibility Center] ResponsibilityCenter
                            ,a.[Salesperson Code] SalespersonCode
                            ,a.[Blocked] Blocked
                            ,a.[Status] Status
                            ,a.[UserID] UserID
                            ,a.[Last Date Modified] LastDateModified
                            ,a.[Last User Modified] LastUserModified
                            ,e.[Description] StatusName
                        FROM [${tb}] a 
                        LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] AND e.[type] = 0 and e.[YourReference] = 'dmskpis'
                        WHERE 1=1
                        ${AccessData.IsDBNULL(filters.FFYear,0)>0? ` AND a.[Year]=${filters.FFYear}`:""}
                        ${AccessData.IsDBNULL(filters.FFMonth,0)>0? ` AND a.[Month]=${filters.FFMonth}`:""}
                        ${filters.FFSourceCode.toString().length > 0 ? AccessData.CheckRangeLike(" AND ", "a.[Source Code]", filters.FFSourceCode.toString(), 0) : ""}
                        ${filters.FFRespon.toString().length > 0 ? AccessData.CheckRangeLike(" AND ", "a.[Responsibility Center]", filters.FFRespon.toString(), 0) : ""}
                    ORDER BY a.[Year] DESC,a.[Month] DESC,a.[No_] DESC;`;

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
        let strSQL = `SELECT a.[RowID] RowID
                    ,a.[No_] No
                    ,a.[Version] Version
                    ,a.[Posting Date] PostingDate
                    ,a.[Description] Description
                    ,a.[From Date] FromDate
                    ,a.[To Date] ToDate
                    ,a.[Month] Month
                    ,a.[Year] Year
                    ,a.[Source Code] SourceCode
                    ,a.[Responsibility Center] ResponsibilityCenter
                    ,a.[Salesperson Code] SalespersonCode
                    ,a.[Blocked] Blocked
                    ,a.[Status] Status
                    ,a.[UserID] UserID
                    ,a.[Last Date Modified] LastDateModified
                    ,a.[Last User Modified] LastUserModified
                    ,e.[Description] StatusName
                FROM [${tb}] a 
                LEFT JOIN [DataIntLookup] e ON a.[Status] = e.[Code] AND e.[type] = 0 and e.[YourReference] = 'dmskpis'
            WHERE a.[No_] = N'${docno}';`;

        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list.length > 0) {
                let item = list[0];
                setItemSelect(item);
                setTabview('d');
            }
        }
        setLoading(false);
    }
    const tb = "Mobile Master KPIs Header";
    const RollBackMainPage = async () => {
        setTabview("g");
        ResetValueColumn();
    }
     const OpenDetail = async () => {
        if (itemSelect) {
            // setItem(itemSelect);
            setTabview("d");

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

    }
    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    }
    const [filters, setFilters] = useState({
        FFYear: parseInt(moment(new Date()).format('yyyy')),
        FFMonth: parseInt(moment(new Date()).format('MM')),
        FFSourceCode: srcOrder,
        FFRespon: resOrder
    });
    const HandlerRowInputChange = (value, type, item) => {
        if (parseInt(type) === 501) {
            setFilters(pre => ({
                ...pre,
                FFYear: AccessData.IsDBNULL(parseInt(value),0)
            }));
        } else if (parseInt(type) === 502) {
            setFilters(pre => ({
                ...pre,
                FFMonth: AccessData.IsDBNULL(parseInt(value),0)
            }));
        } else if (parseInt(type) === 503) {
            setFilters(pre => ({
                ...pre,
                FFSourceCode: value
            }));
        } else if (parseInt(type) === 504) {
            setFilters(pre => ({
                ...pre,
                FFRespon: value
            }));
        }
    }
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
            if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) {
                OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0);
            }
            h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListRespon(l);
            }
        })();
        window.addEventListener('keydown', e => {

        });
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
                            <MMKPIsHeaderAdd
                                GetListDef={GetListDef}
                                ReloadDataSelected={ReloadDataSelected}
                                listDef={listDef}
                                PageF={PageF}
                            />
                        ) : (null)}

                        {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <div  className="divbutonH bg-[#0F3ED5]" title="Xem thông tin" onClick={() => {OpenDetail();}} >
                                <BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}

                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
                            <Filter handleFilter={handleFilter}>         
                                <RowInput valueinput={filters.FFMonth} List={AccessData.ListMonth} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 502, kind: "select", mode: "",
                                    title: "Tháng", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} /> 
                                <RowInput valueinput={filters.FFYear} List={AccessData.ListYear} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 501, kind: "select", mode: "",
                                    title: "Năm", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} />                                                      
                                <RowInput valueinput={filters.FFSourceCode} List={ListSourceCode} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 503, kind: "select", mode: "multiple",
                                    title: "Chi nhánh", bgstyle1: "flex items-center min-w-80 mb-4", bgstyle2: "w-1/3 pl-1", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                                }} HandlerChange={HandlerRowInputChange} />
                                <RowInput valueinput={filters.FFRespon} List={ListRespon} type={0} params={{
                                    readOnly: false, showSearch: true, allowClear: true, type: 504, kind: "select", mode: "multiple",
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
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Số','Năm','Tháng','Từ ngày','Đến ngày','Ghi chú','TTPP','Chi nhánh','Khóa','Trạng thái','Người tạo','Ngày tạo','Người cập nhật','Ngày cập nhật'],
                                Column: ['No', 'Year', 'Month','FromDate', 'ToDate', 'Description','ResponsibilityCenter', 'SourceCode', 'Blocked','StatusName', 'UserID', 'PostingDate', 'LastUserModified', 'LastDateModified'],
                                ColumnType: ['', '', '','d', 'd', '','', '', 'checkbox|1','', '', 'd', '', 'dt'],
                                ColumnClass: ['', '', '','', '', '','', '', '','', '', '', '', ''],
                                ColumnFormat: ['', '', '','', '', '','', '', '','', '', '', '', ''],
                                ReturnSumColumn: ['', '', '','', '', '','', '', '','', '', '', '', ''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status', 'Status','Blocked'],
                                Logic: ['=','=','=','=', '=', '='],
                                ValueLogic: [2, 3, 4, 5, 104, 1],
                                Style: ['trSt2','trSt3','trSt4','trSt100', 'trDeleted', 'trDeleted']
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
                                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && parseInt(itemSelect.Blocked) === 0 ? (
                                    <MMKPIsHeaderUpdate
                                        itemSelect={itemSelect}
                                        GetListDef={GetListDef}
                                        ReloadDataSelected={ReloadDataSelected}
                                        listDef={listDef}
                                        PageF={PageF}
                                    />
                                ) : (null)}
                                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && parseInt(itemSelect.Blocked) ===0 ? (
                                    <MMKPIsHeaderDelete
                                        itemSelect={itemSelect}
                                        GetListDef={GetListDef}
                                        ReloadDataSelected={RollBackMainPage}
                                        PageF={PageF}
                                    />
                                ) : (null)}
                            </div>
                            <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                {itemSelect && itemSelect.Status <2 && itemSelect.Blocked === 0  ?
                                    <MMKSubmit
                                        itemSelect={itemSelect}
                                        ReloadDataSelected={ReloadDataSelected}
                                        GetListDef={GetListDef}
                                        PageF={PageF} />
                                    : <></>}
                                {itemSelect && itemSelect.Status === 2 && itemSelect.Blocked === 0  ?
                                    <MMKReOpen
                                        itemSelect={itemSelect}
                                        ReloadDataSelected={ReloadDataSelected}
                                        GetListDef={GetListDef}
                                        PageF={PageF} />
                                    : <></>}
                            </div>
                        </div>
                    </TabHeader2>
                    {itemSelect ?
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={`#${itemSelect.No}`} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-1 border border-t-0 border-blue-200">
                                        <RowInput valueinput={itemSelect.Year} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 10, kind: 'lable', id: 'RowI10', mode: '', title: 'Năm', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={itemSelect.Month} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 9, kind: 'lable', id: 'RowI9', mode: '', title: 'Tháng', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={moment(itemSelect.FromDate).format("DD/MM/yyyy")} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 7, kind: 'lable', id: 'RowI7', mode: '', title: 'Từ ngày', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={moment(itemSelect.ToDate).format("DD/MM/yyyy")} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 8, kind: 'lable', id: 'RowI8', mode: '', title: 'Đến ngày', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={itemSelect.Description} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 6, kind: 'textarea', id: 'RowI6', mode: '', title: 'Ghi chú', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={itemSelect.ResponsibilityCenter} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 12, kind: 'lable', id: 'RowI12', mode: '', title: 'TTPP', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={itemSelect.SourceCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 11, kind: 'lable', id: 'RowI11', mode: '', title: 'Chi nhánh', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={itemSelect.Blocked} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 14, kind:`${itemSelect.Blocked===1?'checkbox':'nocheckboxed'}`, id: 'RowI14', mode: '', title: 'Khóa', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: 'border-[#d6d6d6] border-b', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 2, kind: 'lable', id: 'RowI33', mode: '', 
                                            title: 'Trạng thái', bgstyle1: "div3 ", bgstyle2: "divtitle3", titlestyle: "", bgstyle3: "divinputstyle3 ", borderfull: '', 
                                                inputstyle: `text-[13px] mb-1 md:mb-0 font-medium block pt-2 px-1 w-auto rounded-sm border-[#d6d6d6] border-b ${parseInt(itemSelect.Status) === 404 ? "BoxSt404" :
                                                (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ? "BoxSt2" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))}`}} />
                                        <RowInput valueinput={itemSelect.UserID} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', title: 'Người tạo', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={moment(itemSelect.PostingDate).format("DD/MM/yyyy")} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 5, kind: 'lable', id: 'RowI5', mode: '', title: 'Ngày tạo', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={itemSelect.LastUserModified} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 18, kind: 'lable', id: 'RowI18', mode: '', title: 'Người cập nhật', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                        <RowInput valueinput={moment(itemSelect.LastDateModified).format("DD/MM/yyyy HH:mm:ss")} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 17, kind: 'lable', id: 'RowI17', mode: '', title: 'Ngày cập nhật', bgstyle1: 'div3', bgstyle2: 'divtitle3', titlestyle: '', bgstyle3: 'divinputstyle3', borderfull: '', inputstyle: 'inputstyle1' }} />
                                     </div>
                                }
                            />
                        </div>
                        : <></>}
                    {itemSelect ?
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"Chi tiết"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <MobileMasterKPIsLine
                                            PageRecord={PageRecord}
                                            parentRow={itemSelect}
                                            docNo={itemSelect.No}
                                            readOnly={itemSelect.Status > 1 || itemSelect.Blocked!==0?true:false}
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

