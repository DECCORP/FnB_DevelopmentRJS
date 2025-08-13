import { useEffect, useState } from 'react';
// import * as Icons from "react-icons/bs";
import AccessData from '../../../../AccessData/AccessData';
import moment from 'moment';
import { debounce } from 'lodash';
import SelectList from '../../../Common/SelectList';
import { GrClose } from "react-icons/gr";
import { IoIosTrash, IoMdCheckbox } from "react-icons/io";
import Loading from '../../../Common/Loading';
import Filter from '../../../Container/Filter';
// import * as IconsMd from "react-icons/md";
// import { Body, Cell, CellCheckBox, Header, HeaderCell, HeaderRow, Row, Table } from '../../../Common/Table';
import InputContainer from '../../../Container/InputContainer';
import Label from '../../../Common/Label';
import { strSQLFFStatusCode } from '../../../../SQLQueries/DHGCRMCampaignShopQueries';
// import TextSearch from '../../../Common/TextSearch';
import { Tab, TabHeader, TabBody, TabFooter, TabDetail, TabSection2, TabHeader2 } from '../../../Container/TabView';
//import DHGDiscountNormShop from '../../../EntityDetails/DHGCRMCampaignShop/DHGDiscountNormShop';
import TRDSalesLineDiscount from '../../../EntityDetails/DHGCRMCampaignShop/TRDSalesLineDiscount';
// import SalesItemDiscountShop from '../../../EntityDetails/DHGCRMCampaignShop/SalesItemDiscountShop';
import Pagination from '../../../Views/Pagination/Pagination';
import TabContent from '../../../Views/TabContent/TabContent';
import HeaderPage from '../../../Views/Menu/HeaderPage';
import { Checkbox } from '../../../Common';
import Button from '../../../Views/Button/Button';
import { RiEdit2Line } from 'react-icons/ri';
// import { FaPlus } from 'react-icons/fa';
import RowInput from '../../../Views/RowInput/RowInput';
import CampaignDiscountNorm from '../../../EntityDetails/DHGCRMCampaignShop/CampaignDiscountNorm';
import InputSearchList from '../../../Views/RowInput/InputSearchList';
import { MdOutlineCheckBoxOutlineBlank } from 'react-icons/md';
import { BsArrowClockwise, BsInfo } from 'react-icons/bs';
import { TableAutomatic } from '../../../Common/TableAutomatic';

const columnNames = ['Mã', 'Tên', 'Loại hình bán',
    //'Kênh bán', 
    'Hình thức KM', 'Loại KM', 'Loại tính', 'Tính DS có VAT', 'Ngày bắt đầu', 'Ngày kết thúc',
    //'Kèm hợp đồng', 'Mẫu KH', 'vùng', 
    'Trạng thái',
    //'Phân loại hàng hóa', 
    'Chi nhánh', 'TTPP', 'User cập nhật', 'Ngày cập nhật', 'Trạng thái']

