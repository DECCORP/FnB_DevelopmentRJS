import React, { useState, useEffect } from "react";
// import logocmp from '../Assets/Logo.png';
import AccessData from "../../AccessData/AccessData";
import { useParams} from "react-router-dom";
import NavbarE from "../Views/Menu/NavbarE";
//import Loading2 from '../Assets/Loading2.gif';
import RowReportEM from "../Views/Reports/RowReportEM";
import Pagination from "../Views/Pagination/Pagination";
import { GrClose } from "react-icons/gr";
import {BsSearch} from "react-icons/bs";
import {LuFilter } from "react-icons/lu";
import RowInput from "../Views/RowInput/RowInput";
// import Button from '../Views/Button/Button';
import moment from "moment";
import { debounce } from "lodash";
import { Loading } from "../Common";


export default function EM6000(props) { 
    const [data] = useState(null);
    const params = useParams();
    //const location = useLocation();
    const [loading, setLoading] = useState(false);
    const [idsql] = useState('9999');
    const [pwsql] = useState('');
    const [sql2] = useState('EM6000');

    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    const [textSearch, setTextSearch] = useState('');
    const [PageRecord] = useState(50);

    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffStatus, setFFStatus] = useState('');
    const [ffType, setFFType] = useState('');
    const [ffUserID, setFFUserID] = useState('');
    // const [ffProjectNo, setFFProjectNo] = useState('');
    const [ffDocumentNo, setFFDocumentNo] = useState('');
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
                            <RowInput valueinput={ffType} List={DataType} type={0} params={{
                                readOnly: false, allowClear: true, type: 203, kind: "select", id: "FFRowInput04", mode: "",
                                title: "Phân loại", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffLocationCode} List={DataLocation} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 209, kind: "select", id: "FFRowInput09", mode: "",
                                title: "Địa điểm", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffStatus} List={DataStatus} type={0} params={{
                                readOnly: false, showSearch: true, allowClear: true, type: 207, kind: "select", id: "FFRowInput08", mode: "",
                                title: "Trạng thái", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>  
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffUserID} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 1, kind: "input", id: "FFRowInput0001", mode: "",
                                title: "UserID", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>                      
                        <div className="flex items-center mb-2 w-1/2 max-[500px]:w-full">
                            <RowInput valueinput={ffDocumentNo} List={null} type={0} params={{
                                readOnly: false, allowClear: false, type: 208, kind: "input", id: "FFRowInput09", mode: "",
                                title: "Mã cuộc họp", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: "inputnoborder border-[#d6d6d6] border focus:border-[#8ad3fb] focus:border-[2px] rounded-md"
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>                        
                    </div>
                    <div className="footerModal">
                        <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {setShowModal(false);GetListDef(1,ffFromDate,ffToDate,ffUserID,ffDocumentNo,ffLocationCode,ffStatus,ffType);}}>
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
    const GetListDef = async (p,f,t,u,d,l,s,ty) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        setTextSearch('');
        if(f===""){f=ffFromDate;}
        if(t===""){t=ffToDate;}
        if(u===""){u=ffUserID;}
        if(d===""){d=ffDocumentNo;}
        if(l===""){l=ffLocationCode;}
        if(s===""){s=ffStatus;}
        if(ty===""){ty=ffType;}
        let strSQL = " ";
        strSQL += "EXECUTE [dbo].[" + sql2 +"] ";
        strSQL += "'" + f + "'";
        strSQL += ",'" + t + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(u,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(d,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(l,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(s,"") + "'";
        strSQL += ",N'" + AccessData.IsDBNULL(ty,"") + "'";
        // strSQL += ",N'" + ffProjectNo + "'";  
        //console.log(strSQL); 
        let h = null;
        if(idsql==="9999"){
            h = await AccessData.GetDataTableOffline("9999", "", strSQL);
        }else{
            h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        }      
        if(h){
            let list0 = h.value[0]; 
            if(list0){     
                //console.log(list0);                           
                let fp = 0;
                if (p <= 1) { fp = 0; setPageF(1); } else { fp = p - 1; setPageF(p); }
                let list2 = list0.filter((item, i) => (i >= fp * PageRecord && i < PageRecord * p));
                setListDef(list0);
                setListDefFilter(list2);
                setListRecord(list0.length);
                setFrRecord(parseInt((fp * PageRecord) + 1));
                let tr = parseInt(PageRecord * p);
                if (tr > list0.length) { tr = list0.length; }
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
        if(parseInt(type)===1){
            setFFUserID(value);   
        } 
        else if(parseInt(type)===200){
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        }
        else if(parseInt(type)===201){
            setffToDate(moment(value).format('yyyy-MM-DD'));
        }
        else if(parseInt(type)===203){
            setFFType(AccessData.IsDBNULL(value,''));
        }   
        else if(parseInt(type)===207){
            setFFStatus(AccessData.IsDBNULL(value,""));
        }  
        else if(parseInt(type)===208){
            setFFDocumentNo(AccessData.IsDBNULL(value,""));
        }
        else if(parseInt(type)===209){
            setFFLocationCode(AccessData.IsDBNULL(value,""));
        }
    }
    // const [DataIntLK, setDataIntLK] = useState([]);
    const [DataType, setDataType] = useState([]);
    const [DataStatus, setDataStatus] = useState([]);
    const [DataLocation, setDataLocation] = useState([]);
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
        }      
        if(h){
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
        }
        if (h) {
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

    const ReverseStringtoArrayObj = (str) => {
        let valuesArrObj = ([]);
        if(str!==""){
            let valuesArr = str.split(';');
            valuesArr.forEach((val) => {
                if(AccessData.IsDBNULL(val,"")!==""){
                    let [fn,fd] = val.split('|');
                    let an = AccessData.IsDBNULL(fn,"");
                    let ad = AccessData.IsDBNULL(fd,"");
                    if(ad==="0_"){
                        ad = "";
                    }
                    if(an!=="" && an !=="0_"){
                        valuesArrObj.push({
                            FileName: an,
                            Description:ad
                        })
                    }
                } 
            })
        }
        return valuesArrObj;
    }
    useEffect(() => {
        (async () => {
            let session1 = AccessData.IsDBNULL(params.session1, ''); 
            if (session1 !== '') {
                let [u,d,f,t] = session1.split('_99_');
                if(u!==""){
                    if(u==="00000"){
                        OpenModal(500,"Lọc dữ liệu","","",null);
                    }else{
                        setFFUserID(u.toString().replaceAll('_01_','/'));
                    }
                }
                if(d!==""){
                    if(d==="000"){
                        setFFDocumentNo("");
                    }else{
                        setFFDocumentNo(d.toString().replaceAll('_01_','/'));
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
                await GetListDef(1, f, t, u, d,"","","");
            } 
        })();
    }, []);

    return (
        <section className='h-full w-full'>
            <NavbarE {...props} data={data} />
            <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1 overflow-auto'>
                <div className='px-2 h-10 w-full flex relative'>
                    <p className="self-center font-medium max-[500px]:text-[10px]">{"#WB6000 BẢNG KÊ TỔNG HỢP CÔNG VIỆC THEO NHÂN VIÊN"}</p>
                    <div className='flex-row flex-wrap h-full w-20 absolute right-0 pr-2'>
                        <div className='flex flex-row ml-auto justify-center items-center h-6 w-6 bg-white hover:bg-blue-800 border-2 border-gray-400 hover:border-blue-400 rounded-sm cursor-pointer'
                            title="Lọc dữ liệu" onClick={debounce(()=>{OpenModal(500, "Tìm kiếm", "", '', null);},500)}>
                            <LuFilter size={22} className='text-gray-600 text-center hover:text-blue-100' />
                        </div>
                    </div>
                </div> 
                {listDefFilter.length > 0 ? (
                    <div className='flex-row flex-wrap w-full h-[550px] max-[500px]:h-[400px] overflow-auto px-1 pt-1 pb-4'>
                        {listDefFilter.map((item, i) => {
                            let fa = ReverseStringtoArrayObj(AccessData.IsDBNULL(item.AttFArr,""));
                            return (
                                <div className='flex-row flex-wrap w-full pb-2' key={i + 1}>
                                    <RowReportEM {...props} type={0} item={item} itemfile={fa} params={{}} />
                                </div>
                            );
                        })}
                    </div>
                ) : (<></>)}
                <div className={`flex flex-row w-full items-center justify-center ${listDefFilter.length > 0 ? "mt-2":"h-80"}`}>
                    <div className='flex flex-row'>
                        <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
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
