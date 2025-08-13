import React,{ useState, useEffect } from "react";
//import logocmp from '../../Assets/Logo.png';
//  import { TfiMenu } from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
//  import { FaSignOutAlt } from "react-icons/fa";
//  import { MdOutlineLockReset } from "react-icons/md";
//  import { MdKeyboardDoubleArrowUp } from "react-icons/md";
//  import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import * as Icons from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsBuildings } from "react-icons/bs";
import Loading2 from '../../Assets/Loading2.gif';
import AccessData from "../../../AccessData/AccessData";
//import { useNavigate} from "react-router-dom";
import { debounce } from "lodash";
import { Row, Select } from "antd";
import moment from "moment";
import RowBuildingInfo from "../../Views/RowInput/RowBuildingInfo";
import RowInput from "../../Views/RowInput/RowInput";
import Pagination from "../../Views/Pagination/Pagination";
import { Loading } from "../../Common";
import InputSearchList from "../../Views/RowInput/InputSearchList";

export default function BuildingInfo(props) {
    //const nagative = useNavigate();    
    // const [idsql] = useState(props.propsdata.tb[0].id);
    // const [pwsql] = useState(props.propsdata.tb[0].pw);
    //const [userID] = useState(props.propsdata.tb[0].UserID);
    //const [UserRoles] = useState(props.propsdata.UserRoles);
    //const [userPWD] = useState(props.propsdata.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.propsdata.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.propsdata.tb[0].URLDownload);
    // const [URLUploadFile] = useState(props.propsdata.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(props.propsdata.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(props.propsdata.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(props.propsdata.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(props.propsdata.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(props.propsdata.tb[0].TicketFileUpload);
    // const [Employee] = useState(props.propsdata.tb[0].EmployeeNo);
    // const [srcOrder] = useState(props.propsdata.tb[0].SourceCode);
    // const [resOrder] = useState(props.propsdata.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.propsdata.tb[0].UserID+ "|" + props.propsdata.tb[0].Role);
    // const [Adminstrator] = useState(props.propsdata.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.propsdata.tb[0].sessionlog);
    // const [SRT] = useState(props.propsdata.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.propsdata.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.propsdata.tb[0].LocationCode);
    // const [employeeName] = useState(props.propsdata.tb[0].empName);
    // const [PathCopyFrom] = useState(props.propsdata.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.propsdata.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.propsdata.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.propsdata.tb[0].MobilePathExport);
    // const DynamicIconMenu = ({ name }) => {
    //     const IconComponent = Icons[name];
    //     if (!IconComponent) {
    //         return <Icons.BsArrowLeft />;
    //     }
    //     return <IconComponent className={`mr-3 self-center" size={14}/>;
    // };
    // const ReturnMenuSub = (ParentMenu) =>{
    //     let result = ({value:[]});
    //     for(let i=0;i<VMenu.length;i++){
    //         if(VMenu[i].ParentMenu === ParentMenu){
    //             if(VMenu[i].Parent!==1 || VMenu[i].Parent!==0){
    //                 result.value.push(VMenu[i]);
    //                 for(let j=0;j<VMenu.length;j++){
    //                     if(VMenu[j].ParentMenu === VMenu[i].Code){
    //                         result.value.push(VMenu[j]);
    //                     }
    //                 }
    //             }else{
    //                 result.value.push(VMenu[i]);
    //             }
    //         }            
    //     }
    //     setMenuAcct(result.value);
    // }
    const [params] = useState(props.params);
    //const [data] = useState(props.propsdata);    
    // const [UserRoles] = useState(props.propsdata.UserRoles);  
    // const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.propsdata.tb[0].id);
    const [pwsql] = useState(props.propsdata.tb[0].pw);
    const [PageRecord] = useState(props.propsdata.tb[0].PageRecord);
    const [userID] = useState(props.propsdata.tb[0].UserID);
    //const [UserRoles] = useState(props.propsdata.UserRoles);
    // const [userPWD] = useState(props.propsdata.tb[0].MasterTable9);
    // const [FolderUploaded] = useState(props.propsdata.tb[0].FolderUploaded);
    // const [URLDownload] = useState(props.propsdata.tb[0].URLDownload);
    // const [URLUploadFile] = useState(props.propsdata.tb[0].PathFTPUpload);
    // const [PathFTPUpload] = useState(props.propsdata.tb[0].PathFTPUpload);
    // const [URLUploadMultiFile] = useState(props.propsdata.tb[0].URLUploadMultiFile);
    // const [ServiceRespCtrFilter] = useState(props.propsdata.tb[0].PathFTPUpload);
    // const [DefaultTicket] = useState(props.propsdata.tb[0].DefaultTicket);
    // const [TicketFileUpload] = useState(props.propsdata.tb[0].TicketFileUpload);
    // const [Employee] = useState(props.propsdata.tb[0].EmployeeNo);
    // const [srcOrder] = useState(props.propsdata.tb[0].SourceCode);
    // const [resOrder] = useState(props.propsdata.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.propsdata.tb[0].UserID+ "|" + props.propsdata.tb[0].Role);
    // const [Adminstrator] = useState(props.propsdata.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.propsdata.tb[0].sessionlog);
    // const [SRT] = useState(props.propsdata.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.propsdata.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    // const [locationOrder] = useState(props.propsdata.tb[0].LocationCode);
    //const [employeeName] = useState(props.propsdata.tb[0].empName);
    // const [PathCopyFrom] = useState(props.propsdata.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.propsdata.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.propsdata.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.propsdata.tb[0].MobilePathExport); 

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
            setRowID(0);
            setResponsibilityCenter(AccessData.IsDBNULL(itemSelect.No, ''));
            setCode(AccessData.IsDBNULL(item.dCode, ''));
            setValue(AccessData.IsDBNULL(item.Value, ''));
            setValue2(parseFloat(item.Value2));
            setName(AccessData.IsDBNULL(item.Name, ''));
            setDescription1('');
            setDescription2('');
            setDescription3('');
            setDescription4('');
            setDescription5('');
            setLoginID(userID);
            setLastUserModified(userID);
            setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));

            // (async () => {
            //     await getListSourceCode();                
            // })();
        } else if (type === 11 ||type === 104) { 
            if(item){
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setCode(AccessData.IsDBNULL(item.Code, ''));
                setValue(AccessData.IsDBNULL(item.Value, ''));
                console.log(item.Value2)
                setValue2(parseFloat(item.Value2));
                setName(AccessData.IsDBNULL(item.Name, ''));
                setDescription1(AccessData.IsDBNULL(item.Description1, ''));
                setDescription2(AccessData.IsDBNULL(item.Description2, ''));
                setDescription3(AccessData.IsDBNULL(item.Description3, ''));
                setDescription4(AccessData.IsDBNULL(item.Description4, ''));
                setDescription5(AccessData.IsDBNULL(item.Description5, ''));
                setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                setLastUserModified(AccessData.IsDBNULL(item.LastUserModified, ''));
                setLastDateModified(AccessData.IsDBNULL(item.LastDateModified, ''));
            }
       
            // (async () => {
            //     await getListSourceCode();                
            // })();           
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
        }    
        else if(typeModal===1 || typeModal===11){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex justify-center items-center max-w-2xl md:w-screen flex-wrap p-2">
                        <div className="md:flex md:items-center mb-4 w-full">
                            <RowInput type={0} params={{ readOnly: true, allowClear: false, type: 0, kind: "lable", id: "RowInputparam013", mode: "", value: Code, List: null, title: "Code:", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-1/6 item-center py-1", titlestyle: "", bgstyle3: "flex w-5/6 seft-center bg-[#f5f5f5] py-1 px-1", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="md:flex md:items-center mb-4 w-full">
                            <RowInput type={0} params={{ readOnly: false, allowClear: false, type: 1, kind: "input", id: "RowInputparam023", mode: "", value: Value, List: null, title: "Giá trị chữ:", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-1/6 item-center py-1", titlestyle: "", bgstyle3: "flex w-5/6 seft-center bg-white py-1 px-1", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="md:flex md:items-center mb-4 w-full">
                            <RowInput type={0} params={{ readOnly: false, allowClear: false, type: 2, kind: "decimal", id: "RowInputparam033", mode: "", value: Value2, List: null, title: "Giá trị số:", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-1/6 item-center py-1", titlestyle: "", bgstyle3: "flex w-5/6 seft-center bg-white py-1 px-1", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="md:flex md:items-center mb-4 w-full">
                            <RowInput type={0} params={{ readOnly: false, allowClear: false, type: 3, kind: "input", id: "RowInputparam043", mode: "", value: Description1, List: null, title: "Ghi chú:", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-1/6 item-center py-1", titlestyle: "", bgstyle3: "flex w-5/6 seft-center bg-white py-1 px-1", inputstyle: "" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                    </div>
                    <div className="footerModal">
                        {typeModal === 1 && parseInt(RowID) < 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => { AddNewRow(); }}>
                                Thêm mới
                            </button>
                        ) : (<></>)} 
                        {typeModal === 11 && parseInt(RowID) > 0 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => { UpdateRow(); }}>
                                Cập nhật
                            </button>
                        ) : (<></>)}
                        {/* <button className="flex bg-red-400 text-white hover:bg-red-600 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false)}}>
                            Xóa bỏ
                        </button> */}
                        <button className="flex bg-orange-400 text-white hover:bg-orange-500 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal();ResetValueColumn(); }}>
                            Đóng
                        </button>
                    </div>
                </div>
            );
        }
        else if(typeModal===104){
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flexitems-center max-w-xl md:w-screen flex-wrap p-2">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-red-400 text-white hover:bg-red-600 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => {DeleteRow(RowID);},500)}>
                            Thực hiện
                        </button>
                        <button className="flex bg-orange-400 text-white hover:bg-orange-500 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal();ResetValueColumn(); }}>
                            Đóng
                        </button>
                    </div>
                </div>
            );
        }
    }

    const [loading, setLoading] = useState(false);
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
                        <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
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
    const [RowID, setRowID] = useState(0);
    const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    const [Code, setCode] = useState('');
    const [Name, setName] = useState('');
    const [Value, setValue] = useState('');
    const [Value2, setValue2] = useState(0);
    const [Description1, setDescription1] = useState('');
    const [Description2, setDescription2] = useState('');
    const [Description3, setDescription3] = useState('');
    const [Description4, setDescription4] = useState('');
    const [Description5, setDescription5] = useState('');
    const [LoginID, setLoginID] = useState(props.propsdata.tb[0].UserID);
    const [LastUserModified, setLastUserModified] = useState(props.propsdata.tb[0].UserID);
    const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');

    const ResetValueColumn = () => { 
        setRowID(0);
        setResponsibilityCenter('');
        setCode('');
        setValue('');
        setValue2(0);
        setDescription1('');
        setDescription2('');
        setDescription3('');
        setDescription4('');
        setDescription5('');
        setName('');
        setLoginID(props.propsdata.tb[0].UserID);
        setLastUserModified(props.propsdata.tb[0].UserID);
        setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));

    }
    const [listBuildingInfo, setListBuildingInfo] = useState([]);
    const [listBuildingInfoF, setListBuildingInfoF] = useState([]);
    const GetListBuildingInfo = async (p,Code) =>{
        setLoading(true);
        setListBuildingInfo([]);  
        setListBuildingInfoF([]); 
        let strSQL = `SELECT a.[RowID] RowID,a.[ResponsibilityCenter] ResponsibilityCenter,a.[Code] Code,d.[Description] [Name],a.[Value] [Value],a.[Value2] Value2, 
       a.[Description2] Description2,a.[Description3] Description3,a.[Description4] Description4,a.[Description5] Description5,a.[LoginID] LoginID, 
       a.[LastUserModified] LastUserModified,a.[LastDateModified] [LastDateModified],a.[Description1] Description1,d.[Code] [dCode],d.[RowID] [dRowID]  
       FROM [DataIntLookup] d WITH(NOLOCK) LEFT JOIN  [BuildingInfo] a WITH(NOLOCK) ON a.[Code]=d.[Code] AND a.[ResponsibilityCenter] = N'${Code}' 
       WHERE d.[YourReference]= N'Building' AND d.[Type] = 5  
       ORDER BY isnull(a.[ResponsibilityCenter],'') desc,d.[RowID],d.[Code];`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            let fp = 0;
            if (p <= 1) { fp = 0;setPageF(1); } else { fp = p - 1;setPageF(p);}            
            let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
            setListBuildingInfo(list);
            setListBuildingInfoF(list2);
            setListRecord(list.length);            
            setFrRecord(parseInt((fp * PageRecord) + 1));
            let tr = parseInt(PageRecord * p);
            if(tr > list.length){tr=list.length;}
            setToRecord(tr);
        }
        setLoading(false);        
    }
    const NextPreviousList = (p) =>{
        setLoading(true); 
        setListBuildingInfoF([]);
        let fp = p - 1;
        if(PageRecord * p > listBuildingInfo.length){
            fp = Math.ceil((listBuildingInfo.length/PageRecord))-1;
            p=listBuildingInfo.length/PageRecord;
        }        
        if(fp<0){
            fp = 0;
            p = 1;
        }
        setPageF(p);
        let list2 = listBuildingInfo.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
        setListBuildingInfoF(list2);
        setFrRecord(parseInt((fp * PageRecord) + 1));
        let tr = parseInt(PageRecord * p);
        if (tr > listBuildingInfo.length) { tr = listBuildingInfo.length; }
        setToRecord(tr);    
        setLoading(false); 
    }
    // const searchListDef2 = (text) => {
    //     setTextSearch(text);
    //     setListBuildingInfoF([]);
    //     let fp = PageF -1; 
    //     if (text) {
    //         const newData = listBuildingInfo.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).map(x => {
    //                 te += item[x] + ";";
    //             });    
    //             te = te.toString().toLowerCase();
    //             const textData = text.replaceAll('%','.*').toLowerCase();                
    //             let regex = new RegExp(textData);
    //             return regex.test(te)===true;
    //         }); 
    //         setListBuildingInfoF(newData);
    //         setListRecord(newData.length);                     
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if(tr > newData.length){tr=newData.length;}
    //         setToRecord(tr);
    //     }else{
    //         setListBuildingInfoF(listBuildingInfo);
    //         setListRecord(listBuildingInfo.length);            
    //         setFrRecord(parseInt((fp * PageRecord) + 1));
    //         let tr = parseInt(PageRecord * PageF);
    //         if(tr > listBuildingInfo.length){tr=listBuildingInfo.length;}
    //         setToRecord(tr);
    //     }
    // }
    const [type] = useState(props.type);     
    // const [valueinput,setValueinput] = useState(props.params.value);
    const [itemSelect] = useState(props.itemSelect);
   
    //console.log(loading);
    const Handler = async (type,item) => {
        if(parseInt(type)===0){
            if(item){
                OpenModal(1,"Thêm mới [#" + AccessData.IsDBNULL(item.dCode,"") + "] " + AccessData.IsDBNULL(item.Name,"") ,"","",item);
            }
        }   
        else if(parseInt(type)===1){
            if(item){
                OpenModal(11,"Cập nhật [#" + AccessData.IsDBNULL(item.dCode,"") + "] " + AccessData.IsDBNULL(item.Name,"") ,"","",item);
            }
        }   
        else if(parseInt(type)===2){
            if(item){
                OpenModal(104,"Warning","Bạn chắc chắn muốn xóa dữ liệu???\r\n [#" + AccessData.IsDBNULL(item.dCode,"") + "] " + AccessData.IsDBNULL(item.Name,""),"w",item);
            }
        }      
    }
    
    const HandlerRowInputChange = (value,type) => {
        if(type===1){
            setValue(value);
        }
        if(type===2){
            setValue2(parseFloat(value));
        }
        if(type===3){
            setDescription1(value);
        }
    }

    const AddNewRow = async () => { 
        setLoading(true);     
        let Codestr = Code;
        let check = 0;
        let error = "";
        if (Codestr.length < 1) {
            check = 1;
            error += "Mã " + Codestr + " không đúng!!!\r\n ";
        }
        if (ResponsibilityCenter.length < 1) {
            check = 1;
            error += "Bạn chưa chọn mã tòa nhà để thêm dữ liệu!!!\r\n";
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `INSERT INTO [BuildingInfo]([ResponsibilityCenter],[Code],[Value],[Value2],[Description1],[Description2],[Description3],[Description4],[Description5],[LoginID],[LastUserModified],[LastDateModified]) 
            VALUES(N'${ResponsibilityCenter}',N'${Code}',N'${Value}',${parseFloat(Value2)},N'${Description1}',N'${Description2}' 
            ,N'${Description3}',N'${Description4}',N'${Description5}',N'${userID}',N'${userID}',GETDATE());`;
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                OpenNotic(0,"Success", "Bạn đã thêm mới [#" +Code + "] " + Name + " thành công!!!", 's', null);
                //ResetValueColumn();
                await GetListBuildingInfo(1,ResponsibilityCenter);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const UpdateRow = async () => { 
        props.HandlerBuildingInfo(5555,true);     
        let Codestr = Code;
        let check = 0;
        let error = "";
        if (Codestr.length < 1) {
            check = 1;
            error += "Mã " + Codestr + " không đúng!!!\r\n ";
        }
        if (ResponsibilityCenter.length < 1) {
            check = 1;
            error += "Bạn chưa chọn mã tòa nhà để thêm dữ liệu!!!\r\n";
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `UPDATE [BuildingInfo] set 
                [Value]=N'${Value}',[Value2]=${parseFloat(Value2)},[Description1]=N'${Description1}',[Description2]=N'${Description2}',
                [Description3]=N'${Description3}',[Description4]=N'${Description4}',[Description5]=N'${Description5}',[LastUserModified]=N'${userID}',[LastDateModified]=GETDATE()
                WHERE [RowID]=${RowID};`;
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                OpenNotic(0,"Success", "Bạn đã cập nhật [#" + Code + "] " + Name +" thành công!!!", 's', null);
                //ResetValueColumn();
                await GetListBuildingInfo(1,ResponsibilityCenter);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể cập nhật??? " + pC.value[0].toString(), 'e', null);
            }
        }
        props.HandlerBuildingInfo(5555,false);
    }
    const DeleteRow = async (r) => { 
        setLoading(true);     
        let Codestr = Code;
        let check = 0;
        let error = "";
        if (Codestr.length < 1) {
            check = 1;
            error += "Mã " + Codestr + " không đúng!!!\r\n ";
        }
        if (ResponsibilityCenter.length < 1) {
            check = 1;
            error += "Bạn chưa chọn mã tòa nhà để thêm dữ liệu!!!\r\n";
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let strSql = `DELETE FROM [BuildingInfo] WHERE [RowID]=${r};`;
            let pC = await AccessData.SetDatabase(idsql,pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                OpenNotic(0,"Success", "Bạn đã xóa [#" + Code + "] " + Name +" thành công!!!", 's', null);
                //ResetValueColumn();
                await GetListBuildingInfo(1,ResponsibilityCenter);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }

    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        }
    }

    useEffect(() => { 
        (async () => {
            await GetListBuildingInfo(1,itemSelect.No);
        })();
    }, []);

    return(
        type === 0 ? (
            <div className={`${params.bgstyle01 !== "" ? params.bgstyle01 : "flex flex-wrap w-full"}`}>
                {listBuildingInfo.length > 0 ? (
                    <div className={`${params.bgstyle01 !== "" ? params.bgstyle01 : "flex flex-wrap w-full h-10 justify-end border-[#d6d6d6] border-b-[1px]"}`}>
                        <div className='flex mr-2'>
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                            setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='flex w-60 max-[900px]:w-40'>                            
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e)=>{searchListDef(e.target.value)}} className="inputnoborder border-[#d6d6d6] border-b-[1px] focus:border-[#8ad3fb] focus:border-[2px] h-7 text-[12px]" placeholder="Search here..."/>
                            </div> */}
                        </div>
                        <div className='flex'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listBuildingInfo, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                ) : (<></>)}
                {listBuildingInfoF.length > 0 && listBuildingInfoF.map((item, i) => {
                    return (
                        <div key={i + 1} className="flex w-1/4 max-[950px]:w-1/2 max-[500px]:w-full">
                            <RowBuildingInfo type={0} itemSelect={itemSelect} itemList={item} propsdata={props.propsdata} id={i} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "" }}
                                Handler={Handler} />
                        </div>
                    )
                })}
                {showModal === true && showNotic === false ? (
                    <>
                        <div className="modal" id="md1">
                            <div className="modaldiv2">
                                {ReturnModal()}
                            </div>
                        </div>
                        <div className="opacity-30 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)}
                {showNotic === true  ? (
                    <>
                        <div className="modal" id="md2">
                            <div className="modaldiv2">
                                {ReturnNotic()}
                            </div>
                        </div>
                        <div className="opacity-80 fixed inset-0 z-40 bg-black"></div>
                    </>
                ) : (null)}
                {loading === true && showModal === false && showNotic === false ? (
                    <Loading />
            ) : (null)}
            </div>
        ) : (<></>)
    );
}
