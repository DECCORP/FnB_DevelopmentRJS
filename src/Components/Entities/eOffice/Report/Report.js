import React, { useEffect, useState } from 'react';
import * as Icons from "react-icons/bs";
import * as IconsMd from "react-icons/md";
import { debounce } from 'lodash';
import AccessData from '../../../../AccessData/AccessData';
import { Tab, TabHeader, TabBody, TabFooter } from "../../../Container/TabView"
import { Body, Cell, CellDate, Header, HeaderCell, HeaderRow, Row, Table } from '../../../Common/Table';
import { Filter, InputContainer } from "../../../Container"
import { Input, Label, SelectList, TextSearch } from '../../../Common';
import { AddReport, UpdateReport, DeleteReport, CancelReport, ReSendReport } from '../../../Features/Report';
import ReportDetail from './ReportDetail';
import RequirementDocumentService from '../../../../Services/RequirementDocument.service';
import { useAppContext } from '../../../../Context/AppProvider';
import { useLocation } from 'react-router-dom';
import getColorRowByStatus from '../../../Helpers/getColorRowByStatus';
import { Tag } from 'antd';
import getColorTag from '../../../Helpers/getColorTag';
import moment from 'moment';
import { strSQLStatus, strSQLStatus2 } from '../../../../SQLQueries/eOffice/RequirementDocumentQueries';
import { getEndOfMonth } from '../../../Helpers/filterHelpers';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import InputSearchList from '../../../Views/RowInput/InputSearchList';

const columnNames = ['STT', 'Số, Ký hiệu', 'Tiêu đề', 'Trạng thái phiếu', 'Người trình', 'Ngày phê duyệt', 'Người tạo', 'Ngày tạo', 'Người cập nhật', 'Ngày cập nhật'];

const RequirementNo = "RMT00000002";

