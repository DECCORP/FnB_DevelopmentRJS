import React, {useEffect, useState} from 'react';
import { BsArrowLeft,BsSearch } from "react-icons/bs";
import { GrClose } from "react-icons/gr";
import {LuFilter } from "react-icons/lu";
import AccessData from '../../AccessData/AccessData';
import moment from 'moment';
import { debounce, result } from 'lodash';
//import Loading2 from '../Assets/Loading2.gif';
import RowInput from '../Views/RowInput/RowInput';
import {Chart as ChartJS} from 'chart.js/auto';
import {Pie,Bar} from 'react-chartjs-2';
import { Loading } from '../Common';
import { Chart, ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';

Chart.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function DB1102(props) {
    const codemenu = props.codemenu; 
    const scrname = props.scrname;  
    const [UserRoles] = useState(props.data.UserRoles);  
    const [MenuRoles,setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    // const [PageRecord] = useState(props.data.tb[0].PageRecord);
    // const [userID] = useState(props.data.tb[0].UserID);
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
    const [Adminstrator] = useState(()=>{
        if(props.data.tb[0].Adminstrator===1){
            return true;
        }else{
            return false;
        }
    });
    const [Tabview] = useState('g');
    
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-01-01'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-12-31'));   
    
    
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
                        {/* <FunctionReport type={0} CloseReport={CloseModal} ListItem={null}/> */}
                    </div>
                    <div className="flex flex-wrap justify-center w-screen h-[700px] overflow-y-auto">
                        <div className="flex flex-col flex-wrap w-[1080px] bg-gray-100 item-start">
                            <div className='flex flex-row flex-wrap w-full h-[130px] justify-center items-start'>
                                {/* <HeaderReport type={0} codereport={"WB1001"} namereport={"THỐNG KÊ CÔNG VIỆC THỰC HIỆN THEO NHÂN VIÊN"} params={{}} /> */}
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
                    <div className="bodyModal flex items-center w-[700px] max-[600px]:w-full flex-wrap max-[500px]:px-1">
                        <div className="flex items-center w-full">
                            <RowInput valueinput={ffYear} List={listYear} type={0} params={{
                                readOnly: false, allowClear: false, showSearch: true, type: 2, kind: "select", id: "FFRowInput05", mode: "",
                                title: "Năm", bgstyle1: "flex md:items-end mb-2 w-full", bgstyle2: "", titlestyle: "", bgstyle3: "w-3/4 px-1", borderfull: "", inputstyle: ""
                            }} HandlerChange={HandlerRowInputChange} />
                        </div>
                        <div className="flex items-center w-full">
                            <RowInput valueinput={ffEmployee} List={listEmp} type={0} params={{
                                readOnly: Adminstrator===true?false:true, allowClear: false, showSearch: true, type: 1, kind: "select", id: "FFRowInput06", mode: "",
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
    //const [listDef, setListDef] = useState([]);
    //const [listDefFilter, setListDefFilter] = useState([]);
    // const [PageF, setPageF] = useState(1);    
    // const [frRecord, setFrRecord] = useState(0);
    // const [toRecord, setToRecord] = useState(0);
    // const [ListRecord, setListRecord] = useState(0);

    const GetListDef = async (p) =>{
        setLoading(true);
        let strSQL = `EXECUTE [dbo].[DB1102] 
        ${parseInt(ffYear)}
        ,'${ffFromDate}'
        ,'${ffToDate}'
        ,N'${ffEmployee}';`;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);  
        if(h){
            let list = h.value[0];
            if (list) {                
                let newdt = list.filter((item) => {
                    return parseInt(item.Type) === 0;
                });
                if(newdt && parseInt(newdt.length)>0){//Pie chart
                    let result = ({ lb:[],dt:[],bgc:[] });
                    for(let i=0;i<newdt.length;i++){
                        result.lb.push(AccessData.IsDBNULL(newdt[i].StatusName,""));
                        result.dt.push(parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0)));
                        if(AccessData.IsDBNULL(newdt[i].Status,0)===3){
                            result.bgc.push('rgb(255, 254, 189)');
                        }else if(AccessData.IsDBNULL(newdt[i].Status,0)===4){
                            result.bgc.push('rgb(165, 243, 252)');
                        }else if(AccessData.IsDBNULL(newdt[i].Status,0)===105){
                            result.bgc.push('rgb(255, 157, 87)');
                        }else if(AccessData.IsDBNULL(newdt[i].Status,0)===104){
                            result.bgc.push('rgb(33, 37, 43)');
                        }else if(AccessData.IsDBNULL(newdt[i].Status,0)===100){
                            result.bgc.push('rgb(0, 176, 23)');
                        }else{
                            result.bgc.push('');
                        }
                    }
                    if(result.lb.length>0){
                        let rDT = { labels: result.lb, datasets: [{ label: 'Số lượng công việc', data: result.dt, backgroundColor: result.bgc, hoverOffset: 4 }] };
                        setDataPie(rDT);
                    }else{
                        setDataPie(null);
                    }
                }
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 1 && parseInt(item.Status) === 1000;
                }); 
                let data = null;
                if(newdt && parseInt(newdt.length)>0){//Bar chart 
                    let result = ({ lb:[],dt:[] });
                    for(let m=1;m<13;m++){                               
                        result.lb.push(parseInt(m));
                        let v = 0;
                        for(let i=0;i<newdt.length;i++){ 
                            if(parseInt(m)===parseInt(AccessData.IsDBNULL(newdt[i].Month,0))){
                                v = parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0));
                                break;
                            }
                        }
                        result.dt.push(parseInt(v));
                    }                    
                    if(result.lb.length>0){
                        data = {labels: result.lb,
                            datasets: [
                                {label: ffYear,data: result.dt,backgroundColor: ['rgba(184, 215, 255)'],borderRadius:5,order: 2}
                            ]
                        };
                    } 
                }  
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 100 && parseInt(item.Status) === 100;
                });   
                if(newdt && parseInt(newdt.length)>0){//Line chart in bar
                    let result = ({ lb:[],dt:[] });
                    for(let m=1;m<13;m++){           
                        let v = 0;
                        for(let i=0;i<newdt.length;i++){ 
                            if(parseInt(m)===parseInt(AccessData.IsDBNULL(newdt[i].Month,0))){
                                v = parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0));
                                break;
                            }
                        }
                        result.dt.push(parseInt(v));
                    }           
                    let dt = {label: AccessData.IsDBNULL(newdt[0].StatusName,""),data: result.dt,borderColor: ['rgba(0, 176, 23)'],backgroundColor: ['rgba(0, 176, 23)'],type: 'line',order: 1}
                    data.datasets.push(dt);
                }   
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 104 && parseInt(item.Status) === 104;
                });   
                if(newdt && parseInt(newdt.length)>0){//Line chart in bar 
                    let result = ({ lb:[],dt:[] });
                    for(let m=1;m<13;m++){           
                        let v = 0;
                        for(let i=0;i<newdt.length;i++){ 
                            if(parseInt(m)===parseInt(AccessData.IsDBNULL(newdt[i].Month,0))){
                                v = parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0));
                                break;
                            }
                        }
                        result.dt.push(parseInt(v));
                    }          
                    let dt = {label: AccessData.IsDBNULL(newdt[0].StatusName,""),data: result.dt,borderColor: ['rgba(33, 37, 43)'],backgroundColor: ['rgba(33, 37, 43)'],type: 'line',order: 1}
                    data.datasets.push(dt);
                } 
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 105 && parseInt(item.Status) === 105;
                }); 
                if(newdt && parseInt(newdt.length)>0){//Line chart in bar 
                    let result = ({ lb:[],dt:[] });
                    for(let m=1;m<13;m++){           
                        let v = 0;
                        for(let i=0;i<newdt.length;i++){ 
                            if(parseInt(m)===parseInt(AccessData.IsDBNULL(newdt[i].Month,0))){
                                v = parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0));
                                break;
                            }
                        }
                        result.dt.push(parseInt(v));
                    }           
                    let dt = {label: AccessData.IsDBNULL(newdt[0].StatusName,""),data: result.dt,borderColor: ['rgba(255, 157, 87)'],backgroundColor: ['rgba(255, 157, 87)'],type: 'line',order: 1}
                    data.datasets.push(dt);
                }  
                setDataBar(data);  
                data = null;
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 2 && parseInt(item.Status) === 2;
                });  
                if(newdt && parseInt(newdt.length)>0){//Bar chart 2 Year 
                    let result = ({ labels:[],lb:[],dt:[],dt2:[] });
                    let byear = parseInt(ffYear) - 1;
                    result.lb.push(parseInt(byear));
                    for(let m=1;m<13;m++){                               
                        result.labels.push(parseInt(m));
                        let v = 0;
                        for(let i=0;i<newdt.length;i++){ 
                            if(parseInt(m)===parseInt(AccessData.IsDBNULL(newdt[i].Month,0)) && byear===parseInt(AccessData.IsDBNULL(newdt[i].Year,0))){
                                v = parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0));
                                break;
                            }
                        }
                        result.dt.push(parseInt(v));
                    } 
                    result.lb.push(parseInt(ffYear));  
                    if (result.lb.length > 0) {
                        data = {
                            labels: result.labels,
                            datasets: [
                                { label: byear, data: result.dt, backgroundColor: ['rgba(184, 215, 255)'], borderRadius: 5 }
                            ]
                        };
                    } 
                    for(let m=1;m<13;m++){                 
                        let v = 0;
                        for(let i=0;i<newdt.length;i++){ 
                            if(parseInt(m)===parseInt(AccessData.IsDBNULL(newdt[i].Month,0)) && parseInt(ffYear)===parseInt(AccessData.IsDBNULL(newdt[i].Year,0))){
                                v = parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0));
                                break;
                            }
                        }
                        result.dt2.push(parseInt(v));
                    } 
                    data.datasets.push({label: ffYear,data:result.dt2,backgroundColor: ['rgba(6, 65, 214)'],borderRadius:5});          
                    // if(result.lb.length>0){
                    //     data = {labels: result.labels,
                    //         datasets: [
                    //             {label: byear,data:result.dt,backgroundColor: ['rgba(184, 215, 255)'],borderRadius:5},                                
                    //             {label: ffYear,data:result.dt2,backgroundColor: ['rgba(6, 65, 214)'],borderRadius:5}
                    //         ]
                    //     };
                    // } 
                    setDataBar2Y(data);
                }                 
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 3;
                });
                data = null;
                if(newdt && parseInt(newdt.length)>0){//Pie chart to Cate
                    let result = ({ lb:[],dt:[],bgc:[] });
                    for(let i=0;i<newdt.length;i++){
                        result.lb.push(AccessData.IsDBNULL(newdt[i].StatusName,""));
                        result.dt.push(parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0)));
                    }
                    if(result.lb.length>0){
                        let rDT = { labels: result.lb, datasets: [{ label: 'Số lượng công việc', data: result.dt,backgroundColor: ['rgba(31, 0, 207)','rgba(99, 175, 255)','rgba(48, 234, 255)','rgba(3, 255, 217)','rgba(10, 196, 0)','rgba(190, 237, 0)','rgba(235, 152, 0)','rgba(217, 4, 0)','rgba(184, 184, 184)'], hoverOffset: 4 }] };
                        setDataPieCate(rDT);
                    }else{
                        setDataPieCate(null);
                    }
                }
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 4;
                });
                data = null;
                if(newdt && parseInt(newdt.length)>0){//Pie chart to Level
                    let result = ({ lb:[],dt:[],bgc:[] });
                    for(let i=0;i<newdt.length;i++){
                        result.lb.push(AccessData.IsDBNULL(newdt[i].StatusName,""));
                        result.dt.push(parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0)));
                    }
                    if(result.lb.length>0){
                        let rDT = { labels: result.lb, datasets: [{ label: 'Số lượng công việc', data: result.dt,backgroundColor: ['rgba(255, 254, 222)','rgba(255, 250, 122)','rgba(255, 244, 0)','rgba(255, 165, 20)','rgba(217, 4, 0)'], hoverOffset: 4 }] };
                        setDataPieLevel(rDT);
                    }else{
                        setDataPieLevel(null);
                    }
                }
                data = null;
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 5 || parseInt(item.Type) === 6;
                });  
                if(newdt && parseInt(newdt.length)>0){//Bar chart 2 Planning & Actual 
                    let result = ({ labels:[],lb:[],dt:[],dt2:[] });
                    //let byear = parseInt(ffYear) - 1;
                    result.lb.push(parseInt(ffYear));
                    for(let m=1;m<13;m++){                               
                        result.labels.push(parseInt(m));
                        let v = 0;
                        for(let i=0;i<newdt.length;i++){ 
                            if(parseInt(m)===parseInt(AccessData.IsDBNULL(newdt[i].Month,0)) && parseInt(newdt[i].Type) === 5){
                                v = parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0));
                                break;
                            }
                        }
                        result.dt.push(parseInt(v));
                    } 
                    //result.lb.push(parseInt(ffYear));  
                    if (result.lb.length > 0) {
                        data = {
                            labels: result.labels,
                            datasets: [
                                { label: "Kế hoạch", data: result.dt, backgroundColor: ['rgba(222, 222, 222)'], borderRadius: 5 }
                            ]
                        };
                    } 
                    for(let m=1;m<13;m++){                 
                        let v = 0;
                        for(let i=0;i<newdt.length;i++){ 
                            if(parseInt(m)===parseInt(AccessData.IsDBNULL(newdt[i].Month,0)) && parseInt(newdt[i].Type) === 6){
                                v = parseInt(AccessData.IsDBNULL(newdt[i].CountWB,0));
                                break;
                            }
                        }
                        result.dt2.push(parseInt(v));
                    } 
                    data.datasets.push({label: "Thực hiện",data:result.dt2,backgroundColor: ['rgba(255, 184, 166)'],borderRadius:5});          
                    setDataBar2PA(data);
                }  
            }
        }
        setLoading(false);        
    }

    const HandlerRowInputChange = (value,type) => {
        if(parseInt(type)===200){
            setffFromDate(moment(value).format('yyyy-01-01'));
        }
        else if(parseInt(type)===201){
            setffToDate(moment(value).format('yyyy-12-31'));
        } else if(parseInt(type)===2){
            setFFYear(parseInt(value));
            let fd = value +"-01-01";
            let td = value +"-12-31";
            setffFromDate(fd);
            setffToDate(td);
        } else if(parseInt(type)===1){
            setFFEmployee(value);
        }
    }
    const [dataPie, setDataPie] = useState(null);
    const [dataBar, setDataBar] = useState(null);
    const [dataBar2Y, setDataBar2Y] = useState(null);
    const [dataPieCate, setDataPieCate] = useState(null);
    const [dataPieLevel, setDataPieLevel] = useState(null);
    const [dataBar2PA, setDataBar2PA] = useState(null);


    const [ffYear, setFFYear] = useState(parseInt(moment(new Date()).format('yyyy')));
    const [ffEmployee, setFFEmployee] = useState(props.data.tb[0].EmployeeNo);
    const [listYear] = useState([{value:2020,label:"2020"},{value:2021,label:"2022"},{value:2023,label:"2023"},{value:2024,label:"2024"},{value:2025,label:"2025"},
        {value:2026,label:"2026"},{value:2027,label:"2027"},{value:2028,label:"2028"},{value:2029,label:"2029"},{value:2030,label:"2030"},{value:2031,label:"2032"},
        {value:2033,label:"2033"},{value:2034,label:"2034"},{value:2035,label:"2035"}]);

    const [listEmp, setListEmp] = useState([]);
    const getListEmp = async () => {
        let strSQL = `SELECT e.[No_] [No],e.[Name],e.[E-Mail] [EMail],e.[Address] [Address],e.[Birth Date] [BirthDate],d.[Description] [genname],e.[Department],e.[Phone No_] [PhoneNo] FROM [Employee] e 
        LEFT JOIN [DataIntLookup] d ON e.[Sex] = d.[Code] AND d.[YourReference] = N'gen'
        WHERE e.[No_]!= '' AND e.[Name]!= '' AND e.[Blocked] = 0 
        ORDER BY e.[No_];`;
        let k = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (k) {
            let p = k.value[0];
            if (p) {
                const ListData = p.map((item) => ({
                    text: item.No + " " + item.Name + " " + item.EMail + " " + item.Address + " " + item.Address,
                    label: item.No + " " + item.Name + " " + item.EMail,
                    value: item.No,
                    item: item
                }));
                setListEmp(ListData);
            }
        }
    }
    useEffect(() => {   
        (async () => {
            await GetListDef(1);
            await getListEmp();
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
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1 overflow-y-auto'>
            <div className='w-screen h-7 flex cursor-pointer hover:underline hover:underline-offset-1 relative'>
                <BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }}/>
                <p className="self-center font-medium">{scrname}</p>
                <div className='flex-row flex-wrap h-full w-20 absolute right-0 pr-2'>
                    <div className='flex flex-row ml-auto justify-center items-center h-6 w-6 bg-white hover:bg-blue-800 border-2 border-gray-400 hover:border-blue-400 rounded-sm cursor-pointer'
                        title="Lọc dữ liệu" onClick={debounce(() => { OpenModal(500, "Lọc dữ liệu", "", '', null); }, 500)}>
                        <LuFilter size={18} className='text-gray-600 text-center hover:text-blue-100' />
                    </div>
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className={`flex flex-row flex-wrap w-full overflow-x-hidden`}>
                    <div className={`flex flex-row h-[350px] w-1/3 max-[900px]:w-full p-2`}>
                        <div className={`flex flex-wrap h-full w-full bg-white rounded-md shadow-gray-400 shadow-md`}>
                            {dataPie !== null && AccessData.IsDBNULL(dataPie.labels[0], "") !== "" ? (
                                <div className={`flex flex-row h-[300px] w-full justify-center items-center`}>
                                    <Pie data={dataPie} options={{maintainAspectRatio: false,aspectRatio: 1}} />
                                </div>
                            ) : (<></>)}
                            <div className={`flex flex-row h-[20px] w-full justify-center items-center`}>
                                <p className={`text-xs max-[350px]:text-[10px] font-bold text-wrap px-1`}>{"Biểu đồ xử lý công việc năm " + ffYear}</p>
                            </div>
                        </div>                        
                    </div>
                    <div className={`flex flex-row h-[350px] w-1/3 max-[900px]:w-full p-2`}>
                        <div className={`flex flex-wrap h-full w-full bg-white rounded-md shadow-gray-400 shadow-md`}>
                            {dataPieCate !== null && AccessData.IsDBNULL(dataPieCate.labels[0], "") !== "" ? (
                                <div className={`flex flex-row h-[300px] w-full justify-center items-center`}>
                                    <Pie data={dataPieCate} options={{maintainAspectRatio: false,aspectRatio: 1}} />
                                </div>
                            ) : (<></>)}
                            <div className={`flex flex-row h-[20px] w-full justify-center items-center`}>
                                <p className={`text-xs max-[350px]:text-[10px] font-bold text-wrap px-1`}>{"Biểu đồ phân loại công việc năm " + ffYear}</p>
                            </div>
                        </div>                        
                    </div>
                    <div className={`flex flex-row h-[350px] w-1/3 max-[900px]:w-full p-2`}>
                        <div className={`flex flex-wrap h-full w-full bg-white rounded-md shadow-gray-400 shadow-md`}>
                            {dataPieLevel !== null && AccessData.IsDBNULL(dataPieLevel.labels[0], "") !== "" ? (
                                <div className={`flex flex-row h-[300px] w-full justify-center items-center`}>
                                    <Pie data={dataPieLevel} options={{maintainAspectRatio: false,aspectRatio: 1}} />
                                </div>
                            ) : (<></>)}
                            <div className={`flex flex-row h-[20px] w-full justify-center items-center`}>
                                <p className={`text-xs max-[350px]:text-[10px] font-bold text-wrap px-1`}>{"Biểu đồ mức độ công việc năm " + ffYear}</p>
                            </div>
                        </div>                        
                    </div>
                    <div className={`flex flex-row h-[350px] w-1/2 max-[900px]:w-full p-2`}>
                        <div className={`flex flex-wrap h-full w-full bg-white rounded-md shadow-gray-400 shadow-md`}>
                            {dataBar !== null && AccessData.IsDBNULL(dataBar.labels[0], "") !== "" ? (
                                <div className={`flex h-[300px] w-full justify-center items-center`}>
                                    <Bar data={dataBar} options={{maintainAspectRatio: false,aspectRatio: 1}} />
                                </div>
                            ) : (<></>)}
                            <div className={`flex flex-row h-[20px] w-full justify-center items-center`}>
                                <p className={`text-xs max-[350px]:text-[10px] font-bold text-wrap px-1`}>{"Biểu đồ khối lượng công việc năm " + ffYear}</p>
                            </div>
                        </div>
                    </div>
                    <div className={`flex flex-row h-[350px] w-1/2 max-[900px]:w-full p-2`}>
                        <div className={`flex flex-wrap h-full w-full bg-white rounded-md shadow-gray-400 shadow-md`}>
                            {dataBar2Y !== null && AccessData.IsDBNULL(dataBar2Y.labels[0], "") !== "" ? (
                                <div className={`flex h-[300px] w-full justify-center items-center`}>
                                    <Bar data={dataBar2Y} options={{maintainAspectRatio: false,aspectRatio: 1, responsive: true,plugins: {legend: {position: 'top'}}}}  />
                                </div>
                            ) : (<></>)}
                            <div className={`flex flex-row h-[20px] w-full justify-center items-center`}>
                                <p className={`text-xs max-[350px]:text-[10px] font-bold text-wrap px-1`}>{"Biểu đồ so sánh khối lượng công việc năm " + parseInt(ffYear-1) +"-"+ffYear }</p>
                            </div>
                        </div>
                    </div>
                    <div className={`flex flex-row h-[350px] w-1/2 max-[900px]:w-full p-2`}>
                        <div className={`flex flex-wrap h-full w-full bg-white rounded-md shadow-gray-400 shadow-md`}>
                            {dataBar2PA !== null && AccessData.IsDBNULL(dataBar2PA.labels[0], "") !== "" ? (
                                <div className={`flex h-[300px] w-full justify-center items-center`}>
                                    <Bar data={dataBar2PA} options={{maintainAspectRatio: false,aspectRatio: 1, responsive: true,plugins: {legend: {position: 'top'}}}}  />
                                </div>
                            ) : (<></>)}
                            <div className={`flex flex-row h-[20px] w-full justify-center items-center`}>
                                <p className={`text-xs max-[350px]:text-[10px] font-bold text-wrap px-1`}>{"Biểu đồ so sánh thời gian(h) kế hoạch và thực hiện công việc năm " +ffYear }</p>
                            </div>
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

