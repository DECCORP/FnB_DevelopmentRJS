import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/bs";
import * as IconsMd from "react-icons/md";

import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import Loading from '../../../Common/Loading';
import { debounce } from 'lodash';

import { Tab, TabHeader, TabBody, TabFooter, TabDetail, TabSection } from '../../../Container/TabView';
import { Body, Cell, CellCheckBox, CellHighLight, Header, HeaderCell, HeaderRow, Row, Table, CellDate } from '../../../Common/Table';

import { Label, Input, SelectList,TextSearch } from '../../../Common';


import Pagination from '../../../Views/Pagination/Pagination';
import Notic from "../../../Common/Notic";
import AddQDQC, { CancelQDQC, DeleteQDQC, UpdateQDQC } from '../../../Features/eOffice/RequirementDocumentQDQC/CRUDRequirementDQDQC';
import QDQCDetail from './QDQCDetail';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
const columnNames = ['STT', "Số, Ký hiệu", "Tiêu đề","Trạng thái phiếu","Người trình", "Ngày phê duyệt", "Người tạo", "Ngày tạo", "Người cập nhật", "Ngày cập nhật"];
const RequirementNo= 'RMT00000004'

export default function RequirementDocumentQDQC(props) {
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
    const [notic, setNotic] = useState(null);

    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});

    const OpenDetail = async () => {
        if (itemSelect) {
            setTabview("d");
        }
    }

    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }

    const GetListDef = async (p) => {
        setLoading(true);
        setTextSearch('');
        let strSQL = `SELECT R.[RowID],
                        R.[No],
                        R.[RequirementTypeNo],
                        RT.[Name] [RequirementTypeD],
                        R.[Status],
                        D.Description [DescriptionD],
                        R.[RequesterID],
                        R.[LastDateModified],
                        R.[LastUserModified],
                        R.[LoginID],
                        R.[PostingDate],
                        R.[DocumentDate],
                        R.[Title],
                        R.[Description],
                        R.[MainDocument],
                        R.[RoundNumber],
                        R.[ApprovedDate],
                        R.[RelatedRequirementDocuments] 
                    FROM [RequirementDocument] R 
                    LEFT JOIN RequirementType RT ON R.RequirementTypeNo = RT.No 
                    LEFT JOIN DataIntLookup D ON R.Status = D.Code AND D.Type = 74 AND D.YourReference='eOfficeStatus' 
                    WHERE R.[RequirementTypeNo] = N'${RequirementNo}'`;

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

    const ClickRow = async (item) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect({});
            } else {
                setItemSelect(item);
            }
        }
        // else if (Tabview === "d") {}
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
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <AddQDQC
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                userID={userID}
                                RequirementTypeNo={RequirementNo}
                                setIsLoading={setLoading}
                                setNotic={setNotic}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <UpdateQDQC
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                itemSelect={itemSelect}
                                setNotic={setNotic}
                                userID={userID}
                                setIsLoading={setLoading}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <CancelQDQC
                                itemSelect={itemSelect}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}                               
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <DeleteQDQC
                                itemSelect={itemSelect}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}                               
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Thông tin chung"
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
                            {/* <Filter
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
                            </Filter> */}
                        </div>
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
                                    let cs;
                                    // let st = parseInt(item.Status);
                                    // switch (st) {
                                    //     case 2: cs = "bg-[#F0F0F0] text-[#0000cd]"; break;
                                    //     case 3: cs = "bg-[#F0F0F0]"; break;
                                    //     case 100: cs = "bg-[#F0F0F0] text-[#C00000]"; break;
                                    //     default: cs = "";
                                    // }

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
                                            <Cell>{AccessData.IsDBNULL(item.Title, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.DescriptionD, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.RequesterID, "")}</Cell>
                                            <CellDate>{AccessData.IsDBNULL(item.ApprovedDate, "")}</CellDate>
                                            <Cell>{AccessData.IsDBNULL(item.LoginID, "")}</Cell>
                                            <CellDate>{AccessData.IsDBNULL(item.PostingDate, "")}</CellDate>
                                            <Cell>{AccessData.IsDBNULL(item.LastUserModified, "")}</Cell>
                                            <CellDate>{AccessData.IsDBNULL(item.LastDateModified, "")}</CellDate>
                                            {/* <CellDate fullDate>{AccessData.IsDBNULL(item.DocumentDate, "")}</CellDate> */}
                                            {/* <Cell>{ }</Cell> */}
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
            ) : null}
            {
                Tabview === "d" &&
                    (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                    <div className='bg-transparent'>
                        <TabHeader>
                            <div className="w-full flex justify-between mx-4 my-2">
                                <span className='text-blue-500 font-semibold'>Chi tiết phiếu yêu cầu số {itemSelect.No}</span>
                                <div
                                    className="divbutonH text-gray-400 hover:text-gray-500"
                                    title="Đóng tab"
                                    onClick={() => {
                                        setTabview("g");
                                        ResetValueColumn();
                                    }}
                                >
                                    <IconsMd.MdClose size={18} />
                                </div>
                            </div>
                        </TabHeader>

                        <div className='bg-[#fff] mx-4 my-2'>
                            <QDQCDetail qdqc={itemSelect} />
                        </div>
                    </div >
                ) : null
            }
            {loading === true ? <Loading /> : null}
            {
                notic?.result ? (
                    <>
                        <Notic
                            type={0}
                            title={notic.result === "success" ? "Thành công" : "Lỗi"}
                            content={notic.message}
                            typeW={notic.result === "success" ? "s" : "e"}
                            clear={() => setNotic(null)}
                        />
                        <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : null
            }
        </div >
    );
}