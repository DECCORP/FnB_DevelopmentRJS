import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/bs";
import * as IconsMd from "react-icons/md";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import Loading from '../../../Common/Loading';
import { debounce } from 'lodash';
import Detail from './Detail';
import { Tab, TabHeader, TabBody, TabFooter } from '../../../Container/TabView';
import { Body, Cell, Header, HeaderCell, HeaderRow, Row, Table, CellDate } from '../../../Common/Table';
import { ShipmentRequirementLineCancel, ShipmentRequirementLineAdd, ShipmentRequirementLineUpdate, ShipmentRequirementLineDelete, ShipmentRequirementLineCopy } from '../../../Features/eOffice/ShipmentRequirementLine';
import { getEndOfMonth } from '../../../Helpers/filterHelpers';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { Filter } from '../../../Container';
import RequirementDocumentService from '../../../../Services/RequirementDocument.service';
import InputContainer from '../../../Container/InputContainer';
import { Label, Input, SelectList, TextSearch } from '../../../Common';
import { strSQLStatus, strSQLStatus2 } from '../../../../SQLQueries/eOffice/RequirementDocumentQueries';
import { Select as SelectAntd } from 'antd';
import { Tag } from 'antd';
import getColorTag from '../../../Helpers/getColorTag';

import Notic from "../../../Common/Notic";
import InputSearchList from '../../../Views/RowInput/InputSearchList';
const columnNames = ['STT', "Số, Ký hiệu", "Tiêu đề", "Trạng thái phiếu", "Người trình", "Ngày phê duyệt", "Người tạo", "Ngày tạo", "Người cập nhật", "Ngày cập nhật"];
const RequirementNo = 'RMT00000001'
export default function ShipmentRequirementLineDepartment(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const [notic, setNotic] = useState(null);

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
    const handleSelect = (name, value) => {
        setFilters((pre) => ({
            ...pre,
            [name]: value,
        }));
    };
    let listShare = [{ value: 0, label: 'Tất cả' }, { value: 1, label: 'Phiếu yêu cầu đã tạo' }, { value: 2, label: 'Phiếu yêu cầu được chia sẻ' }]

    const [filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-01-01'),
        FFToDate: getEndOfMonth(),
        FFNo: '',
        FFRequesterId: '',
        FFStatus: 0,
        FFStatus2: 0,
        FFShare: 0
    });

    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]);
    const ResetValueColumn = () => {

        //setTBSetting(initSetting)
        setItemSelect([]);
    }
    const GetListDef = async (p) => {
        setLoading(true);
        setTextSearch('');
        let strSQL = " ";
        //let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        const h = await RequirementDocumentService.getAllByTypeNoAndUserAndFilterCVD({ idsql, pwsql, typeNo: RequirementNo, userId: userID, filters });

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
        // else if(Tabview==="d"){
        //     if(itemSelectSG===item){
        //         setItemSelectSG([]);
        //     }else{
        //         setItemSelectSG(item);
        //     }
        // }
    }
    const OpenDetail = async () => {
        if (itemSelect) {
            // setItem(itemSelect);
            setTabview("d");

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
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            {Tabview === "g" && <div className="w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
                {/* <div className="w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
                <Icons.BsArrowLeft
                    className="self-center mr-2"
                    size={16}
                    onClick={() => {
                        props.handler("", -1);
                    }}
                />
                <p className="self-center font-medium">{scrname}</p>
            </div> */}
            </div>}
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <Tab>
                    <TabHeader>
                        <div
                            className="divbutonH bg-[#0F3ED5]"
                            title="Reload dữ liệu"
                            onClick={debounce(() => {
                                GetListDef(1);
                                //CheckList(1)

                            }, 500)}
                        >
                            <Icons.BsArrowClockwise size={18} color="#fff" />
                        </div>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <ShipmentRequirementLineAdd
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                setIsLoading={setLoading}
                                //initRequirementDocumentBKTT={initRequirementDocumentBKTT}
                                //ResetValueColumn={ResetValueColumn}
                                // GetListDef={GetListDef}
                                userID={userID}
                                RequirementTypeNo={RequirementNo}
                                PageF={PageF}
                                setNotic={setNotic}
                            />
                        ) : (null)}
                        {itemSelect.LoginID === userID && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 5) && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (

                            <ShipmentRequirementLineUpdate
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                setIsLoading={setLoading}
                                itemSelect={itemSelect}
                                //ResetValueColumn={ResetValueColumn}
                                // GetListDef={GetListDef}
                                userID={userID}
                                RequirementTypeNo={RequirementNo}
                                PageF={PageF}
                                setNotic={setNotic}

                            />
                        ) : (null)}
                        {itemSelect.LoginID === userID && parseInt(itemSelect.Status) === 0 && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <ShipmentRequirementLineDelete
                                itemSelect={itemSelect}
                                idsql={idsql}
                                setNotic={setNotic}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF} />
                        ) : (null)}
                        {/* {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <RequirementTypeReadRow initRequirementType={itemSelect} idsql={idsql} pwsql={pwsql} />
                        ) : (null)} */}
                        {itemSelect.LoginID === userID && parseInt(itemSelect.Status) !== 2 && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <ShipmentRequirementLineCancel
                                itemSelect={itemSelect}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                            />
                        ) : (null)}
                        {itemSelect.LoginID === userID && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <ShipmentRequirementLineCopy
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
                                title="Xem thông tin công văn đi"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <Icons.BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}

                        {/* <UploadFileTest idsql={idsql} pwsql={pwsql} path={URLUploadFile} /> */}

                        <div className="flex ml-auto">
                                      <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                        setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <TextSearch1 value={textSearch} onChange={searchListDef} /> */}
                            <Filter handleFilter={handleFilter}
                            // handleFilter={async () => {
                            //     try {
                            //         await GetListDef(1);
                            //         ResetValueColumn();
                            //         return { status: "success" };
                            //     } catch (err) {
                            //         console.log(err);
                            //     }
                            // }}
                            >
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Số, Ký hiệu:' left />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='FFNo'
                                                name='FFNo'
                                                value={filters.FFNo}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>
                                {/* <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Loại' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='Type'
                                                name='Type'
                                                value={filters.Type}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer> */}

                                {/* <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Loại phiếu yêu cầu' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='RequirementType'
                                                name='RequirementType'
                                                value={filters.RequirementType}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer> */}

                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Người trình:' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='FFRequesterId'
                                                name='FFRequesterId'
                                                value={filters.FFRequesterId}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>


                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Từ ngày:' left />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='FFFromDate'
                                                type="date"
                                                name='FFFromDate'
                                                value={filters.FFFromDate}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>

                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name='Đến ngày:' right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <div className="relative mt-auto">
                                            <Input
                                                id='FFToDate'
                                                type="date"
                                                name='FFToDate'
                                                value={filters.FFToDate}
                                                onChange={handleChangeFilter}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name="Trạng thái phiếu:" left />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <SelectList
                                            name="FFStatus"
                                            value={
                                                filters.FFStatus ? filters.FFStatus : []
                                            }

                                            onChange={handleSelect}
                                            loading={setLoading}
                                            idsql={idsql}
                                            pwsql={pwsql}
                                            strSQL={strSQLStatus}
                                            showSearch
                                            allowClear
                                            mode="multiple"
                                        />
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name="Kỳ hạn phiếu:" right />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <SelectList
                                            name="FFStatus2"
                                            value={
                                                filters.FFStatus2.toString() ? filters.FFStatus2.toString() : []
                                            }
                                            onChange={handleSelect}
                                            loading={setLoading}
                                            idsql={idsql}
                                            pwsql={pwsql}
                                            strSQL={strSQLStatus2}
                                            showSearch
                                        //allowClear
                                        //mode="multiple"
                                        />
                                    </div>
                                </InputContainer>
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name="Loại phiếu:" left />
                                    </div>
                                    <div className="md:w-2/3 border-[#d6d6d6] border-b-[1px]">
                                        <SelectAntd
                                            //name="FFShare"
                                            value={
                                                filters.FFShare
                                            }
                                            options={listShare}
                                            style={{ width: '100%' }}
                                            onChange={value => {
                                                setFilters(pre => {
                                                    return {
                                                        ...pre,
                                                        FFShare: value
                                                    }
                                                })
                                            }}

                                        />
                                    </div>
                                </InputContainer>

                            </Filter>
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
                                {
                                    listDefFilter.map((item, index) => {
                                        //console.log("B", listDefFilter)
                                        let st = parseInt(item.Status);
                                        let cs = "";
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
                                                <Cell>{AccessData.IsDBNULL(item.DocumentName, "")}</Cell>
                                                <Cell><Tag className='w-full text-center' color={getColorTag(st)}>{item.bStatus}</Tag></Cell>
                                                <Cell>{AccessData.IsDBNULL(item.RequesterID, "")}</Cell>
                                                <CellDate fullDate>{AccessData.IsDBNULL(item.ApprovedDate, "")}</CellDate>
                                                <Cell>{AccessData.IsDBNULL(item.LoginID, "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(moment(item.PostingDate).format('DD/MM/yyyy HH:mm'), "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(item.LastUserModified, "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(moment(item.LastDateModified).format('DD/MM/yyyy HH:mm'), "")}</Cell>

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
            ) : (null)}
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
                                        GetListDef(1);
                                    }}
                                >
                                    <IconsMd.MdClose size={18} />
                                </div>
                            </div>
                        </TabHeader>

                        <div className='bg-[#fff] mx-4 my-2'>
                            <Detail report={itemSelect} setReport={setItemSelect} GetListDef={GetListDef} />
                        </div>
                    </div >
                ) : null
            }
            {/* {showModal === true && showNotic === false ? (
                <>
                    <div className="modal" id="md1">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {showNotic === true ? (
                <>
                    <div className="modal" id="md2">
                        <div className="modaldiv2">
                            {ReturnNotic()}
                        </div>
                    </div>
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)} */}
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

