import { useState } from "react";
import { Modal } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import AccessData from "../../../../../AccessData/AccessData";
import { useLocation } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
import RowInput from "../../../../Views/RowInput/RowInput";
function GifGroupLineAddNew({
    listDef,
    GetListDef,
    parentRow,
    PageF,
    docNo
}) {
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
    } = location.state.params.tb[0];
    const initGifGroupLine = {
        DiscountType: 0,
        DiscountQuantity: 0,
        DiscLineDiscount: 0,
        DiscItemNo: '',
        Commission: 0,
        DiscUnitofMeasure: '',
        DiscLocationCode: '',
        DocumentNo: '',

    }
    const [tbGifGroupLine, setTBGifGroupLine] = useState(initGifGroupLine);
    

    const handleClearGifGroupLine = () => {
        setTBGifGroupLine(initGifGroupLine);
    };
    
    const HandlerRowInputChange = async (value,type,item) => {     
        if(type===1){
            await handleSelect("DiscItemNo",value,item);
        }else if(type===2){
            await handleSelect("DiscUnitofMeasure",value,item);
        }
        else if(type===3){
            setTBGifGroupLine((pre) => ({
                ...pre,
                ["DiscountQuantity"]: value,
            }));
        }
    }
    const handleSelect = async (name, value, item) => {
        if (name === "DiscItemNo") {
            if (item) {
                let t = item.item;
                let suom = AccessData.IsDBNULL(t.SalesUnitofMeasure, "");
                await GetListItemUOM(value);
                setTBGifGroupLine((pre) => ({
                    ...pre,
                    [name]: value,
                    ["DiscUnitofMeasure"]: suom,
                }));
            }
        }
        else if (name === "DiscUnitofMeasure") {
            setTBGifGroupLine((pre) => ({
                ...pre,
                [name]: value,
            }));
        }
    };

    const [ListItemUOM, setListItemUOM] = useState([]);
    const GetListItemUOM = async (itemno) => {
        setLoading(true);
        let l =await AccessData.GetListListUnitItem(idsql, pwsql, `AND i.[Item No_]= N'${itemno}'`);
        if (l) {
            setListItemUOM(l.value[0]);
        }
        setLoading(false);
    }



    const handleSubmit = async () => {
        setLoading(true);
        let message = '';
        let result = '';
        if (tbGifGroupLine.DiscItemNo.length < 1) {
            result = "Error";
            message += "Bạn chưa nhập hàng hóa!!!.\r\n";
        }
        
        else if (tbGifGroupLine.DiscUnitofMeasure.length < 1) {
            result = "Error";
            message += "Bạn chưa chọn đơn vị tính hàng hóa!!!.\r\n";
        }
        else if (tbGifGroupLine.DiscountQuantity <= 0) {
            result = "Error";
            message += "Bạn chưa nhập số lượng cho hàng hóa!!!.\r\n";
        }    
        else {
            let CheckResult = listDef.filter((item) => {
                return item.DiscItemNo === tbGifGroupLine.DiscItemNo;
            });
            if (CheckResult.length > 0) {
                result = "Error";
                message += "Mã " + tbGifGroupLine.DiscItemNo + " đã tồn tại!!!.\r\n ";
            }
        }
        if (result) {
            setLoading(false);
            setNotic({
                result: result,
                message: message
            });
            return
        }
        else {
            let strSql = `INSERT INTO [Sales Item Discount]([Discount Type],[Discount Quantity],[Disc_ Line Discount %],[Disc_ Item No_],[Commission %],[Disc_ Unit of Measure],[Disc_ Location Code],[Document No_]) 
            VALUES (${tbGifGroupLine.DiscountType},${tbGifGroupLine.DiscountQuantity},${tbGifGroupLine.DiscLineDiscount},N'${tbGifGroupLine.DiscItemNo}',${tbGifGroupLine.Commission},N'${tbGifGroupLine.DiscUnitofMeasure}',N'${tbGifGroupLine.DiscLocationCode}',N'${docNo}');`
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF,docNo);
                handleClearGifGroupLine();
                setNotic({
                    result: "success",
                    message: `Bạn đã thêm ${tbGifGroupLine.DiscItemNo.toString()} thành công!!!`,
                });
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể thêm hàng hóa??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };


    const [tbItem, setTBItem] = useState([]);
    const LoadData = async () => {
        setTBGifGroupLine((pre) => ({
            ...initGifGroupLine,
            ["DocumentNo"]: docNo,
        }));
        let p = await AccessData.GetListItem(idsql, pwsql, "AND v.[VAT Bus_ Posting Group]=N'NOIDIA'");
        if (p) {
            setTBItem(p.value[0]);
        }
    }




    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm hàng hóa" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Thêm hàng hóa"
                    //closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearGifGroupLine}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <RowInput valueinput={tbGifGroupLine.DiscItemNo} List={tbItem} type={0} params={{
                            type: 1, kind: 'selectwitem', mode: '', showSearch: true,
                            title: 'Mã hàng hóa', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/3 px-1 max-[599px]:w-full content-center',
                            titlestyle: '', bgstyle3: 'w-2/3 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={tbGifGroupLine.DiscUnitofMeasure} List={ListItemUOM} type={0} params={{
                            type: 2, kind: 'selectwitem', mode: '', showSearch: true,
                            title: 'ĐVT', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/3 px-1 max-[599px]:w-full content-center',
                            titlestyle: '', bgstyle3: 'w-2/3 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={tbGifGroupLine.DiscountQuantity} List={null} type={0} params={{
                            type: 3, kind: 'decimal', mode: '', showSearch: true,
                            title: 'Số lượng CK', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/3 px-1 max-[599px]:w-full content-center',
                            titlestyle: '', bgstyle3: 'w-2/3 max-[599px]:w-full', borderfull: 'border rounded-md', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default GifGroupLineAddNew;
