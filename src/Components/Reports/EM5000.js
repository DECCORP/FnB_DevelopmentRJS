import React, { useState, useEffect } from "react";
// import logocmp from '../Assets/Logo.png';
import AccessData from "../../AccessData/AccessData";
import {  useParams} from "react-router-dom";
import NavbarE from "../Views/Menu/NavbarE";
//import Loading2 from '../Assets/Loading2.gif';
//import RowReportEM from "../Views/Reports/RowReportEM";
import Pagination from "../Views/Pagination/Pagination";
import { GrClose } from "react-icons/gr";
import {BsSearch} from "react-icons/bs";
import {LuFilter } from "react-icons/lu";
import RowInput from "../Views/RowInput/RowInput";
// import Button from '../Views/Button/Button';
import { MdMenuOpen } from "react-icons/md";
import { MdAccessTime } from "react-icons/md";
import { FaBusinessTime } from "react-icons/fa6";
import moment from "moment";
import _, { debounce } from "lodash";
import { Loading } from "../Common";


export default function EM5000(props) { 
    const [data] = useState(null);
    const params = useParams();
    //const location = useLocation();
    const [loading, setLoading] = useState(false);
    //const params = location.state.params;
    const [idsql] = useState('9999');
    const [pwsql] = useState('');
    const [sql2] = useState('EM5000');

    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [PageRecord] = useState(10);

    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffToVolumes, setFFToVolumes] = useState(0);
    const [ffOrganizationCode, setFFOrganizationCode] = useState('');
    const [ffLocationCode, setFFLocationCode] = useState('');

    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const OpenModal = (type,title,content,typeW,item) =>{
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);        
        if(type===100){      
            let ds =moment(typeW).format('yyyy-MM-DD');
            setLocationSelected(content);
            setDateSelected(ds);
            let newDT = listDef.filter((item) => {
                let sd = moment(item.StartingDate).format('yyyy-MM-DD');
                let ed = moment(item.EndingDate).format('yyyy-MM-DD');
                return content === item.LocationCode && (sd === ds || ed === ds);
            });
            setListDetailShow(newDT);
        }else{
            setContentModal(content);
            setTypeWModal(typeW.toLowerCase());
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
        else if(typeModal===100){//Form View Info
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (null)))}`}>
                        <h3 className={`text-lg max-[500px]:text-sm font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => CloseModal()}> <GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="flex flex-col h-[calc(100vh-120px)] max-[500px]:h-80 py-1 w-screen max-w-[900px] max-[1100px]:w-screen bg-slate-50 overflow-auto">
                        {ListDetailShow.length > 0 && ListDetailShow.map((item, i) => {
                            let code = AccessData.IsDBNULL(item.Code,"");
                            let name = AccessData.IsDBNULL(item.Name,"");
                            let sd = moment(item.StartingDate).format('HH:mm DD-MM-yyyy');
                            let ed = moment(item.EndingDate).format('HH:mm DD-MM-yyyy');
                            return (
                                <div key={i + 1} className="flex flex-row w-full px-1 py-1">
                                    <div className="flex flex-row w-full items-center bg-white border border-slate-300 shadow-gray-400 shadow-md rounded-md">
                                        <div className="flex flex-row w-4/5 max-[900px]:w-2/3 h-12 px-1 items-center relative">
                                            <FaBusinessTime size={16} className='text-black absolute z-40' />
                                            <label className="max-[501px]:text-[12px] text-sm text-ellipsis whitespace-nowrap overflow-hidden z-30 pl-5">{"[#" + code + "] " + name}</label>
                                        </div>
                                        <div className="flex flex-col w-1/5 max-[900px]:w-1/3 h-12 relative py-1">
                                            <div className="flex flex-row w-full h-1/2 items-center">
                                                <MdAccessTime size={14} className='text-black absolute left-0 z-40' />
                                                <label className="text-[12px] text-center z-30 pl-4">{sd}</label>
                                            </div>
                                            <div className="flex flex-row w-full h-1/2 items-center relative">
                                                <MdAccessTime size={14} className='text-black absolute left-0 z-40' />
                                                <label className="text-[12px] text-center z-30 pl-4">{ed}</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <div className="footerModal">
                        {/* <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);
                                GetListDef(1,ffOrganizationCode,ffLocationCode,ffToVolumes,ffFromDate,ffToDate);
                            }}>
                            <BsSearch size={16} color='#fff' className='mr-1'/>
                            Thực hiện
                        </button> */}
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
                    <div className="bodyModal2 flex items-center  max-w-2xl md:w-screen flex-wrap max-[500px]:px-1">
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffFromDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 200, kind: "date", id: "FFRowInput01", mode: "",
                                title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffToDate} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 201, kind: "date", id: "FFRowInput02", mode: "",
                                title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffOrganizationCode} List={DataOrganization} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 202, kind: "select", id: "FFRowInput08", mode: "",
                                title: "Chi, đảng bộ", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffLocationCode} List={DataLocation} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 209, kind: "select", id: "FFRowInput09", mode: "",
                                title: "Địa điểm", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div> 
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffToVolumes} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 203, kind: "int", id: "FFRowInput03", mode: "",
                                title: "Sức chứa tối đa", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md text-right"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                                              
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);
                                GetListDef(1,ffOrganizationCode,ffLocationCode,ffToVolumes,ffFromDate,ffToDate);
                            }}>
                            <BsSearch size={16} color='#fff' className='mr-1'/>
                            Thực hiện
                        </button>
                    </div>
                </div>
            );
        }
    }
    const NextPreviousList = (p) => {
        setLoading(true);
        let fp = p - 1;
        if (PageRecord * p > listLocation.length) {
            fp = Math.ceil((listLocation.length / PageRecord)) - 1;
            p = listLocation.length / PageRecord;
        }
        if (fp < 0) {
            fp = 0;
            p = 1;
        }
        setPageF(p);
        let list2 = listLocation.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
        setListLocationF(list2);
        setFrRecord(parseInt((fp * PageRecord) + 1));
        let tr = parseInt(PageRecord * p);
        if (tr > listLocation.length) { tr = listLocation.length; }
        setToRecord(tr);
        setLoading(false);
    }
    
    const [listDate, setListDate] = useState([]);
    const [listLocation, setListLocation] = useState([]);
    const [listLocationF, setListLocationF] = useState([]);
    const GetListDef = async (p,oc,lc,tv,f,t) =>{
        setLoading(true);
        setTextSearch('');
        setListDef([]);
        if(f===""){f=ffFromDate;}
        if(t===""){t=ffToDate;}
        if(moment(ffToDate)<moment(ffFromDate)){
            t = ffFromDate;
            setffToDate(ffFromDate);
        }
        if(oc===""){oc=ffOrganizationCode;}
        if(lc===""){lc=ffLocationCode;}
        let strSQL = " ";
        strSQL += "EXECUTE [dbo].[" + sql2 +"] ";
        strSQL += "'" + f + "'";
        strSQL += ",'" + t + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(oc,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(lc,"") + "'";
        strSQL += "," + AccessData.IsDBNULL(tv,0);
        let json = '';
        let durd = moment(t).diff(moment(f), 'days');
        if(durd<5){
            durd = 5;
        }
        let now = moment(new Date()).format('yyyy-MM-DD');
        for (let i = 0; i < durd + 1; i++) {
            let n = moment(ffFromDate).add(i, 'days');
            if(json!==''){
                json += ',{';
            }else{
                json += '{';
            }
            json += '"dacode":"'+(moment(n).format('yyyy-MM-DD HH:mm:ss'))+'"';
            json += ',"daname":"'+(moment(n).format('DD-MMM')).toUpperCase()+'"';
            json += ',"dadd":"'+(moment(n).format('dd')).toUpperCase()+'"';
            if(now===moment(n).format('yyyy-MM-DD')){
                json += ',"equalN":1';
            }else{
                json += ',"equalN":0';
            }            
            json +='}';
        }
        let result = JSON.parse('['+json+']')
        setListDate(result);
        //console.log(result);
        let h = null;
        if(idsql==="9999"){
            h = await AccessData.GetDataTableOffline("9999", "", strSQL);
        }else{
            h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        }
        if(h){
            let list0 = h.value[0]; 
            if(list0){      
                setListDef(list0);
                let listL = _.uniqBy(list0, function (e) {return e.LocationCode;}); 
                let fp = 0;
                if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
                let list2 = listL.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
                setListLocation(listL);
                setListLocationF(list2);
                setListRecord(listL.length);
                setFrRecord(parseInt((fp * PageRecord) + 1));
                let tr = parseInt(PageRecord * p);
                if (tr > listL.length) { tr = listL.length; }
                setToRecord(tr);
            }            
        }
        setLoading(false);        
    }
    // const searchListDef2 = (text) => {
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
    const HandlerPagination = (p,itemlist,type) => {
        if(type===0){
            NextPreviousList(p);
        }
    }
    const HandlerRowInputChange = (value,type) => { 
        if(parseInt(type)===200){
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        }else if(parseInt(type)===201){
            setffToDate(moment(value).format('yyyy-MM-DD'));
        }else if(parseInt(type)===202){
            setFFOrganizationCode(AccessData.IsDBNULL(value,""));
        }else if(parseInt(type)===203){
            if(parseInt(value)<0){
                setFFToVolumes(0);
            }else{
                setFFToVolumes(parseInt(value));
            }
        }else if(parseInt(type)===209){
            setFFLocationCode(AccessData.IsDBNULL(value,""));
        }
    }
    // const [DataIntLK, setDataIntLK] = useState([]);
    const [DataType, setDataType] = useState([]);
    const [DataStatus, setDataStatus] = useState([]);
    const [DataLocation, setDataLocation] = useState([]);
    const [DataOrganization, setDataOrganization] = useState([]);
    const getListDataInt = async () => {
        let strSQL = " ";
        strSQL += " SELECT d.[RowID],d.[Code],d.[Description],d.[Type],d.[YourReference],d.[Description2] ";
        strSQL += " FROM [DataIntLookup] d ";
        strSQL += " WHERE d.[YourReference] = N'meeting' OR d.[YourReference] = N'DMeetType'";
        strSQL += " ORDER BY d.[YourReference],d.[Type],d.[Code],d.[RowID]";
        let h = null;
        if(idsql==="9999"){
            h = await AccessData.GetDataTableOffline("9999", "", strSQL);
        }else{
            h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        }if(h){
            let list = h.value[0];   
            if(list){
                // setDataIntLK(list);
                let newdt = list.filter((item) => {
                    return parseInt(item.Type) === 68;
                }).map((item) => ({
                    label: item.Description,
                    value: parseInt(item.Code),
                    item: item
                }));
                setDataType(newdt);
                let newdt2 = list.filter((item) => {
                    return parseInt(item.Type) === 72 && (parseInt(item.Code)===3 || parseInt(item.Code)===4 || parseInt(item.Code)===100 || parseInt(item.Code)===404);
                }).map((item) => ({
                    label: item.Description,
                    value: parseInt(item.Code),
                    item: item
                }));
                setDataStatus(newdt2);
            }            
        }        
    }
    const getListLocation = async () => {
        let strSQL = " ";
        strSQL += " SELECT [RowID],[Code],[Name],[StructureCode],[Volume],[Area],[Contact],[PhoneNumber],[OrganizationCode],[Blocked],[BlockedReason],[Actived],[LastDateModified],[LastUserModified],[LoginID]";
        strSQL += " FROM [DMeetingDepartment] WHERE [Blocked]=0";
        let h = null;
        if(idsql==="9999"){
            h = await AccessData.GetDataTableOffline("9999", "", strSQL);
        }else{
            h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        }if (h) {
            let list = h.value[0];
            if (list) {
                let newdt = list.map((item) => ({
                    label: item.Name +" "+item.Code,
                    value: item.Code,
                    item: item
                }));
                setDataLocation(newdt);
            }
        }
    }  
    const getListOrganization = async () => {
        let strSQL = " ";
        strSQL += " SELECT [OrganizationCode] [Code],[OrganizationName] [Name],[Address],[PhoneNumber] ";
        strSQL += " FROM [Organization] ";
        let h = null;
        if(idsql==="9999"){
            h = await AccessData.GetDataTableOffline("9999", "", strSQL);
        }else{
            h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        }
        if (h) {
            let list = h.value[0];
            if (list) {
                let newdt = list.map((item) => ({
                    label: item.Name +" "+item.Code,
                    value: item.Code,
                    item: item
                }));
                setDataOrganization(newdt);
            }
        }
    }  

    // const ReverseStringtoArrayObj = (str) => {
    //     let valuesArrObj = ([]);
    //     if(str!==""){
    //         let valuesArr = str.split(';');
    //         valuesArr.forEach((val) => {
    //             if(AccessData.IsDBNULL(val,"")!==""){
    //                 let [fn,fd] = val.split('|');
    //                 let an = AccessData.IsDBNULL(fn,"");
    //                 let ad = AccessData.IsDBNULL(fd,"");
    //                 if(ad==="0_"){
    //                     ad = "";
    //                 }
    //                 if(an!=="" && an !=="0_"){
    //                     valuesArrObj.push({
    //                         FileName: an,
    //                         Description:ad
    //                     })
    //                 }
    //             } 
    //         })
    //     }
    //     return valuesArrObj;
    // }

    const getUsingLocationDate = (locationu,dateu) => {
        let per = 0;
        if(AccessData.IsDBNULL(locationu,"")!=="" && AccessData.IsDBNULL(dateu,"") && listDef){          
            let du = moment(dateu).format('yyyy-MM-DD'); 
            let dut = moment(dateu).format('yyyy-MM-DD 17:00:00');
            let a = 0;
            for(let i=0;i<parseInt(listDef.length);i++){//let Cate = parseInt(item.Cate);
                if(parseInt(listDef[i].Cate)===1 && locationu===listDef[i].LocationCode && (du===moment(listDef[i].StartingDate).format('yyyy-MM-DD') 
                        || moment(dateu).format('yyyy-MM-DD')===moment(listDef[i].EndingDate).format('yyyy-MM-DD'))){
                    // if(moment(listDef[i].EndingDate).format('yyyy-MM-DD HH:mm:ss')>=dut){
                    //     per = 100;
                    //     break;
                    // }else{
                    //     per = 50;
                    //     break;
                    // }                   
                    if (moment(listDef[i].EndingDate).format('yyyy-MM-DD HH:mm:ss') >= dut) {
                        a += moment(listDef[i].EndingDate).diff(moment(dut), 'hours');
                    } else {
                        a += moment(dut).diff(moment(listDef[i].EndingDate), 'hours');
                    }                    
                }
            }
            if(a>4){
                per = 100;
            }else if(a>0 && a < 5){
                per = 50;
            }
        }
        return per;
    }   


    const [locationSelected, setLocationSelected] = useState("");
    const [dateSelected, setDateSelected] = useState("");
    const [ListDetailShow, setListDetailShow] = useState([]);





    useEffect(() => {
        (async () => {
            let session1 = AccessData.IsDBNULL(params.session1, ''); 
            if (session1 !== '') {//oc_99_lc_99_fd_99_td
                let [oc,lc,f,t] = session1.split('_99_');
                if(oc!==""){
                    if(oc==="00000" || oc==="oc"){                        
                        setFFOrganizationCode("");
                        oc="";
                    }else{
                        setFFOrganizationCode(oc.toString().replaceAll('_01_','/'));
                    }
                }
                if(lc!==""){
                    if(lc==="00000" || lc==="lc"){
                        setFFLocationCode("");
                        lc="";
                    }else{
                        setFFLocationCode(lc.toString().replaceAll('_01_','/'));
                    }
                }
                if(f!==""){
                    f=moment(f.toString().replaceAll('_02_','-').replaceAll('_01_','/')).format('yyyy-MM-DD');
                    setffFromDate(f);
                }                
                if(t!==""){
                    t=moment(t.toString().replaceAll('_02_','-').replaceAll('_01_','/')).format('yyyy-MM-DD');
                    setffToDate(t);
                }                
                await getListDataInt();
                await getListLocation();
                await GetListDef(1, oc, lc, 0, f, t);
                await getListOrganization();
            } 
        })();
    }, []);

    return (
        <section className='h-full w-full overflow-y-hidden'>
            <NavbarE {...props} data={data} />
            <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1 overflow-y-hidden'>
                <div className='px-2 h-10 w-full flex relative'>
                    <p className="self-center font-medium max-[500px]:text-[10px]">{"#EM5000 LỊCH PHÒNG HỌP"}</p>
                    <div className='flex-row flex-wrap h-full w-20 absolute right-0 pr-2'>
                        <div className='flex flex-row ml-auto justify-center items-center h-6 w-6 bg-white hover:bg-blue-800 border-2 border-gray-400 hover:border-blue-400 rounded-sm cursor-pointer'
                            title="Lọc dữ liệu" onClick={debounce(()=>{OpenModal(500, "Tìm kiếm", "", '', null);},500)}>
                            <LuFilter size={22} className='text-gray-600 text-center hover:text-blue-100' />
                        </div>
                    </div>
                </div> 
                {listDef.length > 0 ? (
                    <div className='flex flex-row w-full h-[550px] max-[500px]:h-[400px] pl-1 pr-2 pt-1 pb-4 overflow-hidden'>
                        <div className='flex flex-col w-1/4 max-[900px]:w-1/3 h-full overflow-x-scroll'>
                            <div className='flex flex-row w-full h-[10%] border border-slate-100 bg-slate-200 items-center justify-center'>
                                <label className="max-[501px]:text-[9px] max-[700px]:text-xs text-sm font-medium text-center">{"PHÒNG HỌP"}</label>
                            </div>
                            {listLocationF.map((item, i) => {
                                return (
                                    <div key={i} className='flex flex-row w-full h-[10%] border border-slate-300 bg-gray-100 items-center px-1'>
                                        <label className="max-[501px]:text-[9px] max-[700px]:text-xs text-sm font-medium text-wrap">{item.NameLocation}</label>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="flex flex-col w-3/4 max-[900px]:w-2/3 h-full overflow-x-auto items-start justify-start">
                            <div className='flex flex-row w-screen h-[10%]'>{/* Date header */}
                                {listDate.map((item, i) => {
                                    return (
                                        <div key={i} className='flex flex-col w-24 min-w-24 max-w-24 max-[900px]:w-24 max-[900px]:min-w-24 max-[900px]:max-w-24 h-full border border-slate-300 bg-slate-200 items-center justify-center'>
                                            <label className="max-[501px]:text-[9px] max-[700px]:text-xs text-sm font-medium text-center">{item.daname}</label>
                                            <label className="max-[501px]:text-[9px] max-[700px]:text-xs font-medium text-center">{item.dadd }</label>
                                        </div>
                                    );
                                })}
                            </div>                            
                            {listLocationF.map((item, i) => {
                                let lc = AccessData.IsDBNULL(item.LocationCode,"");
                                let ln = AccessData.IsDBNULL(item.NameLocation,"");
                                return (
                                    <div key={i} className='flex flex-row w-screen h-[10%]'>{/* row date value */}
                                        {listDate.map((e, j) => {
                                            let eq = parseInt(e.equalN);
                                            let per = getUsingLocationDate(lc,e.dacode);
                                            let sTT  = moment(e.dacode).format('DD/MM/yyyy') + " " + ln;
                                            let wp = "";
                                            if(per>0 && per < 100){
                                                wp = "w-1/2";
                                            }else if(per> 50){
                                                wp = "w-full";
                                            }
                                            return (
                                                <div key={j} className={`flex flex-col w-24 min-w-24 max-w-24 max-[900px]:w-24 max-[900px]:min-w-24 max-[900px]:max-w-24 h-full items-center justify-center relative z-30`}>
                                                    <div className={`flex flex-row items-center ${eq===1?"bg-[#fefe5220]":""} hover:bg-blue-100 w-full h-full border border-gray-100 absolute z-40`}>
                                                        <div className={`flex flex-row bg-red-500 hover:bg-red-700 items-center justify-center h-full ${wp}`}>
                                                            {wp !== "" ?
                                                                <MdMenuOpen size={20} className="text-white cursor-pointer" title="Nhấn để xem thông tin" 
                                                                 onClick={debounce(()=>{OpenModal(100,sTT,lc,e.dacode,null)},500)}/>
                                                            : <></>}
                                                        </div>
                                                    </div>
                                                    <div className={`flex flex-row w-full h-full bg-white border border-gray-100`}>
                                                    </div>
                                                </div>
                                            );
                                        })}

                                    </div>
                                );
                            })}
                        </div>
                        {/* {listDefFilter.map((item, i) => {
                            return (
                                <div className='flex-row flex-wrap w-full pb-2' key={i + 1}>
                                    <RowReportEM {...props} type={0} item={item} itemfile={fa} params={{}} />
                                </div>
                            );
                        })} */}
                    </div>
                ) : (<></>)}
                <div className={`flex flex-row w-full items-center justify-center ${listLocation.length > 0 ? "mt-2":"h-80"}`}>
                    <div className='flex flex-row'>
                        <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listLocation, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                    </div>
                </div>    
            </div>
            {loading === true ? (
                <>
                    <Loading />
                </>
            ) : (null)} 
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
        </section>
    );
}
