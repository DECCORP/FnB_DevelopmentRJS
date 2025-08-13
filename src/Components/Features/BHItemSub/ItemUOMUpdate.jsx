import InputContainer from "../../Container/InputContainer";
import {RiEdit2Line} from "react-icons/ri";
import Label from "../../Common/Label";
// import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
import moment from "moment";
import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";
import AccessData from "../../../AccessData/AccessData";
import RowInput from "../../Views/RowInput/RowInput";

// import Checkbox from "../../../../Common/Checkbox";  
import {useAppContext}  from "../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
// import { GetMaxLineNo } from "../../../../../SQLQueries/ERP/Common";
// import { Body, Cell, Header, HeaderCell, HeaderRow, Row, Table } from "../../../../Common/Table";

function ItemUOMUpdate({ GetListItem, Page, listDef, parentRow,itemSelect }) {

    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();

    const {
        id: idsql,
        pw: pwsql,
        UserID: userID,
        //Location: locaOrder,

    } = location.state.params.tb[0];

    const [ItemUOM, setItemUOM] = useState(itemSelect);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setItemUOM((pre) => ({
            ...pre,
            [name]: value,
        }));
    };
    const handleSelect = async (name,value,item) => {        
        if (name === "Code") {
            if(item){
                let t= item.item;
                let n = AccessData.IsDBNULL(t.Description, '');
                setItemUOM((prev) => ({
                    ...prev,
                    [name]: value,
                    ["Description"]: n,
                }));
            }
        }
        else {
            setItemUOM((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const handleClear = () => {
        setItemUOM(itemSelect);
    };

    const handleSubmit = async () => {
        setLoading(true);
        if (ItemUOM.Code.length < 1) {
            setNotic({
                result: "error",
                message: "Đơn vị tính không được bỏ trống!\r\n",
            });
            setLoading(false);
            return;
        }else if (ItemUOM.ItemNo.length < 1) {
            setNotic({
                result: "error",
                message: "Mã hàng hóa chưa được chọn!\r\n",
            });
            setLoading(false);
            return;
        } else if (parseFloat(ItemUOM.QtyperUnitofMeasure) <=0) {
            setNotic({
                result: "error",
                message: "Quy đổi đơn vị tính không được nhỏ hơn hoặc bằng 0\r\n",
            });
            setLoading(false);
            return;
        } 
        else {            
            if(listDef && listDef.length >0){
                const newData = listDef.filter((item) => {                    
                    return item.Code === ItemUOM.Code && ItemUOM.ItemNo===item.ItemNo && ItemUOM.RowID!==item.RowID;
                });
                if(newData && newData.length >0){
                    setNotic({
                        result: "error",
                        message: "Đơn vị tính "+newData[0].Code+" đã khai báo không thể thêm tiếp\r\n",
                    });
                    setLoading(false);
                    return;
                }
                const newData2 = listDef.filter((item) => {                    
                    return item.QtyperUnitofMeasure === 1;
                });
                if(!newData2 || newData2.length <1 && ItemUOM.QtyperUnitofMeasure!==1){
                    setNotic({
                        result: "error",
                        message: "Chưa khai báo đơn vị tính cơ bản với quy đổi bằng 1\r\n",
                    });
                    setLoading(false);
                    return;
                }
            }
            let n = moment(new Date()).format("yyyy-MM-DD HH:mm:ss");
            let strSQL = await AccessData.GetListColumnTableDatabaseUpdateStatus(idsql, pwsql, "Item Unit of Measure",
                `[Code]=N'${AccessData.IsDBNULL(ItemUOM.Code, "")}',[Description]=N'${AccessData.IsDBNULL(ItemUOM.Description, "")}',
                    [Qty_ per Unit of Measure]=${AccessData.IsDBNULL(ItemUOM.QtyperUnitofMeasure, 1)},
                    [LoginID]=N'${String(userID).toUpperCase()}',
                    [Last Date Modified]='${n}'`,
                `[RowID] = ${ItemUOM.RowID}`
            );
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
            if (pC.value[0].toString() === "success") {
                //ResetValueColumn();
                await GetListItem(Page, parentRow.No);
                setNotic({
                    result: "success",
                    message: "Cập nhật " + ItemUOM.Description + " thành công\r\n",
                });
                handleClear();
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }            
        }
    };


    const HandlerRowInputChange = async (value,type,item) => {     
        if(type===1){
            await handleSelect("Code",value,item);
            
        }
    }
    const [ListUOM, setListUOM] = useState([]);
    const GetListUOM = async () =>{
        setLoading(true);
        let strSQL = 'SELECT [Code],[Description] FROM [Unit of Measure] ORDER BY [Code]';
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

    const LoadData = async () => {
        await GetListUOM(); 
    }


    useEffect(() => {
        setItemUOM({
            ...itemSelect,
        });
    }, [itemSelect?.RowID]);
    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" />}
                    opens="update-row"
                ></Modal.Open>
                <Modal.Body
                    name="update-row"
                    title="Cập nhật dữ liệu"
                    //closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative max-h-[calc(100vh-120px)] py-3 px-1 w-[500px] max-[599px]:w-full">
                        <RowInput valueinput={ItemUOM.Code} List={ListUOM} type={0} params={{ type: 1, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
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
                                    value={ItemUOM.QtyperUnitofMeasure}
                                    onChange={handleChange}
                                    type="number"
                                    className="font-bold"
                                    toFixed={2}
                                />
                            </div>
                        </InputContainer>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default ItemUOMUpdate;