export default function CRMCampaign(props) {
    const codemenu = props.codemenu;
    const scrname = props.scrname;
    const [UserRoles] = useState(props.data.UserRoles);
    const [MenuRoles, setMenuRoles] = useState([]);
    const [idsql] = useState(props.data.tb[0].id);
    const [pwsql] = useState(props.data.tb[0].pw);
    const [PageRecord] = useState(props.data.tb[0].PageRecord);
    const [userID] = useState(props.data.tb[0].UserID);
    const [Tabview, setTabview] = useState('g');
    const [loading, setLoading] = useState(true);
    const [FFStatusCode, setFFStatusCode] = useState(0);

    //default value state
    //const [campaign, setCampaign] = useState({});
    const [listDef, setListDef] = useState([]);
    const [listDefFilter, setListDefFilter] = useState([]);
    const [PageF, setPageF] = useState(1);
    const [frRecord, setFrRecord] = useState(0);
    const [toRecord, setToRecord] = useState(0);
    const [ListRecord, setListRecord] = useState(0);
    //const [textSearch, setTextSearch] = useState('');
    const [itemSelect, setItemSelect] = useState({});

    //relation state
    //const [SLDGifCode, setSLDGifCode] = useState(""); // Relationship TRDSalesLineDiscount and SalesItemDiscountShop

    const [showModal, setShowModal] = useState(false);
    const [typeModal, setTypeModal] = useState('');
    const [typeWModal, setTypeWModal] = useState('');
    const [titleModal, setTitleModal] = useState('');
    const [contentModal, setContentModal] = useState('');
    const OpenModal = (type, title, content, typeW, item) => {
        setShowModal(true);
        setTypeModal(type);
        setTitleModal(title);
        setContentModal(content);
        setTypeWModal(typeW.toLowerCase());
        if (type === 1) {
            ResetValueColumn();
        } else if (type === 2 || type === 22 || type === "d") {
            if (item) {
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD'));
                setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD'));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setClubNo(AccessData.IsDBNULL(item.ClubNo, ''));
                setSalesType(AccessData.IsDBNULL(item.SalesType, 0));
                setCheckVAT(AccessData.IsDBNULL(item.CheckVAT, 0));
                //setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                //setLastUserModified(AccessData.IsDBNULL(item.LastUserModified, ''));
                //setChannel(AccessData.IsDBNULL(item.Channel, '')); 
                setType(AccessData.IsDBNULL(item.Type, 0));
                setCampaignType(AccessData.IsDBNULL(item.CampaignType, 0));


                // setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
                // setStatus(AccessData.IsDBNULL(item.Status, 0));
                // setBlock(AccessData.IsDBNULL(item.Block, 0));
                // setSalespersonCode(AccessData.IsDBNULL(item.SalespersonCode, ''));
                // setStatusCode(AccessData.IsDBNULL(item.StatusCode, 0));
                // setNoSeries(AccessData.IsDBNULL(item.NoSeries, ''));
                // setCampaignStatus(AccessData.IsDBNULL(item.CampaignStatus, ''));
                // setisContract(AccessData.IsDBNULL(item.isContract, 0));                   
                // setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
                // setArea(AccessData.IsDBNULL(item.Area, ''));                   
                // setCustomerTemplateCode(AccessData.IsDBNULL(item.CustomerTemplateCode, ''));
                // setNo2(AccessData.IsDBNULL(item.No2, ''));
                // setCustomerNo(AccessData.IsDBNULL(item.CustomerNo, ''));
                // setItemUnitCode(AccessData.IsDBNULL(item.ItemUnitCode, ''));
                // setCampaignPerUnit(AccessData.IsDBNULL(item.CampaignPerUnit, 0));
                // setCustomerDiscountGroup(AccessData.IsDBNULL(item.CustomerDiscountGroup, ''));
                // setDiscountAmount(AccessData.IsDBNULL(item.DiscountAmount, 0));
                // setGifCode(AccessData.IsDBNULL(item.GifCode, ''));                  
                // setWorkTypeCode(AccessData.IsDBNULL(item.WorkTypeCode, ''));
                // setItemCategoryCode(AccessData.IsDBNULL(item.ItemCategoryCode, ''));


            }
        }
    }
    const CloseModal = () => {
        setShowModal(false);
        setTypeModal('');
        setTitleModal('');
        setContentModal('');
        setTypeWModal('');
    }
    const ReturnModal = () => {
        if (typeModal === 0) {
            return (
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
        else if (typeModal === 1 || typeModal === 2) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="relative flex min-h-12 max-h-[calc(100vh-120px)] overflow-x-auto py-3 items-center justify-start w-[800px] max-[799px]:w-full flex-wrap px-1">
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Description} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 3, require: " (*)",
                                kind: 'textarea', id: 'RowI3', mode: '', title: 'Tên CTKM', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={SalesType} List={ListSaleType} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 32,
                                kind: 'select', id: 'RowI32', mode: '', title: 'Loại hình bán', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ClubNo} List={ListClubNo} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 18, require: " (*)",
                                kind: 'select', id: 'RowI18', mode: '', title: 'Hình thức KM', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={CampaignType} List={ListCampaignType} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 22,
                                kind: 'select', id: 'RowI22', mode: '', title: 'Loại tính', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={Type} List={ListType} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 29,
                                kind: 'select', id: 'RowI29', mode: '', title: 'Loại KM', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>

                        <div className="flex items-center mb-4 w-full">
                            <div className="w-1/4 max-[450px]:w-full px-1">
                                <label className="block md:text-left mb-1 md:mb-0 pr-4 text-[13px]">{'Tính doanh số sau VAT'}</label>
                            </div>
                            <div className="w-3/4 max-[450px]:w-full">
                                {parseInt(CheckVAT) === 1 ? (
                                    <IoMdCheckbox size={20} color='#07008a' className="cursor-pointer" onClick={() => { HandlerRowInputChange(CheckVAT, 33, null); }} />
                                ) : (
                                    <MdOutlineCheckBoxOutlineBlank size={20} color='#07008a' className="cursor-pointer" onClick={() => { HandlerRowInputChange(CheckVAT, 33, null); }} />
                                )}
                            </div>
                        </div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={moment(StartingDate).format("yyyy-MM-DD")} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 4, require: " (*)",
                                kind: 'date', id: 'RowI4', mode: '', title: 'Bắt đầu', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={moment(EndingDate).format("yyyy-MM-DD")} List={null} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: false, type: 5, require: " (*)",
                                kind: 'date', id: 'RowI5', mode: '', title: 'Kết thúc', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={SourceCode} List={ListSourceCode} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: true, type: 12, showSearch: true,
                                kind: 'select', id: 'RowI12', mode: '', title: 'Chi nhánh', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>
                        <div className='flex items-center mb-2 w-full'>
                            <RowInput valueinput={ResponsibilityCenter} List={ListResponF} type={0} params={{
                                readOnly: typeModal === 22 ? true : false, allowClear: true, type: 13, showSearch: true,
                                kind: 'select', id: 'RowI13', mode: '', title: 'TTPP', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: '', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} /></div>


                        <>
                            {/* 
                                    <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Channel} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'input', id: 'RowI28', mode: '', title: 'Kênh bán', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                        
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={RowID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 1, kind: 'int', id: 'RowI1', mode: '', title: 'RowID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={No} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 2, kind: 'input', id: 'RowI2', mode: '', title: 'No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={SalespersonCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 6, kind: 'input', id: 'RowI6', mode: '', title: 'Salesperson Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LastDateModified} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 7, kind: 'datetime', id: 'RowI7', mode: '', title: 'Last Date Modified', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={StatusCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 8, kind: 'int', id: 'RowI8', mode: '', title: 'Status Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={NoSeries} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 9, kind: 'input', id: 'RowI9', mode: '', title: 'No_ Series', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CampaignStatus} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 10, kind: 'input', id: 'RowI10', mode: '', title: 'Campaign Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={isContract} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 11, kind: 'int', id: 'RowI11', mode: '', title: 'isContract', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Status} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 14, kind: 'int', id: 'RowI14', mode: '', title: 'Status', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ExternalDocumentNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 15, kind: 'input', id: 'RowI15', mode: '', title: 'External Document No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Area} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 16, kind: 'input', id: 'RowI16', mode: '', title: 'Area', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Block} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 17, kind: 'int', id: 'RowI17', mode: '', title: 'Block', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CustomerTemplateCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 19, kind: 'input', id: 'RowI19', mode: '', title: 'Customer Template Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={No2} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 20, kind: 'input', id: 'RowI20', mode: '', title: 'No_ 2', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CustomerNo} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 21, kind: 'input', id: 'RowI21', mode: '', title: 'Customer No_', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ItemUnitCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 23, kind: 'input', id: 'RowI23', mode: '', title: 'Item Unit Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CampaignPerUnit} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 24, kind: 'int', id: 'RowI24', mode: '', title: 'Campaign Per Unit', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={CustomerDiscountGroup} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 25, kind: 'input', id: 'RowI25', mode: '', title: 'Customer Discount Group', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={DiscountAmount} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 26, kind: 'decimal', id: 'RowI26', mode: '', title: 'Discount Amount', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={GifCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 27, kind: 'input', id: 'RowI27', mode: '', title: 'Gif Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={Channel} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 28, kind: 'input', id: 'RowI28', mode: '', title: 'Channel', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={WorkTypeCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 30, kind: 'input', id: 'RowI30', mode: '', title: 'Work Type Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={ItemCategoryCode} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 31, kind: 'input', id: 'RowI31', mode: '', title: 'Item Category Code', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LoginID} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 34, kind: 'input', id: 'RowI34', mode: '', title: 'Login ID', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div>
                                        <div className='flex items-center mb-2 w-full'>	<RowInput valueinput={LastUserModified} List={null} type={0} params={{ readOnly: typeModal === 22 ? true : false, allowClear: false, type: 35, kind: 'input', id: 'RowI35', mode: '', title: 'Last User Modified', bgstyle1: 'div2 ', bgstyle2: 'divtitle2', titlestyle: '', bgstyle3: 'divinputstyle2', borderfull: 'border rounded-md', inputstyle: '' }} HandlerChange={HandlerRowInputChange} /></div> */}


                        </>

                    </div>
                    <div className="footerModal">
                        {parseInt(RowID) < 1 && typeModal === 1 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { AddNewRow(); }, 500)}>
                                Thêm mới
                            </button>
                        ) : (null)}
                        {parseInt(RowID) > 0 && typeModal === 2 ? (
                            <button className="flex bg-[#3a94e3] text-white hover:bg-[#0909d6] font-semibold text-sm px-4 py-2 rounded shadow hover:shadow-lg outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                                type="button" onClick={debounce(() => { UpdateRow(); }, 500)}>
                                Cập nhật
                            </button>
                        ) : (null)}
                    </div>
                </div>
            );
        }
        else if (typeModal === 104) {
            return (
                <div className="modaldiv3">
                    <div className={`headerModal ${typeWModal === 'e' ? ("bg-[#ff0000]") : (typeWModal === 'w' ? ("bg-[#fab237]") : (typeWModal === 's' ? ("bg-[#02ad24]") : (typeWModal === 'b' ? ("bg-[#4b91d8]") : (null))))}`}>
                        <h3 className={`text-lg font-bold ${typeWModal !== '' ? ("text-[#fff]") : (null)}`}>{titleModal}</h3>
                        <button className="btnCloseModal"
                            onClick={() => { CloseModal(); ResetValueColumn(); }}><GrClose size={18} color={typeWModal !== '' ? ("#fff") : ("#787878")} />
                        </button>
                    </div>
                    <div className="bodyModal">
                        <p className="leading-relaxed text-wrap">
                            {contentModal}
                        </p>
                    </div>
                    <div className="footerModal">
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={debounce(() => { Delete(); CloseModal() }, 500)}>
                            Yes
                        </button>
                        <button className="text-[#3953bb] background-transparent font-bold uppercase px-2 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                            type="button" onClick={() => { CloseModal(); ResetValueColumn(); }}>
                            No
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
    const OpenNotic = (type, title, content, typeW, item) => {
        setShowNotic(true);
        setTypeNotic(type);
        setTitleNotic(title);
        setContentNotic(content);
        setTypeWNotic(typeW.toLowerCase());
    }
    const CloseNotic = () => {
        setShowNotic(false);
        setTypeNotic(0);
        setTitleNotic('');
        setContentNotic('');
        setTypeWNotic('');
    }
    const ReturnNotic = () => {
        if (typeNotic === 0) {
            return (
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
    const [No, setNo] = useState('');
    const [Description, setDescription] = useState('');
    const [StartingDate, setStartingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [EndingDate, setEndingDate] = useState(moment(new Date()).format('yyyy-MM-DD'));
    const [SourceCode, setSourceCode] = useState('');
    const [ResponsibilityCenter, setResponsibilityCenter] = useState('');
    //const [Block, setBlock] = useState(0);
    const [ClubNo, setClubNo] = useState('');
    //const [Status, setStatus] = useState(0);
    const [CampaignType, setCampaignType] = useState(0);
    const [SalesType, setSalesType] = useState(0);
    const [CheckVAT, setCheckVAT] = useState(0);
    //const [LoginID, setLoginID] = useState('');
    //const [LastUserModified, setLastUserModified] = useState('');
    const [Type, setType] = useState(0);
    //const [Channel, setChannel] = useState('');
    //const [LastDateModified, setLastDateModified] = useState(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
    // const [SalespersonCode, setSalespersonCode] = useState('');
    // const [StatusCode, setStatusCode] = useState(0);
    // const [NoSeries, setNoSeries] = useState('');
    // const [CampaignStatus, setCampaignStatus] = useState('');
    // const [isContract, setisContract] = useState(0);
    // const [ExternalDocumentNo, setExternalDocumentNo] = useState('');
    // const [Area, setArea] = useState('');
    // const [CustomerTemplateCode, setCustomerTemplateCode] = useState('');
    // const [No2, setNo2] = useState('');
    // const [CustomerNo, setCustomerNo] = useState('');
    // const [ItemUnitCode, setItemUnitCode] = useState('');
    // const [CampaignPerUnit, setCampaignPerUnit] = useState(0);
    // const [CustomerDiscountGroup, setCustomerDiscountGroup] = useState('');
    // const [DiscountAmount, setDiscountAmount] = useState(0);
    // const [GifCode, setGifCode] = useState('');
    // const [WorkTypeCode, setWorkTypeCode] = useState('');
    // const [ItemCategoryCode, setItemCategoryCode] = useState('');

    const HandlerRowInputChange = (value, type, item) => {
        if (parseInt(type) === 3) { setDescription(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 4) { setStartingDate(moment(value).format('yyyy-MM-DD')); }
        else if (parseInt(type) === 5) { setEndingDate(moment(value).format('yyyy-MM-DD')); }
        else if (parseInt(type) === 18) {
            setClubNo(AccessData.IsDBNULL(value, ''));
        }
        else if (parseInt(type) === 12) {
            let t = AccessData.IsDBNULL(value, '');
            setSourceCode(t);
            let newdt = ListRespon.filter((item) => {
                return item.sourcecode === t;
            });
            setListResponF(newdt);
        }
        else if (parseInt(type) === 13) { setResponsibilityCenter(AccessData.IsDBNULL(value, '')); }
        else if (parseInt(type) === 22) { setCampaignType(AccessData.IsDBNULL(value, 0)); }
        else if (parseInt(type) === 29) { setType(AccessData.IsDBNULL(value, 0)); }
        else if (parseInt(type) === 32) { setSalesType(AccessData.IsDBNULL(value, 0)); }
        else if (parseInt(type) === 33) {
            let t = parseInt(AccessData.IsDBNULL(value, 0));
            if (t === 1) {
                t = 0;
            } else if (t === 0) {
                t = 1;
            }
            setCheckVAT(t);
        }


        // else if(parseInt(type)===1){setRowID(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===2){setNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===6){setSalespersonCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===7){setLastDateModified(moment(value).format('yyyy-MM-DD HH:mm'));}
        // else if(parseInt(type)===8){setStatusCode(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===9){setNoSeries(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===10){setCampaignStatus(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===11){setisContract(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===14){setStatus(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===15){setExternalDocumentNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===16){setArea(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===17){setBlock(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===19){setCustomerTemplateCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===20){setNo2(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===21){setCustomerNo(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===23){setItemUnitCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===24){setCampaignPerUnit(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===25){setCustomerDiscountGroup(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===26){setDiscountAmount(AccessData.IsDBNULL(value,0));}
        // else if(parseInt(type)===27){setGifCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===28){setChannel(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===30){setWorkTypeCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===31){setItemCategoryCode(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===34){setLoginID(AccessData.IsDBNULL(value,''));}
        // else if(parseInt(type)===35){setLastUserModified(AccessData.IsDBNULL(value,''));}

    }

    const ResetValueColumn = () => {//
        setRowID(0);
        setNo('');
        setDescription('');
        setStartingDate(moment(new Date()).format('yyyy-MM-DD'));
        setEndingDate(moment(new Date()).format('yyyy-MM-DD'));
        setSalesType(0);
        setCheckVAT(0);
        //setLoginID(userID);
        //setLastUserModified(userID);
        setSourceCode('');
        setResponsibilityCenter('');
        setClubNo('');
        setCampaignType(0);
        //setChannel('');
        setType(0);
        setListResponF([]);


        // setLastDateModified(moment(new Date()).format('yyyy-MM-DD HH:mm:ss'));
        // setStatus(0);
        // setBlock(0);
        // setSalespersonCode('');
        // setStatusCode(0);
        // setNoSeries('');
        // setCampaignStatus('');
        // setisContract(0);
        // setExternalDocumentNo('');
        // setArea('');
        // setCustomerTemplateCode('');
        // setNo2('');
        // setCustomerNo('');
        // setItemUnitCode('');
        // setCampaignPerUnit(0);
        // setCustomerDiscountGroup('');
        // setDiscountAmount(0);
        // setGifCode('');
        // setWorkTypeCode('');
        // setItemCategoryCode('');


        
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }

    const GetListDef = async (p) => {
        setLoading(true);
        //setTextSearch('');
        let strSQL = `SELECT a.RowID, a.[No_] No, a.Description, a.[Sales Type] SalesType, c.Description SalesTypeDesc, a.Channel, d.Description ChannelDesc, a.[Club No_] ClubNo, e.Description ClubNoDesc, a.Type, f.Description TypeDesc, a.[Campaign Type] CampaignType, g.Description CampaignTypeDesc, a.[Starting Date] StartingDate, a.[Ending Date] EndingDate, a.isContract, a.[Customer Template Code] CustomerTemplateCode, a.Area, a.[Status Code] StatusCode, b.Description StatusCodeDesc, a.[Item Category Code] ItemCategoryCode, a.[Source Code] SourceCode, a.[Responsibility Center] ResponsibilityCenter,a.[Last User Modified] [LastUserModified], a.[Last Date Modified] LastDateModified, a.Block, h.Description BlockDesc
                FROM [${tb}] a
                LEFT JOIN [DataIntLookup] b ON a.[Status Code] = b.[Code] and b.[Type] =52 AND b.[YourReference] = 'campaignStatus'
                LEFT JOIN [DataIntLookup] c ON a.[Sales Type] = c.[Code] and c.[Type] =53 AND c.[YourReference] = 'salesType'
                LEFT JOIN [DataIntLookup] d ON a.Channel = d.[Code] and d.[Type] =54 AND d.[YourReference] = 'Channel'
                LEFT JOIN [DataIntLookup] e ON a.[Club No_] = e.[Code] and e.[Type] =55 AND e.[YourReference] = 'clubNo'
                LEFT JOIN [DataIntLookup] f ON a.Type = f.[Code] and f.[Type] =56 AND f.[YourReference] = 'promotionType'
                LEFT JOIN [DataIntLookup] g ON a.[Campaign Type] = g.[Code] and g.[Type] =57 AND g.[YourReference] = 'campaignType'
                LEFT JOIN [DataIntLookup] h ON a.Block = h.[Code] and h.[Type] =58 AND h.[YourReference] = 'campaignBlock'
                WHERE a.[Status Code]=${AccessData.IsDBNULL(FFStatusCode, 0)}
                ORDER BY a.[No_];`;

        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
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
        setLoading(false);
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

    // const searchListDef = (e) => {
    //     const text = e.target.value;
    //     setTextSearch(text);
    //     let fp = PageF - 1;
    //     if (text) {
    //         const newData = listDef.filter((item) => {
    //             let te = ';';
    //             Object.keys(item).forEach(x => {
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

    const ClickRow = async (item, indexTable) => {
        if (Tabview === "g") {
            if (itemSelect === item) {
                setItemSelect({});
            } else {
                setItemSelect(item);
            }
        }
        else if (Tabview === "d") {

        }
    }

    const OpenDetail = async () => {
        if (itemSelect) {
            //setCampaign(itemSelect);
            setTabview("d");

        }
    }

    const HandlerPagination = (p, itemlist, type) => {
        if (type === 0) {
            NextPreviousList(p);
        }
    }

    const AddNewRow = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let dno = "";
        if (Description === "") {
            check = 1;
            error += "Bạn chưa nhập tên CTKM.\r\n";
        }
        if (ClubNo === "") {
            check = 1;
            error += "Bạn chưa chọn hình thức KM của CTKM.\r\n";
        }
        // if (moment(EndingDate).diff(moment(StartingDate), 'days')<0) {
        //     check = 1;
        //     error += "Ngày bắt đầu sau ngày kết thúc.\r\n";
        // }
        if (check === 0) {
            let colsq = "Campaign";
            let opt = ``;
            let h = await AccessData.GenerateRowOrderNo(idsql, pwsql, colsq, opt);
            if (h) {
                let list = h.value[0];
                if (list) {
                    dno = AccessData.IsDBNULL(list[0].DocNo, '');
                    //extdno = AccessData.IsDBNULL(list[0].ExtNo, '');
                    if (dno === "" || parseInt(dno.length) < 1) {
                        check = 1;
                        error += 'Chưa cài đặt số chứng từ ' + scrname + ', hoặc lỗi không lấy được số chứng từ ' + scrname + '\r\n';
                    }
                }
            }
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            if (dno !== "") {
                let sql = colI.value[0];
                sql = sql.replaceAll('_0No_0_', dno);
                sql = sql.replaceAll('_0Description0_', AccessData.IsDBNULL(Description, ''));
                sql = sql.replaceAll('_0Starting Date0_', StartingDate);
                sql = sql.replaceAll('_0Ending Date0_', EndingDate);
                sql = sql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(SourceCode, ''));
                sql = sql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(ResponsibilityCenter, ''));
                sql = sql.replaceAll('_0Club No_0_', AccessData.IsDBNULL(ClubNo, ''));
                sql = sql.replaceAll('_0Campaign Type0_', AccessData.IsDBNULL(CampaignType, 0));
                sql = sql.replaceAll('_0Sales Type0_', AccessData.IsDBNULL(SalesType, 0));
                sql = sql.replaceAll('_0Check VAT0_', AccessData.IsDBNULL(CheckVAT, 0));
                sql = sql.replaceAll('_0Login ID0_', userID);
                sql = sql.replaceAll('_0Last User Modified0_', userID);

                // sql = sql.replaceAll('_0RowID0_', AccessData.IsDBNULL(RowID, 0));
                // sql = sql.replaceAll('_0Last Date Modified0_', LastDateModified);
                // sql = sql.replaceAll('_0Status0_', AccessData.IsDBNULL(Status, 0));
                // sql = sql.replaceAll('_0Block0_', AccessData.IsDBNULL(Block, 0));
                // sql = sql.replaceAll('_0Salesperson Code0_', AccessData.IsDBNULL(SalespersonCode, ''));
                // sql = sql.replaceAll('_0Status Code0_', AccessData.IsDBNULL(StatusCode, 0));
                // sql = sql.replaceAll('_0No_ Series0_', AccessData.IsDBNULL(NoSeries, ''));
                // sql = sql.replaceAll('_0Campaign Status0_', AccessData.IsDBNULL(CampaignStatus, ''));
                // sql = sql.replaceAll('_0isContract0_', AccessData.IsDBNULL(isContract, 0));
                // sql = sql.replaceAll('_0External Document No_0_', AccessData.IsDBNULL(ExternalDocumentNo, ''));
                // sql = sql.replaceAll('_0Area0_', AccessData.IsDBNULL(Area, ''));
                // sql = sql.replaceAll('_0Customer Template Code0_', AccessData.IsDBNULL(CustomerTemplateCode, ''));
                // sql = sql.replaceAll('_0No_ 20_', AccessData.IsDBNULL(No2, ''));
                // sql = sql.replaceAll('_0Customer No_0_', AccessData.IsDBNULL(CustomerNo, ''));
                // sql = sql.replaceAll('_0Item Unit Code0_', AccessData.IsDBNULL(ItemUnitCode, ''));
                // sql = sql.replaceAll('_0Campaign Per Unit0_', AccessData.IsDBNULL(CampaignPerUnit, 0));
                // sql = sql.replaceAll('_0Customer Discount Group0_', AccessData.IsDBNULL(CustomerDiscountGroup, ''));
                // sql = sql.replaceAll('_0Discount Amount0_', AccessData.IsDBNULL(DiscountAmount, 0));
                // sql = sql.replaceAll('_0Gif Code0_', AccessData.IsDBNULL(GifCode, ''));
                // sql = sql.replaceAll('_0Channel0_', AccessData.IsDBNULL(Channel, ''));
                // sql = sql.replaceAll('_0Type0_', AccessData.IsDBNULL(Type, 0));
                // sql = sql.replaceAll('_0Work Type Code0_', AccessData.IsDBNULL(WorkTypeCode, ''));
                // sql = sql.replaceAll('_0Item Category Code0_', AccessData.IsDBNULL(ItemCategoryCode, ''));


                let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
                if (pC.value[0].toString() === "success") {
                    //OpenNotic(0,"Success", "Bạn đã tạo mới "+" - "+" thành công!!!\r\n", 's', null);
                    await GetListDef(PageF);
                    CloseModal();
                    ResetValueColumn();
                    await ReloadDataSelected(dno);
                    setTabview("d");
                } else {
                    console.log(pC.value[0].toString());
                    OpenNotic(0, "Error", "Lỗi không thể tạo mới??? " + pC.value[0].toString(), 'e', null);
                }
            }
        }
        setLoading(false);
    }
    const UpdateRow = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let dno = AccessData.IsDBNULL(No, "");
        let rid = AccessData.IsDBNULL(RowID, 0);
        if (dno === "" || rid < 1) {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để cập nhật!!!\r\n';
        }
        if (Description === "") {
            check = 1;
            error += "Bạn chưa nhập tên CTKM.\r\n";
        }
        if (itemSelect.Block > 1) {
            check = 1;
            error += 'Trạng thái dữ liệu đã khóa không thể cập nhật???\r\n';
        }
        // if (moment(EndingDate).diff(moment(StartingDate), 'days')<0) {
        //     check = 1;
        //     error += "Ngày bắt đầu sau ngày kết thúc.\r\n";
        // }

        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, tb,
                `[Description]=N'${AccessData.IsDBNULL(Description, '')}'
                ,[Starting Date]='${moment(StartingDate).format('yyyy-MM-DD')}'
                ,[Ending Date]='${moment(EndingDate).format('yyyy-MM-DD')}'
                ,[Last Date Modified]='${moment(new Date()).format('yyyy-MM-DD HH:mm')}' 
                ,[Source Code]=N'${AccessData.IsDBNULL(SourceCode, '')}'
                ,[Responsibility Center]=N'${AccessData.IsDBNULL(ResponsibilityCenter, '')}'
                ,[Club No_]=N'${AccessData.IsDBNULL(ClubNo, '')}'
                ,[Campaign Type]=${AccessData.IsDBNULL(CampaignType, 0)}
                ,[Sales Type]=${AccessData.IsDBNULL(SalesType, 0)}
                ,[Check VAT]=${AccessData.IsDBNULL(CheckVAT, 0)}
                ,[Last User Modified]=N'${userID}'
                ,[Type]=${AccessData.IsDBNULL(Type, 0)}`
                , `[RowID]=${rid} AND [No_]=N'${dno}'`);
            // ,[RowID]=${AccessData.IsDBNULL(RowID, 0)}
            // ,[No_]=N'${AccessData.IsDBNULL(No, '')}'
            // ,[Salesperson Code]=N'${AccessData.IsDBNULL(SalespersonCode, '')}'
            // ,[Status Code]=${AccessData.IsDBNULL(StatusCode, 0)}
            // ,[No_ Series]=N'${AccessData.IsDBNULL(NoSeries, '')}'
            // ,[Campaign Status]=N'${AccessData.IsDBNULL(CampaignStatus, '')}'
            // ,[isContract]=${AccessData.IsDBNULL(isContract, 0)}               
            // ,[Status]=${AccessData.IsDBNULL(Status, 0)}
            // ,[External Document No_]=N'${AccessData.IsDBNULL(ExternalDocumentNo, '')}'
            // ,[Area]=N'${AccessData.IsDBNULL(Area, '')}'
            // ,[Block]=${AccessData.IsDBNULL(Block, 0)}
            // ,[Customer Template Code]=N'${AccessData.IsDBNULL(CustomerTemplateCode, '')}'
            // ,[No_ 2]=N'${AccessData.IsDBNULL(No2, '')}'
            // ,[Customer No_]=N'${AccessData.IsDBNULL(CustomerNo, '')}'
            // ,[Item Unit Code]=N'${AccessData.IsDBNULL(ItemUnitCode, '')}'
            // ,[Campaign Per Unit]=${AccessData.IsDBNULL(CampaignPerUnit, 0)}
            // ,[Customer Discount Group]=N'${AccessData.IsDBNULL(CustomerDiscountGroup, '')}'
            // ,[Discount Amount]=${AccessData.IsDBNULL(DiscountAmount, 0)}
            // ,[Gif Code]=N'${AccessData.IsDBNULL(GifCode, '')}'
            // ,[Channel]=N'${AccessData.IsDBNULL(Channel, '')}'
            // ,[Work Type Code]=N'${AccessData.IsDBNULL(WorkTypeCode, '')}'
            // ,[Item Category Code]=N'${AccessData.IsDBNULL(ItemCategoryCode, '')}'                
            // ,[Login ID]=N'${AccessData.IsDBNULL(LoginID, '')}'
            let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
            if (pC.value[0].toString() === "success") {
                //OpenNotic(0,"Success", "Bạn đã tạo mới "+" - "+" thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
                await ReloadDataSelected(dno);
                setTabview("d");
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể tạo mới??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Delete = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let n = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (!itemSelect || rid < 1) {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu xóa???\r\n';
        }
        if (itemSelect.Block > 1) {
            check = 1;
            error += 'Trạng thái dữ liệu đã khóa không thể xóa???\r\n';
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, tb, "[Block]=104,[Status Code]=1,[Last Date Modified]='" + moment(new Date()).format('yyyy-MM-DD HH:mm') + "',[Last User Modified]=N'" + userID + "' ", " [RowID]=" + rid + " AND [No_]=N'" + n + "'");
            //sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql,pwsql,"Suggested Production Plan Line","[Status]=104","[Document No_]=N'"+n+"'");
            let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
            if (pC.value[0].toString() === "success") {
                CloseModal();
                ResetValueColumn();
                OpenNotic(0, "Success", "Bạn đã xóa " + n + " thành công!!!", 's', null);
                await GetListDef(PageF);
                await ReloadDataSelected(n);
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể xóa??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }

    const Submit = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let dno = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (dno === "" || rid < 1) {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để xác nhận!!!\r\n';
        }
        if (itemSelect.Block === 2 || itemSelect.Block === 3) {
            check = 1;
            error += 'Trạng thái dữ liệu đã khóa không thể xác nhận???\r\n';
        }
        if (check === 0) {
            let s = `SELECT TOP 1 [RowID] FROM [Discount Norm] WHERE [Campaign No_] = N'${dno}'
                UNION ALL
               SELECT TOP 1 [RowID] FROM [Sales Line Discount] WHERE [Sales Code] = N'${dno}';`;
            let h = await AccessData.GetDataTable(idsql, pwsql, s);
            if (h) {
                let list = h.value[0];
                if (!list || list.length < 1) {
                    check = 1;
                    error += 'Bạn chưa nhập chi tiết chương trình khuyến mãi!!!\r\n';
                }
            } else {
                check = 1;
                error += 'Bạn chưa nhập chi tiết chương trình khuyến mãi!!!\r\n';
            }
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, tb,
                `[Last Date Modified]='${moment(new Date()).format('yyyy-MM-DD HH:mm')}' 
                ,[Last User Modified]=N'${userID}'
                ,[Block]=${3}`
                , `[RowID]=${rid} AND [No_]=N'${dno}'`);
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Discount Norm",
                `[Block]=${3}`
                , `[Campagin No_]=N'${dno}'`);
            let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã xác nhận " + No + " thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
                await ReloadDataSelected(dno);
                setTabview("d");
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể xác nhận??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const ReOpen = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let dno = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (dno === "" || rid < 1) {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để mở lại!!!\r\n';
        }
        if (itemSelect.Block !== 2 && itemSelect.Block !== 3) {
            check = 1;
            error += 'Trạng thái dữ liệu đã khóa không thể mở lại???\r\n';
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, tb,
                `[Last Date Modified]='${moment(new Date()).format('yyyy-MM-DD HH:mm')}' 
                ,[Last User Modified]=N'${userID}'
                ,[Block]=${1}`
                , `[RowID]=${rid} AND [No_]=N'${dno}'`);
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Discount Norm",
                `[Block]=${1}`
                , `[Campagin No_]=N'${dno}'`);
            let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã mở lại " + No + " thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
                await ReloadDataSelected(dno);
                setTabview("d");
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể mở lại??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }
    const Approve = async () => {
        setLoading(true);
        let check = 0;
        let error = '';
        let dno = AccessData.IsDBNULL(itemSelect.No, "");
        let rid = AccessData.IsDBNULL(itemSelect.RowID, 0);
        if (dno === "" || rid < 1) {
            check = 1;
            error += 'Bạn chưa chọn dữ liệu để duyệt!!!\r\n';
        }
        if (itemSelect.Block !== 3) {
            check = 1;
            error += 'Trạng thái dữ liệu chưa xác nhận không thể duyệt???\r\n';
        }
        if (check > 0) {
            OpenNotic(0, "Lỗi", error, 'e', null);
        } else {
            let sql = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, tb,
                `[Last Date Modified]='${moment(new Date()).format('yyyy-MM-DD HH:mm')}' 
                ,[Last User Modified]=N'${userID}'
                ,[Block]=${2}`
                , `[RowID]=${rid} AND [No_]=N'${dno}'`);
            sql += await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Discount Norm",
                `[Block]=${2}`
                , `[Campagin No_]=N'${dno}'`);
            let pC = await AccessData.SetDatabase(idsql, pwsql, sql);
            if (pC.value[0].toString() === "success") {
                OpenNotic(0, "Success", "Bạn đã duyệt " + No + " thành công!!!\r\n", 's', null);
                await GetListDef(PageF);
                CloseModal();
                ResetValueColumn();
                await ReloadDataSelected(dno);
                setTabview("d");
            } else {
                console.log(pC.value[0].toString());
                OpenNotic(0, "Error", "Lỗi không thể duyệt??? " + pC.value[0].toString(), 'e', null);
            }
        }
        setLoading(false);
    }


    const ReloadDataSelected = async (docno) => {
        setLoading(true);
        setItemSelect([]);
        let strSQL = " ";
        strSQL = `
            SELECT a.RowID, a.[No_] No, a.Description, a.[Sales Type] SalesType, c.Description SalesTypeDesc, a.Channel, d.Description ChannelDesc, a.[Club No_] ClubNo, e.Description ClubNoDesc, a.Type, f.Description TypeDesc, a.[Campaign Type] CampaignType, g.Description CampaignTypeDesc, a.[Starting Date] StartingDate, a.[Ending Date] EndingDate, a.isContract, a.[Customer Template Code] CustomerTemplateCode, a.Area, a.[Status Code] StatusCode, b.Description StatusCodeDesc, a.[Item Category Code] ItemCategoryCode, a.[Source Code] SourceCode, a.[Responsibility Center] ResponsibilityCenter, a.[Last Date Modified] LastDateModified, a.Block, h.Description BlockDesc
            FROM [${tb}] a
            LEFT JOIN [DataIntLookup] b ON a.[Status Code] = b.[Code] and b.[Type] =52 AND b.[YourReference] = 'campaignStatus'
            LEFT JOIN [DataIntLookup] c ON a.[Sales Type] = c.[Code] and c.[Type] =53 AND c.[YourReference] = 'salesType'
            LEFT JOIN [DataIntLookup] d ON a.Channel = d.[Code] and d.[Type] =54 AND d.[YourReference] = 'Channel'
            LEFT JOIN [DataIntLookup] e ON a.[Club No_] = e.[Code] and e.[Type] =55 AND e.[YourReference] = 'clubNo'
            LEFT JOIN [DataIntLookup] f ON a.Type = f.[Code] and f.[Type] =56 AND f.[YourReference] = 'promotionType'
            LEFT JOIN [DataIntLookup] g ON a.[Campaign Type] = g.[Code] and g.[Type] =57 AND g.[YourReference] = 'campaignType'
            LEFT JOIN [DataIntLookup] h ON a.Block = h.[Code] and h.[Type] =58 AND h.[YourReference] = 'campaignBlock'
            WHERE a.[No_]= N'${docno}' 
            `;
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let item = list[0];
                setRowID(AccessData.IsDBNULL(item.RowID, 0));
                setNo(AccessData.IsDBNULL(item.No, ''));
                setDescription(AccessData.IsDBNULL(item.Description, ''));
                setStartingDate(moment(item.StartingDate).format('yyyy-MM-DD'));
                setEndingDate(moment(item.EndingDate).format('yyyy-MM-DD'));
                setSourceCode(AccessData.IsDBNULL(item.SourceCode, ''));
                setResponsibilityCenter(AccessData.IsDBNULL(item.ResponsibilityCenter, ''));
                setClubNo(AccessData.IsDBNULL(item.ClubNo, ''));
                setSalesType(AccessData.IsDBNULL(item.SalesType, 0));
                setCheckVAT(AccessData.IsDBNULL(item.CheckVAT, 0));
                //setLoginID(AccessData.IsDBNULL(item.LoginID, ''));
                //setLastUserModified(AccessData.IsDBNULL(item.LastUserModified, ''));
                //setChannel(AccessData.IsDBNULL(item.Channel, ''));    
                setType(AccessData.IsDBNULL(item.Type, 0));


                // setLastDateModified(moment(item.LastDateModified).format('yyyy-MM-DD HH:mm'));
                // setStatus(AccessData.IsDBNULL(item.Status, 0));
                // setBlock(AccessData.IsDBNULL(item.Block, 0));
                // setSalespersonCode(AccessData.IsDBNULL(item.SalespersonCode, ''));
                // setStatusCode(AccessData.IsDBNULL(item.StatusCode, 0));
                // setNoSeries(AccessData.IsDBNULL(item.NoSeries, ''));
                // setCampaignStatus(AccessData.IsDBNULL(item.CampaignStatus, ''));
                // setisContract(AccessData.IsDBNULL(item.isContract, 0));                   
                // setExternalDocumentNo(AccessData.IsDBNULL(item.ExternalDocumentNo, ''));
                // setArea(AccessData.IsDBNULL(item.Area, ''));                   
                // setCustomerTemplateCode(AccessData.IsDBNULL(item.CustomerTemplateCode, ''));
                // setNo2(AccessData.IsDBNULL(item.No2, ''));
                // setCustomerNo(AccessData.IsDBNULL(item.CustomerNo, ''));
                // setCampaignType(AccessData.IsDBNULL(item.CampaignType, 0));
                // setItemUnitCode(AccessData.IsDBNULL(item.ItemUnitCode, ''));
                // setCampaignPerUnit(AccessData.IsDBNULL(item.CampaignPerUnit, 0));
                // setCustomerDiscountGroup(AccessData.IsDBNULL(item.CustomerDiscountGroup, ''));
                // setDiscountAmount(AccessData.IsDBNULL(item.DiscountAmount, 0));
                // setGifCode(AccessData.IsDBNULL(item.GifCode, ''));              
                // setWorkTypeCode(AccessData.IsDBNULL(item.WorkTypeCode, ''));
                // setItemCategoryCode(AccessData.IsDBNULL(item.ItemCategoryCode, ''));
                setItemSelect(item);
            }
        }
        setLoading(false);
    }
    const OpenModalAdd = async () => {
        OpenModal(1, "Thêm mới " + scrname.toLowerCase(), "", '', null);
    }
    const OpenModalEdit = async () => {
        OpenModal(2, "Chỉnh sửa " + scrname.toLowerCase() + " [#" + AccessData.IsDBNULL(itemSelect.No, '') + "]", "", '', itemSelect);
    }
    const OpenModalDelete = async () => {
        OpenModal(104, "Warning", "Bạn chắc chắn muốn xóa dữ liệu ???\r\n " + AccessData.IsDBNULL(itemSelect.No, '') + " " + AccessData.IsDBNULL(itemSelect.Description, ''), 'w', null);
    }

    const [ListType, setListType] = useState([]);
    const [ListSaleType, setListSaleType] = useState([]);
    const [ListCampaignType, setListCampaignType] = useState([]);
    const [ListClubNo, setListClubNo] = useState([]);
    const GetListDataInt = async () => {
        let strSQL = `
        SELECT [RowID],[Code],[Description],[Type],[YourReference],[Description2] 
        FROM (
            SELECT [RowID],[Code],[Description],[Type],[YourReference],[Description2] FROM [DataIntLookup]
            WHERE [YourReference] = N'salesType' AND [Type]= 53
            UNION ALL 
            SELECT [RowID],[Code],[Description],[Type],[YourReference],[Description2] FROM [DataIntLookup]
            WHERE [YourReference] = N'clubNo' AND [Type]= 55
            UNION ALL 
            SELECT [RowID],[Code],[Description],[Type],[YourReference],[Description2] FROM [DataIntLookup]
            WHERE [YourReference] = N'promotionType' AND [Type]= 56
            UNION ALL 
            SELECT [RowID],[Code],[Description],[Type],[YourReference],[Description2] FROM [DataIntLookup]
            WHERE [YourReference] = N'campaignType' AND [Type]= 57 
        ) T 
        ORDER BY [YourReference],[Type],[RowID],[Code]`;

        let h = null;
        h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let newdt = list.filter((item) => {
                    return parseInt(item.Type) === 53;
                }).map((item) => ({
                    label: item.Description,
                    value: parseInt(item.Code),
                    item: item
                }));
                setListSaleType(newdt);
                newdt = ([]);
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 55;
                }).map((item) => ({
                    label: item.Description,
                    value: item.Code,
                    item: item
                }));
                setListClubNo(newdt);
                newdt = ([]);
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 56;
                }).map((item) => ({
                    label: item.Description,
                    value: parseInt(item.Code),
                    item: item
                }));
                setListType(newdt);
                newdt = ([]);
                newdt = list.filter((item) => {
                    return parseInt(item.Type) === 57;
                }).map((item) => ({
                    label: item.Description,
                    value: parseInt(item.Code),
                    item: item
                }));
                setListCampaignType(newdt);
            }
        }
    }


    const [ListSourceCode, setListSourceCode] = useState([]);
    const [ListRespon, setListRespon] = useState([]);
    const [ListResponF, setListResponF] = useState([]);
    const tb = "Campaign";
    const [colI, setColI] = useState([]);
    const RollBackMainPage = async () => {
        setTabview("g");
        ResetValueColumn();
    }


    useEffect(() => {
        (async () => {
            await GetListDef(1);
            await GetListDataInt();
            let strI = "[No_],[Description],[Starting Date],[Ending Date],[Source Code],[Responsibility Center],[Club No_],[Sales Type],[Campaign Type],[Check VAT],[Login ID],[Last User Modified]";
            let I = await AccessData.GetListColumnTableDatabase(idsql, pwsql, tb, strI);
            setColI(I);
            let t = AccessData.CheckRolesUser(UserRoles, codemenu);
            setMenuRoles(t[0]);

            let OSc = "";
            if (props.data.tb[0].SourceCode.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].SourceCode.toString(), 0); }
            let h = await AccessData.GetListSourceCode(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListSourceCode(l);
            }

            OSc = "";
            if (props.data.tb[0].ResponsibilityCenter.toString().length > 0) { OSc = AccessData.CheckRangeLike(" AND ", "e.Code", props.data.tb[0].ResponsibilityCenter.toString(), 0); }
            h = await AccessData.GetListResponsibilityCenter(idsql, pwsql, OSc);
            if (h) {
                let l = h.value[0];
                setListRespon(l);
            }

        })();

        // window.addEventListener('keydown', e => {
        //     // if (e.key === 'Escape') {
        //     //     setItemSelect([]);
        //     // }
        // });
    }, []);


    return (
        <div className="flex flex-wrap h-full w-full bg-transparent bg-cover py-1 px-1">
            <div className="w-full h-7 flex cursor-pointer hover:underline hover:underline-offset-1">
                {/* <Icons.BsArrowLeft className="self-center mr-2" size={16} onClick={() => { props.handler('', -1) }} />
                <p className="self-center font-medium">{scrname}</p> */}
                <div className="w-full h-7 flex">
                    <HeaderPage type={0} scrname={scrname} handler={props.handler} />
                </div>
            </div>
            {Tabview === "g" &&
                (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <Tab>
                    <TabHeader>
                        <div
                            className="divbutonH bg-[#0F3ED5]"
                            title="Reload dữ liệu"
                            onClick={debounce(() => {
                                GetListDef(1);
                            }, 500)}
                        >
                            <BsArrowClockwise size={18} color="#fff" />
                        </div>
                        {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) ? (
                            <Button type={4} {...props} item={null} hide={false} HandleButtonClick={OpenModalAdd} params={{}} />
                        ) : (null)}
                        {parseInt(itemSelect.RowID) > 0 &&
                            (parseInt(MenuRoles.All) === 1 ||
                                parseInt(MenuRoles.Read) === 1) ? (
                            <div
                                className="divbutonH bg-[#0F3ED5]"
                                title="Xem thông tin chương trình khuyến mãi"
                                onClick={() => {
                                    OpenDetail();
                                }}
                            >
                                <BsInfo size={20} color="#fff" />
                            </div>
                        ) : null}
                        <div className="flex ml-auto">
                            <InputSearchList type={0} listDef={listDef} setListDefFilter={setListDefFilter} PageF={PageF}
                                setListRecord={setListRecord} setFrRecord={setFrRecord} PageRecord={PageRecord} setToRecord={setToRecord} setLoading={setLoading} />
                            {/* <TextSearch1 value={textSearch} onChange={searchListDef} /> */}
                            <Filter
                                handleFilter={async () => {
                                    try {
                                        await GetListDef(1);
                                        ResetValueColumn();
                                        return { status: "success" };
                                    } catch (err) {
                                        console.log(err);
                                    }
                                }}
                            >
                                <InputContainer type="filter">
                                    <div className="md:w-1/3">
                                        <Label name="Trạng thái:" />
                                    </div>
                                    <div className="md:w-2/3">
                                        <div className="relative mt-auto">
                                            <SelectList
                                                defaultValue={FFStatusCode}
                                                onChange={setFFStatusCode}
                                                loading={setLoading}
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                strSQL={strSQLFFStatusCode}
                                            />
                                        </div>
                                    </div>
                                </InputContainer>
                            </Filter>
                        </div>
                    </TabHeader>
                    <TabBody>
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
                                Title: columnNames,
                                Column: ['No', 'Description', 'SalesTypeDesc', 'ClubNoDesc', 'TypeDesc', 'CampaignTypeDesc', 'CheckVAT', 'StartingDate', 'EndingDate', 'SourceCode', 'ResponsibilityCenter', 'StatusCodeDesc', 'LastUserModified', 'LastDateModified', 'BlockDesc'],
                                ColumnType: ['', '', '', '', '', '', 'checkbox|1', 'd', 'd', '', '', '', '', 'd', ''],
                                ColumnClass: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnFormat: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ReturnSumColumn: ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
                                ColumnLookup: [],
                                ListLookup: []
                            }}
                            ArrayStyleRow={{
                                Column: ['Block','Block', 'Block', 'Block', 'Block'],
                                Logic: ['=','=', '=', '=', '='],
                                ValueLogic: [3,2, 100, 404, 104],
                                Style: ['trSt2','trSt3', 'trSt100', 'trDeleted', 'trDeleted']
                            }}
                        />


                    </TabBody>
                    <TabFooter>
                        <div className='flex ml-auto'>
                            <Pagination type={0} HandlerPagination={HandlerPagination} listpage={{ Listtype: 0, List: listDef, ListRecord: ListRecord, frRecord: frRecord, toRecord: toRecord, PageF: PageF }} params={{ bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "" }} />
                        </div>
                    </TabFooter>
                </Tab>
            ) : null}
            {Tabview === "d" &&
                (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Read) === 1) ? (
                <Tab>
                    <div className='flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1'>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabHeader2>
                                <div className='flex flex-wrap w-3/12'>
                                    <Button type={9} {...props} item={null} hide={false} HandleButtonClick={RollBackMainPage} params={{}} />
                                    <div className="flex w-5 max-[599px]:w-0"></div>
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Block) < 2 ? (
                                        <Button type={0} {...props} item={null} hide={false} title={"Chỉnh sửa dữ liệu"} HandleButtonClick={OpenModalEdit} params={{ bgstyle1: "bg-orange-300 hover:bg-orange-400", wh: "" }}
                                            icon={<RiEdit2Line size={18} color='#fff' />} />
                                    ) : (null)}
                                    {(parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Add) === 1) && itemSelect && parseInt(itemSelect.RowID) > 0 && parseInt(itemSelect.Block) < 2 ? (
                                        <Button type={0} {...props} item={null} hide={false} title={"Xóa dữ liệu"} HandleButtonClick={OpenModalDelete} params={{ bgstyle1: "bg-red-600 hover:bg-red-700", wh: "" }}
                                            icon={<IoIosTrash size={18} color='#fff' />} />
                                    ) : (null)}
                                </div>
                                <div className="flex flex-wrap w-9/12 px-1 justify-end items-center">
                                    {itemSelect && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(itemSelect.Block) < 2) ? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Xác nhận"} HandleButtonClick={Submit} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                    ) : (<></>)}
                                    {itemSelect && parseInt(itemSelect.RowID) > 0 && (parseInt(itemSelect.Block) === 2 || parseInt(itemSelect.Block) === 3) && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) ? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Mở lại"} HandleButtonClick={ReOpen} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                    ) : (<></>)}
                                    {itemSelect && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(itemSelect.Block) === 3) ? (
                                        <Button type={1} {...props} item={null} hide={false} title={"Duyệt"} HandleButtonClick={Approve} params={{ bgstyle1: "hover:bg-gray-200", titlestyle: "text-blue-800 font-medium" }} />
                                    ) : (<></>)}

                                    {/* {itemSelect && (parseInt(MenuRoles.All) === 1 || parseInt(MenuRoles.Edit) === 1) && (parseInt(itemSelect.Status) === 2) ? (
                                            <Button type={1} {...props} item={null} hide={false} title={"Ghi sổ"} HandleButtonClick={GenJournalPosting} params={{ bgstyle1: "hover:bg-emerald-200", titlestyle: "text-emerald-700 font-medium" }} />
                                        ) : (<></>)} */}
                                </div>
                            </TabHeader2>

                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"#" + itemSelect.No + " " + itemSelect.Description} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <TabDetail>
                                            {/* <InputContainer type='detail1'>
                                                    <div className='divtitle3'>
                                                        <Label name='Mã' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className=' text-[#fc0b03]' name={itemSelect.No} />
                                                    </div>
                                                </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Tên CTKM' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <TextArea name={itemSelect.Description} value={itemSelect.Description} readOnly />
                                                </div>
                                            </InputContainer> */}
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Loại hình bán' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.SalesTypeDesc} />
                                                </div>
                                            </InputContainer>
                                            {/* <InputContainer type='detail1'>
                                                    <div className='divtitle3'>
                                                        <Label name='Kênh bán' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className='' name={itemSelect.ChannelDesc} />
                                                    </div>
                                                </InputContainer> */}
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Hình thức KM' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.ClubNoDesc} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Loại tính' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.CampaignTypeDesc} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Loại KM' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.TypeDesc} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Tính doanh số sau VAT' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Checkbox className='' value={itemSelect.CheckVAT} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Ngày bắt đầu' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={moment(itemSelect.StartingDate).format('DD/MM/yyyy')} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Ngày kết thúc' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={moment(itemSelect.EndingDate).format('DD/MM/yyyy')} />
                                                </div>
                                            </InputContainer>
                                            {/* <InputContainer type='detail'>
                                                    <div className='divtitle3'>
                                                        <Label name='Kèm Hợp Đồng' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className='' name={itemSelect.isContract === 0 ? 'Không' : 'Có'} />
                                                    </div>
                                                </InputContainer>
                                                <InputContainer type='detail'>
                                                    <div className='divtitle3'>
                                                        <Label name='Mẫu KH' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className='' name={itemSelect.CustomerTemplateCode} />
                                                    </div>
                                                </InputContainer>
                                                <InputContainer type='detail'>
                                                    <div className='divtitle3'>
                                                        <Label name='Vùng' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className='' name={itemSelect.Area} />
                                                    </div>
                                                </InputContainer> */}
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Trạng thái' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.StatusCodeDesc} />
                                                </div>
                                            </InputContainer>
                                            {/* <InputContainer type='detail'>
                                                    <div className='divtitle3'>
                                                        <Label name='Phân Loại Hàng Hóa' />
                                                    </div>
                                                    <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                        <Label className='' name={itemSelect.ItemCategoryCode} />
                                                    </div>
                                                </InputContainer> */}
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Chi nhánh' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.SourceCode} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='TTPP' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.ResponsibilityCenter} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='User cập nhật' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={itemSelect.LastUserModified} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Ngày cập nhật' />
                                                </div>
                                                <div className='divinputstyle3  border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className='' name={moment(itemSelect.LastDateModified).format('DD/MM/yyyy')} />
                                                </div>
                                            </InputContainer>
                                            <InputContainer type='detail1'>
                                                <div className='divtitle3'>
                                                    <Label name='Trạng Thái' />
                                                </div>
                                                <div className='w-2/3 px-0 max-[450px]:w-full border-[#d6d6d6] border-b-[1px] bg-white'>
                                                    <Label className={`${itemSelect.Block === 2 ? "BoxSt3" : (itemSelect.Block === 3 ? "BoxSt2" : (itemSelect.Block === 104 ? "trDeleted" : ""))}`} name={itemSelect.BlockDesc} />
                                                </div>
                                            </InputContainer>
                                        </TabDetail>
                                    </div>
                                }
                            />
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"Chiết khấu bậc thang"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <TabSection2>
                                            <CampaignDiscountNorm idsql={idsql}
                                                pwsql={pwsql}
                                                userID={userID}
                                                PageRecord={PageRecord}
                                                MenuRoles={MenuRoles}
                                                setLoading={setLoading}
                                                parentRow={itemSelect}
                                                docNo={itemSelect.No}
                                                block={itemSelect.Block}
                                            />
                                        </TabSection2>
                                    </div>
                                }
                            />
                        </div>
                        <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"Danh sách hàng bán khuyến mãi"} params={{ opentab: true, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <TabSection2>
                                            <TRDSalesLineDiscount idsql={idsql}
                                                pwsql={pwsql}
                                                PageRecord={PageRecord}
                                                MenuRoles={MenuRoles}
                                                setLoading={setLoading}
                                                docNo={itemSelect.No}
                                                parentRow={itemSelect}
                                                //setSLDGifCode={setSLDGifCode}
                                                block={itemSelect.Block}
                                            />
                                        </TabSection2>
                                    </div>
                                }
                            />
                        </div>
                        {/* <div className="flex flex-wrap w-full items-center mb-1">
                            <TabContent type={0} title={"Danh sách nhóm hàng hóa"} params={{ opentab: false, bgstyle1: "", bgstyle2: "", bgstyle3: "", bgstyle4: "", vttstyleic: "", vttstyle: "", titlestyle: "" }}
                                Content={
                                    <div className="flex flex-wrap items-center w-full p-1 max-md:w-screen max-md:pr-0 max-md:py-2 border border-t-0 border-blue-200">
                                        <TabSection2>
                                            <SalesItemDiscountShop
                                                idsql={idsql}
                                                pwsql={pwsql}
                                                PageRecord={PageRecord}
                                                MenuRoles={MenuRoles}
                                                setLoading={setLoading}
                                                docNo={SLDGifCode}
                                                block={itemSelect.Block}
                                            />
                                        </TabSection2>
                                    </div>
                                }
                            />
                        </div> */}
                    </div>
                </Tab>
            ) : null}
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
            {loading === true ? <Loading /> : null}

        </div>
    );
}
