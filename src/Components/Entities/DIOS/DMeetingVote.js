import React, { useEffect, useRef, useState } from 'react';
import * as Icons from "react-icons/bs";
import { FaPlus } from "react-icons/fa";
import * as IconsMd from "react-icons/md";
import { GrClose } from "react-icons/gr";
import { RiEdit2Line } from "react-icons/ri";
import { IoIosTrash, IoIosCheckmarkCircle, IoMdArrowDropright } from "react-icons/io";//
import { SlOptionsVertical } from "react-icons/sl";
import moment from 'moment';
import _, { debounce } from 'lodash';
//import AccessData from '../../AccessData/AccessData';
import AccessData from '../../../AccessData/AccessData';
import Filter from '../../Container/Filter';
// import { getEndOfMonth } from '../../Helpers/filterHelpers';
import InputContainer from '../../Container/InputContainer';
import { Tab, TabHeader, TabBody, TabFooter, } from '../../Container/TabView';//TabDetail, TabSection
import { Body, Cell, CellCheckBox, Header, HeaderCell, HeaderRow, Row, Table } from '../../Common/Table';
import { Input, Label, TextSearch, Loading, Notic, Checkbox, SelectList } from '../../Common';
import DMeetingVoteOption from '../../EntityDetails/DMeetingVote/DMeetingVoteOption';
//import SalesOrderLine001Shop from '../EntityDetails/SalesOrderHeader001Shop2/SalesOrderLine001Shop';
import { AddDMeetingVote, DeleteDMeetingVote, UpdateDMeetingVote } from '../../Features/DMeetingVote';
import ReadDMeetingVote from '../../Features/DMeetingVote/ReadDMeetingVote';
//import UploadFileTest from '../Common/UploadFileTest';
//import SalesOrderLine001Shop from '../../EntityDetails/SalesOrderHeader001Shop2/SalesOrderLine001Shop';
import { useLocation, } from 'react-router-dom';//useNavigate
import { MdOutlineHowToVote } from "react-icons/md";
import Pagination from '../../Views/Pagination/Pagination';
// import { strSQLDocumentNo } from '../../../SQLQueries/DMeetingVotingDetailQueries';
import TabContent from '../../Views/TabContent/TabContent';
import RowInput from '../../Views/RowInput/RowInput';
import Button from '../../Views/Button/Button';
import RowReportEV from '../../Views/Reports/RowReportEV';
import HeaderPage from '../../Views/Menu/HeaderPage';
import InputSearchList from '../../Views/RowInput/InputSearchList';
const columnNames = ['STT', "Mã", "Tên", "Chọn nhiều phương án ?", "Thời hạn biểu quyết", "Hoàn thành", "Ngày tạo", "Ngày cập nhật", "Người cập nhật", "Người tạo", "Trạng thái bình chọn"];

