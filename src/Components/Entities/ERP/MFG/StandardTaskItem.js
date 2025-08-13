import { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import {MdOutlineCheckBox} from "react-icons/md";
import { GrClose } from "react-icons/gr";
import {TfiFilter} from "react-icons/tfi";
import { FaPlus } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import {BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
// import {RiEdit2Line} from "react-icons/ri";
// import { FaPlus } from "react-icons/fa";
// import { IoIosTrash } from "react-icons/io";
import moment from "moment";
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
// import Loading2 from '../../../Assets/Loading2.gif';
import { debounce } from "lodash";
import RowInput from "../../../Views/RowInput/RowInput";
import Button from "../../../Views/Button/Button";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";

export default function StandardTaskItem(props) {
    // const nagative = useNavigate(); 
    // const codemenu =  useState(props.codemenu);   
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    //const [userID] = useState(props.data.tb[0].UserID);
    // const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    //const [userPWD] = useState(props.data.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.data.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.data.tb[0].URLDownload);
    // const [URLUploadFile] = useState(props.data.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(props.data.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(props.data.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(props.data.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(props.data.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(props.data.tb[0].TicketFileUpload);
    // const [Employee] = useState(props.data.tb[0].EmployeeNo);
    // const [srcOrder] = useState(props.data.tb[0].SourceCode);
    // const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.data.tb[0].UserID+ "|" + props.data.tb[0].Role);
    // const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.data.tb[0].sessionlog);
    // const [SRT] = useState(props.data.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.data.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.data.tb[0].LocationCode);
    // const [employeeName] = useState(props.data.tb[0].EmployeeName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport);
    const [type] = useState(props.type);
    // const [title] = useState(props.title);
    // const [params] = useState(props.params);
    const [header, setHeader] = useState(props.header);

    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const OpenModal = (type,title,content,typeW,item) =>{
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        if (type === 1) {  
            (async () => {
                await GetListItem(); 
            })();
            ResetValueColumn();
        } else if (type === 2||type === 22) {
            if(item){
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setStandardTaskCode(AccessData.IsDBNULL(item.StandardTaskCode, ''));
                setInventoryType(AccessData.IsDBNULL(item.InventoryType, 0));
                setItemNo(AccessData.IsDBNULL(item.ItemNo, ''));
                setUnitofMeasureCode(AccessData.IsDBNULL(item.UnitofMeasureCode, ''));
                setQtyperUnitofMeasure(AccessData.IsDBNULL(item.QtyperUnitofMeasure, 0));
                setQuantity(AccessData.IsDBNULL(item.Quantity, 0));
                setUnitCost(AccessData.IsDBNULL(item.UnitCost, 0));
                setDirectLaborCost(AccessData.IsDBNULL(item.DirectLaborCost, 0));
                setIndirectLaborCost(AccessData.IsDBNULL(item.IndirectLaborCost, 0));
                setOtherCost(AccessData.IsDBNULL(item.OtherCost, 0));
                setFromDate(AccessData.IsDBNULL(item.FromDate, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                setToDate(AccessData.IsDBNULL(item.ToDate, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));
                setRunTime(AccessData.IsDBNULL(item.RunTime, 0));
                setWaitTime(AccessData.IsDBNULL(item.WaitTime, 0));
                setSetupTime(AccessData.IsDBNULL(item.SetupTime, 0));
                setMoveTime(AccessData.IsDBNULL(item.MoveTime, 0));
                setBlocked(AccessData.IsDBNULL(item.Blocked, 0));
            }
        }
    }
    const CloseModal = () =>{
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
    }
    const ReturnModal = () =>{
        if(typeModal===0){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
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
        }
        else if(typeModal===1 || typeModal===2){
            let bgro = "";
            if(typeModal===2 || typeModal===22){bgro = "bg-gray-100 text-gray-500";}
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1">
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={ItemNo} List={ListItem} type={0} params={{ readOnly: typeModal===2 || typeModal===22?true:false, allowClear: false, type: 0, kind: "selectwitem", id: "RowInput01", mode: "", 
                                title: "Mã",require:" (*)",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: `` }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={Quantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 3, kind: "decimal", id: "RowInput04", mode: "", 
                                title: "Số lượng",require:" (*)",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={UnitofMeasureCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 1, kind: "input", id: "RowInput02", mode: "", 
                                title: "ĐVT",require:" (*)",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>      
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={QtyperUnitofMeasure} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false,showSearch:false, type: 2, kind: "decimal", id: "RowInput03", mode: "",  
                                title: "Slg quy đổi",require:" (*)",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={UnitCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 4, kind: "decimal", id: "RowInput05", mode: "", 
                                title: "Giá vốn",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={DirectLaborCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 5, kind: "decimal", id: "RowInput05", mode: "", 
                                title: "DirectLaborCost",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>   
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={IndirectLaborCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 6, kind: "decimal", id: "RowInput06", mode: "", 
                                title: "IndirectLaborCost",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={OtherCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 7, kind: "decimal", id: "RowInput07", mode: "", 
                                title: "OtherCost",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={FromDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 8, kind: "date", id: "RowInput08", mode: "", 
                                title: "FromDate",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={ToDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 9, kind: "date", id: "RowInput09", mode: "", 
                                title: "ToDate",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={RunTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 10, kind: "decimal", id: "RowInput10", mode: "", 
                                title: "RunTime",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={WaitTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 11, kind: "decimal", id: "RowInput11", mode: "", 
                                title: "WaitTime",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={SetupTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 12, kind: "decimal", id: "RowInput12", mode: "", 
                                title: "SetupTime",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>                        
                        <div className="flex items-center mb-2 w-1/2 max-[700px]:w-full">
                            <RowInput valueinput={MoveTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 13, kind: "decimal", id: "RowInput13", mode: "", 
                                title: "MoveTime",bgstyle1: "div2 ", bgstyle2: "divtitle2", titlestyle: "", bgstyle3: "divinputstyle2",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>   

                       </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}                          
                        {parseInt(RowID) > 0 &&  typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)} 
                    </div>
                </div>
            );
        }
        else if(typeModal===104){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => {Delete(itemSelect)},500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {CloseModal();ResetValueColumn();}}>
                            No
                        </button>
                    </div>
                </div>
            );
        }
        else if(typeModal===500){//Form filter
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
                            <BsSearch size={16} color='#fff' className='mr-1'/>
                            Tìm kiếm
                        </button>
                    </div>
                </div>
            );
        }
    }
    const [showNotic, setShowNotic] = useState(false);
    const [typeNotic, setTypeNotic] = useState(0);
    const [typeWNotic, setTypeWNotic] = useState('');
    const [titleNotic, setTitleNotic] = useState('');
    const [contentNotic, setContentNotic] = useState('');
    const OpenNotic = (type,title,content,typeW,item) =>{
        setShowNotic(true);
        setTypeNotic(type);
        setTitleNotic(title);
        setContentNotic(content);
        setTypeWNotic(typeW.toLowerCase());
    }
    const CloseNotic = () =>{
        setShowNotic(false);
        setTypeNotic(0);
        setTitleNotic('');
        setContentNotic('');
        setTypeWNotic('');
    }
    const ReturnNotic = () => {
        if (typeNotic === 0 || typeNotic === 1) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg max-[700px]:text-sm font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
                        {typeNotic === 1 ? (
                            <button className="btnCloseModal"
                                onClick={() => { CloseNotic(); props.HandlerWorkingLine(0); }}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                            </button>
                        ) : (
                            <button className="btnCloseModal"
                                onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                            </button>
                        )}
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentNotic}
                        </p>
                    </div>
                    <div className="footerModal">
                        {typeNotic === 1 ? (
                            <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => { CloseNotic(); props.HandlerWorkingLine(0); }}>
                                Close
                            </button>
                        ) : (
                            <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => CloseNotic()}>
                                Close
                            </button>
                        )}

                    </div>
                </div>
            );
        }
    }
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }
    const ResetValueColumn = () => { 
        let now = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
        setRowID(0);
        setStandardTaskCode(AccessData.IsDBNULL(header.Code,""));
        setInventoryType(0);
        setItemNo('');
        setUnitofMeasureCode('');
        setQtyperUnitofMeasure(0);
        setQuantity(0);
        setUnitCost(0);
        setDirectLaborCost(0);
        setIndirectLaborCost(0);
        setOtherCost(0);
        setFromDate(now);
        setToDate(now);
        setRunTime(0);
        setWaitTime(0);
        setSetupTime(0);
        setMoveTime(0);
        setBlocked(0);        

        setItemSelect([]);
    }
    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    // const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const GetListDef = async (p) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        // setTextSearch('');
        let strSQL = `SELECT 
        a.[RowID] RowID
        ,a.[Standard Task Code] StandardTaskCode
        ,a.[Inventory Type] InventoryType
        ,a.[Item No_] ItemNo
        ,a.[Unit of Measure Code] UnitofMeasureCode
        ,a.[Qty_ per Unit of Measure] QtyperUnitofMeasure
        ,a.[Quantity] Quantity
        ,a.[Unit Cost] UnitCost
        ,a.[Direct Labor Cost] DirectLaborCost
        ,a.[Indirect Labor Cost] IndirectLaborCost
        ,a.[Other Cost] OtherCost
        ,a.[From Date] FromDate
        ,a.[To Date] ToDate
        ,a.[Run Time] RunTime
        ,a.[Wait Time] WaitTime
        ,a.[Setup Time] SetupTime
        ,a.[Move Time] MoveTime
        ,a.[Blocked] Blocked
        ,i.[Name] ItemName
        ,u.[Description] UOMName
    FROM [Standard Task Item] a 
    LEFT JOIN [Item] i WITH(Nolock) ON a.[Item No_]=i.[No_]
    LEFT JOIN [Unit of Measure] u WITH(Nolock) ON a.[Unit of Measure Code]=u.[Code]
    ORDER BY a.[RowID]`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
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
        }
        setLoading(false);        
    }
    const NextPreviousList = (p) =>{
        setLoading(true);
        setListDefFilter([]); 
        let fp = p - 1;
        if(PageRecord * p > listDef.length){
            fp = Math.ceil((listDef.length/PageRecord))-1;
            p=listDef.length/PageRecord;
        }        
        if(fp<0){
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
    //     setListDefFilter([]);
    //     let fp = PageF -1; 
    //     if (text) {
    //         const newData = listDef.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).map(x => {
    //                 te += item[x] + ";";
    //             });    
    //             te = te.toString().toLowerCase();
    //             const textData = text.replaceAll('%','.*').toLowerCase();                
    //             let regex = new RegExp(textData);
    //             return regex.test(te)===true;
    //         });
    //         setListDefFilter(newData);
    //         setListRecord(newData.length);                     
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if(tr > newData.length){tr=newData.length;}
    //         setToRecord(tr);
    //     }else{
    //         setListDefFilter(listDef);
    //         setListRecord(listDef.length);            
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if(tr > listDef.length){tr=listDef.length;}
    //         setToRecord(tr);
    //     }
    // }
    const ClickRow = async (item) =>{
        //if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
            }else{
                setItemSelect(item);
            }
        //}
    }
    
    const HandlerRowInputChange = (value,type,item) => {
        if(parseInt(type)===0){
            CaseItemNo(AccessData.IsDBNULL(value,""),item.item);
        } else if(parseInt(type)===1){
            setUnitofMeasureCode(AccessData.IsDBNULL(value,""));
        } else if(parseInt(type)===2){
            setQtyperUnitofMeasure(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===3){
            setQuantity(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===4){
            setUnitCost(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===5){
            setDirectLaborCost(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===6){
            setIndirectLaborCost(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===7){
            setOtherCost(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===8){
            setFromDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));
        } else if(parseInt(type)===9){
            setToDate(moment(value).format('yyyy-MM-DD HH:mm:ss'));
        } else if(parseInt(type)===10){
            setRunTime(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===11){
            setWaitTime(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===12){
            setSetupTime(AccessData.IsDBNULL(value,0));
        } else if(parseInt(type)===13){
            setMoveTime(AccessData.IsDBNULL(value,0));
        } 
        






        
    }
    
    const CaseItemNo = async (ino,item) => {
        if(ino!==""){
            setItemNo(ino);
            setUnitofMeasureCode(AccessData.IsDBNULL(item.BaseUnitofMeasure,""));
            setQtyperUnitofMeasure(AccessData.IsDBNULL(item.BaseQtyper,0));
            setUnitCost(AccessData.IsDBNULL(item.UnitCost,0));
        }
    }


    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';        
        let ino =AccessData.IsDBNULL(ItemNo,"");
        let UOM = AccessData.IsDBNULL(UnitofMeasureCode,"");
        let qty =AccessData.IsDBNULL(QtyperUnitofMeasure,0);
        if (ino==="") {
            check = 1;
            error += "Mã không được rỗng.\r\n";
        }else{
            if(listDef){
                const dt = listDef.filter((item) => {return item.ItemNo===ino});
                if(dt.length>0){
                    check = 1;
                    error += "Mã "+ino+" đã tồn tại, không thể thêm trùng.\r\n";
                }
            }
        }
        if (UOM==="") {
            check = 1;
            error += "Đơn vị tính không được rỗng.\r\n";
        }
        if(qty < 1){
            check = 1;
            error += "Số lượng quy đổi không được < 1.\r\n";
        }   
        if(AccessData.IsDBNULL(Quantity,0) < 0){
            check = 1;
            error += "Số lượng không được < 1.\r\n";
        }            
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let now = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
            let sql = colI.value[0];
            sql = sql.replaceAll('_0Standard Task Code0_', StandardTaskCode);
            sql = sql.replaceAll('_0Inventory Type0_', AccessData.IsDBNULL(InventoryType, 0));
            sql = sql.replaceAll('_0Item No_0_', ino);
            sql = sql.replaceAll('_0Unit of Measure Code0_', AccessData.IsDBNULL(UnitofMeasureCode, ''));
            sql = sql.replaceAll('_0Qty_ per Unit of Measure0_', AccessData.IsDBNULL(QtyperUnitofMeasure, 0));
            sql = sql.replaceAll('_0Quantity0_', AccessData.IsDBNULL(Quantity, 0));
            sql = sql.replaceAll('_0Unit Cost0_', AccessData.IsDBNULL(UnitCost, 0));
            sql = sql.replaceAll('_0Direct Labor Cost0_', AccessData.IsDBNULL(DirectLaborCost, 0));
            sql = sql.replaceAll('_0Indirect Labor Cost0_', AccessData.IsDBNULL(IndirectLaborCost, 0));
            sql = sql.replaceAll('_0Other Cost0_', AccessData.IsDBNULL(OtherCost, 0));
            sql = sql.replaceAll('_0From Date0_', AccessData.IsDBNULL(FromDate, now));
            sql = sql.replaceAll('_0To Date0_', AccessData.IsDBNULL(ToDate, now));
            sql = sql.replaceAll('_0Run Time0_', AccessData.IsDBNULL(RunTime, 0));
            sql = sql.replaceAll('_0Wait Time0_', AccessData.IsDBNULL(WaitTime, 0));
            sql = sql.replaceAll('_0Setup Time0_', AccessData.IsDBNULL(SetupTime, 0));
            sql = sql.replaceAll('_0Move Time0_', AccessData.IsDBNULL(MoveTime, 0));
            sql = sql.replaceAll('_0Blocked0_', AccessData.IsDBNULL(Blocked, 0));

            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                //OpenNotic(0, "Success", "Bạn đã thêm " + ItemNo + " thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể thêm dữ liệu??? " + pC.value[0].toString(), 'e', null);
            }            
        }
        setLoading(false);
    }
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';    
        let rid  = AccessData.IsDBNULL(RowID,0);
        let ino =AccessData.IsDBNULL(ItemNo,"");
        let UOM = AccessData.IsDBNULL(UnitofMeasureCode,"");
        let qty =AccessData.IsDBNULL(QtyperUnitofMeasure,0);
        if(rid < 1){
            check = 1;
            error += "Chưa chọn dữ liệu để cập nhật!!!.\r\n";
        }   
        if (ino==="") {
            check = 1;
            error += "Mã không được rỗng.\r\n";
        }else{
            if(listDef){
                const dt = listDef.filter((item) => {return item.ItemNo===ino && item.RowID !== RowID});
                if(dt.length>0){
                    check = 1;
                    error += "Mã "+ino+" đã tồn tại, không thể cập nhật trùng.\r\n";
                }
            }
        }
        if (UOM==="") {
            check = 1;
            error += "Đơn vị tính không được rỗng.\r\n";
        }
        if(qty < 1){
            check = 1;
            error += "Số lượng quy đổi không được < 1.\r\n";
        }  
        if(AccessData.IsDBNULL(Quantity,0) < 0){
            check = 1;
            error += "Số lượng không được < 1.\r\n";
        }              
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{//"[Standard Task Code]=N'"+AccessData.IsDBNULL(StandardTaskCode,'')+"',[Item No_]=N'"+AccessData.IsDBNULL(ItemNo,'')+"'"
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Standard Task Item",
                "[Inventory Type]="+AccessData.IsDBNULL(InventoryType,0)+",[Unit of Measure Code]=N'"+AccessData.IsDBNULL(UnitofMeasureCode,'')+"',[Qty_ per Unit of Measure]="+AccessData.IsDBNULL(QtyperUnitofMeasure,0)+",[Quantity]="+AccessData.IsDBNULL(Quantity,0)+",[Unit Cost]="+AccessData.IsDBNULL(UnitCost,0)+",[Direct Labor Cost]="+AccessData.IsDBNULL(DirectLaborCost,0)+",[Indirect Labor Cost]="+AccessData.IsDBNULL(IndirectLaborCost,0)+",[Other Cost]="+AccessData.IsDBNULL(OtherCost,0)+",[From Date]='"+AccessData.IsDBNULL(FromDate,moment(new Date()).format('yyyy-MM-DD HH:mm:ss'))+"',[To Date]='"+AccessData.IsDBNULL(ToDate,moment(new Date()).format('yyyy-MM-DD HH:mm:ss'))+"',[Run Time]="+AccessData.IsDBNULL(RunTime,0)+",[Wait Time]="+AccessData.IsDBNULL(WaitTime,0)+",[Setup Time]="+AccessData.IsDBNULL(SetupTime,0)+",[Move Time]="+AccessData.IsDBNULL(MoveTime,0)+",[Blocked]="+AccessData.IsDBNULL(Blocked,0)
                ," [RowID]=" + rid);
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                //OpenNotic(0, "Success", "Bạn đã cập nhật " + ItemNo + " thành công!!!\r\n", 's', null);         
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể cập nhật dữ liệu??? " + pC.value[0].toString(), 'e', null);
            }            
        }
        setLoading(false);
    }
    const Delete = async (item) => { 
        setLoading(true);
        CloseNotic();       
        let check = 0;
        let error = '';
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);        
        if(!itemSelect || rid < 1){
            check = 1;
            error += "Chưa chọn dữ liệu để hủy!!!.\r\n";
        }         
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Standard Task Item",
                "[Blocked]=404"," [RowID]=" + rid);
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                //OpenNotic(0, "Success", "Bạn đã hủy dữ liệu " + itemSelect.ItemNo + " thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể hủy dữ liệu??? " + pC.value[0].toString(), 'e', null);
            }             
        }
        setLoading(false);
    }
    const [RowID, setRowID] = useState(0);
    const [StandardTaskCode, setStandardTaskCode] = useState(AccessData.IsDBNULL(header.Code,""));
    const [InventoryType, setInventoryType] = useState(0);
    const [ItemNo, setItemNo] = useState('');
    const [UnitofMeasureCode, setUnitofMeasureCode] = useState('');
    const [QtyperUnitofMeasure, setQtyperUnitofMeasure] = useState(0);
    const [Quantity, setQuantity] = useState(0);
    const [UnitCost, setUnitCost] = useState(0);
    const [DirectLaborCost, setDirectLaborCost] = useState(0);
    const [IndirectLaborCost, setIndirectLaborCost] = useState(0);
    const [OtherCost, setOtherCost] = useState(0);
    const [FromDate, setFromDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [ToDate, setToDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [RunTime, setRunTime] = useState(0);
    const [WaitTime, setWaitTime] = useState(0);
    const [SetupTime, setSetupTime] = useState(0);
    const [MoveTime, setMoveTime] = useState(0);
    const [Blocked, setBlocked] = useState(0);


    const [ListItem, setListItem] = useState(0);
    const GetListItem = async () =>{
        setLoading(true);
        //setTextSearch('');
        let ffItemNo = "";
        let VATBusPostingGroup = "";
        let ffBlock = "0";
        let strSQL = " ";
        let Case = 0;
        strSQL = `EXECUTE [dbo].[GetListInfoItem] 
                N'${ffItemNo}'
                ,N'${VATBusPostingGroup}'
                ,N'${ffBlock}'
                ,${Case};`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Name + " " + item.No, 
                    value: item.No,
                    item:item
                }));
                setListItem(newdt2);
            }  
        }
        setLoading(false); 
    }



    
    
    // const RollBackMainPage = async () =>{
    //     //await GetListDef(PageF);
    // }
    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới dữ liệu","",'',null);
    }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa dữ liệu " + AccessData.IsDBNULL(itemSelect.ItemNo, '') + " " + AccessData.IsDBNULL(itemSelect.ItemName, ''), "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.ItemNo, '') + " " + AccessData.IsDBNULL(itemSelect.ItemName, ''), 'w', null);
    }

    const [colI,setColI]=useState([]);
    useEffect(() => {
        (async () => {
            await GetListDef(1);  
            setHeader(props.header);        
            let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            setMenuRoles(t[0]);
            let strI = "[Standard Task Code],[Inventory Type],[Item No_],[Unit of Measure Code],[Qty_ per Unit of Measure],[Quantity],[Unit Cost],[Direct Labor Cost],[Indirect Labor Cost],[Other Cost],[From Date],[To Date],[Run Time],[Wait Time],[Setup Time],[Move Time],[Blocked]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Standard Task", strI);
            setColI(I);
        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center cursor-pointer">
                        {/* <div className='divbutonH bg-[#0F3ED5]' title='Reload dữ liệu' onClick={debounce(() => { GetListDef(1); }, 500)}>
                            <BsArrowClockwise size={18} color='#fff' />
                        </div>  
                        {((parseInt(MenuRoles.All) === 1  || parseInt(MenuRoles.Add) === 1) && parseInt(header.Status) < 2)? (
                            <div className='divbutonH bg-[#02c41c]' title={'Thêm mới dữ liệu'}  onClick={()=>{OpenModal(1,"Thêm mới dữ liệu","",'',null)}}>
                                <FaPlus size={18} color='#fff'/>
                            </div>     
                        ) : (null)}
                        {parseInt(itemSelect.RowID) >0 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1)?(
                            <div className='divbutonH bg-[#ffb854]' title='Chỉnh sửa dữ liệu' onClick={() => { OpenModal(2, "Chỉnh sửa nhân sự " + AccessData.IsDBNULL(itemSelect.EmployeeNo, '') + " " + AccessData.IsDBNULL(itemSelect.EmployeeName, ''), "", '', itemSelect) }}>
                                <RiEdit2Line size={18} color='#fff' />
                            </div>
                        ):(null)}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Position) !== 5 && parseInt(header.Status)< 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1)? (
                            <div className='divbutonH bg-[#ff0d00]' title='Xóa dữ liệu' onClick={() => { OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.EmployeeNo, '') + " " + AccessData.IsDBNULL(itemSelect.EmployeeName, ''), 'w', null) }}>
                                <IoIosTrash size={18} color='#fff' />
                            </div> 
                        ) : (null)}
                         {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1)? (
                            <div className='divbutonH bg-[#0F3ED5]' title='Xem thông tin'  onClick={() => { OpenModal(22, "Xem thông tin dữ liệu", "", '', itemSelect) }}>
                                <Icons.BsInfo size={20} color='#fff'/>
                            </div>      
                        ) : (null)}*/}
                        {/* <Button type={0} {...props} item={null} hide={false} title={"Reload dữ liệu"} HandleButtonClick={RollBackMainPage} params={{bgstyle1:"bg-blue-800 hover:bg-blue-700",wh:""}}
                            icon={<BsArrowClockwise size={18} color='#fff' />}/> */}
                        {((parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && parseInt(header.Status) < 2) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Thêm mới dữ liệu"} HandleButtonClick={OpenModalAdd} params={{bgstyle1:"bg-green-600 hover:bg-green-400",wh:""}}
                            icon={<FaPlus size={18} color='#fff'/>}/>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                           <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}}/>
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Position) !== 5 && parseInt(header.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}}/>
                        ) : (null)}
                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e) => { searchListDef(e.target.value) }} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..." />
                            </div> */}
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div>
                        </div>
                    </div>
                    <div className='h-[200px] w-screen overflow-auto my-1'>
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
                                Title: ['Mã','Tên','ĐVT','Slg quy đổi','Số lượng','Giá vốn','DirectLaborCost','IndirectLaborCost','OtherCost','Từ ngày','Đến ngày','Thời gian chạy','Thời gian chờ','Thời gian cài đặt','Thời gian di chuyển','Blocked'],
                                Column: ['ItemNo','ItemName','UOMName','QtyperUnitofMeasure','Quantity','UnitCost','DirectLaborCost','IndirectLaborCost','OtherCost','FromDate','ToDate','RunTime','WaitTime','SetupTime','MoveTime','Blocked'],
                                ColumnType: ['','','','n|2','n|2','n|2','n|2','n|2','n|2','d','d','n|2','n|2','n|2','n|2','n|2'],
                                ColumnClass: ['','','','','','','','','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                        />

                    </div>
                    <div className="flex flex-wrap w-full items-center">
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>
                {showModal === true && showNotic === false && loading === false ? (
                <>
                    <div className="modal py-2" id="md1">
                        <div className="modaldiv2">
                            {ReturnModal()}
                        </div>
                    </div>
                    <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
                ) : (null)}
                {showNotic === true && loading === false ? (
                    <>
                        <div className="modal" id="md2">
                            <div className="modaldiv2">
                                {ReturnNotic()}
                            </div>
                        </div>
                        <div className="opacity-80 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)}
                {loading === true ? (
                    <Loading />
                ) : (null)}
            </div>
        ) : (<></>)
    )
}
