import React, { useState, useEffect } from "react";
import AccessData from '../../../../AccessData/AccessData';
// import logocmp from '../../Assets/Logo.png';
// import { TfiMenu } from "react-icons/tfi";
// import {MdOutlineCheckBox} from "react-icons/md";
import { GrClose } from "react-icons/gr";
//import {TfiFilter} from "react-icons/tfi";
import { FaPlus } from "react-icons/fa";
// import { MdOutlineLockReset } from "react-icons/md";
// import { MdKeyboardDoubleArrowUp } from "react-icons/md";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import {BsArrowClockwise, BsSearch} from "react-icons/bs";//BsBasket2,BsGraphUp,BsShop,BsStack,BsBoxes,BsGear,BsCart3,BsArrowLeft,
// import { BsInfo } from "react-icons/bs";
import {RiEdit2Line} from "react-icons/ri";
// import { FaPlus } from "react-icons/fa";
import { IoIosTrash } from "react-icons/io";
import moment from "moment";
import Pagination from "../../../Views/Pagination/Pagination";
// import { BsFillFlagFill } from "react-icons/bs";
// import AccessData from "../../../AccessData/AccessData";
// import { useNavigate} from "react-router-dom";
// import { debounce } from "lodash";
import Loading2 from '../../../Assets/Loading2.gif';
import { debounce } from "lodash";
import RowInput from "../../../Views/RowInput/RowInput";
import Button from "../../../Views/Button/Button";
import { Loading } from "../../../Common";
import InputSearchList from "../../../Views/RowInput/InputSearchList";
import { TableAutomatic } from "../../../Common/TableAutomatic";

