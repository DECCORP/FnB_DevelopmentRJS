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

export default function BuildingFloor(props) {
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
            
            // (async () => {
            //     await getListSourceCode();                
            // })();
        } else if (type === 11 ||type === 104) { 
            if(item){
               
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
        else if (typeModal === 1) {
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex justify-center items-center max-w-lg md:w-screen flex-wrap p-2">
                        <div className="md:flex md:items-center mb-4 w-full">
                            <RowInput type={0} params={{ readOnly: false, allowClear: false, type: 0, kind: "int", id: "RowInputparam013", mode: "", value: ffVolumnFloor, List: null, title: "Tòa nhà có bao nhiêu tầng?", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "flex flex-row w-2/3 item-center py-1", titlestyle: "block md:text-left mb-1 md:mb-0 pr-4 text-[14px] font-medium", bgstyle3: "flex w-1/3 seft-center py-1 px-1", inputstyle: "appearance-none text-[14px] rounded w-full outline-0 border-[#d6d6d6] border-b-[1px] focus:border-[#8ad3fb] focus:border-[2px] font-medium" }}
                                HandlerChange={HandlerRowInputChange} />
                        </div>
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-orange-400 text-white hover:bg-orange-500 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
                            Đóng
                        </button>
                    </div>
                </div>
            )
        }
        else if(typeModal===104){
            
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
   
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const ResetValueColumn = () => { 
       

    }
    const GetListDef = async (p,code) =>{
        setLoading(true);
        setTextSearch('');
        setListDefFilter([]);
        let strSQL = `SELECT a.[RowID] RowID,a.[ResponsibilityCenter] ResponsibilityCenter,a.[Type] [Type],a.[Code] Code,a.[Name] Name,a.[AcreageFloor] AcreageFloor,a.[NumberHouse] NumberHouse, 
                a.[LimitWeight] LimitWeight,a.[Value] Value,a.[Description1] Description1,a.[Description2] Description2,a.[Description3] Description3,a.[Description4] Description4, 
                a.[Description5] Description5,a.[LoginID] LoginID,a.[LastUserModified] LastUserModified,a.[LastDateModified] LastDateModified 
                FROM [BuildingFloor] a WITH(NOLOCK) 
                WHERE a.[ResponsibilityCenter] = N'${code}' 
                ORDER BY a.[RowID];`;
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
            if(tr > list.length){tr=list.length;}
            setToRecord(tr);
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
            
        }
        if(type===2){
            
        }
        if(type===3){
            
        }
    }


    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        }
    }

    
    const [ffVolumnFloor, setFFVolumnFloor] = useState(0);  

    useEffect(() => { 
        (async () => {
            await GetListDef(1,itemSelect.No);
        })();
    }, []);

    return(
        type === 0 ? (
            <div className={`${params.bgstyle01 !== "" ? params.bgstyle01 : "flex flex-wrap w-full"}`}>
                {listDef.length<1?(
                    <div className={`${params.bgstyle02 !== "" ? params.bgstyle02 : "flex flex-row w-full h-14 justify-center items-center"}`}>
                        <div className={`${params.bgstyle03 !== "" ? params.bgstyle03 : "flex flex-row w-52 h-9 justify-center items-center bg-blue-800 hover:bg-blue-600 rounded-md cursor-pointer"}`}
                            onClick={debounce(()=>{OpenModal(1,"Khởi tạo tầng của tòa nhà","","",null);},500)}>
                            <p className="text-[14px] font-medium text-white">Click để tạo tầng</p>
                        </div>
                    </div>
                ):(<></>)}                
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
