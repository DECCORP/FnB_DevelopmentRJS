import { useEffect, useState } from 'react';
import AccessData from '../../../../AccessData/AccessData';
import Loading from '../../../Common/Loading';
import { debounce } from 'lodash';
import Notic from "../../../Common/Notic";
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import { BsArrowClockwise } from 'react-icons/bs';
import SalespersonKPIsAdd from '../../../Features/ERP/SM/SalespersonKPIs/SalespersonKPIsAdd';
import SalespersonKPIsUpdate from '../../../Features/ERP/SM/SalespersonKPIs/SalespersonKPIsUpdate';
import SalespersonKPIsDelete from '../../../Features/ERP/SM/SalespersonKPIs/SalespersonKPIsDelete';
import SalespersonKPIsRemider from '../../../Features/ERP/SM/SalespersonKPIs/SalespersonKPIsRemider';


export default function SalespersonKPIs(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);

    const [Tabview] = useState('g');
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



    // const ResetValueColumn = () => {

    //     //setTBSetting(initSetting)
    //     setItemSelect([]);
    // }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT a.[RowID],a.[Code],a.[Source Code] [SourceCode],a.[Position Code] [PositionCode],a.[Status],a.[ResourceID],a.[Reminder],a.[Last Date Modified] [LastDateModified],
            e.[Name],h.[Name] [PositionName],c.[Description] [StatusName]
            FROM [Salesperson_Purchaser_KPIs] a
            LEFT JOIN [User Setup] u ON a.[Code]=u.[User ID] LEFT JOIN [Employee] e ON u.[Employee No_]=e.[No_]
            LEFT JOIN [HR Position] h ON a.[Position Code]=h.[Code]            
            LEFT JOIN [DataIntLookup] c ON a.[Status] = c.[Code] AND c.[type] = 0 and c.[YourReference] = 'hrposition'
            ORDER by a.[Code];`;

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
        setItemSelect([]);
        // let strSQL = ` `;

        // let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        // if (h) {
        //     let list = h.value[0];
        //     if (list.length > 0) {
        //         let item = list[0];
        //         setItemSelect(item);
        //         setTabview('d');
        //     }
        // }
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
                            <SalespersonKPIsAdd
                                GetListDef={GetListDef}
                                ReloadDataSelected={ReloadDataSelected}
                                listDef={listDef}
                                PageF={PageF}
                            />
                        ) : (null)}
                        {itemSelect && itemSelect.Status < 2 && itemSelect.RowID > 0 ? (
                            <SalespersonKPIsUpdate
                                itemSelect={itemSelect}
                                GetListDef={GetListDef}
                                ReloadDataSelected={ReloadDataSelected}
                                listDef={listDef}
                                PageF={PageF}
                            />
                        ) : (null)}                        
                        {itemSelect && itemSelect.Status < 2 && itemSelect.RowID > 0 ? (
                            <SalespersonKPIsDelete
                                itemSelect={itemSelect}
                                GetListDef={GetListDef}
                                ReloadDataSelected={ReloadDataSelected}
                                PageF={PageF}
                            />
                        ) : (null)}
                        <div className='flex w-10'></div>
                        <SalespersonKPIsRemider
                            itemSelect={itemSelect}
                            GetListDef={GetListDef}
                            ReloadDataSelected={ReloadDataSelected}
                            listDef={listDef}
                            PageF={PageF}
                        />

                        <div className='flex ml-auto'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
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
                            indexCol={false}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Mã', 'Tên','Vị trí','NPP Phụ trách','Trạng thái','Người cập nhật','Ngày cập nhật'],
                                Column: ['Code', 'Name','PositionName', 'SourceCode','StatusName','ResourceID','LastDateModified'],
                                ColumnType: ['', '', '', '',  '','', 'dt'],
                                ColumnClass: ['', '', '', '', '','', ''],
                                ColumnFormat: ['', '', '', '', '', '',''],
                                ReturnSumColumn: ['', '', '', '', '', '',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status', 'Status', 'Status'],
                                Logic: ['=', '=', '='],
                                ValueLogic: [2, 104, 404],
                                Style: ['trSt2', 'trDeleted', 'trDeleted']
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