export default function ProductionBOMLine(props) {
    // const nagative = useNavigate(); 
    //const codemenu =  useState(props.codemenu);   
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [userID] = useState(props.data.tb[0].UserID);
    //const [UserRoles] = useState(props.data.UserRoles);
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
    // const [employeeName] = useState(props.data.tb[0].empName);
    // const [PathCopyFrom] = useState(props.data.tb[0].MobilePathCopyFrom);
    // const [PathCopyTo] = useState(props.data.tb[0].MobilePathCopyTo);
    // const [PathUpload] = useState(props.data.tb[0].MobilePathUpload);
    // const [PathExport] = useState(props.data.tb[0].MobilePathExport);
    const [type] = useState(props.type);
    //console.log(type);
    //const [title] = useState(props.title);
    //const [params] = useState(props.params);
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
            ResetValueColumn();
        } else if (type === 2||type === 22) {
            if(item){
                let ino = AccessData.IsDBNULL(item.No,'');
                setRowID(AccessData.IsDBNULL(item.RowID,0));
                setNo(ino);
                setDescription(AccessData.IsDBNULL(item.Description,''));
                setUnitofMeasureCode(AccessData.IsDBNULL(item.UnitofMeasureCode,''));
                setQuantity(AccessData.IsDBNULL(item.Quantity,0));
                setScrapPer(AccessData.IsDBNULL(item.ScrapPer,0));
                setQtyPerUnitofMeasure(AccessData.IsDBNULL(item.QtyPerUnitofMeasure,0));
                setBOMNo(AccessData.IsDBNULL(item.BOMNo,''));
                setItemBOMVersionCode(AccessData.IsDBNULL(item.ItemBOMVersionCode,0));
                //setStatus(AccessData.IsDBNULL(item.Status,0));
                setProductionBOMNo(AccessData.IsDBNULL(item.ProductionBOMNo,""));
                setVersionCode(AccessData.IsDBNULL(item.VersionCode,0));

                // setProductionBOMNo(AccessData.IsDBNULL(item.ProductionBOMNo,''));
                // setVersionCode(AccessData.IsDBNULL(item.VersionCode,0));
                // setType(AccessData.IsDBNULL(item.Type,0));
                // setVariantCode(AccessData.IsDBNULL(item.VariantCode,''));
                // setPosition(AccessData.IsDBNULL(item.Position,''));
                // setPosition2(AccessData.IsDBNULL(item.Position2,''));
                // setPosition3(AccessData.IsDBNULL(item.Position3,''));
                // setProductionLeadTime(AccessData.IsDBNULL(item.ProductionLeadTime,''));
                // setRoutingLinkCode(AccessData.IsDBNULL(item.RoutingLinkCode,''));
                // setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD HH:mm'));
                // setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD HH:mm'));
                // setLength(AccessData.IsDBNULL(item.Length,0));
                // setWidth(AccessData.IsDBNULL(item.Width,0));
                // setWeight(AccessData.IsDBNULL(item.Weight,0));
                // setDepth(AccessData.IsDBNULL(item.Depth,0));
                // setUsagePer(AccessData.IsDBNULL(item.UsagePer,0));
                // setRoutingVersionCode(AccessData.IsDBNULL(item.RoutingVersionCode,0));
                // setCapacity(AccessData.IsDBNULL(item.Capacity,0));
                // setCapacityQuantity(AccessData.IsDBNULL(item.CapacityQuantity,0));
                // setDocumentType(AccessData.IsDBNULL(item.DocumentType,0));
                // setOfColor(AccessData.IsDBNULL(item.OfColor,''));
                // setOperationNo(AccessData.IsDBNULL(item.OperationNo,''));
                // setRoutingNo(AccessData.IsDBNULL(item.RoutingNo,''));
                // setTemperature(AccessData.IsDBNULL(item.Temperature,0));
                // setWorkCenter(AccessData.IsDBNULL(item.WorkCenter,''));
                // setClassification(AccessData.IsDBNULL(item.Classification,0));
                // setItemProductionBOMNo(AccessData.IsDBNULL(item.ItemProductionBOMNo,''));
                // setProductNo(AccessData.IsDBNULL(item.ProductNo,''));
                // setNormsQuantity(AccessData.IsDBNULL(item.NormsQuantity,0));
                // setItemName(AccessData.IsDBNULL(item.ItemName,''));
                // setQuantityScrap(AccessData.IsDBNULL(item.QuantityScrap,0));
                // setStageCode(AccessData.IsDBNULL(item.StageCode,''));
                // setQuantityGrossweight(AccessData.IsDBNULL(item.QuantityGrossweight,0));
                // setNoBackup(AccessData.IsDBNULL(item.NoBackup,''));
                // setConsumptionMethod(AccessData.IsDBNULL(item.ConsumptionMethod,0));
                // setLocationCode(AccessData.IsDBNULL(item.LocationCode,''));
                // setMaterialType(AccessData.IsDBNULL(item.MaterialType,''));
                // setConsumpAmountperProduct(AccessData.IsDBNULL(item.ConsumpAmountperProduct,0));
                // setConsumpAmountperSecond(AccessData.IsDBNULL(item.ConsumpAmountperSecond,0));
                // setTotalMaterialCost(AccessData.IsDBNULL(item.TotalMaterialCost,0));
                // setTotalMaterialAmount(AccessData.IsDBNULL(item.TotalMaterialAmount,0));
                // setTotalMaterialQuantity(AccessData.IsDBNULL(item.TotalMaterialQuantity,0));
                // setLoginID(AccessData.IsDBNULL(item.LoginID,''));
                // setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
                // setNo2(AccessData.IsDBNULL(item.No2,''));
                // setVariantCodeItem(AccessData.IsDBNULL(item.VariantCodeItem,''));
                // setItemNo(AccessData.IsDBNULL(item.ItemNo,''));
                // setVendorShipmentNo(AccessData.IsDBNULL(item.VendorShipmentNo,''));
                // setSourceCode(AccessData.IsDBNULL(item.SourceCode,''));
                // setLineNo(AccessData.IsDBNULL(item.LineNo,0));

                (async () => {
                    await GetListBOM(ino); 
                    await GetListItemUOM(ino);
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
        else if(typeModal===1 || typeModal===2){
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
                            <RowInput valueinput={No} List={ListItem} type={0} params={{readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'selectwitem', id: 'RowI6', mode: '',showSearch:true,
                                title: 'Mã tồn kho',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={UnitofMeasureCode} List={ListItemUOM} type={0} params={{readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'selectwitem', id: 'RowI9', mode: '',showSearch:true,
                                title: 'ĐVT',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Quantity} List={null} type={0} params={{readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'decimal', id: 'RowI10', mode: '',
                                title: 'Định mức',require:" (*)", bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ScrapPer} List={null} type={0} params={{readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'decimal', id: 'RowI16', mode: '',
                                title: '% Hao hụt', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={BOMNo} List={ListBOM} type={0} params={{readOnly: typeModal === 22 ? true : false, allowClear: false, type: 37, kind: 'selectwitem', id: 'RowI37', mode: '',showSearch:true,
                                title: 'Mã BOM BTP', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ItemBOMVersionCode} List={ListBOMVersion} type={0} params={{readOnly: typeModal === 22 ? true : false, allowClear: false, type: 35, kind: 'select', id: 'RowI35', mode: '',showSearch:true,
                                title: 'Phiên bản BOM', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Description} List={null} type={0} params={{readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'textarea', id: 'RowI8', mode: '',
                                title: 'Ghi chú', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={QtyPerUnitofMeasure} List={null} type={0} params={{readOnly: true, allowClear: false, type: 30, kind: 'decimal', id: 'RowI30', mode: '',
                                title:'Slg quy đổi',require:" (*)",bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: '' }}/></div>
                        <>
                            {/* <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:1,kind:'int'	,id:'RowI1',mode:'',title:'RowID',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ProductionBOMNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:2,kind:'input'	,id:'RowI2',mode:'',title:'Production BOM No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={VersionCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:3,kind:'int'	,id:'RowI3',mode:'',title:'Version Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:4,kind:'int'	,id:'RowI4',mode:'',title:'Status',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Type} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:5,kind:'int'	,id:'RowI5',mode:'',title:'Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={VariantCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:7,kind:'input'	,id:'RowI7',mode:'',title:'Variant Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Position} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:11,kind:'input'	,id:'RowI11',mode:'',title:'Position',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Position2} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:12,kind:'input'	,id:'RowI12',mode:'',title:'Position 2',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Position3} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:13,kind:'input'	,id:'RowI13',mode:'',title:'Position 3',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ProductionLeadTime} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:14,kind:'input'	,id:'RowI14',mode:'',title:'Production Lead Time',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RoutingLinkCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:15,kind:'input'	,id:'RowI15',mode:'',title:'Routing Link Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StartingDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:17,kind:'datetime'	,id:'RowI17',mode:'',title:'Starting Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={EndingDate} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:18,kind:'datetime'	,id:'RowI18',mode:'',title:'Ending Date',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Length} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:19,kind:'decimal'	,id:'RowI19',mode:'',title:'Length',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Width} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:20,kind:'decimal'	,id:'RowI20',mode:'',title:'Width',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Weight} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:21,kind:'decimal'	,id:'RowI21',mode:'',title:'Weight',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Depth} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:22,kind:'decimal'	,id:'RowI22',mode:'',title:'Depth',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={UsagePer} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:23,kind:'decimal'	,id:'RowI23',mode:'',title:'Usage %',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RoutingVersionCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:24,kind:'int'	,id:'RowI24',mode:'',title:'Routing Version Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Capacity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:25,kind:'decimal'	,id:'RowI25',mode:'',title:'Capacity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={CapacityQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:26,kind:'decimal'	,id:'RowI26',mode:'',title:'Capacity Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={DocumentType} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:27,kind:'int'	,id:'RowI27',mode:'',title:'Document Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={OfColor} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:28,kind:'input'	,id:'RowI28',mode:'',title:'OfColor',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={OperationNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:29,kind:'input'	,id:'RowI29',mode:'',title:'Operation No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={RoutingNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:31,kind:'input'	,id:'RowI31',mode:'',title:'Routing No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Temperature} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:32,kind:'int'	,id:'RowI32',mode:'',title:'Temperature',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={WorkCenter} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:33,kind:'input'	,id:'RowI33',mode:'',title:'Work Center',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={Classification} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:34,kind:'int'	,id:'RowI34',mode:'',title:'Classification',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ItemProductionBOMNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:36,kind:'input'	,id:'RowI36',mode:'',title:'Item Production BOM No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ProductNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:38,kind:'input'	,id:'RowI38',mode:'',title:'Product No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={NormsQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:39,kind:'decimal'	,id:'RowI39',mode:'',title:'Norms Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ItemName} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:40,kind:'input'	,id:'RowI40',mode:'',title:'Item Name',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={QuantityScrap} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:41,kind:'decimal'	,id:'RowI41',mode:'',title:'Quantity Scrap',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={StageCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:42,kind:'input'	,id:'RowI42',mode:'',title:'Stage Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={QuantityGrossweight} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:43,kind:'decimal'	,id:'RowI43',mode:'',title:'Quantity Grossweight',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={NoBackup} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:44,kind:'input'	,id:'RowI44',mode:'',title:'No_ Backup',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ConsumptionMethod} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:45,kind:'int'	,id:'RowI45',mode:'',title:'Consumption Method',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LocationCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:46,kind:'input'	,id:'RowI46',mode:'',title:'Location Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={MaterialType} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:47,kind:'input'	,id:'RowI47',mode:'',title:'Material Type',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ConsumpAmountperProduct} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:48,kind:'decimal'	,id:'RowI48',mode:'',title:'Consump Amount per Product',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ConsumpAmountperSecond} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:49,kind:'decimal'	,id:'RowI49',mode:'',title:'Consump Amount per Second',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={TotalMaterialCost} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:50,kind:'decimal'	,id:'RowI50',mode:'',title:'Total Material Cost',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={TotalMaterialAmount} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:51,kind:'decimal'	,id:'RowI51',mode:'',title:'Total Material Amount',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={TotalMaterialQuantity} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:52,kind:'decimal'	,id:'RowI52',mode:'',title:'Total Material Quantity',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:53,kind:'input'	,id:'RowI53',mode:'',title:'Login ID',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LastDateModified} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:54,kind:'datetime'	,id:'RowI54',mode:'',title:'Last Date Modified',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={No2} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:55,kind:'input'	,id:'RowI55',mode:'',title:'No_ 2',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={VariantCodeItem} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:56,kind:'input'	,id:'RowI56',mode:'',title:'Variant Code Item',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={ItemNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:57,kind:'input'	,id:'RowI57',mode:'',title:'Item No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={VendorShipmentNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:58,kind:'input'	,id:'RowI58',mode:'',title:'Vendor Shipment No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={SourceCode} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:59,kind:'input'	,id:'RowI59',mode:'',title:'Source Code',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-1/2 max-[700px]:w-full'>	<RowInput valueinput={LineNo} List={null} type={0} params={{ readOnly: typeModal===22?true:false, allowClear: false, type:60,kind:'int'	,id:'RowI60',mode:'',title:'Line No_',bgstyle1:'div2 ',bgstyle2:'divtitle2', titlestyle:'', bgstyle3:'divinputstyle2'	,borderfull:'border rounded-md',inputstyle: 'inputstyle2 w-full' }} HandlerChange={HandlerRowInputChange} /></div> */}
                        </>
                    </div>
                    <div className="footerModal">                        
                        {parseInt(No.length) > 0 && parseInt(RowID) < 1 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)} 
                        {parseInt(No.length) > 0 && parseInt(RowID) > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)} 
                        {/* {typeModal !== 22 ? (                      
                            <button className="flex bg-[#f56f3f] text-white hover:bg-[#f56f3f] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={() => { CloseModal(); }}>
                                Hủy bỏ
                            </button>
                        ) : (
                            <button className="flex font-semibold text-sm px-4 py-4 outline-none mr-1 mb-1 ease-linear transition-all" type="button">
                            </button>
                        )}  */}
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
                        <h3 className={`text-lg font-bold ${typeWNotic !== '' ? ("text-[#fff]") : (null)}`}>{titleNotic}</h3>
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
        //let now = moment(new Date()).format('yyyy-MM-DD');
        setRowID(0);
        //setStatus(0);
        setNo('');
        setItemBOMVersionCode(0);
        setDescription('');
        setScrapPer(0);
        setUnitofMeasureCode('')
        setBOMNo('');
        setQuantity(0);
        setQtyPerUnitofMeasure(0);
        setProductionBOMNo(AccessData.IsDBNULL(header.No,""));
        setVersionCode(AccessData.IsDBNULL(header.Version,0));

        // setProductionBOMNo('');
        // setVersionCode(0);
        // setType(0);
        // setVariantCode('');
        // setPosition('');
        // setPosition2('');
        // setPosition3('');
        // setProductionLeadTime('');
        // setRoutingLinkCode('');
        // setStartingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setEndingDate(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setLength(0);
        // setWidth(0);
        // setWeight(0);
        // setDepth(0);
        // setUsagePer(0);
        // setRoutingVersionCode(0);
        // setCapacity(0);
        // setCapacityQuantity(0);
        // setDocumentType(0);
        // setOfColor('');
        // setOperationNo('');
        // setRoutingNo('');
        // setTemperature(0);
        // setWorkCenter('');
        // setClassification(0);
        // setItemProductionBOMNo('');
        // setProductNo('');
        // setNormsQuantity(0);
        // setItemName('');
        // setQuantityScrap(0);
        // setStageCode('');
        // setQuantityGrossweight(0);
        // setNoBackup('');
        // setConsumptionMethod(0);
        // setLocationCode('');
        // setMaterialType('');
        // setConsumpAmountperProduct(0);
        // setConsumpAmountperSecond(0);
        // setTotalMaterialCost(0);
        // setTotalMaterialAmount(0);
        // setTotalMaterialQuantity(0);
        // setLoginID('');
        // setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setNo2('');
        // setVariantCodeItem('');
        // setItemNo('');
        // setVendorShipmentNo('');
        // setSourceCode('');
        // setLineNo(0);

        
        setItemSelect([]);
    }
    const [loading, setLoading] = useState(false);
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);    
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState([]); 
    const GetListDef = async (p) =>{
        setLoading(true);
        setListDef([]);
        setListDefFilter([]);
        //setTextSearch('');
        let strSQL = ` SELECT * 
            FROM [ViewProductionBOMLine] a 
            WHERE a.[ProductionBOMNo]=N'${AccessData.IsDBNULL(header.No,"")}' AND a.[VersionCode] = ${AccessData.IsDBNULL(header.Version,0)}
            ORDER BY a.RowID;
        `;
        //console.log(strSQL);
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

    const [RowID, setRowID] = useState(0);
    const [No, setNo] = useState('');
    //const [Status, setStatus] = useState(0);
    const [Description, setDescription] = useState('');
    const [UnitofMeasureCode, setUnitofMeasureCode] = useState('');
    const [Quantity, setQuantity] = useState(0);
    const [ScrapPer, setScrapPer] = useState(0);
    const [QtyPerUnitofMeasure, setQtyPerUnitofMeasure] = useState(0);
    const [ItemBOMVersionCode, setItemBOMVersionCode] = useState(0);
    const [BOMNo, setBOMNo] = useState('');
    const [ProductionBOMNo, setProductionBOMNo] = useState(AccessData.IsDBNULL(header.No,""));
    const [VersionCode, setVersionCode] = useState(AccessData.IsDBNULL(header.Version,0));
    // const [ItemName, setItemName] = useState('');    
    // const [Type, setType] = useState(0);
    // const [VariantCode, setVariantCode] = useState('');
    // const [Position, setPosition] = useState('');
    // const [Position2, setPosition2] = useState('');
    // const [Position3, setPosition3] = useState('');
    // const [ProductionLeadTime, setProductionLeadTime] = useState('');
    // const [RoutingLinkCode, setRoutingLinkCode] = useState('');
    // const [StartingDate, setStartingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [EndingDate, setEndingDate] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [Length, setLength] = useState(0);
    // const [Width, setWidth] = useState(0);
    // const [Weight, setWeight] = useState(0);
    // const [Depth, setDepth] = useState(0);
    // const [UsagePer, setUsagePer] = useState(0);
    // const [RoutingVersionCode, setRoutingVersionCode] = useState(0);
    // const [Capacity, setCapacity] = useState(0);
    // const [CapacityQuantity, setCapacityQuantity] = useState(0);
    // const [DocumentType, setDocumentType] = useState(0);
    // const [OfColor, setOfColor] = useState('');
    // const [OperationNo, setOperationNo] = useState('');
    // const [RoutingNo, setRoutingNo] = useState('');
    // const [Temperature, setTemperature] = useState(0);
    // const [WorkCenter, setWorkCenter] = useState('');
    // const [Classification, setClassification] = useState(0);
    //const [ItemProductionBOMNo, setItemProductionBOMNo] = useState('');
    // const [ProductNo, setProductNo] = useState('');
    // const [NormsQuantity, setNormsQuantity] = useState(0);
    // const [QuantityScrap, setQuantityScrap] = useState(0);
    // const [StageCode, setStageCode] = useState('');
    // const [QuantityGrossweight, setQuantityGrossweight] = useState(0);
    // const [NoBackup, setNoBackup] = useState('');
    // const [ConsumptionMethod, setConsumptionMethod] = useState(0);
    // const [LocationCode, setLocationCode] = useState('');
    // const [MaterialType, setMaterialType] = useState('');
    // const [ConsumpAmountperProduct, setConsumpAmountperProduct] = useState(0);
    // const [ConsumpAmountperSecond, setConsumpAmountperSecond] = useState(0);
    // const [TotalMaterialCost, setTotalMaterialCost] = useState(0);
    // const [TotalMaterialAmount, setTotalMaterialAmount] = useState(0);
    // const [TotalMaterialQuantity, setTotalMaterialQuantity] = useState(0);
    // const [LoginID, setLoginID] = useState('');
    // const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [No2, setNo2] = useState('');
    // const [VariantCodeItem, setVariantCodeItem] = useState('');
    // const [VendorShipmentNo, setVendorShipmentNo] = useState('');
    // const [SourceCode, setSourceCode] = useState('');
    // const [LineNo, setLineNo] = useState(0);


    const HandlerRowInputChange = (value,type,item) => {     
        if (parseInt(type) === 6) { 
            if(item){  
                let t=item.item; 
                let ino = AccessData.IsDBNULL(t.No, '');
                setNo(ino);
                setUnitofMeasureCode(AccessData.IsDBNULL(t.BaseUnitofMeasure, ''));
                setQtyPerUnitofMeasure(AccessData.IsDBNULL(t.BaseQtyper, 0));
                setQuantity(0);
                setScrapPer(0);
                setItemBOMVersionCode(AccessData.IsDBNULL(t.BOMVersion, 0));
                setBOMNo(AccessData.IsDBNULL(t.BOMNo, ''));
                (async () => {
                    await GetListBOM(ino);
                    await GetListItemUOM(ino);
                })();
            } 
        }
        else if (parseInt(type) === 8) { setDescription(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 9) { 
            if(item){  
                let t=item.item; 
                setUnitofMeasureCode(AccessData.IsDBNULL(t.Code, ''));
                setQtyPerUnitofMeasure(AccessData.IsDBNULL(t.QtyperUnitofMeasure, 0));
            }
        }
        else if (parseInt(type) === 10) { 
            let qty = AccessData.IsDBNULL(value, 0);
            if(parseFloat(qty) < 0){
                qty = 0;
            }
            setQuantity(qty); 
        }
        else if (parseInt(type) === 16) { 
            let qty = AccessData.IsDBNULL(value, 0);
            if(parseFloat(qty) < 0){
                qty = 0;
            }
            setScrapPer(qty);
        }
        else if (parseInt(type) === 35) { setItemBOMVersionCode(AccessData.IsDBNULL(value, 0)); }
        else if (parseInt(type) === 37) { 
            if(item){  
                let t=item.item; 
                setBOMNo(AccessData.IsDBNULL(t.Code, '')); 
                setItemBOMVersionCode(AccessData.IsDBNULL(t.Version, ''));
                let newdt3 = ListBOM.filter((item) => {
                    return AccessData.IsDBNULL(t.Code, '')===item.value;
                }).map((item) => ({
                    label: item.item.Version +" "+ item.item.Code,
                    value: item.item.Version,
                    item: item
                }));
                setListBOMVersion(newdt3);
            }
        }
        
        // if (parseInt(type) === 1) { setRowID(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 2) { setProductionBOMNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 3) { setVersionCode(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 4) { setStatus(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 5) { setType(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 7) { setVariantCode(AccessData.IsDBNULL(value, '')); }        
        // if (parseInt(type) === 11) { setPosition(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 12) { setPosition2(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 13) { setPosition3(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 14) { setProductionLeadTime(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 15) { setRoutingLinkCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 17) { setStartingDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 18) { setEndingDate(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 19) { setLength(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 20) { setWidth(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 21) { setWeight(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 22) { setDepth(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 23) { setUsagePer(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 24) { setRoutingVersionCode(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 25) { setCapacity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 26) { setCapacityQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 27) { setDocumentType(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 28) { setOfColor(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 29) { setOperationNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 30) { setQtyPerUnitofMeasure(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 31) { setRoutingNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 32) { setTemperature(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 33) { setWorkCenter(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 34) { setClassification(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 36) { setItemProductionBOMNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 38) { setProductNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 39) { setNormsQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 40) { setItemName(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 41) { setQuantityScrap(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 42) { setStageCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 43) { setQuantityGrossweight(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 44) { setNoBackup(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 45) { setConsumptionMethod(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 46) { setLocationCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 47) { setMaterialType(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 48) { setConsumpAmountperProduct(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 49) { setConsumpAmountperSecond(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 50) { setTotalMaterialCost(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 51) { setTotalMaterialAmount(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 52) { setTotalMaterialQuantity(AccessData.IsDBNULL(value, 0)); }
        // if (parseInt(type) === 53) { setLoginID(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 54) { setLastDateModified(moment(value).format('yyyy-MM-DD HH:mm')); }
        // if (parseInt(type) === 55) { setNo2(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 56) { setVariantCodeItem(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 57) { setItemNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 58) { setVendorShipmentNo(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 59) { setSourceCode(AccessData.IsDBNULL(value, '')); }
        // if (parseInt(type) === 60) { setLineNo(AccessData.IsDBNULL(value, 0)); }

    }
   
    const AddNewRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = ''; 
        if(parseInt(ProductionBOMNo.length) < 1 || parseInt(VersionCode) < 1 ){
            check = 1;
            error += 'Chưa chọn mã hoặc phiên bản BOM\r\n';
        }       
        if(parseInt(header.Status) > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể thêm vào???\r\n';
        }  
        if(parseInt(No.length) < 1 ){
            check = 1;
            error += 'Chưa chọn mã vật tư/tồn kho\r\n';
        }else{
            if(listDef){
                const dt = listDef.filter((item) => {return item.No===No});
                if(dt.length>0){
                    check = 1;
                    error += "Dữ liệu "+No+" đã tồn tại trong danh sách, không thể thêm tiếp.\r\n";
                }
            }
        }  
        if(parseInt(Description.length)>100){
            check = 1;
            error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
        } 
        if(parseInt(UnitofMeasureCode.length) < 1 ){
            check = 1;
            error += 'Chưa chọn đơn vị tính\r\n';
        }
        if(parseInt(QtyPerUnitofMeasure) < 1 ){
            check = 1;
            error += 'Chưa chọn khai báo số lượng quy đổi đơn vị tính\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = colI.value[0];
            sql = sql.replaceAll('_0Production BOM No_0_',AccessData.IsDBNULL(ProductionBOMNo,''));
            sql = sql.replaceAll('_0Version Code0_',AccessData.IsDBNULL(VersionCode,0));
            sql = sql.replaceAll('_0No_0_',AccessData.IsDBNULL(No,''));
            sql = sql.replaceAll('_0Description0_',AccessData.IsDBNULL(Description,''));
            sql = sql.replaceAll('_0Unit of Measure Code0_',AccessData.IsDBNULL(UnitofMeasureCode,''));
            sql = sql.replaceAll('_0Scrap %0_',AccessData.IsDBNULL(ScrapPer,0));
            sql = sql.replaceAll('_0Quantity0_',AccessData.IsDBNULL(Quantity,0));
            sql = sql.replaceAll('_0BOM No_0_',AccessData.IsDBNULL(BOMNo,''));
            sql = sql.replaceAll('_0Qty_ Per Unit of Measure0_',AccessData.IsDBNULL(QtyPerUnitofMeasure,0));
            sql = sql.replaceAll('_0Item BOM Version Code0_',AccessData.IsDBNULL(ItemBOMVersionCode,0));
            sql = sql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(userID, ''));    
            sql = sql.replaceAll('_0Starting Date0_', moment(header.FromDate).format('yyyy-MM-DD'));
            sql = sql.replaceAll('_0Ending Date0_', moment(header.ToDate).format('yyyy-MM-DD'));

            // sql = sql.replaceAll('_0RowID0_', AccessData.IsDBNULL(RowID, 0));
            // sql = sql.replaceAll('_0Status0_', AccessData.IsDBNULL(Status, 0));
            // sql = sql.replaceAll('_0Type0_', AccessData.IsDBNULL(Type, 0));
            // sql = sql.replaceAll('_0Variant Code0_', AccessData.IsDBNULL(VariantCode, ''));
            // sql = sql.replaceAll('_0Position0_', AccessData.IsDBNULL(Position, ''));
            // sql = sql.replaceAll('_0Position 20_', AccessData.IsDBNULL(Position2, ''));
            // sql = sql.replaceAll('_0Position 30_', AccessData.IsDBNULL(Position3, ''));
            // sql = sql.replaceAll('_0Production Lead Time0_', AccessData.IsDBNULL(ProductionLeadTime, ''));
            // sql = sql.replaceAll('_0Routing Link Code0_', AccessData.IsDBNULL(RoutingLinkCode, ''));
            // sql = sql.replaceAll('_0Length0_', AccessData.IsDBNULL(Length, 0));
            // sql = sql.replaceAll('_0Width0_', AccessData.IsDBNULL(Width, 0));
            // sql = sql.replaceAll('_0Weight0_', AccessData.IsDBNULL(Weight, 0));
            // sql = sql.replaceAll('_0Depth0_', AccessData.IsDBNULL(Depth, 0));
            // sql = sql.replaceAll('_0Usage %0_', AccessData.IsDBNULL(UsagePer, 0));
            // sql = sql.replaceAll('_0Routing Version Code0_', AccessData.IsDBNULL(RoutingVersionCode, 0));
            // sql = sql.replaceAll('_0Capacity0_', AccessData.IsDBNULL(Capacity, 0));
            // sql = sql.replaceAll('_0Capacity Quantity0_', AccessData.IsDBNULL(CapacityQuantity, 0));
            // sql = sql.replaceAll('_0Document Type0_', AccessData.IsDBNULL(DocumentType, 0));
            // sql = sql.replaceAll('_0OfColor0_', AccessData.IsDBNULL(OfColor, ''));
            // sql = sql.replaceAll('_0Operation No_0_', AccessData.IsDBNULL(OperationNo, ''));
            // sql = sql.replaceAll('_0Routing No_0_', AccessData.IsDBNULL(RoutingNo, ''));
            // sql = sql.replaceAll('_0Temperature0_', AccessData.IsDBNULL(Temperature, 0));
            // sql = sql.replaceAll('_0Work Center0_', AccessData.IsDBNULL(WorkCenter, ''));
            // sql = sql.replaceAll('_0Classification0_', AccessData.IsDBNULL(Classification, 0));
            // sql = sql.replaceAll('_0Item Production BOM No_0_', AccessData.IsDBNULL(ItemProductionBOMNo, ''));
            // sql = sql.replaceAll('_0Product No_0_', AccessData.IsDBNULL(ProductNo, ''));
            // sql = sql.replaceAll('_0Norms Quantity0_', AccessData.IsDBNULL(NormsQuantity, 0));
            // sql = sql.replaceAll('_0Item Name0_', AccessData.IsDBNULL(ItemName, ''));
            // sql = sql.replaceAll('_0Quantity Scrap0_', AccessData.IsDBNULL(QuantityScrap, 0));
            // sql = sql.replaceAll('_0Stage Code0_', AccessData.IsDBNULL(StageCode, ''));
            // sql = sql.replaceAll('_0Quantity Grossweight0_', AccessData.IsDBNULL(QuantityGrossweight, 0));
            // sql = sql.replaceAll('_0No_ Backup0_', AccessData.IsDBNULL(NoBackup, ''));
            // sql = sql.replaceAll('_0Consumption Method0_', AccessData.IsDBNULL(ConsumptionMethod, 0));
            // sql = sql.replaceAll('_0Location Code0_', AccessData.IsDBNULL(LocationCode, ''));
            // sql = sql.replaceAll('_0Material Type0_', AccessData.IsDBNULL(MaterialType, ''));
            // sql = sql.replaceAll('_0Consump Amount per Product0_', AccessData.IsDBNULL(ConsumpAmountperProduct, 0));
            // sql = sql.replaceAll('_0Consump Amount per Second0_', AccessData.IsDBNULL(ConsumpAmountperSecond, 0));
            // sql = sql.replaceAll('_0Total Material Cost0_', AccessData.IsDBNULL(TotalMaterialCost, 0));
            // sql = sql.replaceAll('_0Total Material Amount0_', AccessData.IsDBNULL(TotalMaterialAmount, 0));
            // sql = sql.replaceAll('_0Total Material Quantity0_', AccessData.IsDBNULL(TotalMaterialQuantity, 0));
            // sql = sql.replaceAll('_0Last Date Modified0_', moment(LastDateModified).format('yyyy-MM-DD HH:mm'));
            // sql = sql.replaceAll('_0No_ 20_', AccessData.IsDBNULL(No2, ''));
            // sql = sql.replaceAll('_0Variant Code Item0_', AccessData.IsDBNULL(VariantCodeItem, ''));
            // sql = sql.replaceAll('_0Item No_0_', AccessData.IsDBNULL(ItemNo, ''));
            // sql = sql.replaceAll('_0Vendor Shipment No_0_', AccessData.IsDBNULL(VendorShipmentNo, ''));
            // sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(SourceCode, ''));
            // sql = sql.replaceAll('_0Line No_0_', AccessData.IsDBNULL(LineNo, 0));

            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                //OpenNotic(0, "Success", "Bạn đã thêm mới " + No + " thành công!!!\r\n", 's', null);
                ResetValueColumn();
                await GetListDef(PageF);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể thêm mới??? " + pC.value[0].toString(), 'e', null);
            }            
        }
        setLoading(false);
    }
    const UpdateRow = async () => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        if(parseInt(ProductionBOMNo.length) < 1 || parseInt(VersionCode) < 1 ){
            check = 1;
            error += 'Chưa chọn mã hoặc phiên bản BOM\r\n';
        }       
        if(parseInt(header.Status) > 1){
            check = 1;
            error += 'Trạng thái dữ liệu không thể cập nhật???\r\n';
        }  
        if(parseInt(No.length) < 1 ){
            check = 1;
            error += 'Chưa chọn mã vật tư/tồn kho\r\n';
        }else{
            if(listDef){
                const dt = listDef.filter((item) => {return item.No===No && item.RowID!==RowID});
                if(dt.length>0){
                    check = 1;
                    error += "Dữ liệu "+No+" đã tồn tại trong danh sách, không thể cập nhật.\r\n";
                }
            }
        }  
        if(parseInt(Description.length)>100){
            check = 1;
            error += "Ghi chú đã vượt quá 100 ký tự.\r\n";
        } 
        if(parseInt(UnitofMeasureCode.length) < 1 ){
            check = 1;
            error += 'Chưa chọn đơn vị tính\r\n';
        }
        if(parseInt(QtyPerUnitofMeasure) < 1 ){
            check = 1;
            error += 'Chưa chọn khai báo số lượng quy đổi đơn vị tính\r\n';
        }
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Production BOM Line",                
                    "[No_]=N'"+AccessData.IsDBNULL(No,'')+"'"+
                    ",[Description]=N'"+AccessData.IsDBNULL(Description,'')+"'"+
                    ",[Unit of Measure Code]=N'"+AccessData.IsDBNULL(UnitofMeasureCode,'')+"'"+
                    ",[Quantity]="+AccessData.IsDBNULL(Quantity,0)+
                    ",[Scrap %]="+AccessData.IsDBNULL(ScrapPer,0)+
                    ",[Item BOM Version Code]="+AccessData.IsDBNULL(ItemBOMVersionCode,0)+
                    ",[BOM No_]=N'"+AccessData.IsDBNULL(BOMNo,'')+"'"+
                    ",[Login ID]=N'"+AccessData.IsDBNULL(userID,'')+"'"+
                    ",[Last Date Modified]=GETDATE()"
                    // ",[RowID]="+AccessData.IsDBNULL(RowID,0)
                    // ",[Production BOM No_]=N'"+AccessData.IsDBNULL(ProductionBOMNo,'')+"'"
                    // ",[Version Code]="+AccessData.IsDBNULL(VersionCode,0)
                    // ",[Status]="+AccessData.IsDBNULL(Status,0)
                    // ",[Type]="+AccessData.IsDBNULL(Type,0)
                    // ",[Variant Code]=N'"+AccessData.IsDBNULL(VariantCode,'')+"'"
                    // ",[Position]=N'"+AccessData.IsDBNULL(Position,'')+"'"
                    // ",[Position 2]=N'"+AccessData.IsDBNULL(Position2,'')+"'"
                    // ",[Position 3]=N'"+AccessData.IsDBNULL(Position3,'')+"'"
                    // ",[Production Lead Time]=N'"+AccessData.IsDBNULL(ProductionLeadTime,'')+"'"
                    // ",[Routing Link Code]=N'"+AccessData.IsDBNULL(RoutingLinkCode,'')+"'"
                    // ",[Starting Date]='"+moment(StartingDate).format('yyyy-MM-DD HH:mm')+"'"
                    // ",[Ending Date]='"+moment(EndingDate).format('yyyy-MM-DD HH:mm')+"'"
                    // ",[Length]="+AccessData.IsDBNULL(Length,0)
                    // ",[Width]="+AccessData.IsDBNULL(Width,0)
                    // ",[Weight]="+AccessData.IsDBNULL(Weight,0)
                    // ",[Depth]="+AccessData.IsDBNULL(Depth,0)
                    // ",[Usage %]="+AccessData.IsDBNULL(UsagePer,0)
                    // ",[Routing Version Code]="+AccessData.IsDBNULL(RoutingVersionCode,0)
                    // ",[Capacity]="+AccessData.IsDBNULL(Capacity,0)
                    // ",[Capacity Quantity]="+AccessData.IsDBNULL(CapacityQuantity,0)
                    // ",[Document Type]="+AccessData.IsDBNULL(DocumentType,0)
                    // ",[OfColor]=N'"+AccessData.IsDBNULL(OfColor,'')+"'"
                    // ",[Operation No_]=N'"+AccessData.IsDBNULL(OperationNo,'')+"'"
                    // ",[Qty_ Per Unit of Measure]="+AccessData.IsDBNULL(QtyPerUnitofMeasure,0)
                    // ",[Routing No_]=N'"+AccessData.IsDBNULL(RoutingNo,'')+"'"
                    // ",[Temperature]="+AccessData.IsDBNULL(Temperature,0)
                    // ",[Work Center]=N'"+AccessData.IsDBNULL(WorkCenter,'')+"'"
                    // ",[Classification]="+AccessData.IsDBNULL(Classification,0)
                    // ",[Item Production BOM No_]=N'"+AccessData.IsDBNULL(ItemProductionBOMNo,'')+"'"
                    // ",[Product No_]=N'"+AccessData.IsDBNULL(ProductNo,'')+"'"
                    // ",[Norms Quantity]="+AccessData.IsDBNULL(NormsQuantity,0)
                    // ",[Item Name]=N'"+AccessData.IsDBNULL(ItemName,'')+"'"
                    // ",[Quantity Scrap]="+AccessData.IsDBNULL(QuantityScrap,0)
                    // ",[Stage Code]=N'"+AccessData.IsDBNULL(StageCode,'')+"'"
                    // ",[Quantity Grossweight]="+AccessData.IsDBNULL(QuantityGrossweight,0)
                    // ",[No_ Backup]=N'"+AccessData.IsDBNULL(NoBackup,'')+"'"
                    // ",[Consumption Method]="+AccessData.IsDBNULL(ConsumptionMethod,0)
                    // ",[Location Code]=N'"+AccessData.IsDBNULL(LocationCode,'')+"'"
                    // ",[Material Type]=N'"+AccessData.IsDBNULL(MaterialType,'')+"'"
                    // ",[Consump Amount per Product]="+AccessData.IsDBNULL(ConsumpAmountperProduct,0)
                    // ",[Consump Amount per Second]="+AccessData.IsDBNULL(ConsumpAmountperSecond,0)
                    // ",[Total Material Cost]="+AccessData.IsDBNULL(TotalMaterialCost,0)
                    // ",[Total Material Amount]="+AccessData.IsDBNULL(TotalMaterialAmount,0)
                    // ",[Total Material Quantity]="+AccessData.IsDBNULL(TotalMaterialQuantity,0)
                    // ",[No_ 2]=N'"+AccessData.IsDBNULL(No2,'')+"'"
                    // ",[Variant Code Item]=N'"+AccessData.IsDBNULL(VariantCodeItem,'')+"'"
                    // ",[Item No_]=N'"+AccessData.IsDBNULL(ItemNo,'')+"'"
                    // ",[Vendor Shipment No_]=N'"+AccessData.IsDBNULL(VendorShipmentNo,'')+"'"
                    // ",[Source Code]=N'"+AccessData.IsDBNULL(SourceCode,'')+"'"
                    // ",[Line No_]="+AccessData.IsDBNULL(LineNo,0)
                ," [RowID]=" + RowID);
            
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF);
                //OpenNotic(0, "Success", "Bạn đã cập nhật " + AccessData.IsDBNULL(itemSelect.ItemNo, '')+" " +AccessData.IsDBNULL(itemSelect.ItemName, '') + " thành công!!!\r\n", 's', null);            
                CloseModal();
                ResetValueColumn();
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể cập nhật dữ liệu??? " + pC.value[0].toString(), 'e', null);
            }            
        }
        setLoading(false);
    }
    const Delete = async (item) => { 
        setLoading(true);       
        let check = 0;
        let error = '';
        let rid = 0;
        // let eno = "";
        // let ename = "";  
        if(parseInt(header.Status)>1){
            check = 1;
            error += "Trạng thái dữ liệu không thể xóa.\r\n";
        } 
        if(parseInt(item.RowID)<1){
            check = 1;
            error += "Chưa chọn dữ liệu để xóa.\r\n";
        }       
        if(!item){
            check = 1;
            error += "Chưa chọn dữ liệu để xóa!!!.\r\n";
        }
        else{
            rid = AccessData.IsDBNULL(item.RowID,0); 
            // eno = AccessData.IsDBNULL(item.No,''); 
            // ename = AccessData.IsDBNULL(item.ItemName,'');
        }     
        if(check>0){
            OpenNotic(0,"Lỗi",error,'e',null);
        }else{
            let sql = "";
            sql += await AccessData.GetListColumnTableDatabaseDelete(idsql,pwsql,"Production BOM Line"," [RowID]="+rid + ";"); 
            let pC = await AccessData.SetDatabase(idsql, idsql, sql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                //OpenNotic(0, "Success", "Bạn đã xóa [#" + eno + "] " + ename + " thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }             
        }
        setLoading(false);
    }
    
    const RollBackMainPage = async () =>{
        //await GetListDef(PageF);
    }
    const OpenModalAdd = async () =>{
        OpenModal(1,"Thêm mới dữ liệu","",'',null);
    }
    const OpenModalEdit = async () =>{
        OpenModal(2, "Chỉnh sửa [#" + AccessData.IsDBNULL(itemSelect.ItemNo, '')+"] " +AccessData.IsDBNULL(itemSelect.ItemName, ''), "", '', itemSelect);
    }
    const OpenModalDelete = async () =>{
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu???\r\n " + AccessData.IsDBNULL(itemSelect.ItemNo, '') + " " + AccessData.IsDBNULL(itemSelect.ItemName, ''), 'w', null);
    }

    const [ListItem, setListItem] = useState([]);
    const GetListItem = async () =>{
        setLoading(true);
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
    const [ListBOM, setListBOM] = useState([]);
    const [ListBOMVersion, setListBOMVersion] = useState([]);
    const GetListBOM = async (itemno) => {
        let strSQL = `SELECT [RowID],[No_] [Code],[Version],[Description],[Item No_] [ItemNo] FROM [Production BOM Header] 
            WHERE [Blocked] = 0 AND [Item No_] = N'${itemno}' AND [Status] = 4 
            ORDER BY [Item No_],[No_],[Version];`;
        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);     
        if(h){
            let list = h.value[0];   
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Code +" v"+ item.Version,
                    value: item.Code,
                    item: item
                }));
                setListBOM(newdt2);
                let newdt3 = list.map((item) => ({
                    label: item.Code +" v"+ item.Version,
                    value: item.Version,
                    item: item
                }));
                setListBOMVersion(newdt3);
            }            
        }        
    }
    const [ListItemUOM, setListItemUOM] = useState([]);
    const GetListItemUOM = async (itemno) =>{
        setLoading(true);
        let l = await AccessData.GetListListUnitItem(idsql,pwsql,`AND i.[Item No_]= N'${itemno}'`);
        if(l){
            setListItemUOM(l.value[0]);
        }
        setLoading(false); 
    }

    const [colI,setColI]=useState([]);
    useEffect(() => {
        (async () => {
            await GetListDef(1); 
            await GetListItem(); 
            setHeader(props.header);        
            let t = AccessData.CheckRolesUser(props.data.UserRoles, props.codemenu);
            setMenuRoles(t[0]);
            let strI = "[Production BOM No_],[Version Code],[No_],[Description],[Unit of Measure Code],[Quantity],[Scrap %],[Qty_ Per Unit of Measure],[Item BOM Version Code],[BOM No_],[Login ID],[Starting Date],[Ending Date]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, "Production BOM Line", strI);
            setColI(I);
        })();
    }, []);

    return (
        type === 0 ? (
            <div className={`flex flex-wrap w-full py-1 px-1`}>
                <div className='flex flex-wrap w-full bg-[#fff] overflow-x-hidden py-1'>
                    <div className="flex flex-wrap w-full items-center">
                        <Button type={0} {...props} item={null} hide={false} title={"Reload dữ liệu"} HandleButtonClick={RollBackMainPage} params={{bgstyle1:"bg-blue-800 hover:bg-blue-700",wh:""}}
                            icon={<BsArrowClockwise size={18} color='#fff' />}/>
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
                            {/* <div className='divbtnFilterH bg-[#fff]' title='Lọc dữ liệu' onClick={() => { OpenModal(500, "Lọc dữ liệu", "Lọc dữ liệu", '', null); }}>
                                <TfiFilter size={16} color='#000' />
                            </div> */}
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
                                Title: ['Mã','Tên','ĐVT','Định mức','% Hao hụt','Slg quy đổi','Mã BOM BTP','Phiên bản BOM','Ghi chú'],
                                Column: ['No','ItemName','UOMName','Quantity','ScrapPer','QtyPerUnitofMeasure','BOMNo','ItemBOMVersionCode','Description'],
                                ColumnType: ['','','','n|2','n|2','n|2','','n|2',''],
                                ColumnClass: ['','','','','','','','',''],
                                ColumnFormat: ['','','','','','','','',''],
                                ReturnSumColumn: ['','','','','','','','',''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                 Column: ['Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status','Status'],
                                Logic: ['=','=','=','=','=','=','=','=','=','=','=','='],
                                ValueLogic: [2,3,4,5,6,7,8,9,104,404,100,999999],
                                Style: ['trSt2','trSt2','trSt2','trSt2','trSt2','trSt2','trSt2','trSt2','trDeleted','trDeleted','trSt100','bg-[#feffe8]']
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
