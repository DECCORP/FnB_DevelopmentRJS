import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/bs";
import { debounce } from 'lodash';
import AccessData from '../../../AccessData/AccessData';
import { Tab, TabHeader, TabBody, TabFooter } from "../../Container/TabView"
import { Body, Cell, CellDate, Header, HeaderCell, HeaderRow, Row, Table } from '../../Common/Table';
import { TextSearch, Loading, Notic } from '../../Common';
import { AddOrganization, UpdateOrganization, DeleteOrganization, ReadOrganization } from '../../Features/Organization';
import HeaderPage from '../../Views/Menu/HeaderPage';
import InputSearchList from '../../Views/RowInput/InputSearchList';

const columnNames = ['STT', 'Mã', 'Tên', 'Địa chỉ', 'Số Tax', 'Số điện thoại', 'Số fax', 'Ngày cập nhật', 'Người cập nhật', 'Người tạo'];

export default function Organization(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const Adminstrator = props.data.tb[0].Adminstrator;

    // const [Tabview, setTabview] = useState('g');
    const Tabview = 'g';

    const [loading, setLoading] = useState(true);
    const [notic, setNotic] = useState(null);

    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});

    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }

    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT RowID, OrganizationCode, OrganizationName, Address, Taxno, PhoneNumber, Fax, LastDateModified, LastUserModified, LoginID FROM Organization;`;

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
                {/* <Icons.BsArrowLeft
                    className="self-center mr-2"
                    size={16}
                    onClick={() => {
                        props.handler("", -1);
                    }}
                />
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
                            <AddOrganization
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                listDef={listDef}
                                PageF={PageF}
                                userID={userID}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <UpdateOrganization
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
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) && Adminstrator === 1 ? (
                            <DeleteOrganization
                                itemSelect={itemSelect}
                                idsql={idsql}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                                setNotic={setNotic}
                            />
                        ) :
                            // <button className='divbutonH bg-gray-300'>
                            //     <IoIosTrash size={18} color="gray" className='cursor-not-allowed' />
                            // </button>
                            null
                        }
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <ReadOrganization item={itemSelect} idsql={idsql} pwsql={pwsql} />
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

                                    if (item.RowID === itemSelect.RowID) {
                                        cs = "trSelect";
                                    }
                                    return (
                                        <Row
                                            className={cs}
                                            key={item.RowID}
                                            onClick={() => {
                                                ClickRow(item);
                                            }}
                                        >
                                            <Cell>{index + 1}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.OrganizationCode, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.OrganizationName, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.Address, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.Taxno, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.PhoneNumber, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.Fax, "")}</Cell>
                                            <CellDate fullDate>{item.LastDateModified}</CellDate>
                                            <Cell>{AccessData.IsDBNULL(item.LastUserModified, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.LoginID, "")}</Cell>
                                        </Row>
                                    );
                                })}
                            </Body>
                        </Table>
                    </TabBody>
                    <TabFooter>
                        <div className="flex ml-auto">
                            <div className="divPagination">
                                <div
                                    className="divbutonPag bg-[#3590d2] cursor-pointer"
                                    title="Xem thông tin"
                                    onClick={() => {
                                        NextPreviousList(parseInt(PageF - 1));
                                    }}
                                >
                                    <Icons.BsFillSkipBackwardFill size={14} color="#fff" />
                                </div>
                                <p className="pPagination">
                                    {"Show record " +
                                        AccessData.FormatCurrency(frRecord, 0, ",") +
                                        "-" +
                                        AccessData.FormatCurrency(toRecord, 0, ",") +
                                        "/" +
                                        AccessData.FormatCurrency(ListRecord, 0, ",")}
                                </p>
                                <div
                                    className="divbutonPag bg-[#3590d2] cursor-pointer"
                                    title="Xem thông tin"
                                    onClick={() => {
                                        NextPreviousList(parseInt(PageF + 1));
                                    }}
                                >
                                    <Icons.BsFillSkipForwardFill size={14} color="#fff" />
                                </div>
                            </div>
                        </div>
                    </TabFooter>
                </Tab>
            ) : null
            }
            {loading === true ? <Loading /> : null}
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
                        <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : null
            }
        </div >
    );
}
