import  { useEffect, useState } from 'react';
// import * as Icons from "react-icons/bs";
import AccessData from '../../../../AccessData/AccessData';
import { debounce } from 'lodash';

import {BankAccountPostingGroupAddNewRow,BankAccountPostingGroupUpdateRow,BankAccountPostingGroupDeleteRow} from '../../../Features/ERP/FA/BankAccountPostingGroup';
import Pagination from '../../../Views/Pagination/Pagination';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { BsArrowClockwise } from 'react-icons/bs';
import { Loading } from '../../../Common';
import { TableAutomatic } from '../../../Common/TableAutomatic';
export default function BankAccountPostingGroup(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    //const [notic, setNotic] = useState(null);
    //const [listSourceCode, setListSourceCode] = useState([]);
    //const [srcOrder] = useState(props.data.tb[0].SourceCode);
    //const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    const [Tabview] = useState('g');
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

        setItemSelect([]);
    }
    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `
            select c.[RowID],c.[Code],c.[Description],c.[G_L Bank Account No_][GLBankAccountNo],c.[Internal AR][InternalAR],c.[Internal AP][InternalAP],
            c.[Reason Code][ReasonCode],c.[Payment Tolerance Account][PaymentToleranceAccount],	c.[Payment Tolerance Surplus Account][PaymentToleranceSurplusAccount],c.[Bank Payable Account][BankPayableAccount],c.[Source Code][SourceCode]
            FROM  [Bank Account Posting Group] c  ORDER by c.[RowID]`;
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
    
    const initBankAccountPostingGroup = {
        Code: "",
        Description: "",
        GLBankAccountNo: "",
        InternalAR: "",
        InternalAP: "",
        PaymentToleranceAccount: "",
        PaymentToleranceSurplusAccount: "",
        BankPayableAccount: "",
        RowID: 0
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
                            <BankAccountPostingGroupAddNewRow
                                idsql={idsql}
                                pwsql={pwsql}
                                initBankAccountPostingGroup={initBankAccountPostingGroup}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                listDef={listDef}
                                PageF={PageF}
                                userID={userID}
                              
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <BankAccountPostingGroupUpdateRow
                                idsql={idsql}
                                pwsql={pwsql}
                                initBankAccountPostingGroup={itemSelect}
                                GetListDef={GetListDef}
                                //listSourceCode={listSourceCode}
                                listDef1={listDef}
                                ResetValueColumn={ResetValueColumn}
                                //setNotic={setNotic}
                                PageF={PageF}
                               
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <BankAccountPostingGroupDeleteRow
                                itemSelect={itemSelect}
                                idsql={idsql}
                                //setNotic={setNotic}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF} />
                        ) : (null)}
                    
                        <div className='flex ml-auto'>
                        <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            {/* <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <IconsTi.TfiFilter size={16} color='#000' />
                            </div> */}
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
                                Title: ['Mã','Diễn Giải','Tài Khoản Ngân Hàng','TK Phải Thu Nội Bộ','TK Phải Trả Nội Bộ','TK Chi Thừa','TK Chi Thiếu','TK Phải Trả (Trích Trước)'],
                                Column: ['Code','Description','GLBankAccountNo','InternalAR','InternalAP','PaymentToleranceAccount','PaymentToleranceSurplusAccount','BankPayableAccount'],
                                ColumnType: ['','','','','','','',''],
                                ColumnClass: ['','','','','','','',''],
                                ColumnFormat: ['','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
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
        </div>
        
    );
}

