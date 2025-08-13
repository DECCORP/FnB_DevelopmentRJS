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
export default function WB1001(props) {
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
    
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-MM-DD'));   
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
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffFromDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 200, kind: "date", id: "FFRowInput01", mode: "",
                                title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffToDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 201, kind: "date", id: "FFRowInput02", mode: "",
                                title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffDepartment} List={listDepartment} type={0} params={{
                                readOnly: false, allowClear: true,showSearch: true, type: 0, kind: "select", id: "FFRowInput03", mode: "",
                                title: "Phòng ban", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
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
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);

    const [sumC, setSumC] = useState(null);
    const GetListDef = async (p) =>{
        setLoading(true);
        let strSQL = " ";
        strSQL += "EXECUTE [dbo].[WB1001] ";
        strSQL += "'" + ffFromDate + "'";
        strSQL += ",'" + ffToDate + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffEmployee,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ffDepartment,"") + "'";
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);  
        let res = ({ sumn: [],sums: [],sumc: [],sump: [],sumcc: [],sumend:[],perVol:[],sumpdur:[],sumadur:[],perdur:[] }); 
        let qvn = 0;
        let qsm = 0;
        let qcp = 0;
        let qpe = 0;
        let qcc = 0;
        let qpd = 0;
        let qad = 0;
        if(h){
            let list = h.value[0];  
            if (list) {
                for (let i = 0; i < list.length; i++) {
                    let item = list[i];
                    qvn += parseInt(AccessData.IsDBNULL(item.VolNew, 0));
                    qsm += parseInt(AccessData.IsDBNULL(item.VolSubmit, 0));
                    qcp += parseInt(AccessData.IsDBNULL(item.VolComplete, 0));
                    qpe += parseInt(AccessData.IsDBNULL(item.VolPending, 0));
                    qcc += parseInt(AccessData.IsDBNULL(item.VolCancel, 0));
                    qpd += parseInt(AccessData.IsDBNULL(item.PlanDur, 0));
                    qad += parseInt(AccessData.IsDBNULL(item.ActDur, 0));
                }
                let ne = "";
                if (qvn !== 0) { ne = AccessData.FormatCurrency(qvn, 0, ','); }
                let sm = "";
                if (qsm !== 0) { sm = AccessData.FormatCurrency(qsm, 0, ','); }
                let cp = "";
                if (qcp !== 0) { cp = AccessData.FormatCurrency(qcp, 0, ','); }
                let pe = "";
                if (qpe !== 0) { pe = AccessData.FormatCurrency(qpe, 0, ','); }
                let cc = "";
                if (qcc !== 0) { cc = AccessData.FormatCurrency(qcc, 0, ','); }
                let se = "";
                if (qvn + qsm + qcp + qpe + qcc !== 0) { se = AccessData.FormatCurrency((qvn + qsm + qcp + qpe + qcc), 0, ','); }
                let pd = "";
                if (qpd !== 0) { pd = AccessData.FormatCurrency(qpd, 0, ','); }
                let ad = "";
                if (qad !== 0) { ad = AccessData.FormatCurrency(qad, 0, ','); }
                let perv = 0;
                if((qvn + qsm + qcp + qpe + qcc)!==0){
                    perv = ((qcp + qpe + qcc)*100) / (qvn + qsm + qcp + qpe + qcc);
                }
                let perd = 0;
                if((qpd)!==0){
                    if (qad > qpd) {
                        perd = -1 * ((qad - qpd)*100) / qpd;
                    }else{
                        perd = (qad*100) / qpd;
                    }
                    
                }
                res.sumn.push(ne);
                res.sums.push(sm);
                res.sumc.push(cp);
                res.sump.push(pe);
                res.sumcc.push(cc);
                res.sumend.push(se);
                res.sumpdur.push(pd);
                res.sumadur.push(ad);
                if(perv!==0){ res.perVol.push(AccessData.FormatCurrency(perv, 2, ','));}else{res.perVol.push("")}
                if(perd!==0){ res.perdur.push(AccessData.FormatCurrency(perd, 2, ','));}else{res.perdur.push("")}
                setSumC(res);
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
        }         
        else if(parseInt(type)===200){
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        }
        else if(parseInt(type)===201){
            setffToDate(moment(value).format('yyyy-MM-DD'));
        }
    }

    const [listEmp, setListEmp] = useState([]);
    const getListEmp = async () => {
        let strSQL = " ";       
        strSQL += " SELECT e.[No_] [No],e.[Name],e.[E-Mail] [EMail],e.[Address] [Address],e.[Birth Date] [BirthDate],d.[Description] [genname],e.[Department],e.[Phone No_] [PhoneNo] FROM [Employee] e ";
        strSQL += " LEFT JOIN [DataIntLookup] d ON e.[Sex] = d.[Code] AND d.[YourReference] = N'gen'";
        strSQL += " WHERE e.[No_]!= '' AND e.[Name]!= '' AND e.[Blocked] = 0 ";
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
                {/* <BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }}/>
                <p className="self-center font-medium">{scrname}</p> */}
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
                <div className='flex-row flex-wrap h-full w-20 absolute right-0 pr-2'>
                    <div className='flex flex-row ml-auto justify-center items-center h-6 w-6 bg-white hover:bg-blue-800 border-2 border-gray-400 hover:border-blue-400 rounded-sm cursor-pointer'
                        title="Lọc dữ liệu" onClick={debounce(() => { OpenModal(500, "Lọc dữ liệu", "", '', null); }, 500)}>
                        <LuFilter size={18} className='text-gray-600 text-center hover:text-blue-100' />
                    </div>
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className={`flex flex-wrap h-full w-full overflow-x-hidden py-1 px-1 ${listDef.length>0?"bg-white":""}`}>
                    {listDef.length > 0 ? (
                        <div className="h-[500px] max-[500px]:h-[400px] w-screen overflow-auto my-1">
                            <table className="table-auto w-full">
                                <thead className="sticky -top-[1px]">
                                    <tr>
                                        <th>{"Nhân viên"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"A.Đã nhận"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"B.Hoàn thành"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"C.Pending"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"D.Trở ngại"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"E.Tổng cộng"}</th>
                                        <th className='w-24 max-w-24 text-center' title='((B + C + D)*100)/E'>{"% Khối lượng"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"TG k.hoạch(h)"}</th>
                                        <th className='w-24 max-w-24 text-center' title='Chỉ tính trên B'>{"TG t.hiện(h)"}</th>
                                        <th className='w-24 max-w-24 text-center'>{"% Thời gian"}</th>
                                    </tr>
                                    {sumC ? (
                                        <tr>
                                            <th className={`text-center font-bold text-sm bg-yellow-100`}>{"Tổng cộng"}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100`}>{AccessData.IsDBNULL(sumC.sumn, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100`}>{AccessData.IsDBNULL(sumC.sumc, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100`}>{AccessData.IsDBNULL(sumC.sump, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100`}>{AccessData.IsDBNULL(sumC.sumcc, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.sumend, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.perVol, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100`}>{AccessData.IsDBNULL(sumC.sumpdur, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100`}>{AccessData.IsDBNULL(sumC.sumadur, '')}</th>
                                            <th className={`text-center font-bold text-sm bg-yellow-100 text-red-600`}>{AccessData.IsDBNULL(sumC.perdur, '')}</th>

                                        </tr>
                                    ) : (<></>)}
                                </thead>
                                <tbody>
                                    {listDefFilter.length > 0 && listDefFilter.map((item, i) => {
                                        let cs = "";
                                        let empno = AccessData.IsDBNULL(item.EmployeeNo, '');
                                        let empname = AccessData.IsDBNULL(item.Name, '');
                                        let url = "WB6000/" + empno + "_99__99_" + moment(ffFromDate).format('yyyy_02_MM_02_DD').toString() + "_99_" + moment(ffToDate).format('yyyy_02_MM_02_DD').toString() + "/0/";
                                        let ne = "";
                                        if (parseInt(item.VolNew) !== 0) { ne = AccessData.FormatCurrency(item.VolNew, 0, ','); }
                                        let cp = "";
                                        if (parseInt(item.VolComplete) !== 0) { cp = AccessData.FormatCurrency(item.VolComplete, 0, ','); }
                                        let pe = "";
                                        if (parseInt(item.VolPending) !== 0) { pe = AccessData.FormatCurrency(item.VolPending, 0, ','); }
                                        let cc = "";
                                        if (parseInt(item.VolCancel) !== 0) { cc = AccessData.FormatCurrency(item.VolCancel, 0, ','); }
                                        let sumr = AccessData.FormatCurrency(parseInt(item.VolNew) + parseInt(item.VolComplete) + parseInt(item.VolPending) + parseInt(item.VolCancel), 0, ',');
                                        let perv = "0.00";
                                        if(parseInt(item.VolNew) + parseInt(item.VolComplete) + parseInt(item.VolPending) + parseInt(item.VolCancel)!==0){
                                            perv = AccessData.FormatCurrency(((parseInt(item.VolComplete) + parseInt(item.VolPending) + parseInt(item.VolCancel))*100)/(parseInt(item.VolNew) + parseInt(item.VolComplete) + parseInt(item.VolPending) + parseInt(item.VolCancel)), 2, ',');
                                        }
                                        let pd = "";
                                        if (parseInt(item.PlanDur) !== 0) { pd = AccessData.FormatCurrency(item.PlanDur, 0, ','); }
                                        let ad = "";
                                        if (parseInt(item.ActDur) !== 0) { ad = AccessData.FormatCurrency(item.ActDur, 0, ','); }
                                        let perd = "0.00";
                                        if (parseInt(item.PlanDur) !== 0) {
                                            if (parseInt(item.ActDur) > parseInt(item.PlanDur)) {
                                                perd = AccessData.FormatCurrency((((parseInt(item.ActDur) - parseInt(item.PlanDur)) * 100) / parseInt(item.PlanDur)) * (-1), 2, ',');
                                            } else {
                                                perd = AccessData.FormatCurrency(((parseInt(item.ActDur)) * 100) / parseInt(item.PlanDur), 2, ',');
                                            }
                                        }
                                        return (
                                            <tr className={`${cs} hover:bg-slate-200`} key={i + 1}>
                                                <td className='text-xs'><a href={AccessData.urlcheck + url} target='_blank' className='font-bold cursor-pointer' title='Nhấn để mở chi tiết'>{"#" + empno}</a>{" " + empname}</td>
                                                <td className='w-24 max-w-24 text-center text-sm hover:bg-slate-400 hover:text-white'>{ne}</td>
                                                <td className='w-24 max-w-24 text-center text-sm hover:bg-slate-400 hover:text-white'>{cp}</td>
                                                <td className='w-24 max-w-24 text-center text-sm hover:bg-slate-400 hover:text-white'>{pe}</td>
                                                <td className='w-24 max-w-24 text-center text-sm hover:bg-slate-400 hover:text-white'>{cc}</td>
                                                <td className='w-24 max-w-24 text-center text-sm bg-yellow-50 text-red-600 hover:bg-slate-400 hover:text-white font-bold'>{sumr}</td>
                                                <td className='w-24 max-w-24 text-center text-sm bg-yellow-50 text-red-600 hover:bg-slate-400 hover:text-white font-bold'>{perv}</td>
                                                <td className='w-24 max-w-24 text-center text-sm hover:bg-slate-400 hover:text-white'>{pd}</td>
                                                <td className='w-24 max-w-24 text-center text-sm hover:bg-slate-400 hover:text-white'>{ad}</td>
                                                <td className='w-24 max-w-24 text-center text-sm bg-yellow-50 text-red-600 hover:bg-slate-400 hover:text-white font-bold'>{perd}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (null)} 
                    <div className="flex flex-wrap w-full items-center justify-center">
                        <div className={`flex flex-row w-full items-center justify-center ${listDef.length > 0 ? "mt-2" : "h-80"}`}>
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

