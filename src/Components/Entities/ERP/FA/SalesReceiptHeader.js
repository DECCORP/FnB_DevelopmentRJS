import { useEffect, useState } from 'react';
import {BsArrowClockwise,BsInfo} from "react-icons/bs";
import {MdOutlineCheckBoxOutlineBlank} from "react-icons/md";
import {IoMdCheckbox} from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import Loading from '../../../Common/Loading';
import { debounce } from 'lodash';
import { Filter } from '../../../Container';
import { Tab2, TabHeader2, TabDetail, Tab } from '../../../Container/TabView';//, TabSection
import TabContent from '../../../Views/TabContent/TabContent';
import InputContainer from '../../../Container/InputContainer';
import { Label, Input } from '../../../Common';//, SelectList, TextArea
import { SalesReceiptHeaderAddNewRow, SalesReceiptHeaderUpdateRow, SalesReceiptHeaderDeleteRow } from '../../../Features/ERP/FA/SalesReceiptHeader';
import { strMasterTable1 } from '../../../../SQLQueries/ERP/FA/SalesReceiptHeaderQueries';
import SalesReceiptLine from '../../../EntityDetails/ERP/FA/SalesReceiptHeader/SalesReceiptLine';
import { getEndOfMonth } from '../../../Helpers/filterHelpers';
// import Notic from "../../../Common/Notic";
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { useAppContext } from '../../../../Context/AppProvider';
import Button from '../../../Views/Button/Button';
// import { getLineHeight } from 'antd/es/theme/internal';
import isValueExistsInTablesMultiColumn from '../../../../SQLQueries/ERP/Common/isValueExistsInTablesMultiColumn';
//import SuggestedProductionPlanLine from './SuggestedProductionPlanLine';
import DocumentDimensionSalesReceipt from '../../../EntityDetails/ERP/FA/DocumentDimensionSalesReceipt/DocumentDimensionSalesReceipt';
import Pagination from '../../../Views/Pagination/Pagination';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';
export default function SalesReceiptHeader(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    // const [notic, setNotic] = useState(null);
    //const {setNotic } = useAppContext();
    const { setNotic } = useAppContext();
    const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    const [srcOrder] = useState(props.data.tb[0].SourceCode);
    //const [master, setMaster] = useState('');
    //const [MasterTable1] = useState(props.data.tb[0].MasterTable1);
    //console.log('NCHECK', props.data.tb[0])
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
    const handleChangeFilter = (e) => {
        const { name, value } = e.target;
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }

    const [filters, setFilters] = useState({
            FFFromDate: moment(new Date()).format('YYYY-MM-DD'),
        FFToDate: getEndOfMonth(),
        FFUser: userID,
        FFSourceCode: srcOrder,
        FFRespon: resOrder
    });
    // useEffect(() => {
    //     fetchData();
    // }, []);
    // const fetchData = async () => {
    //     try {
    //         const h = await AccessData.GetDataTable(idsql, pwsql, strMasterTable1(userID));
    //         setMaster(h.value[0][0].MasterTable1);

    //     } catch (err) {
    //         console.error(err);
    //     } finally {
    //     }
    // };
    //console.log(master)
    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);
    const [itemSelectLine, setItemSelectLine] = useState([]);

    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        const result = await AccessData.GetDataTable(idsql, pwsql, strMasterTable1(userID));
        let masterTb1 = result.value[0][0].MasterTable1;
        let strSQL = `select *
        From [ViewSalesReceiptHeader]
        where [PostingDate] >= '${filters.FFFromDate} 0:0:0' AND '${filters.FFToDate}' 23:59:59  >= [PostingDate]
        ${filters.FFUser!==""?"and [LoginID] LIKE N'"+filters.FFUser+"'":""}
        ${filters.FFSourceCode!==""?(AccessData.CheckRangeLike(" AND ", "[SourceCode]", filters.FFSourceCode, 0)):""}
        ${filters.FFRespon!==""?(AccessData.CheckRangeLike(" AND ", "[ResponsibilityCenter]", filters.FFRespon, 0)):""}
        and 4 > [DocumentType]
        ${masterTb1!==""?(AccessData.CheckRangeLike(" AND ", "[AccountNo]", masterTb1, 0)):""}
        ${ffDeleted===1?" AND [Status]=104 ":"  AND [Status]!=104 "}
        ORDER by [RowID] desc`;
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
            //         const result = await isWithValuesColumns({
            //             id: idsql,
            //             pw: pwsql,
            //             tables1:'Purchase Invoice Line',
            //             tables2:'Purchase Return Order Line'
            //         });
            // let str=`insert into [Purchase Return Order Line] values (${result}) select ${result} from [Purchase Invoice Line]`
            // console.log('result', str)
        }
    }
    
    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect([]);
        let strSQL = `select * From [ViewSalesReceiptHeader] a WHERE a.[No] =N'${docno}';`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let item = list[0];
                setItemSelect(item);
            }
        }
        setLoading(false);
    }
    const OpenDetailACreate = async (docno) => {
        await ReloadDataSelected(docno);
        setTabview("d");
    }
    const Approve = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let code = "";
        let ms = "";
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        const result = await isValueExistsInTablesMultiColumn({
            id: idsql,
            pw: pwsql,
            tables: ["Sales Receipt Line"],
            column: ["Document No_"],
            value: [itemSelect.No],
        });
        if (!itemSelect || rid < 1 || n === "") {

            check = 1;
            error += 'Bạn chưa chọn dữ liệu duyệt.\r\n';
        }
        if (itemSelect.Status > 1) {
            check = 1;
            error += 'Trạng thái dữ liệu không thể duyệt.\r\n';
        }
        if (result === 'FALSE') {
            check = 1;
            error += 'Chi tiết phiếu thu chưa có dữ liệu nên không thể duyệt.\r\n';
        }
             
        if (check > 0) {
            setNotic({
                result: "error",
                message: error,
            });
            // OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let h = await AccessData.APIReleaseSalesReceipt(idsql, pwsql, itemSelect.No, userID.toUpperCase());
            if (h) {
                code = h.code[0];
                ms = h.message[0];
            }
            if (code === 100 || code === 200) {
                setNotic({
                    result: "success",
                    message: ms,
                });
                await GetListDef(PageF);
                setItemSelect((pre) => {
                    return {
                        ...pre,
                        Status: 2,
                        eStatus: 'Duyệt'

                    };
                });
            }else{
                ms = "("+code +") " + ms;                
                setNotic({
                    result: "error",
                    message: ms,
                });
            }
            // if (pC.value[0].toString() === "success") {
            //     //ResetValueColumn();
            //     setNotic({
            //         result: "success",
            //         message: "Bạn đã duyệt " + n + " thành công!!!",
            //     });
            //     // OpenNotic(0, "Success", "Bạn đã duyệt " + n + " thành công!!!", 's', null);
            //     await GetListDef(PageF);
            //     setItemSelect((pre) => {
            //         return {
            //             ...pre,
            //             Status: 2,
            //             eStatus: 'Duyệt'

            //         };
            //     });
            //     //return { status: "success" };
            //     //await ReloadDataSelected(n);
            // } else {
            //     console.log(pC.value[0].toString());
            //     setNotic({
            //         result: "error",
            //         message: "Lỗi không thể duyệt??? \r\n" + pC.value[0].toString(),
            //     });
            //     // OpenNotic(0, "Error", "Lỗi không thể duyệt??? " + pC.value[0].toString(), 'e', null);
            // }
        }
        setLoading(false);
    }
    const SalesReceiptPost = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let code = "";
        let ms = "";
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);

        if (!itemSelect || rid < 1 || n === "") {

            check = 1;
            error += 'Bạn chưa chọn dữ liệu duyệt.\r\n';
        }
            
        if (check > 0) {
            setNotic({
                result: "error",
                message: error,
            });
            // OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let h = await AccessData.APISalesReceiptPost(idsql, pwsql, itemSelect.No, 'Sales Receipt Header', userID);
            if (h) {
                code = h.code[0];
                ms = h.message[0];
            }
            if (code === 100 || code === 200) {
                setNotic({
                    result: "success",
                    message: ms,
                });
                await GetListDef(PageF);
                setItemSelect([]);
                setTabview("g");
            }else{
                ms = "("+code +") " + ms;                
                setNotic({
                    result: "error",
                    message: ms,
                });
            }
        }
        setLoading(false);
    }

    const ReOpen = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (!itemSelect || rid < 1 || n === "") {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu mở lại???\r\n';
        }
        if (itemSelect.Status !== 2) {
            check = 1;
            error += 'Trạng thái dữ liệu không thể mở lại???\r\n';
        }
        if (check > 0) {
            setNotic({
                result: "error",
                message: error,
            });
        } else {
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Sales Receipt Header", "[Status]=1,[Login ID]=N'" + userID + "' ", " [RowID]=" + rid + " AND [No_]=N'" + n + "'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Sales Receipt Line", "[Status]=1", "[Document No_]=N'" + n + "'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Document Dimension", "[Status]=1", "[Document No_]=N'" + n + "'");

            let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
            if (pC.value[0].toString() === "success") {
                //ResetValueColumn();
                setNotic({
                    result: "success",
                    message: "Bạn đã mở lại " + n + " thành công!!!",
                });
                await GetListDef(PageF);
                setItemSelect((pre) => {
                    return {
                        ...pre,
                        Status: 1,
                        eStatus: 'Sửa đổi'

                    };
                });
                //CloseModal();
                //await ReloadDataSelected(n);
            } else {
                console.log(pC.value[0].toString());
                setNotic({
                    result: "error",
                    message: "Lỗi không thể mở lại??? ",
                });
            }
        }
        setLoading(false);
    }
    const [ffDeleted, setFFDeleted] = useState(0);
    const HandlerRowInputChange = (value, type, item) => {
        if (type === 503) {
            let t = parseInt(AccessData.IsDBNULL(value, 0));
            if (t === 1) {
                t = 0;
            } else if (t === 0) {
                t = 1;
            }
            setFFDeleted(t);
        }
    }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    const RollBackMainPage = async () =>{
        setTabview("g"); 
        ResetValueColumn();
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
        <div className='flex flex-wrap w-full h-full px-1 py-1 bg-transparent bg-cover'>
            <div className='flex w-full cursor-pointer h-7 hover:underline hover:underline-offset-1'>
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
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
                            <SalesReceiptHeaderAddNewRow
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                setItemSelect={setItemSelect}
                                OpenDetailACreate={OpenDetailACreate}
                            />
                        ) : (null)}
                        
                        {/* {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <RequirementTypeReadRow initRequirementType={itemSelect} idsql={idsql} pwsql={pwsql} />
                        ) : (null)} */}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin yêu cầu"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}
                        <div className='flex ml-auto'>
                        <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            {/* <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <IconsTi.TfiFilter size={16} color='#000' />
                            </div> */}
                            <Filter handleFilter={handleFilter}>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Từ ngày:' />
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto rounded-md">
                                            <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name='Đến ngày:'/>
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto rounded-md">
                                            <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name="Login ID:" />
                                    </div>
                                    <div className="w-2/3 border-[#d6d6d6] border rounded-md">
                                        <div className="relative mt-auto rounded-md">
                                            <Input id='FFUser' name='FFUser' value={filters.FFUser} onChange={handleChangeFilter} />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="w-1/3">
                                        <Label name="Đã xóa/hủy:" />
                                    </div>
                                    <div className="w-2/3 px-1">
                                        <div className="flex w-full px-1 py-1 border-[#d6d6d6] border rounded-md">
                                            {parseInt(ffDeleted) === 1 ? (
                                                <IoMdCheckbox size={22} color='#07008a' className="cursor-pointer" onClick={() => { HandlerRowInputChange(ffDeleted, 503, null); }} />
                                            ) : (
                                                <MdOutlineCheckBoxOutlineBlank size={22} color='#07008a' className="cursor-pointer" onClick={() => { HandlerRowInputChange(ffDeleted, 503, null); }} />
                                            )}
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
                            SumColumn={false}
                            indexCol={true}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Số','Ngân quỹ','TK Nợ','Tên TK Nợ','Nội dung','Ngày ghi sổ','Ngày chứng từ','Kế toán trưởng','Thủ quỹ','Số CT kèm theo','Mã nhân viên','Mã người nộp','Tên người nộp','Số chứng từ áp','Mã tiền tệ','Tỷ giá','Người lập','Trạng thái'],
                                Column: ['No','AccountNo','bName','HeaderGLAccount','PostingDescription','PostingDate','DocumentDate','cUser1','dUser2','YourReference','SalespersonCode','BilltoCustomerNo','BilltoName','AppliestoDocNo','CurrencyCode','CurrencyFactor','LoginID','eStatus'],
                                ColumnType: ['','','','','','d','d','','','','','','','','','n|2','',''],
                                ColumnClass: ['','','','','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt2','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100']
                            }}
                        /> 
                        
                    </div>
                    <div className="flex flex-wrap items-center w-screen">
                        <div className="flex flex-wrap w-screen items-center">
                            <div className='flex ml-auto'>
                                <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                            </div>
                        </div>
                    </div>
                </div>
            ) : (null)}
            {
                Tabview === "d" && itemSelect ? (
                    <Tab>
                        <Tab2>
                            <div className="flex flex-wrap items-center w-full mb-1">
                                <TabHeader2>
                                    <div className="flex w-full">

                                        <div className='flex flex-wrap w-3/12'>
                                            <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />

                                            <div className="flex w-5 max-[599px]:w-0"></div>
                                            {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                <SalesReceiptHeaderUpdateRow
                                                    idsql={idsql}
                                                    pwsql={pwsql}
                                                    itemSelect={itemSelect}
                                                    GetListDef={GetListDef}
                                                    ResetValueColumn={ResetValueColumn}
                                                    PageF={PageF}
                                                    ReloadDataSelected={ReloadDataSelected}
                                                />
                                            ) : (null)}
                                            {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                                                <SalesReceiptHeaderDeleteRow
                                                    itemSelect={itemSelect}
                                                    idsql={idsql}
                                                    userID={userID}
                                                    setNotic={setNotic}
                                                    pwsql={pwsql}
                                                    GetListDef={GetListDef}
                                                    ResetValueColumn={ResetValueColumn}
                                                    ReloadDataSelected={ReloadDataSelected}
                                                    PageF={PageF} />
                                            ) : (null)}
                                        </div>
                                        {itemSelect ? (
                                            <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                                {/* {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                                                <Button type={1} {...props} item={null} hide={false} title={"Hủy(LSX)"} showTitle={"Hủy theo lệnh sản xuất"} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "hover:bg-red-200", titlestyle: "text-red-500 font-medium" }} />
                                                                            ) : (<></>)} */}
                                                {/* {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) < 2 && parseInt(itemSelect.Transfered) === 0 && parseInt(itemSelect.Finished) === 0 && parseInt(itemSelect.Consumed) === 0 && parseInt(itemSelect.Blocked) === 0
                                                && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                <Button type={1} {...props} item={null} hide={false} title={"Chỉnh sửa"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "hover:bg-gray-300", titlestyle: "text-gray-600 font-medium" }} />
                                            ) : (<></>)} */}
                                                {/* {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                                                <Button type={1} {...props} item={null} hide={false} title={" Xóa "} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "hover:bg-red-200", titlestyle: "text-red-500 font-medium" }} />
                                                                            ) : (<></>)} */}
                                                {/* parseInt(itemSelect.Transfered) === 1  parseInt(itemSelect.Finished) === 1  parseInt(itemSelect.Consumed) === 1 parseInt(itemSelect.Blocked) === 1 */}


                                                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2
                                                    && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                    <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{ bgstyle1: "hover:bg-gray-300", titlestyle: "text-gray-600 font-medium" }} />
                                                ) : (<></>)}
                                                {/* {itemSelect && parseInt(itemSelect.Status) === 0  && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)  ? (
                                                                                <Button type={1} {...props} item={null} hide={false} title={"Mở(LSX)"} showTitle={"Mở lại theo lệnh sản xuất"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                                                            ) : (<></>)} */}
                                                {itemSelect && parseInt(itemSelect.Status) < 2
                                                    && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                    <Button type={1} {...props} item={null} hide={false} title={"Phê duyệt"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                                ) : (<></>)}

                                                {itemSelect && parseInt(itemSelect.Status) === 2
                                                    && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                                    <Button type={1} {...props} item={null} hide={false} title={"Ghi sổ"} HandleButtonClick={SalesReceiptPost} params={{ bgstyle1: "hover:bg-blue-200", titlestyle: "text-blue-800 font-medium" }} />
                                                ) : (<></>)}


                                            </div>
                                        ) : (<></>)}
                                    </div>
                                </TabHeader2>
                            </div>
                            <div className="flex flex-wrap items-center w-full mb-1">
                                <TabContent type={0} title={`#${itemSelect.No}`} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200 max-md:w-screen max-md:pr-0 max-md:py-2">
                                            <TabDetail>
                                                <InputContainer type='detail'>
                                                    <div className='w-2/5 pl-0'>
                                                        <Label name='Ngân quỹ' />
                                                    </div>
                                                    <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <textarea rows={1} spellCheck="false" className={`text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline00`}
                                                            type="textarea" value={itemSelect.AccountNo + " " + itemSelect.bName} />
                                                        {/* <TextArea className='text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full' readOnly={false} value={itemSelect.AccountNo +" "+itemSelect.bName} name={itemSelect.bName} /> */}
                                                    </div>
                                                </InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='TK nợ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.HeaderGLAccount} /></div></InputContainer>
                                                <InputContainer type='detail'>
                                                    <div className='w-2/5 pl-0'>
                                                        <Label name='Nội dung: ' />
                                                    </div>
                                                    <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <textarea rows={1} spellCheck="false" className={`text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline00`}
                                                            type="textarea" value={itemSelect.PostingDescription} />
                                                    </div>
                                                </InputContainer>
                                                {/* <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Số: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.No} /></div></InputContainer> */}
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Ngày ghi sổ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Ngày chứng từ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                                {/* <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='MS Ngân Quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.AccountNo} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Tên Ngân Quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold text-[#fc0b03]' name={itemSelect.bName} /></div></InputContainer> */}
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Kế toán trưởng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.User1} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Thủ quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.User2} /></div></InputContainer>
                                                {/* <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Số Chứng Từ Kèm Theo: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.YourReference} /></div></InputContainer> */}
                                                <InputContainer type='detail'>
                                                    <div className='w-2/5 pl-0'>
                                                        <Label name='Số CT kèm theo:' />
                                                    </div>
                                                    <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <textarea rows={1} spellCheck="false" className={`text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline00`}
                                                            type="textarea" value={itemSelect.YourReference} />
                                                    </div>
                                                </InputContainer>
                                                {/* <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Mã dự án: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.JobNo} /></div></InputContainer> */}
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Mã nhân viên: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.SalespersonCode} /></div></InputContainer>
                                                {/* <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='MS Người Nộp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BilltoCustomerNo} /></div></InputContainer> */}
                                                <InputContainer type='detail'>
                                                    <div className='w-2/5 pl-0'>
                                                        <Label name='Người nộp:' />
                                                    </div>
                                                    <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <textarea rows={1} spellCheck="false" className={`text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline01`}
                                                            type="textarea" value={itemSelect.BilltoCustomerNo + " " + itemSelect.BilltoName + " " + itemSelect.BilltoName} />
                                                    </div>
                                                </InputContainer>
                                                {/* <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Người nộp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BilltoCustomerNo +" "+itemSelect.BilltoName+" "+itemSelect.BilltoName} /></div></InputContainer> */}
                                                {/* <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Số Chứng Từ Áp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.AppliestoDocNo} /></div></InputContainer> */}
                                                <InputContainer type='detail'>
                                                    <div className='w-2/5 pl-0'>
                                                        <Label name='Số CT áp:' />
                                                    </div>
                                                    <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <textarea rows={1} spellCheck="false" className={`text-[13px] block mb-1 md:mb-0 pr-3 pl-1 min-h-6 content-end w-full`} id={`inline02`}
                                                            type="textarea" value={itemSelect.AppliestoDocNo} />
                                                    </div>
                                                </InputContainer>
                                                {/* <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Đ.chỉ người nộp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BilltoAddress} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Số CMND: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.CertificateNo} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Ngày Cấp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={moment(itemSelect.IssueDate).format('DD/MM/yyyy')} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Nơi Cấp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.PlaceofIssue} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='MST Cá nhân/tổ Chức: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.VATRegistrationNo} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='MS TK Ngân Hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankNo} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Số TK Ngân Hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankCode} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Tên TK Ngân hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankName} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Địa Chỉ Ngân Hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankAddress} /></div></InputContainer> */}
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Mã tiền tệ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.CurrencyCode} /></div></InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Tỷ giá: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-1 min-h-7 content-end' right name={AccessData.FormatCurrency(itemSelect.CurrencyFactor,2,",")} /></div></InputContainer>
                                                <InputContainer type='detail'>
                                                    <div className='w-2/5 pl-0'><Label name='Trạng thái: ' /></div>
                                                    <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className={`text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end
                                                        ${parseInt(itemSelect.Status) === 104 ? "BoxSt404" :
                                                                (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 ? "BoxSt2" : ((parseInt(itemSelect.Status) === 3 ? "BoxSt3" :
                                                                    ((parseInt(itemSelect.Status) === 4 ? "BoxSt4" : (parseInt(itemSelect.Status) === 104 || parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))))))}
                                                    `} name={itemSelect.eStatus} />
                                                    </div>
                                                </InputContainer>
                                                <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Người lập: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.LoginID} /></div></InputContainer>
                                                {/* <InputContainer type='detail'><div className='w-2/5 pl-0'><Label name='Tên Ngân Quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.bName} /></div></InputContainer> */}
                                            </TabDetail>
                                        </div>
                                    }
                                />
                            </div>
                            {/* Sales Receipt Line*/}
                            <div className="flex flex-wrap items-center w-full mb-1">
                                <TabContent type={0} title={"Chi tiết phiếu thu"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200 max-md:w-screen max-md:pr-0 max-md:py-2">
                                            <SalesReceiptLine
                                                PageRecord={PageRecord}
                                                MenuRoles={MenuRoles}
                                                parentRow={itemSelect}
                                                docNo={itemSelect.No}
                                                setParentRow={setItemSelect}
                                                setItemSelectLine={setItemSelectLine}
                                                itemSelectLine={itemSelectLine}
                                                ResetValueColumn={ResetValueColumn}
                                            />
                                        </div>
                                    }
                                />
                            </div>
                            <div className="flex flex-wrap items-center w-full mb-1">
                                <TabContent type={0} title={"Mã phân tích"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <DocumentDimensionSalesReceipt
                                                PageRecord={PageRecord}
                                                MenuRoles={MenuRoles}
                                                parentRow={itemSelect}
                                                docNo={itemSelect.No}
                                                lineNo={itemSelectLine.LineNo}
                                                amount={itemSelectLine.AmountLCY}
                                                pStatus={itemSelect.Status}
                                                ResetValueColumn={ResetValueColumn}
                                            />
                                        </div>
                                    }
                                />
                            </div>
                        </Tab2>
                    </Tab>
                ) : null
                // Tabview === "d" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                //     <>
                //         <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                //             <div className="flex flex-wrap items-center w-screen py-2">
                //                 <div className='flex w-full'>
                //                     <div className='flex flex-wrap w-1/12'>
                //                         <div
                //                             className="divbutonH bg-[#fc0b03] hover:bg-[#c20600]"
                //                             title="Đóng tab"
                //                             onClick={() => {
                //                                 setTabview("g");
                //                                 ResetValueColumn();
                //                             }}
                //                         >
                //                             <IconsMd.MdClose size={18} color="#fff" />
                //                         </div>
                //                     </div>

                //                 </div>
                //             </div>
                //             <div className="flex flex-wrap items-center w-full mb-1">
                //                 {itemSelect ? (
                //                     <TabContent type={0} title={"[#" + itemSelect.No + "] "} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                //                         Content={
                //                             <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-2 border border-t-0 border-blue-200">
                //                                 {/* <RowInput valueinput={itemSelect.TypeName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', 
                //                                     title: 'Loại', bgstyle1: "div1 ", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end"}} /> */}
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.No} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày Ghi Sổ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày Chứng Từ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='MS Ngân Quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.AccountNo} /></div></InputContainer>
                //                                 {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên Ngân Quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold text-[#fc0b03]' name={itemSelect.bName} /></div></InputContainer> */}
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='TK Nợ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.HeaderGLAccount} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nội Dung: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.PostingDescription} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Kế toán trưởng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.User1} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Thủ quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.User2} /></div></InputContainer>
                //                                 {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số Chứng Từ Kèm Theo: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.YourReference} /></div></InputContainer> */}
                //                                 <InputContainer type='detail'>
                //                                     <div className='w-2/5 pl-2'>
                //                                         <Label name='Số Chứng Từ Kèm Theo:' />
                //                                     </div>
                //                                     <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                //                                         <TextArea className='font-medium' readOnly={true} value={itemSelect.YourReference} name={itemSelect.YourReference} />
                //                                     </div>
                //                                 </InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã Dự Án: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.JobNo} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã Nhân Viên: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.SalespersonCode} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='MS Người Nộp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BilltoCustomerNo} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên Người Nộp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BilltoName} /></div></InputContainer>
                //                                 {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số Chứng Từ Áp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.AppliestoDocNo} /></div></InputContainer> */}
                //                                 <InputContainer type='detail'>
                //                                     <div className='w-2/5 pl-2'>
                //                                         <Label name='Số Chứng Từ Áp:' />
                //                                     </div>
                //                                     <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                //                                         <TextArea className='font-medium' readOnly={true} value={itemSelect.AppliestoDocNo} name={itemSelect.AppliestoDocNo} />
                //                                     </div>
                //                                 </InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Địa Chỉ Người Nộp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BilltoAddress} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số CMND: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.CertificateNo} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Ngày Cấp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={moment(itemSelect.IssueDate).format('DD/MM/yyyy')} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Nơi Cấp: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.PlaceofIssue} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã Số Thuế Cá Nhân/Tổ Chức: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.VATRegistrationNo} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='MS TK Ngân Hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankNo} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Số TK Ngân Hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankCode} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên TK Ngân hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankName} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Địa Chỉ Ngân Hàng: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.BankAddress} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Mã Tiền Tệ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.CurrencyCode} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tỷ Giá: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.CurrencyFactor} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Trạng Thái: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.eStatus} /></div></InputContainer>
                //                                 <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Người Lập: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.LoginID} /></div></InputContainer>
                //                                 {/* <InputContainer type='detail'><div className='w-2/5 pl-2'><Label name='Tên Ngân Quỹ: ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='text-[13px] block mb-0 md:mb-0 pr-3 min-h-7 content-end' name={itemSelect.bName} /></div></InputContainer> */}
                //                                 <InputContainer type='detail'>
                //                                     <div className='w-2/5 pl-2'>
                //                                         <Label name='Tên Ngân Quỹ' />
                //                                     </div>
                //                                     <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                //                                         <TextArea className='font-medium' readOnly={true} value={itemSelect.bName} name={itemSelect.bName} />
                //                                     </div>
                //                                 </InputContainer>
                //                             </div>
                //                         }
                //                     />
                //                 ) : (<></>)}
                //             </div>
                //             <div className="flex flex-wrap items-center w-full mb-1">
                //                 {itemSelect ? (
                //                     <TabContent type={0} title={"Chi tiết phiếu thu tiền mặt"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                //                         Content={
                //                             <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200 max-md:w-screen max-md:pr-0 max-md:py-2">
                //                                 <SalesReceiptLine
                //                                     PageRecord={PageRecord}
                //                                     MenuRoles={MenuRoles}
                //                                     parentRow={itemSelect}
                //                                     docNo={itemSelect.No}
                //                                     setParentRow={setItemSelect}
                //                                     ResetValueColumn={ResetValueColumn}
                //                                 />
                //                                 {/* <SuggestedProductionPlanLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} /> */}

                //                             </div>
                //                         } />
                //                 ) : (<></>)}
                //             </div>
                //             {/* <div className="flex flex-wrap items-center w-full mb-1">
                //                 {itemSelect ? (
                //                     <TabContent type={0} title={"Danh sách vật tư LSX"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                //                         Content={
                //                             <div className="flex flex-wrap items-center w-full p-1 border border-t-0 border-blue-200 max-md:w-screen max-md:pr-0 max-md:py-2">
                //                                 <ProductionOrderComponent type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                //                             </div>
                //                         }/>
                //                 ) : (<></>)}
                //             </div> */}
                //         </div>
                //     </>
                // ) : (null)
            }

            {
                loading === true ? (
                    <Loading />
                ) : (null)
            }
            {/* {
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
            } */}

        </div>
    );
}

