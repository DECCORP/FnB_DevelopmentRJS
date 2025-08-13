import InputContainer from "../../Container/InputContainer";
import {FaPlus} from "react-icons/fa6";
import Label from "../../Common/Label";
// import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useState } from "react";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import AccessData from "../../../AccessData/AccessData";
import RowInput from "../../Views/RowInput/RowInput";

// import Checkbox from "../../../../Common/Checkbox";  
import {useAppContext}  from "../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import { strSQLListItemUMCode,ListSalesTypeUP } from "../../../SQLQueries/BHItemQueries";
import { strSQLCustomerPriceGroup } from "../../../SQLQueries/BHCustomerQueries";
import { strSQLSelltoCustomerNo } from "../../../SQLQueries/ERP/SM/SalesOrderHeader001Queries";
// import { GetMaxLineNo } from "../../../../../SQLQueries/ERP/Common";
// import { Body, Cell, Header, HeaderCell, HeaderRow, Row, Table } from "../../../../Common/Table";

function SalesPriceAdd({ GetListItem, Page, listDef, parentRow }) {

    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();

    const {
        id: idsql,
        pw: pwsql,
        UserID: userID,
        //Location: locaOrder,
    } = location.state.params.tb[0];

    const initItemSalesPrice = {
        ItemNo: parentRow.No,
        UnitofMeasureCode: "",
        SalesType: 0,
        SalesCode: "",
        UnitPrice: 0,
        StartingDate: moment(new Date()).format("yyyy-MM-DD"),
        EndingDate: moment(new Date()).format("yyyy-MM-DD"),
        LastDateModified: moment(new Date()).format("yyyy-MM-DD"),
        LoginID: userID,
        QtyperUnitofMeasure:1,
    }

    const [ItemSalesPrice, setItemSalesPrice] = useState(initItemSalesPrice);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setItemSalesPrice((pre) => ({
            ...pre,
            [name]: value,
        }));
    };
    const handleSelect = async (name,value,item) => {        
        if (name === "SalesType") {
            let sc = "";
            setItemSalesPrice((prev) => ({
                ...prev,
                [name]: value,
                ["SalesCode"]: sc,
            }));
        }
        else if (name === "UnitofMeasureCode") {
            if(item){
                let t= item.item;
                let qty = AccessData.IsDBNULL(t.QtyperUnitofMeasure, 1);
                let n = AccessData.IsDBNULL(t.Description, "");
                if(qty<=0){
                    setNotic({
                        result: "error",
                        message: "Chưa khai báo quy đổi đơn vị tính "+n+"\r\n",
                    });
                    setLoading(false);
                    return;
                }
                setItemSalesPrice((prev) => ({
                    ...prev,
                    [name]: value,
                    ["QtyperUnitofMeasure"]: qty,
                }));
            }
        }
        else {
            setItemSalesPrice((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const handleClear = () => {
        setItemSalesPrice(initItemSalesPrice);
    };

    const handleSubmit = async () => {
        setLoading(true);
        if (ItemSalesPrice.ItemNo.length < 1) {
            setNotic({
                result: "error",
                message: "Mã hàng hóa không được bỏ trống!\r\n",
            });
            setLoading(false);
            return;
        }
        else if (ItemSalesPrice.UnitofMeasureCode.length < 1 || ItemSalesPrice.QtyperUnitofMeasure <= 0) {
            setNotic({
                result: "error",
                message: "Đơn vị tính không được bỏ trống hoặc quy đổi đơn vị tính chưa được khai báo!\r\n",
            });
            setLoading(false);
            return;
        } 
        else if (moment(ItemSalesPrice.EndingDate).format("yyyy-MM-DD") < moment(ItemSalesPrice.StartingDate).format("yyyy-MM-DD")) {
            setNotic({
                result: "error",
                message: "Lỗi ngày kết thúc nhỏ hơn ngày bắt đầu\r\n",
            });
            setLoading(false);
            return;
        }
        else {
            let strcolin = "[Item No_],[LoginID],[Last Date Modified],[Sales Type],[Sales Code],[Unit of Measure Code],[Starting Date],[Ending Date],[Unit Price],[Qty_ per Unit of Measure]";
            let strSQL = await AccessData.GetListColumnTableMultiDatabase(
                idsql,
                pwsql,
                ["Sales Price"],
                [strcolin],
                [ItemSalesPrice],
                [[""],]
            );
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
            if (pC.value[0].toString() === "success") {
                //ResetValueColumn();
                await GetListItem(Page, parentRow.No);
                setNotic({
                    result: "success",
                    message: "Thêm mới thành công\r\n",
                });
                handleClear();
                setLoading(false);
                //return { status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
            
        }
    };


    const HandlerRowInputChange = async (value,type,item) => {     
        if(type===1){
            await handleSelect("SalesType",value,null);
        }else if(type===2){
            await handleSelect("SalesCode",value,item);
        }else if(type===3){
            await handleSelect("UnitofMeasureCode",value,item);
        }
    }
    const [ListUOM, setListUOM] = useState([]);
    const GetListUOM = async (Item_No) =>{
        setLoading(true);
        let strSQL = strSQLListItemUMCode(Item_No);
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Description, 
                    value: item.Code,
                    item:item
                }));
                setListUOM(newdt2);
            }  
        }
        setLoading(false); 
    }
    const [ListCustomerPriceGroup, setListCustomerPriceGroup] = useState([]);
    const GetListCustomerPriceGroup = async () =>{
        setLoading(true);
        let strSQL = strSQLCustomerPriceGroup;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Description, 
                    value: item.Code
                }));
                setListCustomerPriceGroup(newdt2);
            }  
        }
        setLoading(false); 
    }
    const [ListCustomer, setListCustomer] = useState([]);
    const GetListCustomer = async () =>{
        setLoading(true);
        let strSQL = strSQLSelltoCustomerNo;
        let h = await AccessData.GetDataTable(idsql,pwsql,strSQL);      
        if(h){
            let list = h.value[0]; 
            if(list){
                let newdt2 = list.map((item) => ({
                    label: item.Description, 
                    value: item.Code
                }));
                setListCustomer(newdt2);
            }  
        }
        setLoading(false); 
    }
    const LoadData = async () => {
        await GetListUOM(parentRow.No);
        await GetListCustomerPriceGroup();
        await GetListCustomer();
    }

    // useEffect(() => {
    //     (async () => {
    //         await GetListUOM(parentRow.No); 
    //         await GetListCustomerPriceGroup(); 
    //         await GetListCustomer(); 
    //     })();
    // }, []);
    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Thêm mới dữ liệu"
                    //closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}                    
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative max-h-[calc(100vh-120px)] py-3 px-1 w-[700px] max-[699px]:w-full">
                        <RowInput valueinput={ItemSalesPrice.SalesType} List={ListSalesTypeUP} type={0} params={{ type: 1, kind: 'select', id: 'RowI1', mode: '', showSearch: true,
                                title: 'Loại giá bán', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/3 px-1 max-[599px]:w-full',
                                titlestyle: '', bgstyle3: 'w-2/3 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                                }} HandlerChange={HandlerRowInputChange} />
                        {ItemSalesPrice.SalesType!==0?
                            <RowInput valueinput={ItemSalesPrice.SalesCode} List={ItemSalesPrice.SalesType===1?ListCustomerPriceGroup:ItemSalesPrice.SalesType===2?ListCustomer:null} 
                                type={0} params={{ type: 2, kind: 'select', id: 'RowI3', mode: '', showSearch: true,
                                    title: 'Nhóm giá bán', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/3 px-1 max-[599px]:w-full',
                                    titlestyle: '', bgstyle3: 'w-2/3 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                                    }} HandlerChange={HandlerRowInputChange} />
                        :<></>}
                        <InputContainer>
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Giá bán:" required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="UnitPrice"
                                    name="UnitPrice"
                                    value={ItemSalesPrice.UnitPrice}
                                    onChange={handleChange}
                                    type="number"
                                    className="font-bold text-sm" 
                                    toFixed={2}
                                />
                            </div>
                        </InputContainer>
                        <RowInput valueinput={ItemSalesPrice.UnitofMeasureCode} List={ListUOM} type={0} params={{ type: 3, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
                            title: 'ĐVT', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/3 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-2/3 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                            }} HandlerChange={HandlerRowInputChange} />
                        <InputContainer>
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Số lượng quy đổi:" required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QtyperUnitofMeasure"
                                    name="QtyperUnitofMeasure"
                                    value={ItemSalesPrice.QtyperUnitofMeasure}
                                    onChange={handleChange}
                                    type="number"
                                    className="font-bold"
                                    toFixed={2}
                                    readOnly
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Ngày bắt đầu:" required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="StartingDate"
                                    name="StartingDate"
                                    value={moment(ItemSalesPrice.StartingDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                    type="date" 
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/3 max-[599px]:w-full">
                                <Label name="Ngày kết thúc:" required />
                            </div>
                            <div className="w-2/3 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="EndingDate"
                                    name="EndingDate"
                                    value={moment(ItemSalesPrice.EndingDate).format("yyyy-MM-DD")}
                                    onChange={handleChange}
                                    type="date"
                                />
                            </div>
                        </InputContainer>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default SalesPriceAdd;
