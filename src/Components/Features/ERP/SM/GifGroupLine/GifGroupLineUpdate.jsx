import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../../Context/AppProvider";
import { RiEdit2Line } from "react-icons/ri";
import AccessData from "../../../../../AccessData/AccessData";
import { Modal } from "../../../../Common";
import RowInput from "../../../../Views/RowInput/RowInput";

function GifGroupLineUpdate({
    itemSelect,
    docNo,
    listDef,
    GetListDef,
    setItemSelect,
    PageF,
}) {
    const location = useLocation();
    const { setLoading, setNotic } = useAppContext();
    const {
        id: idsql,
        pw: pwsql,
    } = location.state.params.tb[0];
    const [tbGifGroupLine, setTBGifGroupLine] = useState(itemSelect);

    const handleClearGifGroupLine = () => {
        setTBGifGroupLine(itemSelect);
    };
    
    const HandlerRowInputChange = async (value,type,item) => {     
        // if(type===1){
        //     await handleSelect("DiscItemNo",value,item);
        // }else 
        if(type===2){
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
        if (!tbGifGroupLine || tbGifGroupLine.RowID < 0){
            result = "Error";
            message += "Bạn chưa chọn hàng hóa để cập nhật!!!.\r\n";
        }
        else if (tbGifGroupLine.DiscItemNo.length < 1) {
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
                return item.DiscItemNo === tbGifGroupLine.DiscItemNo && item.RowID !== tbGifGroupLine.RowID;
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
            let strSql = `UPDATE [Sales Item Discount] set [Disc_ Unit of Measure]=N'${tbGifGroupLine.DiscUnitofMeasure}',[Discount Quantity]=${tbGifGroupLine.DiscountQuantity}
                WHERE [RowID] = ${tbGifGroupLine.RowID} AND [Disc_ Item No_] = N'${tbGifGroupLine.DiscItemNo}' AND [Document No_]=N'${docNo}';`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                await GetListDef(PageF,docNo);
                setItemSelect([]);
                handleClearGifGroupLine();
                // setNotic({
                //     result: "success",
                //     message: `Bạn đã cập nhật ${tbGifGroupLine.Code.toString()} thành công!!!`,
                // });
                setLoading(false);
                return { status: "success" };
            } else {
                setNotic({
                    result: "Error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0].toString()}`,
                });
                setLoading(false);
            }
        }
    };
    const [tbItem, setTBItem] = useState([]);
    const LoadData = async () => {
        setTBGifGroupLine(itemSelect);
        let p = await AccessData.GetListItem(idsql, pwsql, "AND v.[VAT Bus_ Posting Group]=N'NOIDIA'");
        if (p) {
            setTBItem(p.value[0]);
        }
        await GetListItemUOM(itemSelect.DiscItemNo);
    }

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Cập nhật hàng hóa" />}
                    opens="edit-row"
                />
                <Modal.Body
                    name="edit-row"
                    title={"Cập nhật hàng hóa #" + tbGifGroupLine.DiscItemNo}
                    //closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="update"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearGifGroupLine}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <RowInput valueinput={tbGifGroupLine.DiscItemNo} List={tbItem} type={0} params={{
                            type: 1, kind: 'selectwitem',readOnly:true, mode: '', showSearch: true,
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

export default GifGroupLineUpdate;
