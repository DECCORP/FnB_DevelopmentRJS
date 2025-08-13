import React, {useEffect, useState} from 'react';
import { BsArrowLeft,BsSearch } from "react-icons/bs";
import { GrClose } from "react-icons/gr";
import {LuFilter } from "react-icons/lu";
import AccessData from '../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
//import Loading2 from '../Assets/Loading2.gif';
import Pagination from '../Views/Pagination/Pagination';
//import RowInput from '../Views/RowInput/RowInput';
//import Button from '../Views/Button/Button';
//import logocmp from '../Assets/Logo.png';
import HeaderReport from '../Views/Reports/HeaderReport';
import FunctionReport from '../Views/Reports/FunctionReport';
import RowInput from '../Views/RowInput/RowInput';
import HeaderPage from '../Views/Menu/HeaderPage';
import { Loading } from '../Common';
export default function WB1002(props) {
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
    //const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport); 
    const [Tabview] = useState('g');
    
    const [ffYear, setffYear] = useState(parseInt(moment(new Date()).format('yyyy')));
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-01-01'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-12-31'));   
    const [ffEmployee, setFFEmployee] = useState('');   
    const [ffDepartment, setFFDepartment] = useState('');
    
    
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
                <div className="flex flex-col h-full w-full bg-white overflow-y-hidden">
                    <div className="flex flex-row w-full max-[1299px]:w-screen h-10 p-1 justify-between bg-black">
                        <FunctionReport type={0} CloseReport={CloseModal} ListItem={null}/>
                    </div>
                    <div className="flex flex-wrap justify-center w-screen h-[700px] overflow-y-auto">
                        <div className="flex flex-col flex-wrap w-[1080px] bg-gray-100 item-start">
                            <div className='flex flex-row flex-wrap w-full h-[130px] justify-center items-start'>
                                <HeaderReport type={0} codereport={"WB1001"} namereport={"THỐNG KÊ CÔNG VIỆC THỰC HIỆN THEO NHÂN VIÊN"} params={{}} />
                            </div>
                            <div className='flex flex-row w-full justify-center mt-1'>
                               
                            </div>
                        </div>
                    </div>
                </div>
            );
        } 
        else if(typeModal===500){//Form filter
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal2 flex items-center max-w-2xl flex-wrap max-[500px]:px-1">
                        <div className="flex items-center w-full">
                            <RowInput valueinput={ffYear} List={listYear} type={0} params={{
                                readOnly: false, allowClear: false,showSearch: true, type: 2, kind: "select", id: "FFRowInput05", mode: "",
                                title: "Năm", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={ffDepartment} List={listDepartment} type={0} params={{
                                readOnly: false, allowClear: true,showSearch: true, type: 0, kind: "select", id: "FFRowInput03", mode: "",
                                title: "Phòng ban", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-full">
                            <RowInput valueinput={ffEmployee} List={listEmp} type={0} params={{
                                readOnly: false, allowClear: true,showSearch: true, type: 1, kind: "select", id: "FFRowInput04", mode: "",
                                title: "Nhân viên", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);GetListDef(1);}}>
                            <BsSearch size={16} color='#fff' className='mr-1'/>
                            Thực hiện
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
    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    //const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [ListRecordEmp, setListRecordEmp] = useState([]);
    const [sumTT, setSumTT] = useState("");
    const GetListDef = async (p) =>{
        setLoading(true);
        let strSQL = " ";
        strSQL += "EXECUTE [dbo].[WB1002] ";
        strSQL += "'" + ffFromDate + "'";
        strSQL += ",'" + ffToDate + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffEmployee,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffDepartment,"") + "'";
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);  
        if(h){
            let list = h.value[0]; 
            if (list) { 
                let ndt = list.filter((ele, ind) => ind === list.findIndex(elem => elem.EmployeeNo === ele.EmployeeNo));
                let sumne = 0;
                let sumac = 0;
                for (let i = 0; i < list.length; i++) {
                    let item = list[i];
                    sumne += parseInt(AccessData.IsDBNULL(item.VolNew,0));
                    sumac += parseInt(AccessData.IsDBNULL(item.VolAction,0));
                }
                let sTT = sumne+sumac;
                if(sTT!==0){
                    setSumTT(sumac+"/"+sTT);
                }else{
                    setSumTT("");
                }
                setListRecordEmp(ndt);
                let fp = 0;
                if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
                // let list2 = list.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
                setListDef(list);
                // setListDefFilter(list2);
                setListRecord(ndt.length);
                setFrRecord(parseInt((fp * PageRecord) + 1));
                let tr = parseInt(PageRecord * p);
                if (tr > ndt.length) { tr = ndt.length; }
                setToRecord(tr);
            }
        }
        setLoading(false);        
    }
    const NextPreviousList = (p) =>{
        // setLoading(true); 
        // let fp = p - 1;
        // if(PageRecord * p > listDef.length){
        //     fp = Math.ceil((listDef.length/PageRecord))-1;
        //     p=listDef.length/PageRecord;
        // }        
        // if(fp<0){
        //     fp = 0;
        //     p = 1;
        // }
        // setPageF(p);
        // let list2 = listDef.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
        // setListDefFilter(list2);
        // setFrRecord(parseInt((fp * PageRecord) + 1));
        // let tr = parseInt(PageRecord * p);
        // if (tr > listDef.length) { tr = listDef.length; }
        // setToRecord(tr);    
        // setLoading(false); 
    }
  
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        } 
    }

    const HandlerRowInputChange = (value,type) => {
        //console(type,value);
        if(parseInt(type)===0){
            setFFDepartment(value);
        } else if(parseInt(type)===1){
            setFFEmployee(value);
        } else if(parseInt(type)===2){
            setffYear(parseInt(value));
            let fd = value +"-01-01";
            let td = value +"-12-31";
            setffFromDate(fd);
            setffToDate(td);
        }        
        // else if(parseInt(type)===200){
        //     setffFromDate(moment(value).format('yyyy-MM-DD'));
        // }
        // else if(parseInt(type)===201){
        //     setffToDate(moment(value).format('yyyy-MM-DD'));
        // }
    }
    
    const [listYear] = useState([{value:2020,label:"2020"},{value:2021,label:"2022"},{value:2023,label:"2023"},{value:2024,label:"2024"},{value:2025,label:"2025"},
        {value:2026,label:"2026"},{value:2027,label:"2027"},{value:2028,label:"2028"},{value:2029,label:"2029"},{value:2030,label:"2030"},{value:2031,label:"2032"},
        {value:2033,label:"2033"},{value:2034,label:"2034"},{value:2035,label:"2035"}]);
    const [listMonth] = useState([{value:1},{value:2},{value:3},{value:4},{value:5},
        {value:6},{value:7},{value:8},{value:9},{value:10},{value:11},{value:12}]);
    const [listEmp, setListEmp] = useState([]);
    const getListEmp = async () => {
        let strSQL = " ";       
        strSQL += " SELECT e.[No_] [No],e.[Name],e.[E-Mail] [EMail],e.[Address] [Address],e.[Birth Date] [BirthDate],d.[Description] [genname],e.[Department],e.[Phone No_] [PhoneNo] FROM [Employee] e ";
        strSQL += " LEFT JOIN [DataIntLookup] d ON e.[Sex] = d.[Code] AND d.[YourReference] = N'gen'";
        strSQL += " WHERE e.[No_]!= '' AND e.[Name] != '' AND e.[Blocked] = 0 ";
        strSQL += " ORDER BY e.[No_] ";
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    text: item.No + " " +item.Name + " " +item.EMail + " " +item.Address+ " " +item.Address,
                    label:  item.No + " " + item.Name+ " " +item.EMail,
                    value: item.No,
                    item:item
                }));
                setListEmp(ListData);
            }
        }
    }
    const [listDepartment, setListDepartment] = useState([]);
    const getListDepartment = async () => {
        let strSQL = " ";
        strSQL += " SELECT e.[Code],e.[Name] FROM [Department] e ";
        strSQL += " ORDER BY e.[Code] ";
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let p = h.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    label: item.Code + " " + item.Name,
                    value: item.Code,
                    item:item
                }));
                setListDepartment(ListData);
            }
        }
    }
    const getSumVolumnEmp = (emp) => {
        let result = ({ value1: [] });
        if(emp!==""){
            let sv = 0;
            let ne = 0;
            let ac = 0;
            for(let i=0;i<listDef.length;i++){
                let item = listDef[i];
                if(item.EmployeeNo === emp){
                    ne += parseInt(AccessData.IsDBNULL(item.VolNew,0));
                    ac += parseInt(AccessData.IsDBNULL(item.VolAction,0));
                }
            }
            sv = ne + ac;
            if(sv!==0){
                result.value1.push(ac+"/"+sv);
            }else{
                result.value1.push("");
            }
        }
        //console.log(emp,result);
        return result;
    }
    const getSumVolumnEmpNMonth = (emp,m) => {
        let result = ({ value1: [] });
        if(emp!==""){
            let sv = 0;
            let ne = 0;
            let ac = 0;
            for(let i=0;i<listDef.length;i++){
                let item = listDef[i];
                if(item.EmployeeNo === emp && item.MONTH===m){
                    ne += parseInt(AccessData.IsDBNULL(item.VolNew,0));
                    ac += parseInt(AccessData.IsDBNULL(item.VolAction,0));
                }
            }
            sv = ne + ac;
            if(sv!==0){
                result.value1.push(ac+"/"+sv);
            }else{
                result.value1.push("");
            }
        }
        //console.log(emp,result);
        return result;
    }
    const getSumVolumnMonth = (m) => {
        let result = ({ value1: [] });
        let sv = 0;
        let ne = 0;
        let ac = 0;
        for(let i=0;i<listDef.length;i++){
            let item = listDef[i];
            if(item.MONTH===m){
                ne += parseInt(AccessData.IsDBNULL(item.VolNew,0));
                ac += parseInt(AccessData.IsDBNULL(item.VolAction,0));
            }
        }
        sv = ne + ac;
        if(sv!==0){
            result.value1.push(ac+"/"+sv);
        }else{
            result.value1.push("");
        }
        //console.log(emp,result);
        return result;
    }
    
    useEffect(() => {   
        (async () => {
            await getListEmp();
            await getListDepartment();
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);
        })(); 
        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);
    return(
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1 relative'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
                {/* <BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }}/>
                <p className="self-center font-medium">{scrname}</p> */}
                <div className='flex-row flex-wrap h-full w-20 absolute right-0 pr-2'>
                    <div className='flex flex-row ml-auto justify-center items-center h-6 w-6 bg-white hover:bg-blue-800 border-2 border-gray-400 hover:border-blue-400 rounded-sm cursor-pointer'
                        title="Lọc dữ liệu" onClick={debounce(() => { OpenModal(500, "Lọc dữ liệu", "", '', null); }, 500)}>
                        <LuFilter size={18} className='text-gray-600 text-center hover:text-blue-100' />
                    </div>
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className={`flex flex-wrap h-full w-full overflow-x-hidden py-1 px-1 ${listDef.length>0?"bg-white":""}`}>
                    {listDef.length>0?(
                        <div className="h-[500px] max-[500px]:h-[400px] w-screen overflow-auto my-1">
                            <table className="table-auto w-full">
                                <thead className="sticky -top-[1px]">
                                    <tr>
                                        <th>{"Nhân viên"}</th>
                                        <th className='text-center w-28 max-w-28'>{"Tổng cộng"}</th>
                                        {listMonth.map((item,i) => {
                                            return(
                                                <th key={"M" + i} className='w-20 max-w-20 text-center'>{item.value + "-" + ffYear}</th>
                                            )
                                        })}
                                    </tr>                                
                                    <tr>
                                        <td className={`text-end font-bold text-sm bg-yellow-50`}>{"Tổng cộng (Đã thực hiện/Tổng số)"}</td>
                                        <td className={`text-center font-bold text-sm bg-yellow-50`}>{sumTT}</td>
                                        {listMonth.map((item, i) => {
                                            let ser = "";
                                            let l = getSumVolumnMonth(item.value);
                                            if(l){
                                                ser = AccessData.IsDBNULL(l.value1[0],"");
                                            }
                                            return (
                                                <td key={"rM" + i} className='w-20 max-w-20 text-center font-bold text-xs bg-yellow-50'>{ser}</td>
                                            )
                                        })}
                                    </tr>
                                </thead>
                                <tbody>
                                    {ListRecordEmp.length > 0 && ListRecordEmp.map((item, i) => {
                                        let cs = "";
                                        let empno = AccessData.IsDBNULL(item.EmployeeNo,''); 
                                        let empname = AccessData.IsDBNULL(item.Name,''); 
                                        let url = "WB6000/"+empno+"_99__99_"+ moment(ffFromDate).format('yyyy_02_MM_02_DD').toString()+"_99_"+ moment(ffToDate).format('yyyy_02_MM_02_DD').toString()+"/0/";
                                        let ser = "";
                                        let l = getSumVolumnEmp(empno);
                                        if(l){
                                            ser = AccessData.IsDBNULL(l.value1[0],"");
                                        }
                                        return(
                                            <tr className={`${cs} hover:bg-slate-200`} key={i+1}>
                                                <td className='text-xs'><a href={AccessData.urlcheck + url} target='_blank' className='font-bold cursor-pointer' title='Nhấn để mở chi tiết'>{"#" + empno}</a>{" "+empname}</td>
                                                <td className='w-28 max-w-28 text-center text-sm font-bold hover:bg-slate-400 hover:text-white'>{ser}</td>
                                                {listMonth.map((item, i) => {
                                                    let semr = "";
                                                    let l = getSumVolumnEmpNMonth(empno,item.value);
                                                    if(l){
                                                        semr = AccessData.IsDBNULL(l.value1[0],"");
                                                    }
                                                    return (
                                                        <td key={"rM" + i} className='w-20 max-w-20 text-center text-xs hover:bg-slate-400 hover:text-white'>{semr}</td>
                                                    )
                                                })}
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ):(<></>)}
                    <div className={`flex flex-row w-full items-center justify-center ${listDef.length > 0 ? "mt-2" : "h-80"}`}>
                        <div className='flex flex-row'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </div>
                </div>            
            ) : (null)}   
            {showModal === true && showNotic === false ? (
                <>
                    {/* <div className=" flex flex-row overflow-x-auto outline-none focus:outline-none w-screen h-screen z-50 inset-0 fixed top-0 left-0" id="md1">
                        <div className="flex flex-row w-full max-[1299px]:w-[1300px]">
                            {ReturnModal()}
                        </div>                      
                    </div>                 */}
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
            ) : (null)}
            {loading === true && showModal === false && showNotic === false ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