export default function Report(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const { setLoading } = useAppContext();
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const userID = props.data.tb[0].UserID;
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [Tabview, setTabview] = useState('g');
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});
    const [filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-01-01'),
        FFToDate: getEndOfMonth(),
        FFNo: '',
        FFRequesterId: '',
        FFStatus: 0,
        FFStatus2: 0
    });
    const { setNotic } = useAppContext();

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
        let strSQL = `select distinct c.[RowID], a.[Name] [RequirementTypeDesc] ,b.[Description] [StatusDesc],c.[RowID],c.[No],c.[RequirementTypeNo],c.[Status],c.[RequesterID],c.[LastDateModified],c.[LastUserModified],c.[LoginID],c.[PostingDate],c.[DocumentDate],c.[Title],c.[Description],c.[MainDocument],c.[RoundNumber],c.[ApprovedDate],c.[RelatedRequirementDocuments],c.[CurrentStep], c.SendToLeader, PSAD.ProcessStepTypeNo
        From [RequirementDocument] c
        LEFT JOIN DataIntLookup b ON c.Status = b.Code AND b.Type = 74 AND b.YourReference='eOfficeStatus'
        LEFT JOIN RequirementType a ON a.No = c.RequirementTypeNo
        ${parseInt(filters.FFStatus2) === 0?`LEFT JOIN [ProcessStepApprovalDetail] d on d.RequirementDocumentNo=c.No AND c.[CurrentStep]=d.[Code]`:`LEFT JOIN [ProcessStepApprovalDetail] d on d.RequirementDocumentNo=c.No`}
        LEFT JOIN ProcessStepApprovalDetail PSAD on c.No = PSAD.RequirementDocumentNo AND c.CurrentStep = PSAD.Code
        Where (c.[RequirementTypeNo]='${RequirementNo}' and c.[LoginID]='${userID}'  
        or c.[No] in (select f.[DocumentNo] from [RelatedEmployee] f join [RequirementDocument] g on f.[DocumentNo]=g.[No] where g.[RequirementTypeNo]='${RequirementNo}' and f.[Role]>0 and f.[UserID]='${userID}' and g.[Status]>0)) "
        ${parseInt(filters.FFStatus2) === 1?`and d.[ApproverID]='${userID}' AND '${moment(new Date()).format('YYYY-MM-DD')}'> CONVERT(Date,d.[ExpirationDate])`:`
            ${parseInt(filters.FFStatus2) === 2?`and d.[ApproverID]='${userID}' AND '${moment(new Date()).format('YYYY-MM-DD')}'= CONVERT(Date,d.[ExpirationDate])`:`
                ${parseInt(filters.FFStatus2) === 3?`and d.[ApproverID]='${userID}' AND CONVERT(Date,d.[ExpirationDate]) > '${moment(new Date()).format('YYYY-MM-DD')}'`:``}
            `}
        `}        
        and a.Actived=1 AND c.[PostingDate] >= '${moment(filters.FFFromDate).format("YYYY-MM-DD")} 0:0:0' AND '${moment(filters.FFFromDate).format(filters.FFToDate).format("YYYY-MM-DD")} 23:59:59:999'  >= c.[PostingDate]
        ${filters.FFRequesterId?`AND c.[RequesterID] = N'${filters.FFRequesterId.toUpperCase()}'`:``}
        ${filters.FFNo?`AND c.[No] = N'${filters.FFNo}'`:``}
        ${filters.FFStatus.length > 0 && filters.FFStatus !== ''?`${AccessData.CheckRangeArr(" AND ", "c.[Status]", filters.FFStatus, 1)}`:``}
    `;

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

    const handleChangeFilter = (e) => {
        const { name, value } = e.target;
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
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

    const handleSelect = (name, value) => {
        setFilters((pre) => ({
            ...pre,
            [name]: value,
        }));
    };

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
            {Tabview === "g" && <div className="w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
                 {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>}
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
                            <AddReport
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                RequirementTypeNo={RequirementNo}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (itemSelect.LoginID === userID) && (itemSelect.Status === 0 || itemSelect.Status === 5) ? (
                            <UpdateReport
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                itemSelect={itemSelect}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (itemSelect.LoginID === userID) && (itemSelect.Status !== 2) ? ( // re-check status
                            <CancelReport
                                itemSelect={itemSelect}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <DeleteReport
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
                        {parseInt(itemSelect.RowID) > 0 && (itemSelect.LoginID === userID) && (itemSelect.Status === 5) ? (
                            <ReSendReport itemSelect={itemSelect} ResetValueColumn={ResetValueColumn} GetListDef={GetListDef} PageF={PageF} />
                        ) : null}
                        <div className="flex ml-auto">
                                      <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                        setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <TextSearch1 value={textSearch} onChange={searchListDef} /> */}

                            <Filter handleFilter={handleFilter}>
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
                                            allowClear
                                        />
                                    </div>
                                </InputContainer>
                            </Filter>
                        </div>
                    </TabHeader>
                    <TabBody>
                        <Table>
                            <Header className="z-10">
                                <HeaderRow>
                                    {columnNames.map((item, index) => {
                                        return <HeaderCell key={index}>{item}</HeaderCell>;
                                    })}
                                </HeaderRow>
                            </Header>
                            <Body>
                                {listDefFilter.map((item, index) => {
                                    let st = parseInt(item.Status);

                                    // let cs = getColorRowByStatus(st);
                                    let cs = "";
                                    if (item.RowID === itemSelect.RowID) {
                                        cs = "trSelect";
                                        // cs = "bg-gray-400"
                                    }
                                    return (
                                        <Row
                                            className={`${cs} `}
                                            key={item.RowID}
                                            onClick={() => {
                                                ClickRow(item);
                                            }}
                                        >
                                            <Cell>{index + 1}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.No, "")}</Cell>
                                            <Cell>{AccessData.IsDBNULL(item.Title, "")}</Cell>
                                            {/* <Cell>{AccessData.IsDBNULL(item.StatusDesc, "")}</Cell> */}
                                            <Cell>
                                                <Tag className='w-full text-center' color={getColorTag(st)}>{item.StatusDesc}</Tag></Cell>
                                            <Cell>{AccessData.IsDBNULL(item.RequesterID, "")}</Cell>

                                            <CellDate fullDate>{AccessData.IsDBNULL(item.ApprovedDate, "")}</CellDate>
                                            <Cell>{AccessData.IsDBNULL(item.LoginID, "")}</Cell>
                                            <CellDate fullDate>{AccessData.IsDBNULL(item.PostingDate, "")}</CellDate>
                                            <Cell>{AccessData.IsDBNULL(item.LastUserModified, "")}</Cell>
                                            <CellDate fullDate>{AccessData.IsDBNULL(item.LastDateModified, "")}</CellDate>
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
                                    title="Quay về"
                                    onClick={debounce(() => {
                                        setTabview("g");
                                        GetListDef(1);
                                        ResetValueColumn();
                                    }, 500)}
                                >
                                    <IconsMd.MdClose size={18} />
                                </div>
                            </div>
                        </TabHeader>

                        <div className='bg-[#fff] mx-4 my-2'>
                            <ReportDetail report={itemSelect} setReport={setItemSelect} />
                        </div>
                    </div >
                ) : null
            }
        </div >
    );
}
