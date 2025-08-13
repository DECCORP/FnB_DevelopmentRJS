import {useEffect, useState} from 'react';
import {BsSearch} from "react-icons/bs";
// import {FaPlus} from "react-icons/fa6";
// import {MdOutlineCheckBox} from "react-icons/md";
import {RiEdit2Line} from "react-icons/ri";
import {TfiFilter} from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
import { IoIosTrash,IoMdCheckbox } from "react-icons/io";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';
export default function WorkCenter(props) {
    const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
    // const [userPWD] = useState(props.data.tb[0].MasterTable9);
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
    //const [employeeName] = useState(props.data.tb[0].EmployeeName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [Tabview, setTabview] = useState('g');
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
        if(type===1){
            ResetValueColumn();
        }else if(type===2 || type===22){
            if(item){
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setName(AccessData.IsDBNULL(item.Name, ''));
                //setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                //setLastDateModified(AccessData.IsDBNULL(item.LastDateModified, moment(new Date()).format('yyyy-MM-DD HH:mm:ss')));

                // setSearchName(AccessData.IsDBNULL(item.SearchName, ''));
                // setEmployeeNo(AccessData.IsDBNULL(item.EmployeeNo, ''));
                // setAssetNo(AccessData.IsDBNULL(item.AssetNo, ''));
                // setAddress(AccessData.IsDBNULL(item.Address, ''));
                // setAddress2(AccessData.IsDBNULL(item.Address2, ''));
                // setCity(AccessData.IsDBNULL(item.City, ''));
                // setPostCode(AccessData.IsDBNULL(item.PostCode, ''));
                // setWorkShopNo(AccessData.IsDBNULL(item.WorkShopNo, ''));
                // setDirectUnitCost(AccessData.IsDBNULL(item.DirectUnitCost, 0));
                // setIndirectCostPer(AccessData.IsDBNULL(item.IndirectCostPer, 0));
                // setUnitCost(AccessData.IsDBNULL(item.UnitCost, 0));
                // setQueueTime(AccessData.IsDBNULL(item.QueueTime, 0));
                // setQueueTimeUnitofMeasCode(AccessData.IsDBNULL(item.QueueTimeUnitofMeasCode, ''));
                // setCapacity(AccessData.IsDBNULL(item.Capacity, 0));
                // setEfficiency(AccessData.IsDBNULL(item.Efficiency, 0));
                // setMaximumEfficiency(AccessData.IsDBNULL(item.MaximumEfficiency, 0));
                // setMinimumEfficiency(AccessData.IsDBNULL(item.MinimumEfficiency, 0));
                // setBlocked(AccessData.IsDBNULL(item.Blocked, 0));
                // setSetupTime(AccessData.IsDBNULL(item.SetupTime, 0));
                // setSetupTimeUnitofMeasCode(AccessData.IsDBNULL(item.SetupTimeUnitofMeasCode, ''));
                // setWaitTime(AccessData.IsDBNULL(item.WaitTime, 0));
                // setWaitTimeUnitofMeasCode(AccessData.IsDBNULL(item.WaitTimeUnitofMeasCode, ''));
                // setMoveTime(AccessData.IsDBNULL(item.MoveTime, 0));
                // setMoveTimeUnitofMeasCode(AccessData.IsDBNULL(item.MoveTimeUnitofMeasCode, ''));
                // setFixedScrapQuantity(AccessData.IsDBNULL(item.FixedScrapQuantity, 0));
                // setScrapPer(AccessData.IsDBNULL(item.ScrapPer, 0));
                // setSendAheadQuantity(AccessData.IsDBNULL(item.SendAheadQuantity, 0));
                // setFlushingMethod(AccessData.IsDBNULL(item.FlushingMethod, 0));
                // setMinimumProcessTime(AccessData.IsDBNULL(item.MinimumProcessTime, 0));
                // setMaximumProcessTime(AccessData.IsDBNULL(item.MaximumProcessTime, 0));
                // setConcurrentCapacities(AccessData.IsDBNULL(item.ConcurrentCapacities, 0));
                // setOverheadRate(AccessData.IsDBNULL(item.OverheadRate, 0));
                // setWorkCenterPostingGroup(AccessData.IsDBNULL(item.WorkCenterPostingGroup, ''));
                // setCounty(AccessData.IsDBNULL(item.County, ''));
                // setCountryCode(AccessData.IsDBNULL(item.CountryCode, ''));
                // setNo2(AccessData.IsDBNULL(item.No2, ''));
                // setCapacityUnitOfMeasureCode(AccessData.IsDBNULL(item.CapacityUnitOfMeasureCode, ''));
                // setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                // setAccountType(AccessData.IsDBNULL(item.AccountType, 0));
                // setTotaling(AccessData.IsDBNULL(item.Totaling, ''));
                // setType(AccessData.IsDBNULL(item.Type, 0));
                // setWorkBy(AccessData.IsDBNULL(item.WorkBy, 0));
                // setStandardTaskCode(AccessData.IsDBNULL(item.StandardTaskCode, ''));
                // setOrder(AccessData.IsDBNULL(item.Order, 0));
                // setMaterialCost(AccessData.IsDBNULL(item.MaterialCost, 0));
                // setDirectSalaryCost(AccessData.IsDBNULL(item.DirectSalaryCost, 0));
                // setIndirectSalaryCost(AccessData.IsDBNULL(item.IndirectSalaryCost, 0));
                // setToolandSparePartCost(AccessData.IsDBNULL(item.ToolandSparePartCost, 0));
                // setAssetDepreciationCost(AccessData.IsDBNULL(item.AssetDepreciationCost, 0));
                // setOverheadCost(AccessData.IsDBNULL(item.OverheadCost, 0));
                // setOtherMFGCost(AccessData.IsDBNULL(item.OtherMFGCost, 0));
                // setMaintenanceCost(AccessData.IsDBNULL(item.MaintenanceCost, 0));
                // setElectricCost(AccessData.IsDBNULL(item.ElectricCost, 0));
                // setSteamCost(AccessData.IsDBNULL(item.SteamCost, 0));
                // setItemGroup(AccessData.IsDBNULL(item.ItemGroup, ''));
                // setMaximumEmployee(AccessData.IsDBNULL(item.MaximumEmployee, 0));
                // setMaximumMachine(AccessData.IsDBNULL(item.MaximumMachine, 0));
                // setPersonQuantity(AccessData.IsDBNULL(item.PersonQuantity, 0));
                // setQtyMachine(AccessData.IsDBNULL(item.QtyMachine, 0));
                // setWorkCenterGroupCode(AccessData.IsDBNULL(item.WorkCenterGroupCode, ''));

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
        }else if(typeModal===1 || typeModal===2){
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
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal===2 || typeModal===22?true:false, allowClear: false, type: 1, kind: "input", id: "RowInput01", mode: "", 
                                title: "Mã",require:" (*)",bgstyle1: "div2 ", bgstyle2: "w-1/6 pl-2 max-[450px]:w-full", titlestyle: "", bgstyle3: "w-5/6 px-1 max-[450px]:w-full",borderfull:"border rounded-md", inputstyle: `inputstyle2 font-medium ${bgro}` }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={Name} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type: 2, kind: "input", id: "RowInput01", mode: "", 
                                title: "Tên",require:" (*)",bgstyle1: "div2 ", bgstyle2: "w-1/6 pl-2 max-[450px]:w-full", titlestyle: "", bgstyle3: "w-5/6 px-1 max-[450px]:w-full",borderfull:"border rounded-md", inputstyle: "inputstyle2" }}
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
        }else if(typeModal===104){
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
                            type="button" onClick={debounce(() => {Delete();CloseModal()},500)}>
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
                            onClick={() => {CloseModal();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex flexjustify-center items-center  max-w-2xl md:w-screen flex-wrap">
                        <RowInput valueinput={ffBlocked} List={listBlocked} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 0, kind: "select", id: "FFRowInput07", mode: "",
                                title: "Đã khóa", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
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
    const ReturnNotic = () =>{
        if(typeNotic===0){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWNotic === 'e' ? ("bg-[#ff0000]") : (typeWNotic === 'w' ? ("bg-[#fab237]") : (typeWNotic === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg max-[700px]:text-sm font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseNotic()}> <GrClose size={18} color={typeNotic !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentNotic}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-red-500 background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => CloseNotic()}>
                            Close
                        </button>
                    </div>
                </div>
            );
        }
    }
    const [listBlocked] = useState([{value:'',label:"Tất cả"},{value:"0",label:"Không khóa"},{value:'1',label:"Đã khóa"}]);    
    const [ffBlocked, setFFBlocked] = useState('');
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
        setRowID(0);
        setNo('');
        setName('');
        setOrder(0);
        // setSearchName('');
        // setEmployeeNo('');
        // setAssetNo('');
        // setAddress('');
        // setAddress2('');
        // setCity('');
        // setPostCode('');
        // setWorkShopNo('');
        // setDirectUnitCost(0);
        // setIndirectCostPer(0);
        // setUnitCost(0);
        // setQueueTime(0);
        // setQueueTimeUnitofMeasCode('');
        // setCapacity(0);
        // setEfficiency(0);
        // setMaximumEfficiency(0);
        // setMinimumEfficiency(0);
        // setBlocked(0);
        // setSetupTime(0);
        // setSetupTimeUnitofMeasCode('');
        // setWaitTime(0);
        // setWaitTimeUnitofMeasCode('');
        // setMoveTime(0);
        // setMoveTimeUnitofMeasCode('');
        // setFixedScrapQuantity(0);
        // setScrapPer(0);
        // setSendAheadQuantity(0);
        // setFlushingMethod(0);
        // setMinimumProcessTime(0);
        // setMaximumProcessTime(0);
        // setConcurrentCapacities(0);
        // setOverheadRate(0);
        // setWorkCenterPostingGroup('');
        // setCounty('');
        // setCountryCode('');
        // setNo2('');
        // setCapacityUnitOfMeasureCode('');
        // setSourceCode('');
        // setAccountType(0);
        // setTotaling('');
        // setType(0);
        // setWorkBy(0);
        // setStandardTaskCode('');
        // setMaterialCost(0);
        // setDirectSalaryCost(0);
        // setIndirectSalaryCost(0);
        // setToolandSparePartCost(0);
        // setAssetDepreciationCost(0);
        // setOverheadCost(0);
        // setOtherMFGCost(0);
        // setMaintenanceCost(0);
        // setElectricCost(0);
        // setSteamCost(0);
        // setItemGroup('');
        // setMaximumEmployee(0);
        // setMaximumMachine(0);
        // setPersonQuantity(0);
        // setQtyMachine(0);
        // setWorkCenterGroupCode('');
        
        //setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        //setLoginID('');
        setItemSelect([]);
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        setTextSearch('');
        let strSQL = `SELECT * FROM [ViewWorkCenter] a 
        ${ffBlocked!==""?`WHERE a.[Blocked]=${ffBlocked}`:``}
        ORDER BY a.[Order],a.[No],a.[Name];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            let fp = 0;
            if (p <= 1) { fp = 0;setPageF(1); } else { fp = p - 1;setPageF(p);}            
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
    const NextPreviousList = (p) =>{
        setLoading(true); 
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
    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(No,"");
        let na  = AccessData.IsDBNULL(Name,"");
        if(n === ''){
            check = 1;
            error += 'Bạn chưa nhập mã!!! ';
        } else {
            const newData = listDef.filter((item) => {
                return item.No.toString().trim().toLowerCase()===n.trim().toLowerCase();
            });
            if(newData.length >0){
                if(newData[0].RowID > 0){                    
                    check = 1;
                    error += 'Mã '+ n +' đã tồn tại!!!\r\n';
                }
            }
        }
        if(na === ""){
            check = 1;
            error += 'Bạn chưa nhập tên!!!\r\n';
        } else{
            const newData = listDef.filter((item) => {
                return item.Name.toString().trim().toLowerCase()===na.trim().toLowerCase();
            });
            if(newData.length >0){
                if(newData[0].RowID > 0){                    
                    check = 1;
                    error += 'Tên '+ na +' đã tồn tại!!!\r\n';
                }
            }
        }     
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = colI.value[0];
            sql = sql.replaceAll('_0No0_', AccessData.IsDBNULL(n, ''));
            sql = sql.replaceAll('_0Name0_', AccessData.IsDBNULL(na, ''));            
            sql = sql.replaceAll('_0LoginID0_', AccessData.IsDBNULL(userID, ''));
            sql = sql.replaceAll('_0LastDateModified0_', moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
            sql = sql.replaceAll('_0Order0_', AccessData.IsDBNULL(Order, 0));
            // sql = sql.replaceAll('_0SearchName0_', AccessData.IsDBNULL(SearchName, ''));
            // sql = sql.replaceAll('_0EmployeeNo0_', AccessData.IsDBNULL(EmployeeNo, ''));
            // sql = sql.replaceAll('_0AssetNo0_', AccessData.IsDBNULL(AssetNo, ''));
            // sql = sql.replaceAll('_0Address0_', AccessData.IsDBNULL(Address, ''));
            // sql = sql.replaceAll('_0Address20_', AccessData.IsDBNULL(Address2, ''));
            // sql = sql.replaceAll('_0City0_', AccessData.IsDBNULL(City, ''));
            // sql = sql.replaceAll('_0PostCode0_', AccessData.IsDBNULL(PostCode, ''));
            // sql = sql.replaceAll('_0WorkShopNo0_', AccessData.IsDBNULL(WorkShopNo, ''));
            // sql = sql.replaceAll('_0DirectUnitCost0_', AccessData.IsDBNULL(DirectUnitCost, 0));
            // sql = sql.replaceAll('_0IndirectCostPer0_', AccessData.IsDBNULL(IndirectCostPer, 0));
            // sql = sql.replaceAll('_0UnitCost0_', AccessData.IsDBNULL(UnitCost, 0));
            // sql = sql.replaceAll('_0QueueTime0_', AccessData.IsDBNULL(QueueTime, 0));
            // sql = sql.replaceAll('_0QueueTimeUnitofMeasCode0_', AccessData.IsDBNULL(QueueTimeUnitofMeasCode, ''));
            // sql = sql.replaceAll('_0Capacity0_', AccessData.IsDBNULL(Capacity, 0));
            // sql = sql.replaceAll('_0Efficiency0_', AccessData.IsDBNULL(Efficiency, 0));
            // sql = sql.replaceAll('_0MaximumEfficiency0_', AccessData.IsDBNULL(MaximumEfficiency, 0));
            // sql = sql.replaceAll('_0MinimumEfficiency0_', AccessData.IsDBNULL(MinimumEfficiency, 0));
            // sql = sql.replaceAll('_0Blocked0_', AccessData.IsDBNULL(Blocked, 0));
            // sql = sql.replaceAll('_0SetupTime0_', AccessData.IsDBNULL(SetupTime, 0));
            // sql = sql.replaceAll('_0SetupTimeUnitofMeasCode0_', AccessData.IsDBNULL(SetupTimeUnitofMeasCode, ''));
            // sql = sql.replaceAll('_0WaitTime0_', AccessData.IsDBNULL(WaitTime, 0));
            // sql = sql.replaceAll('_0WaitTimeUnitofMeasCode0_', AccessData.IsDBNULL(WaitTimeUnitofMeasCode, ''));
            // sql = sql.replaceAll('_0MoveTime0_', AccessData.IsDBNULL(MoveTime, 0));
            // sql = sql.replaceAll('_0MoveTimeUnitofMeasCode0_', AccessData.IsDBNULL(MoveTimeUnitofMeasCode, ''));
            // sql = sql.replaceAll('_0FixedScrapQuantity0_', AccessData.IsDBNULL(FixedScrapQuantity, 0));
            // sql = sql.replaceAll('_0ScrapPer0_', AccessData.IsDBNULL(ScrapPer, 0));
            // sql = sql.replaceAll('_0SendAheadQuantity0_', AccessData.IsDBNULL(SendAheadQuantity, 0));
            // sql = sql.replaceAll('_0FlushingMethod0_', AccessData.IsDBNULL(FlushingMethod, 0));
            // sql = sql.replaceAll('_0MinimumProcessTime0_', AccessData.IsDBNULL(MinimumProcessTime, 0));
            // sql = sql.replaceAll('_0MaximumProcessTime0_', AccessData.IsDBNULL(MaximumProcessTime, 0));
            // sql = sql.replaceAll('_0ConcurrentCapacities0_', AccessData.IsDBNULL(ConcurrentCapacities, 0));
            // sql = sql.replaceAll('_0OverheadRate0_', AccessData.IsDBNULL(OverheadRate, 0));
            // sql = sql.replaceAll('_0WorkCenterPostingGroup0_', AccessData.IsDBNULL(WorkCenterPostingGroup, ''));
            // sql = sql.replaceAll('_0County0_', AccessData.IsDBNULL(County, ''));
            // sql = sql.replaceAll('_0CountryCode0_', AccessData.IsDBNULL(CountryCode, ''));
            // sql = sql.replaceAll('_0No20_', AccessData.IsDBNULL(No2, ''));
            // sql = sql.replaceAll('_0CapacityUnitOfMeasureCode0_', AccessData.IsDBNULL(CapacityUnitOfMeasureCode, ''));
            // sql = sql.replaceAll('_0SourceCode0_', AccessData.IsDBNULL(SourceCode, ''));
            // sql = sql.replaceAll('_0AccountType0_', AccessData.IsDBNULL(AccountType, 0));
            // sql = sql.replaceAll('_0Totaling0_', AccessData.IsDBNULL(Totaling, ''));
            // sql = sql.replaceAll('_0Type0_', AccessData.IsDBNULL(Type, 0));
            // sql = sql.replaceAll('_0WorkBy0_', AccessData.IsDBNULL(WorkBy, 0));
            // sql = sql.replaceAll('_0StandardTaskCode0_', AccessData.IsDBNULL(StandardTaskCode, ''));
            // sql = sql.replaceAll('_0MaterialCost0_', AccessData.IsDBNULL(MaterialCost, 0));
            // sql = sql.replaceAll('_0DirectSalaryCost0_', AccessData.IsDBNULL(DirectSalaryCost, 0));
            // sql = sql.replaceAll('_0IndirectSalaryCost0_', AccessData.IsDBNULL(IndirectSalaryCost, 0));
            // sql = sql.replaceAll('_0ToolandSparePartCost0_', AccessData.IsDBNULL(ToolandSparePartCost, 0));
            // sql = sql.replaceAll('_0AssetDepreciationCost0_', AccessData.IsDBNULL(AssetDepreciationCost, 0));
            // sql = sql.replaceAll('_0OverheadCost0_', AccessData.IsDBNULL(OverheadCost, 0));
            // sql = sql.replaceAll('_0OtherMFGCost0_', AccessData.IsDBNULL(OtherMFGCost, 0));
            // sql = sql.replaceAll('_0MaintenanceCost0_', AccessData.IsDBNULL(MaintenanceCost, 0));
            // sql = sql.replaceAll('_0ElectricCost0_', AccessData.IsDBNULL(ElectricCost, 0));
            // sql = sql.replaceAll('_0SteamCost0_', AccessData.IsDBNULL(SteamCost, 0));
            // sql = sql.replaceAll('_0ItemGroup0_', AccessData.IsDBNULL(ItemGroup, ''));
            // sql = sql.replaceAll('_0MaximumEmployee0_', AccessData.IsDBNULL(MaximumEmployee, 0));
            // sql = sql.replaceAll('_0MaximumMachine0_', AccessData.IsDBNULL(MaximumMachine, 0));
            // sql = sql.replaceAll('_0PersonQuantity0_', AccessData.IsDBNULL(PersonQuantity, 0));
            // sql = sql.replaceAll('_0QtyMachine0_', AccessData.IsDBNULL(QtyMachine, 0));
            // sql = sql.replaceAll('_0WorkCenterGroupCode0_', AccessData.IsDBNULL(WorkCenterGroupCode, ''));
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã thêm mới "+n.toString() +" - "+na.toString()+" thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(No,"");
        let na  = AccessData.IsDBNULL(Name,"");
        let rid  = AccessData.IsDBNULL(RowID,0);
        if(na === ""){
            check = 1;
            error += 'Bạn chưa nhập tên!!!\r\n';
        } else{
            const newData = listDef.filter((item) => {
                return item.Name.toString().trim().toLowerCase()===na.trim().toLowerCase() && item.RowID !== rid;
            });
            if(newData.length >0){
                if(newData[0].RowID > 0){                    
                    check = 1;
                    error += 'Tên '+ na +' đã tồn tại!!!\r\n';
                }
            }
        }      
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{   
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Center","[Name]=N'"+Name+"',[Order]="+Order+",[Login ID]=N'"+userID+"',[Last Date Modified]=GETDATE() "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");              
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+n +" - "+na+" thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Delete = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No,"");
        let na  = AccessData.IsDBNULL(itemSelect.Name,"");
        let rid  = AccessData.IsDBNULL(itemSelect.RowID,0);
        if(!itemSelect || rid < 1 || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu cần hủy!!!\r\n';
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Work Center","[Blocked]=404,[Login ID]=N'"+userID+"',[Last Date Modified]=GETDATE() "," [RowID]=" +rid +" AND [No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã hủy "+n +" - "+na+" thành công!!!", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể hủy??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const ClickRow = async (item) =>{
        if(Tabview==="g"){
            if(itemSelect===item){
                setItemSelect([]);
            }else{
                setItemSelect(item);
            }
        }
    }

    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }

    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
    }
    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới dữ liệu","",'',null);
    }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa dữ liệu", "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.No, '') + " - " + AccessData.IsDBNULL(itemSelect.Name, ''), 'w', null);
    }
    // const OpenModalInfo = async () =>{
    //     OpenModal(22, "Xem thông tin dữ liệu", "", '', itemSelect);
    // }

    const HandlerRowInputChange = (value,type) => {
        if(parseInt(type)===0){
            setFFBlocked(AccessData.IsDBNULL(value,""));
        } else if(parseInt(type)===1){
            setNo(AccessData.IsDBNULL(value,""));
        } else if(parseInt(type)===2){
            setName(AccessData.IsDBNULL(value,""));
        }
    }

    const [RowID,setRowID]=useState(0);
    const [No,setNo]=useState('');
    const [Name,setName]=useState('');
    const [Order,setOrder]=useState(0);
    //const [LastDateModified,setLastDateModified]=useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    //const [LoginID,setLoginID]=useState('');
    // const [SearchName,setSearchName]=useState('');
    // const [EmployeeNo,setEmployeeNo]=useState('');
    // const [AssetNo,setAssetNo]=useState('');
    // const [Address,setAddress]=useState('');
    // const [Address2,setAddress2]=useState('');
    // const [City,setCity]=useState('');
    // const [PostCode,setPostCode]=useState('');
    // const [WorkShopNo,setWorkShopNo]=useState('');
    // const [DirectUnitCost,setDirectUnitCost]=useState(0);
    // const [IndirectCostPer,setIndirectCostPer]=useState(0);
    // const [UnitCost,setUnitCost]=useState(0);
    // const [QueueTime,setQueueTime]=useState(0);
    // const [QueueTimeUnitofMeasCode,setQueueTimeUnitofMeasCode]=useState('');
    // const [Capacity,setCapacity]=useState(0);
    // const [Efficiency,setEfficiency]=useState(0);
    // const [MaximumEfficiency,setMaximumEfficiency]=useState(0);
    // const [MinimumEfficiency,setMinimumEfficiency]=useState(0);
    // const [Blocked,setBlocked]=useState(0);
    // const [SetupTime,setSetupTime]=useState(0);
    // const [SetupTimeUnitofMeasCode,setSetupTimeUnitofMeasCode]=useState('');
    // const [WaitTime,setWaitTime]=useState(0);
    // const [WaitTimeUnitofMeasCode,setWaitTimeUnitofMeasCode]=useState('');
    // const [MoveTime,setMoveTime]=useState(0);
    // const [MoveTimeUnitofMeasCode,setMoveTimeUnitofMeasCode]=useState('');
    // const [FixedScrapQuantity,setFixedScrapQuantity]=useState(0);
    // const [ScrapPer,setScrapPer]=useState(0);
    // const [SendAheadQuantity,setSendAheadQuantity]=useState(0);
    // const [FlushingMethod,setFlushingMethod]=useState(0);
    // const [MinimumProcessTime,setMinimumProcessTime]=useState(0);
    // const [MaximumProcessTime,setMaximumProcessTime]=useState(0);
    // const [ConcurrentCapacities,setConcurrentCapacities]=useState(0);
    // const [OverheadRate,setOverheadRate]=useState(0);
    // const [WorkCenterPostingGroup,setWorkCenterPostingGroup]=useState('');
    // const [County,setCounty]=useState('');
    // const [CountryCode,setCountryCode]=useState('');
    // const [No2,setNo2]=useState('');
    // const [CapacityUnitOfMeasureCode,setCapacityUnitOfMeasureCode]=useState('');
    // const [SourceCode,setSourceCode]=useState('');
    // const [AccountType,setAccountType]=useState(0);
    // const [Totaling,setTotaling]=useState('');
    // const [Type,setType]=useState(0);
    // const [WorkBy,setWorkBy]=useState(0);
    // const [StandardTaskCode,setStandardTaskCode]=useState('');
    // const [MaterialCost,setMaterialCost]=useState(0);
    // const [DirectSalaryCost,setDirectSalaryCost]=useState(0);
    // const [IndirectSalaryCost,setIndirectSalaryCost]=useState(0);
    // const [ToolandSparePartCost,setToolandSparePartCost]=useState(0);
    // const [AssetDepreciationCost,setAssetDepreciationCost]=useState(0);
    // const [OverheadCost,setOverheadCost]=useState(0);
    // const [OtherMFGCost,setOtherMFGCost]=useState(0);
    // const [MaintenanceCost,setMaintenanceCost]=useState(0);
    // const [ElectricCost,setElectricCost]=useState(0);
    // const [SteamCost,setSteamCost]=useState(0);
    // const [ItemGroup,setItemGroup]=useState('');
    // const [MaximumEmployee,setMaximumEmployee]=useState(0);
    // const [MaximumMachine,setMaximumMachine]=useState(0);
    // const [PersonQuantity,setPersonQuantity]=useState(0);
    // const [QtyMachine,setQtyMachine]=useState(0);
    // const [WorkCenterGroupCode,setWorkCenterGroupCode]=useState('');
    
    



    const [colI,setColI]=useState([]);
    useEffect(() => {   
        (async () => {
            await GetListDef(1);
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
            let strI = "[No_],[Name],[Order],[Login ID],[Last Date Modified]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Work Center", strI);
            setColI(I);

        })();
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center cursor-pointer">
                        <Button type={5} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                       <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}}/>   
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Chỉnh sửa dữ liệu"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "bg-yellow-500 hover:bg-yellow-300", wh: "" }}
                                icon={<RiEdit2Line size={18} color='#fff' />} />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Delete) === 1) ? (
                            <Button type={0} {...props} item={null} hide={false} title={"Xóa dữ liệu"} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "bg-red-700 hover:bg-red-600", wh: "" }}
                                icon={<IoIosTrash size={18} color='#fff' />} />
                        ) : (null)}
                        <div className='flex ml-auto'>
                            {/* <div className='divSearchH'>                            
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e)=>{searchListDef(e.target.value)}} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..."/>
                            </div> */}
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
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
                                Title: ['Mã','Tên','Thứ tự','Khóa','LoginID','Ngày cập nhật'],
                                Column: ['No','Name','Order','Blocked','LoginID','LastDateModified'],
                                ColumnType: ['','','n|2','checkbox|1','','dt'],
                                ColumnClass: ['','','','','',''],
                                ColumnFormat: ['','','','','',''],
                                ReturnSumColumn: ['','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Blocked','Blocked','Blocked'],
                                Logic: ['=','=','='],
                                ValueLogic: [1,104,404],
                                Style: ['trDeleted','trDeleted','trDeleted']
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
    );
}

