import {useEffect, useState} from 'react';
import {BsSearch,BsInfo} from "react-icons/bs";
//import {FaPlus} from "react-icons/fa6";
// import {MdClose} from "react-icons/md";
// import {RiEdit2Line} from "react-icons/ri";
import {TfiFilter} from "react-icons/tfi";
import { GrClose } from "react-icons/gr";
//import { IoPaperPlaneOutline } from "react-icons/io5";
// import { IoMdCheckbox  } from "react-icons/io";//IoIosTrash
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
// import Loading2 from '../../../Assets/Loading2.gif';
import Pagination from '../../../Views/Pagination/Pagination';
import Button from '../../../Views/Button/Button';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import RowInput from '../../../Views/RowInput/RowInput';
import TabContent from '../../../Views/TabContent/TabContent';
import MFGItemFinishedJournalLine from './MFGItemFinishedJournalLine';
import { Loading } from '../../../Common';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { TableAutomatic } from '../../../Common/TableAutomatic';



export default function MFGItemFinishedJournalHeader(props) {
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
    //const [srcOrder] = useState(props.data.tb[0].SourceCode);
    //const [resOrder] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [userRole] = useState(props.data.tb[0].UserID+ "|" + props.data.tb[0].Role);
    // const [Adminstrator] = useState(props.data.tb[0].Adminstrator);
    // const [sessionlog] = useState(props.data.tb[0].sessionlog);
    // const [SRT] = useState(props.data.tb[0].SystemRequestTime);
    // const [SRL] = useState(props.data.tb[0].SystemRequestLogin);
    // const [URLAPI] = useState(AccessData.getURLAPI());
    //const [locationOrder] = useState(props.data.tb[0].LocationCode);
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
        if (type !== "d") {
            setShowModal(true);
            setTypeModal(type);
            setTitleModal(title);
            setContentModal(content);
            setTypeWModal(typeW.toLowerCase());
        }
        if(type===1){
            ResetValueColumn();
            (async () => {
                
            })();
        }else if(type===2 || type===22){
            if(item){
                //setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setDocumentNo(AccessData.IsDBNULL(item.DocumentNo, ''));
                // setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                // setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, '')); 
                // setLocationCode(AccessData.IsDBNULL(item.LocationCode, ''));     
                setDescription(AccessData.IsDBNULL(item.Description, ''));         
                setStatus(AccessData.IsDBNULL(item.Status, 0));  
                setPostingDate(moment(item.PostingDate).format('yyyy-MM-DD'));   
                (async () => {
                    
                })();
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
        else if(typeModal===2){
            //let bgro = "";
            //if(typeModal===2 || typeModal===22){bgro = "bg-gray-100 text-gray-500";}
            return(
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-screen flex-wrap px-1"> 
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={PostingDate} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'date', id: 'RowI35', mode: '', 
                                title: 'Ngày ghi sổ', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>	
                            <RowInput valueinput={Description} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'textarea', id: 'RowI7', mode: '', 
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
                    </div>
                    <div className="footerModal">
                        {AccessData.IsDBNULL(DocumentNo,"") !=="" &&  typeModal === 2 ? (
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
                            onClick={() => {CloseModal();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => {Delete();},500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => {CloseModal();}}>
                            No
                        </button>
                    </div>
                </div>
            );
        } 
        //else if(typeModal===3){
        //     return(
        //         <div className="modaldiv3">
        //             <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
        //                 <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
        //                 <button className="btnCloseModal"
        //                     onClick={() => {CloseModal();ResetValueColumn();}}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
        //                 </button>
        //             </div>
        //             <div className="relative flex h-[calc(100vh-120px)] py-3 max-[700px]:py-1 items-center justify-start w-[calc(100vw-10px)] flex-wrap px-2"> 
        //                 <div className="flex flex-col h-full overflow-x-auto py-3 max-[700px]:py-1 items-center justify-start w-full">
        //                     <div className="flex flex-row flex-wrap w-full">
        //                         <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
        //                             <RowInput valueinput={ffFromDate2} List={null} type={0} params={{readOnly: false, allowClear: false, type: 991, kind: 'date', id: 'P1', mode: '',
        //                                 title: 'Từ ngày', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
        //                         <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
        //                             <RowInput valueinput={ffToDate2} List={null} type={0} params={{readOnly: false, allowClear: false, type: 992, kind: 'date', id: 'P2', mode: '',
        //                                 title: 'Đến ngày', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: 'inputstyle2' }} HandlerChange={HandlerRowInputChange} /></div>
        //                         <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
        //                             <RowInput valueinput={ffSourceCode2} List={ListSourceCode} type={0} params={{readOnly: false, allowClear: true, type: 993, kind: 'select', id: 'P3', mode: 'multiple',
        //                                 title: 'Chi nhánh', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
        //                         <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
        //                             <RowInput valueinput={ffRespon2} List={ListRespon} type={0} params={{readOnly: false, allowClear: true, type: 994, kind: 'select', id: 'P4', mode: 'multiple',
        //                                 title: 'TTPP', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
        //                         <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
        //                             <RowInput valueinput={ffItem} List={ListItem} type={0} params={{readOnly: false, allowClear: true, type: 995, kind: 'select', id: 'P5', mode: '',showSearch:true,
        //                                 title: 'Sản phẩm', bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
        //                         {/* <div className='flex items-center mb-2 max-[700px]:mb-1 w-1/4 max-[700px]:w-1/2 max-[500px]:w-full'>
        //                             <RowInput valueinput={ffStatus} List={DataStatus} type={0} params={{ readOnly: true, showSearch: true, allowClear: true, type: 506, kind: "select", id: "P5", mode: "",
        //                                 title: "Trạng thái", bgstyle1: 'div2 ', bgstyle2: 'w-1/3 px-1 max-[450px]:w-full', titlestyle: '', bgstyle3: 'divinputstyle3 ', borderfull: 'border rounded-md', inputstyle: ''}} HandlerChange={HandlerRowInputChange} /></div> */}
        //                         <div className='flex ml-2 mt-[2px] mb-2 max-[700px]:mb-1 w-1/6 max-[500px]:w-full'>
        //                             <Button type={0} {...props} item={null} hide={false} title={"Lấy dữ liệu"} HandleButtonClick={GetListCreatePlanningWO} params={{ bgstyle1: "bg-blue-800 hover:bg-blue-700", wh: "" }}
        //                                 icon={<BsArrowClockwise size={18} color='#fff' />} />
        //                         </div>
        //                     </div>
        //                     <div className="flex flex-row flex-wrap w-full h-[1px] bg-gray-200"></div>
        //                     <div className="flex flex-row flex-wrap w-full">
        //                         {ListCreatePWO.length < 1 ? 
        //                             <div className="flex flex-row flex-wrap h-20 w-full items-center justify-center">
        //                                 <label className='text-sm text-gray-500 font-semibold'>No record</label>
        //                             </div>
        //                         :
        //                             <div className="h-[400px] w-full overflow-auto my-1">
        //                                 <table className="table-auto w-full">
        //                                     <thead className="sticky top-0">
        //                                         <tr>
        //                                             <th className='whitespace-nowrap w-10 max-w-10'>{''}</th>
        //                                             <th className='whitespace-nowrap w-28 max-w-28'>{'Số yêu cầu'}</th>
        //                                             <th className='whitespace-nowrap'>{'Sản phẩm'}</th>
        //                                             <th className='whitespace-nowrap w-28 max-w-28'>{'ĐVT'}</th>
        //                                             <th className='whitespace-nowrap w-28 max-w-28'>{'Ngày h.thành'}</th>
        //                                             <th className='whitespace-nowrap w-28 max-w-28'>{'Ngày bắt đầu'}</th>
        //                                             <th className='whitespace-nowrap w-28 max-w-28'>{'Ngày kết thúc'}</th>
        //                                             <th className='whitespace-nowrap w-28 max-w-28'>{'Slg còn lại'}</th>
        //                                             <th className='whitespace-nowrap w-28 max-w-28'>{'Slg tạo kh'}</th>
        //                                         </tr>
        //                                     </thead>
        //                                     <tbody>
        //                                         {ListCreatePWO && ListCreatePWO.map((item,i) => {
        //                                             let cs = "";
        //                                             let qty = parseFloat(AccessData.IsDBNULL(item.QuantiyShip,0));
        //                                             if(qty > 0 ){
        //                                                 cs = "bg-green-200";
        //                                             }
        //                                             return(
        //                                                 <tr className={`${cs}`} key={i}>                       
        //                                                     <td className='whitespace-nowrap w-10 max-w-10 text-center'>{i+1}</td>                     
        //                                                     <td className='whitespace-nowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.DocumentNo,"")}</td>
        //                                                     <td className='whitespace-nowrap'>{AccessData.IsDBNULL(item.ItemNo,"") +" "+ AccessData.IsDBNULL(item.ItemName,"")}</td>
        //                                                     <td className='whitespace-nowrap w-28 max-w-28'>{AccessData.IsDBNULL(item.UOMName,"")}</td>
        //                                                     <td className='whitespace-nowrap w-28 max-w-28'>
        //                                                         <div className='flex items-center w-full'>
        //                                                             <input className={`appearance-none w-full py-1 px-1 outline-0 text-xs bg-transparent`}
        //                                                                 type="date" value={moment(item.FinishedDate).format('yyyy-MM-DD')} readOnly />
        //                                                         </div>
        //                                                     </td>
        //                                                     <td className='whitespace-nowrap w-36 max-w-36 bg-yellow-50'>
        //                                                         <div className='flex items-center w-full'>
        //                                                             <input className={`appearance-none w-full py-1 px-1 font-bold outline-0 text-xs text-red-600 bg-transparent`}
        //                                                                 type="date" value={moment(item.StartingDate).format('yyyy-MM-DD')} 
        //                                                                 onChange={(e) => { 
        //                                                                     let a = moment(e.target.value);
        //                                                                     if( moment(e.target.value) > moment(item.EndingDate)){a = moment(item.EndingDate);}
        //                                                                     HandlerRowInputChange(a,50,item); 
        //                                                                 }} />
        //                                                         </div>
        //                                                     </td>
        //                                                     <td className='whitespace-nowrap w-36 max-w-36 bg-yellow-50'>
        //                                                         <div className='flex items-center w-full'>
        //                                                             <input className={`appearance-none w-full py-1 px-1 font-bold outline-0 text-xs text-red-600 bg-transparent`}
        //                                                                 type="date" value={moment(item.EndingDate).format('yyyy-MM-DD')} 
        //                                                                 onChange={(e) => { 
        //                                                                     let a = moment(e.target.value);
        //                                                                     if( moment(e.target.value) < moment(item.StartingDate)){a = moment(item.StartingDate);}
        //                                                                     HandlerRowInputChange(a,51,item);  
        //                                                                 }} />
        //                                                         </div>
        //                                                     </td>
        //                                                     <td className='whitespace-nowrap w-28 max-w-28 text-right font-bold'>{AccessData.FormatCurrency(item.RemainingQuantity,2,",")}</td>
        //                                                     <td className='whitespace-nowrap w-28 max-w-28 text-right font-bold bg-yellow-100'>
        //                                                         <input className={`appearance-none w-full py-1 px-1 font-bold outline-0 text-right text-sm text-red-600 bg-transparent`}
        //                                                             type="number" value={qty} onChange={(e) => { 
        //                                                                 if(parseFloat(item.RemainingQuantity)<parseFloat(e.target.value)){qty=0;}else{qty=parseFloat(e.target.value)}
        //                                                                 HandlerRowInputChange(qty, 52, item);
        //                                                             }} />
        //                                                     </td>
        //                                                 </tr>
        //                                             );                                
        //                                         })}
        //                                     </tbody>
        //                                 </table>
        //                             </div>
        //                         }
        //                     </div>
        //                 </div>
        //             </div>
        //             <div className="flex items-center justify-center px-4 py-2 border-t border-solid border-[#dddeeb] rounded-t">
        //                 {ListCreatePWO.length >0 && typeModal === 3 ? (
        //                     <button className="flex bg-blue-700 text-white hover:bg-blue-500 font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
        //                         type="button" onClick={debounce(() => { CreatePlanningWO(); }, 500)}>
        //                         Tạo kế hoạch
        //                     </button>
        //                 ) : (null)}                          
        //             </div>
        //         </div>
        //     );
        // }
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
                        <RowInput valueinput={ffFromDate} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 501, kind: "date", id: "FFRowInput501", mode: "",
                            title: "Từ ngày", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffToDate} List={null} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 502, kind: "date", id: "FFRowInput502", mode: "",
                            title: "Đến ngày", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "border rounded-md", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffSourceCode} List={ListSourceCode} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 503, kind: "select", id: "FFRowInput503", mode: "multiple",
                            title: "Chi nhánh", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffRespon} List={ListRespon} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 504, kind: "select", id: "FFRowInput504", mode: "multiple",
                            title: "TTPP", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={ffLocation} List={ListLocation} type={0} params={{
                            readOnly: false, showSearch: true, allowClear: true, type: 505, kind: "select", id: "FFRowInput505", mode: "multiple",
                            title: "Kho", bgstyle1: "flex md:items-end mb-2 w-1/2", bgstyle2: "w-1/3 pl-1 self-end", titlestyle: "", bgstyle3: "w-2/3 px-1", borderfull: "", inputstyle: ""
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
                    <div className="bodyModal w-[700px] max-[700px]:w-full">
                        <p className="leading-relaxed text-wrap whitespace-pre-line">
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
    //const [listBlocked] = useState([{value:'',label:"Tất cả"},{value:"0",label:"Không khóa"},{value:'1',label:"Đã khóa"}]);   
    // const [ffItem, setFFItem] = useState(''); 
    // const [ffSourceCode2, setFFSourceCode2] = useState(props.data.tb[0].SourceCode);
    // const [ffRespon2, setFFRespon2] = useState(props.data.tb[0].ResponsibilityCenter);
    // const [ffFromDate2, setffFromDate2] = useState(moment(new Date()).format('yyyy-MM-DD'));
    // const [ffToDate2, setffToDate2] = useState(moment(new Date()).format('yyyy-MM-DD'));
    
    //console.log(props.data.tb[0].ResponsibilityCenter);

    //const [ffStatus, setFFStatus] = useState('');
    const [ffDocumentType] = useState(6);
    const [ffSourceCode, setFFSourceCode] = useState(props.data.tb[0].SourceCode);
    const [ffRespon, setFFRespon] = useState(props.data.tb[0].ResponsibilityCenter);
    const [ffLocation, setFFLocation] = useState(props.data.tb[0].LocationCode);
    const [ffFromDate, setffFromDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [ffToDate, setffToDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [loading, setLoading] = useState(true);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const ResetValueColumn = () => { 
        if (Tabview === "g") {
            //setRowID(0);
            setDocumentNo('');
            // setSourceCode('');
            // setLocationCode('');
            setDescription('');
            //setResponsibilityCenter('');
            setPostingDate(moment(new Date()).format('yyyy-MM-DD'));
            setStatus(0);   
            setItemSelect(null);
        }
    }
    const GetListDef = async (p) =>{
        setLoading(true);
        //setTextSearch('');
        let strSQL = " ";
        strSQL += `SELECT d.[Description] [StatusName],a.[Journal Template Name] JournalTemplateName,a.[Journal Batch Name] JournalBatchName,convert(date,a.[Posting Date]) PostingDate,a.[Document Type] DocumentType,
            a.[Document No_] DocumentNo,a.[Description],a.[Location Code] LocationCode,a.[Source Code] SourceCode,a.[Responsibility Center] ResponsibilityCenter,
            convert(date,a.[Document Date]) DocumentDate,a.[External Document No_] ExternalDocumentNo,a.[Status] Status,convert(date,a.[System Date]) SystemDate
            FROM [Item Journal Line] a LEFT JOIN [DataIntLookup] d ON a.[Status]=d.[Code] AND d.[YourReference] = N'Shipment' AND d.[Type]=0
            WHERE CONVERT(date,a.[Posting Date]) BETWEEN '${ffFromDate}' AND '${ffToDate}' AND a.[Document Type] = ${ffDocumentType}`;
        if(ffSourceCode.toString().length > 0) { strSQL += AccessData.CheckRangeLike(" AND ", "a.[Source Code]", ffSourceCode.toString(), 0); }
        if(ffRespon.toString().length > 0) { strSQL += AccessData.CheckRangeLike(" AND ", "a.[Responsibility Center]", ffRespon.toString(), 0); }  
        strSQL += ` GROUP BY d.[Description],a.[Journal Template Name],a.[Journal Batch Name],convert(date,a.[Posting Date]),a.[Document Type],
            a.[Document No_],a.[Description],a.[Location Code],a.[Source Code],a.[Responsibility Center],
            convert(date,a.[Document Date]),a.[External Document No_],a.[Status],convert(date,a.[System Date]) 
            ORDER BY convert(date,a.[Posting Date]),a.[Document No_] `;
        //console.log(strSQL);
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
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
    // const AddNewRow = async () => { 
    //     setLoading(true);       
    //     let check = 0;
    //     let error = '';
    //     if(parseInt(SourceCode.length) < 1){
    //         check = 1;
    //         error += 'Bạn chưa chọn chi nhánh\r\n';
    //     }
    //     if(parseInt(ResponsibilityCenter.length) < 1){
    //         check = 1;
    //         error += 'Bạn chưa chọn trung tâm phân phối\r\n';
    //     }
    //     if(parseInt(Description.length) >100){
    //         check = 1;
    //         error += 'Bạn đã nhập ghi chú vượt quá 100 ký tự\r\n';
    //     }
    //     let now = moment(new Date()).format('yyyy-MM-DD');
    //     let fn = moment(FinishedDate).format('yyyy-MM-DD');
    //     if(fn < now){
    //         check = 1;
    //         error += 'Bạn chưa chọn ngày yêu cầu hoàn thành\r\n';
    //     }
    //     let dno = "";
    //     if(check===0){
    //         let colsq = "SuggestPlanningWO";
    //         let opt = "";
    //         //opt += " AND a.[Source Code] = N'" + AccessData.IsDBNULL(SourceCode,"")+"' ";
    //         //opt += " AND a.[Responsibility Center] = N'" + AccessData.IsDBNULL(ResponsibilityCenter,"")+"' ";
    //         dno = await AccessData.GenerateOrderNo(idsql, pwsql,colsq,opt);
    //         if(dno==="" || parseInt(dno.length)<1){
    //             check = 1;
    //             error += 'Chưa cài đặt số chứng từ, hoặc lỗi không lấy được số chứng từ\r\n';
    //         }
    //     }
    //     if(check>0){
    //         OpenNotic(0,"Lỗi",error,'e',null);
    //     }else{
    //         let sql = colI.value[0];
    //         sql = sql.replaceAll('_0No_0_', dno);
    //         sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
    //         sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(SourceCode, ''));
    //         sql = sql.replaceAll('_0Type0_', '1');
    //         sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(ResponsibilityCenter, ''));
    //         sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(userID, ''));
    //         sql = sql.replaceAll('_0Finished Date0_', moment(FinishedDate).format('yyyy-MM-DD'));
    //         sql = sql.replaceAll('_0Sales Order No_0_', AccessData.IsDBNULL(SalesOrderNo, ''));

    //         // sql = sql.replaceAll('_0RowID0_', AccessData.IsDBNULL(RowID, 0));
    //         // sql = sql.replaceAll('_0Posting Date0_', moment(PostingDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0From Date0_', moment(FromDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0To Date0_', moment(ToDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Suggested Place0_', AccessData.IsDBNULL(SuggestedPlace, 0));
    //         // sql = sql.replaceAll('_0Status0_', AccessData.IsDBNULL(Status, 0));
    //         // sql = sql.replaceAll('_0Type0_', AccessData.IsDBNULL(Type, 0));
    //         // sql = sql.replaceAll('_0Suggested Department0_', AccessData.IsDBNULL(SuggestedDepartment, ''));
    //         // sql = sql.replaceAll('_0Handling Department0_', AccessData.IsDBNULL(HandlingDepartment, ''));
    //         // sql = sql.replaceAll('_0Check0_', AccessData.IsDBNULL(Check, 0));
    //         // sql = sql.replaceAll('_0Job No_0_', AccessData.IsDBNULL(JobNo, ''));
    //         // sql = sql.replaceAll('_0Order Date0_', moment(OrderDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Contract0_', AccessData.IsDBNULL(Contract, ''));
    //         // sql = sql.replaceAll('_0Originally Ordered No_0_', AccessData.IsDBNULL(OriginallyOrderedNo, ''));
    //         // sql = sql.replaceAll('_0Return Description0_', AccessData.IsDBNULL(ReturnDescription, ''));
    //         // sql = sql.replaceAll('_0Currency Factor0_', AccessData.IsDBNULL(CurrencyFactor, 0));
    //         // sql = sql.replaceAll('_0Sell-to Customer No_0_', AccessData.IsDBNULL(SelltoCustomerNo, ''));
    //         // sql = sql.replaceAll('_0Bill-to Customer No_0_', AccessData.IsDBNULL(BilltoCustomerNo, ''));
    //         // sql = sql.replaceAll('_0Currency Code0_', AccessData.IsDBNULL(CurrencyCode, ''));
    //         // sql = sql.replaceAll('_0Reason Code0_', AccessData.IsDBNULL(ReasonCode, ''));
    //         // sql = sql.replaceAll('_0Posting Description0_', AccessData.IsDBNULL(PostingDescription, ''));
    //         // sql = sql.replaceAll('_0Received Date0_', moment(ReceivedDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Shipment Date0_', moment(ShipmentDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Planned Order No_0_', AccessData.IsDBNULL(PlannedOrderNo, ''));
    //         // sql = sql.replaceAll('_0Your Reference0_', AccessData.IsDBNULL(YourReference, ''));
    //         // sql = sql.replaceAll('_0Source Type0_', AccessData.IsDBNULL(SourceType, 0));
    //         // sql = sql.replaceAll('_0Starting Date0_', moment(StartingDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Ending Date0_', moment(EndingDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Due Date0_', moment(DueDate).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Work Center Code0_', AccessData.IsDBNULL(WorkCenterCode, ''));
    //         // sql = sql.replaceAll('_0Last Date Modified0_', moment(LastDateModified).format('yyyy-MM-DD HH:mm'));
    //         // sql = sql.replaceAll('_0Product No_0_', AccessData.IsDBNULL(ProductNo, ''));

    //         let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
    //         if (pC.value[0].toString() === "success") {
    //             //OpenNotic(0,"Success", "Bạn đã thêm mới "+ dno +" thành công!!!\r\n", 's', null);
    //             ResetValueColumn();
    //             await GetListDef(PageF);
    //             CloseModal();
    //             ResetValueColumn();
    //             await ReloadDataSelected(dno);
    //             setTabview("d");
    //         }else{
    //             console.log(pC.value[0].toString());
    //             OpenNotic(0,"Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
    //         }
    //     }
    //     setLoading(false);
    // }
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(DocumentNo,"");
        if(n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để cập nhật!!!\r\n';
        }    
        if(Status > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể cập nhật???\r\n';
        }   
        if(parseInt(Description.length) >150){
            check = 1;
            error += 'Bạn đã nhập ghi chú vượt quá 150 ký tự\r\n';
        }  
        let now = moment(new Date()).format('yyyy-MM-DD');
        let pd = moment(PostingDate).format('yyyy-MM-DD');
        if(pd < now || pd > now){
            check = 1;
            error += 'Ngày ghi sổ khác ngày hiện tại. Vui lòng chọn lại ngày ghi sổ.\r\n';
        } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{   
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Item Journal Line",                
                "[Description]=N'" + AccessData.IsDBNULL(Description, '') + "'" +
                ",[Posting Date]=N'" + PostingDate + "'" +
                ",[User ID]=N'" + AccessData.IsDBNULL(userID, '') + "'" 
                ," [Document No_]=N'"+n+"'");  
                //console.log(sql);
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0,"Success", "Bạn đã cập nhật "+ n +" thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                ResetValueColumn();
                CloseModal();
                await ReloadDataSelected(n);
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
        let n = AccessData.IsDBNULL(itemSelect.DocumentNo,"");
        if(!itemSelect || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu xóa???\r\n';
        } 
        if(itemSelect.Status > 1){
            check = 1;
            error += 'Trạng thái dữ liệu đã khóa không thể xóa???\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Item Journal Line" ," [Document No_]=N'"+n+"'");  
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production Order Header","[Finished]=0",
                " [No_] IN (SELECT [Originally Ordered No_] FROM [Item Journal Line] WHERE [Document No_]=N'"+n+"' GROUP BY [Originally Ordered No_])");  
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                OpenNotic(0,"Success", "Bạn đã xóa phiếu "+ n +" thành công!!!", 's', null);
                await RollBackMainPage();
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect(null);
        let strSQL = `SELECT TOP 1 d.[Description] [StatusName],a.[Journal Template Name] JournalTemplateName,a.[Journal Batch Name] JournalBatchName,convert(date,a.[Posting Date]) PostingDate,a.[Document Type] DocumentType,
        a.[Document No_] DocumentNo,a.[Description],a.[Location Code] LocationCode,a.[Source Code] SourceCode,a.[Responsibility Center] ResponsibilityCenter,
        convert(date,a.[Document Date]) DocumentDate,a.[External Document No_] ExternalDocumentNo,a.[Status] Status,convert(date,a.[System Date]) SystemDate,a.[Originally Ordered No_] [OriginallyOrderedNo]
        FROM [Item Journal Line] a LEFT JOIN [DataIntLookup] d ON a.[Status]=d.[Code] AND d.[YourReference] = N'Shipment' AND d.[Type]=0
        WHERE a.[Document No_]=N'${docno}' GROUP BY a.[Journal Template Name],a.[Journal Batch Name],convert(date,a.[Posting Date]),a.[Document Type],
        a.[Document No_],a.[Description],a.[Location Code],a.[Source Code],a.[Responsibility Center],a.[Originally Ordered No_],
        convert(date,a.[Document Date]),a.[External Document No_],a.[Status],convert(date,a.[System Date]),d.[Description] `;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0];
            if (list) {             
                let item = list[0]; 
                setItemSelect(item);
            }
        }
        setLoading(false);
    }
    const ReOpen = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.DocumentNo,"");
        if(!itemSelect || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để mở lại???\r\n';
        } 
        if(itemSelect.Status !== 2){
            check = 1;
            error += 'Trạng thái dữ liệu đã khóa không thể mở lại???\r\n';
        }
        let now = moment(new Date()).format('yyyy-MM-DD HH:mm:ss');
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Item Journal Line","[Status]=1,[System Date]='"+now+"',[Login ID]=N'"+userID+"' "," [Document No_]=N'"+n+"'");
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Journal Line Dimension","[Status]=1"," [Document No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã mở lại "+ n +" thành công!!!", 's', null);
                await GetListDef(PageF);
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể mở lại??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Approve = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.DocumentNo,"");
        if(!itemSelect || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để xác nhận???\r\n';
        } 
        if(itemSelect.Status >1){
            check = 1;
            error += 'Trạng thái dữ liệu đã khóa không thể xác nhận???\r\n';
        }
        //Thực hiện kiểm tra trên API
        // if (check === 0) {
        //     let typegroupby = ",.[Location Code],.[Source Code],.[Responsibility Center]";
        //     let sqlBuff = await AccessData.ReturnSQLTableQuantityInOrder(idsql,pwsql,1,typegroupby,"","","","","","","","",0,1,n,0);//Loại trừ đơn hiện tại
        //     let sqlE = `
        //         SELECT i.[Item No_] ItemNo,SUM(i.[Quantity]*i.[Qty_ per Unit of Measure]) TotalQuantity,i.[Location Code] LocationCode,i.[Responsibility Center] ResponsibilityCenter,i.[Source Code] SourceCode,r.OrderQuantity,r.Stock
        //         FROM [Item Journal Line] i LEFT JOIN (
        //                 ${sqlBuff}
        //         ) r ON i.[Item No_]=r.[ItemNo] AND i.[Responsibility Center]=r.[Responsibility Center] AND i.[Source Code]=r.[Source Code] AND i.[Location Code]=r.[Location Code]
        //         WHERE i.[Document No_] = N'${n}'
        //         GROUP BY i.[Item No_],i.[Location Code],i.[Responsibility Center],i.[Source Code],r.OrderQuantity,r.Stock
        //     `;
        //     let h1 = await AccessData.GetDataTable(idsql,pwsql,sqlE);      
        //     if (h1) {
        //         let list = h1.value[0];
        //         if (list && list.length > 0) {
        //             for(let i=0;i<list.length;i++){
        //                 let a = list[i];
        //                 let INO = AccessData.IsDBNULL(a.ItemNo,"");
        //                 let ILC = AccessData.IsDBNULL(a.LocationCode,"");
        //                 let TTQ = AccessData.IsDBNULL(a.TotalQuantity,0);
        //                 let OQ = AccessData.IsDBNULL(a.OrderQuantity,0);
        //                 let SQ = AccessData.IsDBNULL(a.Stock,0);
        //                 let RQ = SQ-OQ-TTQ;
        //                 if(RQ<0){
        //                     check = 1;
        //                     error += "Mã vật tư "+INO+" tại kho "+ILC+", vượt lượng xuất cho phép số lượng "+ AccessData.FormatCurrency(RQ,2,",")+" \r\n";
        //                 }
        //             }
        //         } else {
        //             check = 1;
        //             error += '1.Vui lòng kiểm tra lại dữ liệu phiếu xuất và dữ liệu tồn kho.\r\n';
        //         }
        //     } else {
        //         check = 1;
        //         error += '2.Vui lòng kiểm tra lại dữ liệu phiếu xuất và dữ liệu tồn kho.\r\n';
        //     }
        // } 
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let pC = await AccessData.APIIVApprovePostingMFG(idsql, pwsql,n,"Item Journal Line",userID.toUpperCase());
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã xác nhận "+ n +" thành công!!!", 's', null);
                await GetListDef(PageF);
                //CloseModal();
                await ReloadDataSelected(n);
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể xác nhận???\r\n" + pC.value[0].toString(), 'e', null);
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
        setTabview("g"); 
        ResetValueColumn();
        setItemSelect([]);
    }
    // const OpenModalAdd = async () =>{
    //     OpenModal(1,"Thêm mới dữ liệu","",'',null);
    // }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa dữ liệu [#" +  AccessData.IsDBNULL(itemSelect.DocumentNo, '') +"]", "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.DocumentNo, '') , 'w', null);
    }
    const HandlerRowInputChange = (value,type, item) => {   
        if(type === 501){
            setffFromDate(moment(value).format('yyyy-MM-DD'));
        }else if(type === 502){
            setffToDate(moment(value).format('yyyy-MM-DD'));
        }else if(type === 503){
            setFFSourceCode(AccessData.IsDBNULL(value,""));
        }else if(type === 504){
            setFFRespon(AccessData.IsDBNULL(value,""));
        }
        else if(type === 505){
            setFFLocation(AccessData.IsDBNULL(value,""));
        }

        else if(type === 1){            
            let now = moment(new Date()).format('yyyy-MM-DD');
            let pd = moment(value).format('yyyy-MM-DD');
            if (pd < now || pd > now) {
                setPostingDate(now);
                OpenNotic(0,"Warrning", "Không thể chọn ngày ghi sổ khác ngày hiện tại.\r\n", 'w', null);
            }else{
                setPostingDate(moment(value).format('yyyy-MM-DD'));
            }
        }
        else if(type === 2){
            setDescription(value);
        }
              
    }
    //const [RowID, setRowID] = useState(0);
    const [Status, setStatus] = useState(0);
    const [DocumentNo, setDocumentNo] = useState('');
    // const [SourceCode, setSourceCode] = useState('');
    // const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    // const [LocationCode, setLocationCode] = useState('');
    const [Description, setDescription] = useState('');
    const [PostingDate, setPostingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));

    const OpenInfoDetail = (item,type) => {
        ResetValueColumn();
        setItemSelect(item);
        setTabview(type);
    }

    const ItemAdjustmentPosting = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.DocumentNo,"");
        if(!itemSelect || n === ""){
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để ghi sổ nhập kho???\r\n';
        } 
        if(itemSelect.Status !==2 ){
            check = 1;
            error += 'Trạng thái dữ liệu xác nhận không thể ghi sổ nhập kho???\r\n';
        }        
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let pC = await AccessData.APIItemAdjustmentPosting(idsql,pwsql,n,"Item Journal Line",userID.toUpperCase());
            //let pC = await AccessData.SetDatabase(idsql,pwsql, sql);
            if (pC.value[0].toString() === "success") {
                //ResetValueColumn();
                OpenNotic(0,"Success", "Bạn đã ghi sổ nhập kho "+ n +" thành công!!!", 's', null);
                //await GetListDef(PageF);
                //CloseModal();
                await RollBackMainPage();
            }else{
                console.log(pC.value[0].toString());
                OpenNotic(0,"Error", "Lỗi không thể ghi sổ nhập kho???\r\n" + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListLocation, setListLocation] = useState([]);
    
    useEffect(() => {   
        (async () => {
            await GetListDef(1);
            //await GetListDataInt();
            let OSc = "";
            if (props.data.tb[0].SourceCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].SourceCode.toString(), 0); }
            let h = await AccessData.GetListSourceCode(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListSourceCode(l);
            }
            if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
            h =await AccessData.GetListResponsibilityCenter(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListRespon(l);
            }
            if (props.data.tb[0].LocationCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "r.Code", props.data.tb[0].LocationCode.toString(), 0); }
            h =await AccessData.GetListLocation(idsql, pwsql,OSc);
            if(h){
                let l = h.value[0];
                setListLocation(l);
            }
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
        <div className='flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1 overflow-x-hidden'>
            <div className='w-screen h-7 flex hover:underline hover:underline-offset-1'>
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <div className='flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                    <div className="flex flex-wrap w-screen items-center">
                        <Button type={5} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/>
                        {itemSelect &&  AccessData.IsDBNULL(itemSelect.DocumentNo,"")!=="" && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1)? (
                            <div className='divbutonH bg-[#0F3ED5] hover:bg-blue-500' title='Xem thông tin'  onClick={() => { OpenInfoDetail(itemSelect,"d"); }}>
                                <BsInfo size={20} color='#fff'/>
                            </div>      
                        ) : (null)}
                        <div className='flex ml-auto'>
                        <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading}/>
                            {/* <div className='divSearchH'>                            
                                <input type="text" id="txtsearch" value={textSearch} onChange={(e)=>{searchListDef(e.target.value)}} className="h-7 text-[#000] block flex-1 min-w-0 w-full text-[13px] outline-0" placeholder="Search here..."/>
                            </div> */}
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
                            ColumnKey={"DocumentNo"}
                            SumColumn={false}
                            indexCol={false}
                            FixColumn={0}
                            ArrayColumn={{
                                Title: ['Số','Ngày ghi sổ','Ngày chứng từ','Ghi chú','Mã kho','TTPP','Chi nhánh','Trạng thái','Ngày tạo'],
                                Column: ['DocumentNo','PostingDate','DocumentDate','Description','LocationCode','ResponsibilityCenter','SourceCode','StatusName','SystemDate'],
                                ColumnType: ['','d','d','','','','','','d'],
                                ColumnClass: ['','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100],
                                Style: ['trSt2','trSt2','trSt2','trSt100','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100']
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

            {Tabview === "d" && itemSelect ? (
                <>
                    <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                        <div className="flex flex-wrap w-screen items-center py-2">
                            <div className='flex w-full'>
                                <div className='flex flex-wrap w-3/12'>
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}}/> 
                                    <div className="flex w-5 max-[599px]:w-0"></div>
                                    {AccessData.IsDBNULL(itemSelect.DocumentNo, "") !== "" && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <Button type={2} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalEdit} params={{}} />
                                    ) : (<></>)}
                                    {AccessData.IsDBNULL(itemSelect.DocumentNo, "") !== "" && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <Button type={3} {...props} item={itemSelect} hide={false} HandleButtonClick={OpenModalDelete} params={{}} />
                                    ) : (<></>)}
                                </div>                                  
                                {itemSelect ? (
                                    <div className='flex flex-wrap w-9/12 px-1 justify-end items-center'>
                                       
                                        {AccessData.IsDBNULL(itemSelect.DocumentNo,"")!=="" && parseInt(itemSelect.Status) ===2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {AccessData.IsDBNULL(itemSelect.DocumentNo,"")!=="" && parseInt(itemSelect.Status) < 2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Xác nhận"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                        ) : (<></>)}
                                        {AccessData.IsDBNULL(itemSelect.DocumentNo,"")!=="" && parseInt(itemSelect.Status) ===2 && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Nhập kho"} HandleButtonClick={ItemAdjustmentPosting} params={{ bgstyle1: "hover:bg-green-200", titlestyle: "text-green-800 font-medium" }} />
                                        ) : (<></>)}

                                    </div>
                                ) : (<></>)}
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"[#" + itemSelect.DocumentNo + "] " } params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "text-sm font-medium text-blue-800 max-[450px]:text-[11px] text-ellipsis whitespace-nowrap" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full px-1 max-[799px]:w-screen py-2 border border-t-0 border-blue-200">
                                            {/* <RowInput valueinput={itemSelect.OriginallyOrderedNo} List={null} type={0} params={{ readOnly:true, allowClear: false, type: 14, kind: 'lable', id: 'RowI14', mode: '', 
                                                title: 'Số đơn hàng', bgstyle1: "flex md:items-end mb-0 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} /> */}
                                            <RowInput valueinput={itemSelect.LocationCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 14, kind: 'lable', id: 'RowI14', mode: '', 
                                                title: 'Kho', bgstyle1: "flex md:items-end mb-0 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.ResponsibilityCenter} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 46, kind: 'lable', id: 'RowI46', mode: '', 
                                                title: 'TTPP', bgstyle1: "flex md:items-end mb-0 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.SourceCode} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 32, kind: 'lable', id: 'RowI32', mode: '', 
                                                title: 'Chi nhánh', bgstyle1: "flex md:items-end mb-0 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={moment(itemSelect.PostingDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly:true, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', 
                                                title: 'Ngày ghi sổ', bgstyle1: "flex md:items-end mb-0 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={moment(itemSelect.DocumentDate).format('DD/MM/yyyy')} List={null} type={0} params={{ readOnly:true, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '', 
                                                title: 'Ngày chứng từ', bgstyle1: "flex md:items-end mb-0 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                            <RowInput valueinput={itemSelect.Description} List={null} type={0} params={{ readOnly: true, allowClear: false, type: 4, kind: 'textarea', id: 'RowI4', mode: '', 
                                                title: 'Ghi chú', bgstyle1: "flex md:items-end mb-0 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1 w-full"}} />
                                            <RowInput valueinput={itemSelect.StatusName} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'lable', id: 'RowI33', mode: '', 
                                                title: 'Trạng thái', bgstyle1: "flex md:items-end mb-0 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 border-[#d6d6d6] border-b", 
                                                    inputstyle: `text-[13px] mb-1 md:mb-0 font-medium block px-2 pt-2 w-auto rounded-sm ${parseInt(itemSelect.Status) === 404 ? "BoxSt404" :
                                                    (parseInt(itemSelect.Status) === 100 ? "BoxSt100" : ((parseInt(itemSelect.Status) === 2 || parseInt(itemSelect.Status) === 3|| parseInt(itemSelect.Status) === 4|| parseInt(itemSelect.Status) === 5|| parseInt(itemSelect.Status) === 6|| parseInt(itemSelect.Status) === 7|| parseInt(itemSelect.Status) === 8|| parseInt(itemSelect.Status) === 9 ? "BoxSt2" : (parseInt(itemSelect.Status) === 104 ? "BoxSt404" : (parseInt(itemSelect.Status) === 105 ? "BoxSt105" : (""))))))}`}} />
                                            <RowInput valueinput={moment(itemSelect.SystemDate).format('DD/MM/yyyy')} List={null} type={0} params={{
                                                readOnly: true, allowClear: false, type: 16, kind: 'lable', id: 'RowI16', mode: '',
                                                title: 'Ngày tạo', bgstyle1: "flex md:items-end mb-0 w-1/2 min-[1100px]:w-1/4 max-[799px]:w-full", bgstyle2: "divtitle1 pl-2", titlestyle: "", bgstyle3: "divinputstyle1 pl-1", inputstyle: "inputstyle1"}} />
                                        </div>
                                    }
                                />
                            ) : (<></>)}
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            {itemSelect ? (
                                <TabContent type={0} title={"Danh sách sản phẩm"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                    Content={
                                        <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                            <MFGItemFinishedJournalLine type={0} {...props} data={props.data} codemenu={props.codemenu} header={itemSelect} />
                                        </div>
                                    }/>
                            ) : (<></>)}
                        </div>
                        
                    </div>
                </>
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
                    <div className="classnotic opacity-30 fixed inset-0 z-40 bg-black"></div>
                </>
            ) : (null)}
            {loading === true ? (
                <>
                    <Loading />
                </>
            ) : (null)}
        </div>
    );
}