export default function DMeetingVote(props) {
    const location = useLocation();
    //const nagative = useNavigate();
    const params = location.state.params;
    const codemenu = props.codemenu;
    const [UserRoles] = useState(params.UserRoles);
    const [idsql] = useState(params.tb[0].id);
    const [pwsql] = useState(params.tb[0].pw);
    const [Adminstrator] = useState(params.tb[0].Adminstrator);
    const [PageRecord] = useState(params.tb[0].PageRecord);
    const [userID] = useState(params.tb[0].UserID);
    const scrname = props.scrname;
    const [MenuRoles, setMenuRoles] = useState([]);
    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(true);
    const [notic, setNotic] = useState(null);
    const [listDef, setListDef] = useState([]);
    const [listDefVoteOption, setListDefVoteOption] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');

    const [ffContentVote, setFFContentVote] = useState('');
    const [ffRowIDVote, setFFRowIDVote] = useState(0);

    const [itemSelect, setItemSelect] = useState({});
    const [sum, setSum] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const [VoteCodeSelect, setVoteCodeSelect] = useState('');
    const OpenModal = (type, title, content, typeW, item) => {
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        if (parseInt(type) === 1) {
            setFFContentVote('');
            setFFRowIDVote(0);
            (async () => {
                await GetListVoteOption(itemSelect.DocumentNo, itemSelect.Code);
                let strcolin = "[DocumentNo],[Code],[OptionCode],[OptionName],[PostingDate],[LastDateModified],[LastUserModified],[LoginID]";
                let H = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "DMeetingVoteOption", strcolin);
                seColVO(H);
                strcolin = "[DocumentNo],[Code],[VotingCode],[UserID],[PostingDate],[LastDateModified],[LastUserModified],[LoginID]";
                H = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "DMeetingVotingDetail", strcolin);
                seColVOD(H);
            })();
        }else if (type === 400) {
            if(item){
                setVoteCodeSelect(AccessData.IsDBNULL(item.Code,""));
            }
        } else if (parseInt(type) === 11) {
            setFFContentVote('');
            setFFRowIDVote(0);
            (async () => {
                let  strSQL = `SELECT * FROM [ViewDMeetingVote] 
                 WHERE [DocumentNo] = N'${AccessData.IsDBNULL(item.DocumentNo,"")}' AND [Code]=N'${AccessData.IsDBNULL(item.Code,"")}';`;

                let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
                if (h) {
                    let list = h.value[0];                    
                    let list1 = _.uniqBy(list, function (e) {return e.Code;});
                    setItemSelect(list1[0]);
                    let strcolin = "[DocumentNo],[Code],[VotingCode],[UserID],[PostingDate],[LastDateModified],[LastUserModified],[LoginID]";
                    let H = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "DMeetingVotingDetail", strcolin);
                    seColVOD(H);
                }
                await GetListVoteOption(item.DocumentNo, item.Code);
            })();
        }
    }
    const CloseModal = () => {
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');

        setFFContentVote('');
        setFFRowIDVote(0);
        setVoteCodeSelect('');
    }
    const ReturnModal = () => {
        if (typeModal === 0) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal0 ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal0">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal0">
                        <button className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseModal()}>
                            Close
                        </button>
                        {/* <button className="bg-emerald-500 text-white active:bg-emerald-600 font-bold uppercase text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => setShowModal(false)}>
                            Save Changes
                        </button> */}
                    </div>
                </div>
            );
        } else if (typeModal === 1 || typeModal === 11) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-center max-w-[900px] md:w-screen flex-wrap px-1">
                        <div className="flex flex-wrap items-start mb-2 w-full">
                            <RowInput valueinput={ffContentVote} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 1, kind: "input", id: "RowInput01", mode: "",
                                title: "Phương án", require: " (*)", bgstyle1: "flex md:items-end mb-2 w-5/6", bgstyle2: "w-1/6 pl-2", titlestyle: "", bgstyle3: "w-5/6 px-1", borderfull: "border rounded-md", inputstyle: "inputstyle2"
                            }} HandlerChange={HandlerRowInputChange} />
                            <div className="flex items-center w-1/6 h-full">
                                {parseInt(ffRowIDVote) < 1 && ffContentVote !== "" && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) && parseInt(itemSelect.Complete) === 0 ?
                                    <div className="flex w-7 h-7 mx-1 items-center justify-center rounded-full cursor-pointer bg-green-600" title="Thêm phương án biểu quyết"
                                        onClick={debounce(() => { AddNewVoteOption(); }, 500)}>
                                        <FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />
                                    </div>
                                    : <></>}
                                {parseInt(ffRowIDVote) > 0 && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) && parseInt(itemSelect.Complete) === 0 ?
                                    <div className="flex w-7 h-7 mx-1 items-center justify-center rounded-full cursor-pointer bg-yellow-500" title="Chỉnh sửa phương án biểu quyết"
                                        onClick={debounce(() => { UpdateRowVoteOption(); }, 500)}>
                                        <RiEdit2Line size={18} color="#fff" />
                                    </div>
                                    : <></>}
                                {parseInt(ffRowIDVote) > 0 && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) && parseInt(itemSelect.Complete) === 0 ?
                                    <div className="flex w-7 h-7 mx-1 items-center justify-center rounded-full cursor-pointer bg-red-500" title="Xóa phương án biểu quyết"
                                        onClick={debounce(() => { DeleteRowVoteOption(); }, 500)}>
                                        <IoIosTrash size={18} color="#fff" />
                                    </div>
                                    : <></>}
                            </div>
                        </div>
                        <div className={`flex flex-row mb-2 w-full px-1 justify-between`}>
                            {parseInt(itemSelect.Status) === 2 ?
                                <label className='text-sm max-[500px]:text-xs font-medium text-red-700 underline cursor-pointer' onClick={debounce(() => { ChooseRowVoteOption("", 0, 1); }, 500)}>{"Bỏ bình chọn"}</label>
                                : <div className={`flex flex-row w-8 `}></div>}
                            <label className={`text-sm max-[500px]:text-xs font-medium `}>{"Record: " + parseInt(listVoteOption.length)}</label>
                        </div>
                        {/* {listVoteOption && parseInt(listVoteOption.length) > 0 ? */}
                        <div className="flex mb-2 w-full">
                            <TabContent type={0} title={"Phương án biểu quyết"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[500px]:text-[12px] max-[500px]:whitespace-nowrap" }}
                                Content={
                                    <div className="flex flex-col w-full px-1 py-2 h-[400px] max-[500px]:h-[300px] max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200 overflow-y-auto">
                                        {listVoteOption && parseInt(listVoteOption.length) > 0 && listVoteOption.map((item, i) => {
                                            let c = 0;
                                            let c2 = parseInt(item.Choosed);
                                            if (parseInt(ffRowIDVote) === parseInt(AccessData.IsDBNULL(item.RowID, 0))) { c = 1; }
                                            return (
                                                <div key={i + 1} className={`flex flex-row flex-wrap w-full px-1 py-2 hover:bg-blue-100 hover:border-blue-200 border mb-1 rounded-sm cursor-pointer relative ${c === 1 ? "bg-blue-700 border-blue-900" : `${c2 > 0 ? "bg-blue-200 border-blue-300" : "bg-gray-50 border border-gray-300 "}`}`}
                                                    onClick={debounce(() => { ClickRowVO(item); }, 500)}>
                                                    <label className={`text-sm max-[500px]:text-xs ${c === 1 ? "text-white" : ""}`}>{AccessData.IsDBNULL(item.OptionName, "")}</label>
                                                    <div className='flex w-5 h-full content-center absolute right-2 max-[500px]:right-1'>
                                                        {c2 > 0 ?
                                                            <IoIosCheckmarkCircle className='text-blue-600' size={20} onClick={debounce(() => { ChooseRowVoteOption(item.OptionCode, c2, 0); }, 500)} />
                                                            :
                                                            parseInt(itemSelect.Status) === 2 && parseInt(itemSelect.Complete) === 0 && (moment(itemSelect.FinishDate).format("DD-MM-yyyy HH:mm") >= moment(new Date()).format("DD-MM-yyyy HH:mm")) ?
                                                                <Icons.BsCircle className='text-gray-400 cursor-pointer' size={20}
                                                                    onClick={debounce(() => { ChooseRowVoteOption(item.OptionCode, c2, 0); }, 500)} />
                                                                : <></>
                                                        }
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                }
                            />
                        </div>
                        {/* : <></>} */}
                    </div>
                </div>
            );
        } else if (typeModal === 400) {
            let VOC = AccessData.IsDBNULL(VoteCodeSelect,"");
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="flex flex-row flex-wrap h-[calc(100vh-120px)] max-[500px]:h-80 py-1 item-center max-w-[900px] md:w-screen overflow-auto">
                        <RowReportEV type={0} data={params} VoteCode={VOC} setLoading={setLoading} params={{}} />
                    </div>
                </div>
            );
        }
    }
    const HandlerRowInputChange = (value, type) => {
        if (parseInt(type) === 1) {
            if (parseInt(value.length) < 51) {
                setFFContentVote(value);
            } else {
                setNotic({
                    result: "error",
                    message: `Đã nhập vượt 50 ký tự cho phép`,
                });
            }
        }else if (parseInt(type) === 2) {
            setFilters(pre => ({
                ...pre,
                FFMultiple: value,
            }))
        }
    }
    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    }
    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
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
    const [ffOption] = useState([{value:"",label:"Tất cả"},{value:"0",label:"Chọn 1 phương án"},{value:"1",label:"Chọn nhiều phương án"}]);
    const [filters, setFilters] = useState({
        FFFromDate: moment(new Date()).format('YYYY-MM-DD'),
        FFToDate: moment(new Date()).format('YYYY-MM-DD'),
        FFDocumentNo: "",
        FFUserID: userID,
        FFComplete: 0,
        FFMultiple: ''
    });

    const handleChangeFilter = (e) => {
        const { name, value } = e.target;
        setFilters(pre => ({
            ...pre,
            [name]: value,
        }))
    }
    // const handleSelectFilter = (name, value) => {
    //     setFilters((pre) => ({
    //         ...pre,
    //         [name]: value ? value : "",
    //     }));
    // };

    const GetListDef = async (p) => {
        setLoading(true);
        setTextSearch('');
        let strSQL = " ";
        if (!props.docNo) {
            strSQL = `EXECUTE [GetDMeetingVote] 
                        '${filters.FFFromDate}'
                        ,'${filters.FFToDate}'
                        ,N'${filters.FFUserID}'
                        ,N'${filters.FFDocumentNo}'
                        ,${filters.FFComplete}
                        ,N'${filters.FFMultiple}';`;
        } else {
            strSQL = `SELECT * FROM [ViewDMeetingVote] 
                    WHERE 1=1
                    AND [DocumentNo] = N'${props.docNo}'            
                    ORDER BY [RowID] DESC;`;
        }
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            let fp = 0;
            if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
            if (!props.docNo) {
                setListDefVoteOption(list);
                let list1 = _.uniqBy(list, function (e) {return e.Code;});
                let list2 = list1.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
                setListDef(list1);
                setListDefFilter(list2);
                setListRecord(list1.length);
                setFrRecord(parseInt((fp * PageRecord) + 1));
                let tr = parseInt(PageRecord * p);
                if (tr > list1.length) { tr = list1.length; }
                setToRecord(tr);
            }else{
                let list1 = _.uniqBy(list, function (e) {return e.Code;});
                let list2 = list1.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
                setListDef(list1);
                setListDefFilter(list2);
                setListRecord(list1.length);
                setFrRecord(parseInt((fp * PageRecord) + 1));
                let tr = parseInt(PageRecord * p);
                if (tr > list1.length) { tr = list1.length; }
                setToRecord(tr);
            }
        }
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

    //const savedCallback = useRef(GetListDef);
    const [listVoteOption, setListVoteOption] = useState([]);
    const GetListVoteOption = async (docno, votecode) => {
        setLoading(true);
        let strSql = `SELECT a.*, 
                ISNULL((SELECT [RowID] FROM [DMeetingVotingDetail] WHERE [UserID]=N'ADMIN' AND [DocumentNo]=a.[DocumentNo] AND [Code]=a.[Code] AND [VotingCode]=a.[OptionCode]),0) [Choosed] 
                FROM [ViewDMeetingVoteOption] a 
                WHERE a.[DocumentNo]=N'${docno}' AND a.[Code]=N'${votecode}' 
                ORDER BY a.[RowID];`;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSql);
        if (h) {
            let list = h.value[0];
            setListVoteOption(list);
        }
        setLoading(false);
    }
    const [colVO, seColVO] = useState(null);
    const [colVOD, seColVOD] = useState(null);
    const AddNewVoteOption = async () => {
        setLoading(true);
        if (AccessData.IsDBNULL(ffContentVote, "") === "") {
            setNotic({
                result: "error",
                message: `Bạn chưa nhập nội dung phương án biểu quyết`,
            });
        }
        let so = await AccessData.GenerateOrderNo(idsql, pwsql, 'DMeetingVoteOption', '');
        let n = moment(new Date()).format("yyyy-MM-DD HH:mm");
        let strSql = colVO.value[0];
        //console.log(colVO);
        strSql = strSql.replaceAll("_0DocumentNo0_", AccessData.IsDBNULL(itemSelect.DocumentNo, ""));
        strSql = strSql.replaceAll("_0Code0_", AccessData.IsDBNULL(itemSelect.Code, ""));
        strSql = strSql.replaceAll("_0OptionCode0_", AccessData.IsDBNULL(so, ""));
        strSql = strSql.replaceAll("_0OptionName0_", AccessData.IsDBNULL(ffContentVote, ""));
        strSql = strSql.replaceAll("_0PostingDate0_", n);
        strSql = strSql.replaceAll("_0LastDateModified0_", n);
        strSql = strSql.replaceAll("_0LastUserModified0_", userID);
        strSql = strSql.replaceAll("_0LoginID0_", userID);
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
            setFFContentVote("");
            setFFRowIDVote(0);
            await GetListVoteOption(AccessData.IsDBNULL(itemSelect.DocumentNo, ""), AccessData.IsDBNULL(itemSelect.Code, ""));
            setNotic({
                result: "success",
                message: `Bạn đã thêm mới ` + AccessData.IsDBNULL(ffContentVote, "") + ` thành công!!!`,
            });

        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
            });
        }
        setLoading(false);
    }
    const UpdateRowVoteOption = async () => {
        setLoading(true);
        if (AccessData.IsDBNULL(ffRowIDVote, 0) < 1) {
            setNotic({
                result: "error",
                message: `Bạn chưa chọn phương án biểu quyết cần chỉnh sửa`,
            });
        } else if (AccessData.IsDBNULL(ffContentVote, "") === "") {
            setNotic({
                result: "error",
                message: `Bạn chưa nhập nội dung phương án biểu quyết`,
            });
        }
        let strSql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "DMeetingVoteOption", "[OptionName]=N'" + AccessData.IsDBNULL(ffContentVote, '') + "',[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, '') + "'", "[RowID]=" + AccessData.IsDBNULL(ffRowIDVote, 0) + "")
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
            setFFContentVote("");
            setFFRowIDVote(0);
            await GetListVoteOption(AccessData.IsDBNULL(itemSelect.DocumentNo, ""), AccessData.IsDBNULL(itemSelect.Code, ""));
            setNotic({
                result: "success",
                message: `Bạn đã cập nhật ` + AccessData.IsDBNULL(ffContentVote, "") + ` thành công!!!`,
            });

        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
            });
        }
        setLoading(false);
    }
    const DeleteRowVoteOption = async () => {
        setLoading(true);
        if (AccessData.IsDBNULL(ffRowIDVote, 0) < 1) {
            setNotic({
                result: "error",
                message: `Bạn chưa chọn phương án biểu quyết cần xóa`,
            });
        }
        let strSql = "DELETE FROM [DMeetingVoteOption] WHERE [RowID]=" + AccessData.IsDBNULL(ffRowIDVote, 0);
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
            setFFContentVote("");
            setFFRowIDVote(0);
            await GetListVoteOption(AccessData.IsDBNULL(itemSelect.DocumentNo, ""), AccessData.IsDBNULL(itemSelect.Code, ""));
            setNotic({
                result: "success",
                message: `Bạn đã xóa ` + AccessData.IsDBNULL(ffContentVote, "") + ` thành công!!!`,
            });

        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể xóa??? ${pC.value[0].toString()}`,
            });
        }
        setLoading(false);
    }
    const ChooseRowVoteOption = async (voteoptioncode, existed, clearAll) => {
        setLoading(true);
        if (AccessData.IsDBNULL(voteoptioncode, "") === "" && parseInt(clearAll) === 0) {
            setNotic({
                result: "error",
                message: `Bạn chưa chọn phương án biểu quyết`,
            });
        }
        let dn = AccessData.IsDBNULL(itemSelect.DocumentNo, "");
        let code = AccessData.IsDBNULL(itemSelect.Code, "");
        let strSql = "";
        if (parseInt(clearAll) === 0) {
            if (parseInt(existed) < 1) {
                let Multiple = parseInt(itemSelect.Multiple);
                if (Multiple === 0) {
                    strSql = "DELETE FROM [DMeetingVotingDetail] WHERE [UserID]=N'" + AccessData.IsDBNULL(userID, "") + "' AND [DocumentNo]=N'" + dn + "' AND [Code]=N'" + code + "';";
                }
                let n = moment(new Date()).format("yyyy-MM-DD HH:mm");
                let Sql = colVOD.value[0];
                Sql = Sql.replaceAll("_0DocumentNo0_", dn);
                Sql = Sql.replaceAll("_0Code0_", code);
                Sql = Sql.replaceAll("_0VotingCode0_", AccessData.IsDBNULL(voteoptioncode, ""));
                Sql = Sql.replaceAll("_0UserID0_", userID);
                Sql = Sql.replaceAll("_0PostingDate0_", n);
                Sql = Sql.replaceAll("_0LastDateModified0_", n);
                Sql = Sql.replaceAll("_0LastUserModified0_", userID);
                Sql = Sql.replaceAll("_0LoginID0_", userID);
                strSql += Sql;
            } else {
                strSql = "DELETE FROM [DMeetingVotingDetail] WHERE [UserID]=N'" + AccessData.IsDBNULL(userID, "") + "' AND [DocumentNo]=N'" + dn + "' AND [Code]=N'" + code + "' AND [VotingCode]=N'" + AccessData.IsDBNULL(voteoptioncode, "") + "' ;";
            }
        } else if (parseInt(clearAll) === 1) {
            strSql = "DELETE FROM [DMeetingVotingDetail] WHERE [UserID]=N'" + AccessData.IsDBNULL(userID, "") + "' AND [DocumentNo]=N'" + dn + "' AND [Code]=N'" + code + "' ;";
        }
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
            setFFContentVote("");
            setFFRowIDVote(0);
            await GetListVoteOption(dn, code);
            await GetListDef(1);
            //   setNotic({
            //     result: "success",
            //     message: `Bạn đã xóa `+ AccessData.IsDBNULL(ffContentVote,"") +` thành công!!!`,
            //   });

        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể xóa??? ${pC.value[0].toString()}`,
            });
        }
        setLoading(false);
    }
    const ApproveRowVote = async () => {
        setLoading(true);
        let dn = AccessData.IsDBNULL(itemSelect.DocumentNo, "");
        let code = AccessData.IsDBNULL(itemSelect.Code, "");
        if (dn === "" || code === "") {
            setNotic({
                result: "error",
                message: `Bạn chưa chọn phương án biểu quyết cần xác nhận`,
            });
        }

        let strSql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "DMeetingVote", "[Status]=2,[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, '') + "'", "[DocumentNo]=N'" + dn + "' AND [Code]=N'" + code + "'");
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
            setFFContentVote("");
            setFFRowIDVote(0);
            await GetListDef(parseInt(PageF));
            setItemSelect([]);
            //await GetListVoteOption(AccessData.IsDBNULL(itemSelect.DocumentNo,""), AccessData.IsDBNULL(itemSelect.Code,""));
            setNotic({
                result: "success",
                message: `Bạn đã xác nhận ` + code + ` thành công!!!`,
            });

        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể xác nhận??? ${pC.value[0].toString()}`,
            });
        }
        setLoading(false);
    }
    const ReOpenRowVote = async () => {
        setLoading(true);
        let dn = AccessData.IsDBNULL(itemSelect.DocumentNo, "");
        let code = AccessData.IsDBNULL(itemSelect.Code, "");
        if (dn === "" || code === "") {
            setNotic({
                result: "error",
                message: `Bạn chưa chọn phương án biểu quyết cần mở lại`,
            });
        }

        let strSql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "DMeetingVote", "[Status]=1,[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, '') + "'", "[DocumentNo]=N'" + dn + "' AND [Code]=N'" + code + "'");
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
            setFFContentVote("");
            setFFRowIDVote(0);
            setItemSelect([]);
            await GetListDef(parseInt(PageF));
            //await GetListVoteOption(AccessData.IsDBNULL(itemSelect.DocumentNo,""), AccessData.IsDBNULL(itemSelect.Code,""));
            setNotic({
                result: "success",
                message: `Bạn đã mở lại ` + code + ` thành công!!!`,
            });

        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể mở lại??? ${pC.value[0].toString()}`,
            });
        }
        setLoading(false);
    }
    const FinishRowVote = async () => {
        setLoading(true);
        let dn = AccessData.IsDBNULL(itemSelect.DocumentNo, "");
        let code = AccessData.IsDBNULL(itemSelect.Code, "");
        if (dn === "" || code === "") {
            setNotic({
                result: "error",
                message: `Bạn chưa chọn phương án biểu quyết cần kết thúc`,
            });
        }
        let strSql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "DMeetingVote", "[Status]=100,[Complete]=1,[LastDateModified]=GETDATE(),[LastUserModified]=N'" + AccessData.IsDBNULL(userID, '') + "'", "[DocumentNo]=N'" + dn + "' AND [Code]=N'" + code + "'");
        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
        if (pC.value[0].toString() === "success") {
            setFFContentVote("");
            setFFRowIDVote(0);
            await GetListDef(parseInt(PageF));
            setItemSelect([]);
            //await GetListVoteOption(AccessData.IsDBNULL(itemSelect.DocumentNo,""), AccessData.IsDBNULL(itemSelect.Code,""));
            setNotic({
                result: "success",
                message: `Bạn đã kết thúc ` + code + ` thành công!!!`,
            });

        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể kết thúc??? ${pC.value[0].toString()}`,
            });
        }
        setLoading(false);
    }

    // useEffect(() => {
    //     savedCallback.current = GetListDef
    // })

    //console.log(itemSelect.FinishDate)
    // const handleSubmit = async () => {
    //     setLoading(true);
    //     let message = '';
    //     let result = ''

    //     if (result) {
    //         setLoading(false);
    //         setNotic({
    //             result: result,
    //             message: message
    //         });
    //         return
    //     } else {
    //         let strSql = ` UPDATE [DMeetingVote] set [Complete]=1
    //          WHERE '"+ moment(new Date()).format("yyyy-MM-DD HH:mm") + "'>=[FinishDate]`;
    //         let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    //         if (pC.value[0].toString() === "success") {
    //             ResetValueColumn();
    //             await GetListDef(1);
    //             setLoading(false);
    //             setNotic({
    //                 result: "success",
    //                 message: `Bạn đã cập nhật thành công!!!`,
    //             });
    //             return { status: "success" };
    //         } else {
    //             setNotic({
    //                 result: "error",
    //                 message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
    //             });
    //             setLoading(false);
    //         }
    //     }
    // };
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

    const ClickRowVO = (item) => {
        if (parseInt(ffRowIDVote) === parseInt(item.RowID)) {
            setFFRowIDVote(0);
            setFFContentVote("");
        } else {
            if ((parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) && parseInt(itemSelect.Complete) === 0 && (moment(itemSelect.FinishDate).format("DD-MM-yyyy HH:mm") >= moment(new Date()).format("DD-MM-yyyy HH:mm"))) {
                setFFRowIDVote(AccessData.IsDBNULL(item.RowID, 0));
                setFFContentVote(AccessData.IsDBNULL(item.OptionName, ""));
            }
        }
    }

    const ClickRow = async (item, indexTable) => {
        //console.log('check' + item)
        //console.log(Tabview)
        if (itemSelect === item) {
            setItemSelect([]);
            //console.log("ClickRow","");
        } else {
            setItemSelect(item);
            //console.log("ClickRow",item);
        }
        // else if (Tabview === "d") {}
    }

    const ReturnRowVoteOption = (item) => {
        if(item){
            let Code= AccessData.IsDBNULL(item.Code,"");
            let list = listDefVoteOption.filter((item) => {                
                return AccessData.IsDBNULL(item.Code,"")===Code;
            }).sort((a, b) => a.Checked > b.Checked ? 1 : -1);
            let record = parseInt(list.length);
            let rm = record - 2;
            let ttvote = parseInt(list[0].TotalVote);
            if(record===1){
                let cv = parseInt(list[0].COUNTVOTE);
                let w = ((cv * 100 ) / ttvote ) + "%" ;
                let scv = "";
                if(cv !==0){
                    scv = cv;
                }
                return (
                    <div className='flex flex-row h-7 w-full items-center mt-1 px-1'>
                        <div className='flex flex-row h-full w-[90%] items-center py-1 rounded-md bg-stone-100 relative'>
                            {parseInt(list[0].COUNTVOTE) > 0 ?
                                <div className={`flex flex-row h-full rounded-md bg-blue-200 absolute z-30`} style={{width:w}}></div>
                                : <></>}
                            <label className='colnowrap text-xs w-[90%] px-1 z-40'>{AccessData.IsDBNULL(list[0].OptionName, "")}</label>
                            {parseInt(list[0].Checked)>0?
                                <IoIosCheckmarkCircle className='text-blue-600 z-40' size={18} />
                            :<></>}
                        </div>
                        <div className='flex flex-row h-full w-[10%] items-center justify-center'>
                            <label className='colnowrap text-xs'>{scv}</label>
                        </div>
                    </div>
                );
            }
            else if (record > 1) {               
                let cv1 = parseInt(list[0].COUNTVOTE);
                let scv1 = "";
                if(cv1 !==0){
                    scv1 = cv1;
                }
                let cv2 = parseInt(list[1].COUNTVOTE);
                let scv2 = "";
                if(cv2 !==0){
                    scv2 = cv2;
                }
                let w1 = ((cv1 * 100)  / ttvote ) + "%" ;
                let w2 = ((cv2 * 100 ) / ttvote ) + "%" ;
                return (
                    <>
                        <div className='flex flex-row h-7 w-full items-center mt-1 px-1'>
                            <div className='flex flex-row h-full w-[90%] items-center py-1 rounded-md bg-stone-100 relative'>
                                {cv1 > 0 ?
                                    <div className={`flex flex-row h-full rounded-md bg-blue-200 absolute z-30`} style={{width:w1}}></div>
                                    : <></>}
                                <label className='colnowrap text-xs w-[90%] px-1 z-40'>{AccessData.IsDBNULL(list[0].OptionName, "")}</label>
                                {parseInt(list[0].Checked) > 0 ?
                                    <IoIosCheckmarkCircle className='text-blue-600 z-40' size={18} />
                                    : <></>}
                            </div>
                            <div className='flex flex-row h-full w-[10%] items-center justify-center'>
                                <label className='colnowrap text-xs'>{scv1}</label>
                            </div>
                        </div>
                        <div className='flex flex-row h-7 w-full items-center mt-1 px-1'>
                            <div className='flex flex-row h-full w-[90%] items-center py-1 rounded-md bg-stone-100 relative'>
                                {cv2 > 0 ?
                                    <div className={`flex flex-row h-full rounded-md bg-blue-200 absolute z-30`} style={{width:w2}}></div>
                                    : <></>}
                                <label className='colnowrap text-xs w-[90%] px-1 z-40'>{AccessData.IsDBNULL(list[1].OptionName, "")}</label>
                                {parseInt(list[1].Checked) > 0 ?
                                    <IoIosCheckmarkCircle className='text-blue-600 z-40' size={18} />
                                    : <></>}
                            </div>
                            <div className='flex flex-row h-full w-[10%] items-center justify-center'>
                                <label className='colnowrap text-xs'>{scv2}</label>
                            </div>
                        </div>
                        {rm>0?
                            <div className='flex flex-row h-7 w-full items-center px-1 mt-1'>
                                <label className='colnowrap text-[13px] text-gray-800'>{"*Còn "+rm+" phương án khác"}</label>
                            </div>
                        :<></>}
                    </>
                );
            }
        }
    }

    // const OpenDetail = async () => {
    //     if (itemSelect) {
    //         // setItem(itemSelect);
    //         setTabview("d");
    //     }
    // }
    // console.log("H "+UserCheckStatus)


    // const handleChangeFilter = (e) => {
    //     const { name, value } = e.target;
    //     setFilters(pre => ({
    //         ...pre,
    //         [name]: value,
    //     }))
    // }
    // useEffect(() => {
    //     const updateTime = async () => {
    //         await GetListDef(1)
    //     };
    //     updateTime();
    //     // Đặt setInterval để cập nhật thời gian mỗi phút(60000ms)
    //     const intervalId = setInterval(() => {
    //         savedCallback.current(1)

    //     }, 60000);
    //     let t = !props.docNo
    //         ? AccessData.CheckRolesUser(UserRoles, codemenu)
    //         : AccessData.CheckRolesUser(UserRoles, 'M0902002');

    //     setMenuRoles(t[0]);
    //     window.addEventListener('keydown', e => {
    //         // if (e.key === 'Escape') {
    //         //     setItemSelect([]);
    //         // }
    //     });
    //     return () => clearInterval(intervalId);
    // }, [props.status]);

    useEffect(() => {
        (async () => {
            setLoading(true);
            await GetListDef(1);

        })();
        let t = !props.docNo
            ? AccessData.CheckRolesUser(UserRoles, codemenu)
            : AccessData.CheckRolesUser(UserRoles, 'M0902002');

        setMenuRoles(t[0]);
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);

    return (
        <>
            {!props.docNo ? (
                <div className={props.docNo ? "h-[250px] w-screen overflow-auto pb-1" : "flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1"}>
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
                                        //CheckList(1)

                                    }, 500)}
                                >
                                    <Icons.BsArrowClockwise size={18} color="#fff" />
                                </div>
                                    <>
                                        {/* 
                                {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                                    <AddDMeetingVote
                                        idsql={idsql}
                                        pwsql={pwsql}
                                        ResetValueColumn={ResetValueColumn}
                                        GetListDef={GetListDef}
                                        PageF={PageF}
                                        listDef={listDef}
                                        //ResponsibilityCenter={ResponsibilityCenter}
                                        // Location={Location}
                                        // SourceCode={srcOrder}
                                        //EmployeeNo={Employee}
                                        userID={userID}
                                        docNo={''}
                                    />
                                ) : (null)}
                                {itemSelect.LoginID === userID && parseInt(itemSelect.RowID) > 0 && (parseInt(itemSelect.Complete) === 0 && moment(itemSelect.FinishDate).format("DD-MM-yyyy HH:mm") > moment(new Date()).format("DD-MM-yyyy HH:mm")) && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                    <UpdateDMeetingVote
                                        idsql={idsql}
                                        pwsql={pwsql}
                                        ResetValueColumn={ResetValueColumn}
                                        GetListDef={GetListDef}
                                        PageF={PageF}
                                        itemSelect={itemSelect}
                                        listDef={listDef}
                                        UserID={userID}
                                        // ResponsibilityCenter={ResponsibilityCenter}
                                        // Location={Location}
                                        // SourceCode={srcOrder}
                                        setNotic={setNotic}
                                        docNo={''}

                                    />
                                ) : (null)}
                                {moment(itemSelect.FinishDate).format("DD-MM-yyyy HH:mm") > moment(new Date()).format("DD-MM-yyyy HH:mm") && parseInt(itemSelect.Complete) === 0 && itemSelect.LoginID === userID && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                                    <DeleteDMeetingVote
                                        itemSelect={itemSelect}
                                        idsql={idsql}
                                        pwsql={pwsql}
                                        GetListDef={GetListDef}
                                        ResetValueColumn={ResetValueColumn}
                                        PageF={PageF}
                                        setNotic={setNotic}
                                    />
                                ) : (null)}

                                {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                                    parseInt(MenuRoles.Read) === 1) ? (
                                    <div
                                        className="divbutonH bg-[#0F3ED5]"
                                        title="Xem thông tin cuộc biểu quyết"
                                        onClick={() => {
                                            OpenDetail();
                                        }}
                                    >
                                        <Icons.BsInfo size={20} color="#fff" />
                                    </div>
                                ) : null}
                                <UploadFileTest idsql={idsql} pwsql={pwsql} path={URLUploadFile} /> 
                                */}
                                    </>
                                <div className="flex ml-auto">
                                    {/* <TextSearch1 value={textSearch} onChange={searchListDef} /> */}
                                                  <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                                    setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                                </div>
                                <Filter handleFilter={handleFilter}>
                                    <InputContainer type="filter">
                                        <div className="w-1/3">
                                            <Label name='Từ Ngày' right />
                                        </div>
                                        <div className="w-2/3 border-[#d6d6d6] border-[1px] rounded-sm">
                                            <div className="relative mt-auto">
                                                <Input id='FFFromDate' name='FFFromDate' type="date" value={filters.FFFromDate} onChange={handleChangeFilter} />
                                            </div>
                                        </div>
                                    </InputContainer>
                                    <InputContainer type="filter">
                                        <div className="w-1/3">
                                            <Label name='Đến Ngày' right />
                                        </div>
                                        <div className="w-2/3 border-[#d6d6d6] border-[1px] rounded-sm">
                                            <div className="relative mt-auto">
                                                <Input id='FFToDate' name='FFToDate' type="date" value={filters.FFToDate} onChange={handleChangeFilter} />
                                            </div>
                                        </div>
                                    </InputContainer>
                                    <InputContainer type="filter">
                                        <div className="w-1/3">
                                            <Label name="Cuộc họp:" right />
                                        </div>
                                        <div className="w-2/3 border-[#d6d6d6] border-[1px] rounded-sm">
                                            <div className="relative mt-auto">
                                                <Input id='FFDocumentNo' name='FFDocumentNo' type="text" value={filters.FFDocumentNo} onChange={handleChangeFilter} />
                                            </div>
                                        </div>
                                    </InputContainer>
                                    <InputContainer type="filter">
                                        <div className="w-1/3">
                                            <Label name="UserID:" right />
                                        </div>
                                        <div className="w-2/3 border-[#d6d6d6] border-[1px] rounded-sm">
                                            <div className="relative mt-auto">
                                                <Input id='FFUserID' name='FFUserID' type="text" readOnly={Adminstrator === 1 ? false : true} value={filters.FFUserID} onChange={handleChangeFilter} />
                                            </div>
                                        </div>
                                    </InputContainer>
                                    <InputContainer type="filter">
                                        <div className="w-1/3">
                                            <Label name="Hoàn thành:" right/>
                                        </div>
                                        <div className="w-2/3 border-[#d6d6d6] border-b-[1px]">
                                            {parseInt(filters.FFComplete) === 0 ?
                                                <IconsMd.MdOutlineCheckBoxOutlineBlank className="text-blue-800 cursor-pointer" size={18} onClick={()=>{setFilters(pre => ({...pre,FFComplete: 1,}))}}/>
                                                :
                                                <IconsMd.MdOutlineCheckBox className="text-blue-800 cursor-pointer" size={18} onClick={()=>{setFilters(pre => ({...pre,FFComplete: 0,}))}}/>
                                            }
                                        </div>
                                    </InputContainer>
                                    <div className="flex items-center w-80 mb-4">
                                        <RowInput valueinput={filters.FFMultiple} List={ffOption} type={0} params={{readOnly: false, allowClear: false, showSearch: false, type: 2, kind: "select", id: "RowInput09", mode: "",
                                            title: "Tùy chọn:", stylerequire: "", bgstyle1: "flex items-end mb-2 w-full", bgstyle2: "w-1/3", titlestyle: "block text-right mb-1 mb-0 pl-1 pr-4 text-[12px]", bgstyle3: "w-2/3", inputstyle: ""}} 
                                            HandlerChange={HandlerRowInputChange} />
                                    </div>
                                </Filter>
                            </TabHeader>
                            <TabBody>
                                <>
                                {/* <Table>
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
                                                let cs = "";
                                                let st = parseInt(item.Complete);
                                                if (moment(item.FinishDate).format("DD-MM-yyyy HH:mm") <= moment(new Date()).format("DD-MM-yyyy HH:mm")) {st = 1;}
                                                switch (st) {
                                                    case 1: cs = "trSt100"; break;
                                                    case 3: cs = "rowStt3"; break;
                                                    case 4: cs = "rowStt4"; break;
                                                    case 5: cs = "rowStt5"; break;
                                                    case 6: cs = "rowStt6"; break;
                                                    case 7: cs = "rowStt7"; break;
                                                    case 8: cs = "rowStt8"; break;
                                                    case 9: cs = "rowStt9"; break;
                                                    default: cs = "";
                                                }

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
                                                        <Cell>{AccessData.IsDBNULL(item.Code, "")}</Cell>
                                                        <Cell>{AccessData.IsDBNULL(item.Name, "")}</Cell>
                                                        <CellCheckBox value={item.Multiple} />
                                                        <Cell>{AccessData.IsDBNULL(moment(item.FinishDate).format('DD/MM/yyyy HH:mm'), "")}</Cell>
                                                        <CellCheckBox value={item.Complete} />
                                                        <Cell>{AccessData.IsDBNULL(moment(item.PostingDate).format('DD/MM/yyyy HH:mm'), "")}</Cell>
                                                        <Cell>{AccessData.IsDBNULL(moment(item.LastDateModified).format('DD/MM/yyyy HH:mm'), "")}</Cell>
                                                        <Cell>{AccessData.IsDBNULL(item.LastUserModified, "")}</Cell>
                                                        <Cell>{AccessData.IsDBNULL(item.LoginID, "")}</Cell>
                                                        <Cell>{(moment(item.FinishDate).format("DD-MM-yyyy HH:mm") > moment(new Date()).format("DD-MM-yyyy HH:mm")) ? AccessData.IsDBNULL(item.dComplete, "") : 'Bình chọn đã kết thúc'}</Cell>

                                                    </Row>
                                                );
                                            })}
                                    </Body>
                                </Table> */}
                                </>
                                <div className='flex flex-row flex-wrap h-full w-full overflow-auto content-start'>
                                        {listDefFilter.map((item, index) => {
                                            let VO = AccessData.IsDBNULL(item.Code,"");
                                            let vname = AccessData.IsDBNULL(item.VoteName,"");
                                            return (
                                                <div key={index} className={`flex flex-row flex-wrap bg-white justify-center border-2 ${parseInt(item.Complete)===1?"border-green-500":"border-gray-200"} shadow-md shadow-gray-300 rounded-md w-80 p-2 mr-4 mb-4`}>
                                                    <div className='flex flex-row h-3 w-full items-center px-1 z-30 relative'>
                                                        <label className='colnowrap text-[10px] text-gray-400 pr-4'>
                                                            <b>{"[#" + AccessData.IsDBNULL(item.DocumentNo,"") +"] "}</b>{AccessData.IsDBNULL(item.Name,"")}</label>
                                                        {parseInt(item.Complete) !== 1 ?
                                                            <div className='flex flex-row items-center justify-center absolute h-7 w-7 -right-1 top-0 hover:bg-slate-300 rounded-full cursor-pointer'
                                                                title='Nhấn để xem chi tiết' onClick={debounce(()=>{OpenModal(11,"[" + VO+"] " + vname,"","",item)},500)}>
                                                                <SlOptionsVertical className='text-black' size={16} />
                                                            </div>
                                                            : <></>}
                                                    </div>
                                                    <div className='flex flex-row h-7 w-full items-center pl-1 pr-2'>
                                                        <label className='colnowrap text-sm font-semibold'>{vname}</label>
                                                    </div>
                                                    <div className='flex flex-row h-5 w-full items-center px-1'>
                                                        <label className='colnowrap text-[10px] text-gray-400'>{"Kết thúc "}<b>{moment(item.FinishDate).format('HH:mm DD/MM/yyyy')}</b></label>
                                                    </div>
                                                    {parseInt(item.Multiple) === 1 ?
                                                        <div className='flex flex-row h-5 w-full items-center px-1'>
                                                            <label className='colnowrap text-[10px] text-gray-400'>{"Chọn nhiều phương án"}</label>
                                                        </div>
                                                        : <></>}
                                                    {parseInt(item.TotalVote) > 0 ?
                                                        <div className='flex flex-row h-6 w-full items-center px-1'>
                                                            <label className='flex flex-row colnowrap text-xs text-blue-700 cursor-pointer'
                                                                onClick={debounce(()=>{OpenModal(400,"Chi tiết biểu quyết [" + vname+"]","","",item)},500)}>{parseInt(item.TotalVote) + " người bình chọn "}
                                                                <IoMdArrowDropright className='text-blue-700' size={18} />
                                                            </label>
                                                        </div>
                                                        : <></>}
                                                    <div className='flex flex-col flex-wrap w-full pb-1'>
                                                        {ReturnRowVoteOption(item)}
                                                    </div> 
                                                    <div className='flex flex-row h-7 w-full items-center px-1 mt-1'>
                                                        <label className='colnowrap text-[10px] text-gray-400'>{"Được tạo bởi "}<b>{AccessData.IsDBNULL(item.LoginID,"")}</b></label>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                </div>
                            </TabBody>
                            <TabFooter>
                                <div className="flex ml-auto">
                                    {/* <div className="divPagination">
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
                                    </div> */}
                                    <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />                                </div>
                            </TabFooter>
                        </Tab>
                    ) : null
                    }
                    {
                        Tabview === "d" &&
                            (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                                {/* <Tab>
                                    <TabHeader> */}
                                <div className="flex flex-wrap w-full items-center cursor-pointer py-2">
                                    <div className="flex">
                                        <div
                                            className="divbutonH bg-[#fc0b03] hover:bg-[#c20600]"
                                            title="Đóng tab"
                                            onClick={() => {
                                                setTabview("g");
                                                ResetValueColumn();
                                            }}
                                        >
                                            <IconsMd.MdClose size={18} color="#fff" />
                                        </div>
                                    </div>
                                </div>
                                {/* </TabHeader> */}

                                {/* <TabDetail> */}
                                <div className="flex flex-wrap w-full items-center mb-1">
                                    <TabContent type={0} title={"Thông tin biểu quyết"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                        Content={
                                            <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                                {/* <InputContainer type='detail2'><div className='w-2/5 pl-2'><Label name='Mã cuộc họp/hội nghị:' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold text-[#fc0b03]' name={itemSelect.DocumentNo} /></div></InputContainer> */}
                                                <InputContainer type='detail2'><div className='w-2/5 pl-2'><Label name='Mã:' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold text-[#fc0b03]' name={itemSelect.Code} /></div></InputContainer>
                                                <InputContainer type='detail2'><div className='w-3/5 pl-2'><Label name='Tên, nội dung, tiêu đề:' /></div><div className='w-4/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold' name={itemSelect.Name} /></div></InputContainer>
                                                <InputContainer type='detail2'><div className='w-3/5 pl-2'><Label name='Chọn nhiều phương án ?:' /></div><div className='w-4/5 border-[#d6d6d6] border-b-[1px] bg-white'><Checkbox value={itemSelect.Multiple} /></div></InputContainer>
                                                <InputContainer type='detail2'><div className='w-2/5 pl-2'><Label name='Thời hạn biểu quyết:' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold' name={moment(itemSelect.FinishDate).format("DD-MM-yyyy HH:mm")} /></div></InputContainer>
                                                <InputContainer type='detail2'><div className='w-2/5 pl-2'><Label name='Tổng lượng bình chọn:' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold' name={sum ? sum : 0} /></div></InputContainer>
                                                <InputContainer type='detail2'><div className='w-2/5 pl-2'><Label name='Trạng thái:' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold' name={(moment(itemSelect.FinishDate).format("DD-MM-yyyy HH:mm") > moment(new Date()).format("DD-MM-yyyy HH:mm")) ? itemSelect.dComplete : `Bình chọn đã kết thúc`} /></div></InputContainer>
                                                <InputContainer type='detail2'><div className='w-2/5 pl-2'><Label name='ngày cập nhật:' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold' name={moment(itemSelect.LastDateModified).format("DD-MM-yyyy HH:mm")} /></div></InputContainer>
                                                <InputContainer type='detail2'><div className='w-2/5 pl-2'><Label name='người cập nhật:' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold' name={itemSelect.LastUserModified} /></div></InputContainer>
                                                <InputContainer type='detail2'><div className='w-2/5 pl-2'><Label name='người tạo:' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold' name={itemSelect.LoginID} /></div></InputContainer>
                                                <InputContainer type='detail2'><div className='w-2/5 pl-2'><Label name='Ngày tạo:' /></div><div className='w-3/5 border-[#d6d6d6] border-b-[1px] bg-white'><Label className='font-bold' name={moment(itemSelect.PostingDate).format("DD-MM-yyyy HH:mm")} /></div></InputContainer>
                                            </div>
                                        }
                                    />
                                </div>
                                {/* </TabDetail> */}
                                {/* Sales Order Line 001 Shop */}
                                <div className="flex flex-wrap w-full items-center mb-1">
                                    <TabContent type={0} title={"Phương án biểu quyết"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                        Content={
                                            <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                                {/* // <TabSection> */}
                                                <DMeetingVoteOption
                                                    idsql={idsql}
                                                    pwsql={pwsql}
                                                    PageRecord={PageRecord}
                                                    MenuRoles={MenuRoles}
                                                    setLoading={setLoading}
                                                    docNo={itemSelect.DocumentNo}
                                                    Code={itemSelect.Code}
                                                    Multiple={itemSelect.Multiple}
                                                    UserID={userID}
                                                    LoginID={itemSelect.LoginID}
                                                    Complete={itemSelect.Complete}
                                                    FinishDate={moment(itemSelect.FinishDate).format("DD-MM-yyyy HH:mm")}
                                                    item={itemSelect}
                                                    setSum={setSum}
                                                //mainResponsibilityCenter={itemSelect.ResponsibilityCenter}
                                                />
                                                {/* // </TabSection> */}
                                            </div>
                                        }
                                    />
                                </div>
                                {/* </Tab> */}
                            </div>
                        ) : null
                    }
                    {loading === true ? <Loading /> : null}
                    {notic?.result ? (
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
                    ) : null}
                    {showModal === true && !notic?.result ? (
                        <>
                            <div className="modal" id="md1">
                                <div className="modaldiv2">
                                    {ReturnModal()}
                                </div>
                            </div>
                            <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                        </>
            ) : (null)}
                </div >
            ) : (
                <>
                    {/* <div className="flex w-full h-4 items-center py-1 bg-[#b0dbff]">
                        <Icons.BsFillPinAngleFill size={12} color="#0000db" />
                        <Label
                            className="font-semibold text-[#0202d1]"
                            name="Danh sách cuộc biểu quyết"
                        />
                    </div> */}
                    {/* Features */}
                    <div className="flex flex-wrap w-screen items-center cursor-pointer py-1">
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
                        {parseInt(props.status) === 4 && (moment(props.itemheader.EndingDate).format("yyyy-MM-DD HH:mm") > moment(new Date()).format("yyyy-MM-DD HH:mm")) && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <AddDMeetingVote
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                listDef={listDef}
                                //ResponsibilityCenter={ResponsibilityCenter}
                                // Location={Location}
                                // SourceCode={srcOrder}
                                //EmployeeNo={Employee}
                                userID={userID}
                                docNo={props.docNo}
                            />
                        ) : (null)}
                        {itemSelect.LoginID === userID && (moment(props.itemheader.EndingDate).format("yyyy-MM-DD HH:mm") > moment(new Date()).format("yyyy-MM-DD HH:mm")) && (parseInt(itemSelect.Complete) === 0 && moment(itemSelect.FinishDate).format("DD-MM-yyyy HH:mm") > moment(new Date()).format("DD-MM-yyyy HH:mm")) && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <UpdateDMeetingVote
                                idsql={idsql}
                                pwsql={pwsql}
                                ResetValueColumn={ResetValueColumn}
                                GetListDef={GetListDef}
                                PageF={PageF}
                                itemSelect={itemSelect}
                                listDef={listDef}
                                UserID={userID}
                                // ResponsibilityCenter={ResponsibilityCenter}
                                // Location={Location}
                                // SourceCode={srcOrder}
                                setNotic={setNotic}
                                docNo={props.docNo}
                            />
                        ) : (null)}
                        {moment(itemSelect.FinishDate).format("yyyy-MM-DD HH:mm") > moment(new Date()).format("yyyy-MM-DD HH:mm") && (moment(props.itemheader.EndingDate).format("yyyy-MM-DD HH:mm") > moment(new Date()).format("yyyy-MM-DD HH:mm")) && parseInt(itemSelect.Complete) === 0 && itemSelect.LoginID === userID && parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <DeleteDMeetingVote
                                itemSelect={itemSelect}
                                idsql={idsql}
                                pwsql={pwsql}
                                GetListDef={GetListDef}
                                ResetValueColumn={ResetValueColumn}
                                PageF={PageF}
                                setNotic={setNotic}
                            />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 &&
                            (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                            <ReadDMeetingVote
                                itemSelect={itemSelect}
                                idsql={idsql}
                                pwsql={pwsql}
                            />
                        ) : null}
                        {parseInt(itemSelect.RowID) > 0 &&
                            (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1 || parseInt(MenuRoles.Edit) === 1 || parseInt(MenuRoles.Delete) === 1)
                            ? (
                                <div className="divbutonH bg-[#0F3ED5]" title='Phương án biểu quyết'
                                    onClick={debounce(() => { OpenModal(1, "[#" + itemSelect.Code + "] " + itemSelect.Name, "", "", itemSelect) }, 500)} >
                                    <MdOutlineHowToVote size={18} color="#fff" />
                                </div>
                            ) : null}
                        <div className="flex ml-auto">
                            {parseInt(itemSelect.RowID) > 0 && (parseInt(itemSelect.Status) === 0 || parseInt(itemSelect.Status) === 1) && parseInt(itemSelect.COUNTVOTE) < 1 && parseInt(itemSelect.Complete) === 0 && (moment(itemSelect.FinishDate).format("DD-MM-yyyy HH:mm") >= moment(new Date()).format("DD-MM-yyyy HH:mm")) ?
                                <div className="flex flex-row mr-1">
                                    <Button type={1} {...props} item={null} hide={false} title={"Xác nhận"} HandleButtonClick={ApproveRowVote} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "" }} />
                                </div>
                                : <></>}
                            {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) === 2 && parseInt(itemSelect.COUNTVOTE) < 1 && parseInt(itemSelect.Complete) === 0 && (moment(itemSelect.FinishDate).format("DD-MM-yyyy HH:mm") >= moment(new Date()).format("DD-MM-yyyy HH:mm")) ?
                                <div className="flex flex-row mr-1">
                                    <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpenRowVote} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "" }} />
                                </div>
                                : <></>}
                            {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Status) !== 100 && parseInt(itemSelect.Complete) === 0 ?
                                <div className="flex flex-row mr-1">
                                    <Button type={1} {...props} item={null} hide={false} title={"Kết thúc"} HandleButtonClick={FinishRowVote} params={{ bgstyle1: "hover:bg-green-200", titlestyle: "" }} />
                                </div>
                                : <></>}
                        </div>
                        {/* {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 ||
                            parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin đơn hàng bán buôn (Shop)"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <Icons.BsInfo size={20} color="#fff" />
                            </div>
                        ) : null} */}
                        {/* <UploadFileTest idsql={idsql} pwsql={pwsql} path={URLUploadFile} /> */}
                        <div className="flex ml-auto">
                            {/* <TextSearch1 value={textSearch} onChange={searchListDef} /> */}
                                          <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                        </div>
                    </div>
                    <div className="h-[200px] w-screen overflow-auto pb-1">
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
                                        let cs = "";
                                        let st = parseInt(item.Complete);
                                        if (moment(item.FinishDate).format("DD-MM-yyyy HH:mm") <= moment(new Date()).format("DD-MM-yyyy HH:mm")) {
                                            st = 1;
                                        }
                                        switch (st) {
                                            case 1: cs = "trSt100"; break;
                                            case 3: cs = "rowStt3"; break;
                                            case 4: cs = "rowStt4"; break;
                                            case 5: cs = "rowStt5"; break;
                                            case 6: cs = "rowStt6"; break;
                                            case 7: cs = "rowStt7"; break;
                                            case 8: cs = "rowStt8"; break;
                                            case 9: cs = "rowStt9"; break;
                                            default: cs = "";
                                        }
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
                                                {/* <Cell>{AccessData.IsDBNULL(item.DocumentNo, "")}</Cell> */}
                                                <Cell>{AccessData.IsDBNULL(item.Code, "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(item.Name, "")}</Cell>
                                                <CellCheckBox value={item.Multiple} />
                                                <Cell>{AccessData.IsDBNULL(moment(item.FinishDate).format('DD/MM/yyyy HH:mm'), "")}</Cell>
                                                <CellCheckBox value={item.Complete} />
                                                {/* <Cell>{<MdOutlineHowToVote title='Xem phương án biểu quyết' size={20} className='text-blue-800 m-auto cursor-pointer' />}</Cell> */}
                                                <Cell>{AccessData.IsDBNULL(moment(item.PostingDate).format('DD/MM/yyyy HH:mm'), "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(moment(item.LastDateModified).format('DD/MM/yyyy HH:mm'), "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(item.LastUserModified, "")}</Cell>
                                                <Cell>{AccessData.IsDBNULL(item.LoginID, "")}</Cell>
                                                <Cell>{(moment(item.FinishDate).format("DD-MM-yyyy HH:mm") > moment(new Date()).format("DD-MM-yyyy HH:mm")) ? AccessData.IsDBNULL(item.dComplete, "") : 'Bình chọn đã kết thúc'}</Cell>

                                            </Row>
                                        );
                                    })}
                            </Body>
                        </Table>
                    </div>
                    <TabFooter>
                        <div className="flex ml-auto">
                            {/* <div className="divPagination">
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
                            </div> */}
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />                        </div>
                    </TabFooter>
                    {loading === true ? <Loading /> : null}
                    {showModal === true ? (
                        <>
                            <div className="modal" id="md1">
                                <div className="modaldiv2">
                                    {ReturnModal()}
                                </div>
                            </div>
                            <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                        </>
                    ) : (null)}
                    {notic?.result ? (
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
                    ) : null}
                </>
            )}

        </>
    );
}
