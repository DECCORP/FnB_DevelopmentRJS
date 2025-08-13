import { useEffect, useState } from 'react';
import AccessData from '../../../../AccessData/AccessData';
import Loading from '../../../Common/Loading';
import { debounce } from 'lodash';
import Notic from "../../../Common/Notic";
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { TfiFilter } from "react-icons/tfi";
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';
import { BsArrowClockwise, BsInfo } from 'react-icons/bs';
import { IoMdCheckbox } from 'react-icons/io';
import TabContent from '../../../Views/TabContent/TabContent';
import { InputContainer } from '../../../Container';
import { Label } from '../../../Common';
import { Tab2, TabHeader2 } from '../../../Container/TabView';
import GifGroupAddNewRow from '../../../Features/ERP/SM/GifGroup/GifGroupAddNewRow';
import GifGroupUpdateRow from '../../../Features/ERP/SM/GifGroup/GifGroupUpdateRow';
import Button from "../../../Views/Button/Button";
import GifGroupDeleteRow from '../../../Features/ERP/SM/GifGroup/GifGroupDeleteRow';
import GifGroupLine from '../../../EntityDetails/ERP/SM/GifGroupLine/GifGroupLine';


export default function GifGroup(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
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
        //setTextSearch('');
        let strSQL = `SELECT c.[RowID], c.[Code], c.[Description],c.[Blocked]
            FROM [Gif Group] c 
            ORDER by c.[Code] `;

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
        let strSQL = `SELECT c.[RowID], c.[Code], c.[Description],c.[Blocked]
            FROM [Gif Group] c
            WHERE c.[Code] = N'${docno}' `;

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
                            <GifGroupAddNewRow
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
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu'>
                                <TfiFilter size={16} color='#000' />
                            </div>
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
                                Title: ['Mã', 'Tên', 'Đã hủy'],
                                Column: ['Code', 'Description', 'Blocked'],
                                ColumnType: ['', '', 'checkbox|1'],
                                ColumnClass: ['', '', ''],
                                ColumnFormat: ['', '', ''],
                                ReturnSumColumn: ['', '', ''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Blocked', 'Blocked', 'Blocked'],
                                Logic: ['=', '=', '='],
                                ValueLogic: [1, 104, 404],
                                Style: ['trDeleted', 'trDeleted', 'trDeleted']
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
                                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Blocked) === 0 ? (
                                    <GifGroupUpdateRow
                                        itemSelect={itemSelect}
                                        GetListDef={GetListDef}
                                        ReloadDataSelected={ReloadDataSelected}
                                        listDef={listDef}
                                        PageF={PageF}
                                    />
                                ) : (null)}
                                {itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Blocked) ===0 ? (
                                    <GifGroupDeleteRow
                                        itemSelect={itemSelect}
                                        GetListDef={GetListDef}
                                        ReloadDataSelected={ReloadDataSelected}
                                        listDef={listDef}
                                        PageF={PageF}
                                    />
                                ) : (null)}
                            </div>
                        </div>
                    </TabHeader2>

                    {itemSelect ?
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={`#${itemSelect.Code} ${itemSelect.Description}`} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-1 border border-t-0 border-blue-200">
                                        <InputContainer type='detail1'><div className='w-2/5 pl-2'><Label name='Mã ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <Label className='text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end font-bold text-red-600' name={itemSelect.Code} /></div></InputContainer>
                                        <InputContainer type='detail1'><div className='w-2/5 pl-2'><Label name='Tên ' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'>
                                            <textarea rows={1} spellCheck="false" className={`text-[13px] block md:mb-0 pr-3 pl-1 min-h-8 content-end w-full`} id={`inline02`}
                                                type="textarea" value={itemSelect.Description} />
                                        </div>
                                        </InputContainer>
                                        <InputContainer type='detail1'><div className='w-2/5 pl-2'><Label name='Đã hủy ' /></div>
                                            <div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white h-8 content-end'>
                                                {parseInt(itemSelect.Blocked) === 1 ? (<IoMdCheckbox size={20} color='#1c00d4' />) : (null)}
                                            </div>
                                        </InputContainer>
                                    </div>
                                }
                            />
                        </div>
                        : <></>}
                    {itemSelect ?
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"Danh sách hàng hóa"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <GifGroupLine
                                            PageRecord={PageRecord}
                                            parentRow={itemSelect}
                                            docNo={itemSelect.Code}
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

