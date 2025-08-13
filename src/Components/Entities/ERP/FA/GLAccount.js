import { useEffect, useState } from 'react';
// import * as Icons from "react-icons/bs";
// import * as IconsMd from "react-icons/md";
import AccessData from '../../../../AccessData/AccessData';
import { debounce } from 'lodash';
import { useAppContext } from '../../../../Context/AppProvider';
import {GLAccountAddNewRow,GLAccountUpdateRow,GLAccountDeleteRow} from '../../../Features/ERP/FA/GLAccount';
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { BsArrowClockwise } from 'react-icons/bs';
import { TableAutomatic } from '../../../Common/TableAutomatic';
export default function GLAccount(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(1000);//props.data.tb[0].PageRecord
    //const [userID] = useState(props.data.tb[0].UserID);
    const [Tabview] = useState('g');
    const { setLoading } = useAppContext();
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
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `select e.Description eDebitCredit,d.Description dAccountType,
                c.[No_] No,c.Name,c.[Account Type] AccountType,c.[Totaling] Totaling,
                c.[Indentation] Indentation,c.RowID,
                c.[Direct Posting]DirectPosting,c.[Blocked]Blocked,c.[Debit_Credit]DebitCredit,
                c.[Asset]Asset,c.[Invoice compulsory]Invoicecompulsory,c.Profit,c.Capital 
                FROM [G_L Account] c
                LEFT JOIN [DataIntLookup] d ON c.[Account Type] = d.[Code] and d.[Type] =38 AND d.[YourReference] = 'Glbactype'
                LEFT JOIN [DataIntLookup] e ON c.[Debit_Credit] = e.[Code] and e.[Type] =37 AND e.[YourReference] = 'Debit_Credit' ORDER by c.[No_]`;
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
                            <BsArrowClockwise size={18} color='#fff' />
                        </div>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <GLAccountAddNewRow
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                listDef={listDef}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <GLAccountUpdateRow
                                ResetValueColumn={ResetValueColumn}
                                itemSelect={itemSelect}
                                GetListDef={GetListDef}
                                PageF={PageF}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <GLAccountDeleteRow
                                ResetValueColumn={ResetValueColumn}
                                itemSelect={itemSelect}
                                GetListDef={GetListDef}
                                PageF={PageF} />
                        ) : (null)}
                       
                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                           <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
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
                            indexCol={true}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Số','Tên','Loại tài khoản','Tổng','Căn lề','Ghi sổ trực tiếp','Bị Khóa','Nợ Có LT','TK tài sản','Bắt buộc có hóa đơn','TK KQ kinh doanh','TK Vốn'],
                                Column: ['No','Name','dAccountType','Totaling','Indentation','DirectPosting','Blocked','eDebitCredit','Asset','Invoicecompulsory','Profit','Capital'],
                                ColumnType: ['','','','','n|0','checkbox|1','checkbox|1','','','checkbox|1','',''],
                                ColumnClass: ['','','','font-bold w-40 max-w-40','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['AccountType','Indentation','Indentation','Indentation'],
                                Logic: ['=','=','=','='],
                                ValueLogic: [2,1,2,3],
                                Style: ['font-bold','trpl2-td','trpl3-td','trpl4-td']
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

        </div>
    );
}

