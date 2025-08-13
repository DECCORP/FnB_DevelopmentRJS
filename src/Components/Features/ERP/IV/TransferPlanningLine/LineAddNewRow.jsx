import InputContainer from "../../../../Container/InputContainer";
//import * as IconsFa from "react-icons/fa6";
import Label from "../../../../Common/Label";
//import SelectList from "../../../../Common/SelectList";
//import AccessData from '../../AccessData/AccessData';
//import moment from "moment";
import { useState } from "react";
import Modal from "../../../../Common/Modal";
import Input from "../../../../Common/Input";

import {
    // strSQLFromLocationCode,
    // strSQLToLocationCode,
    strSQLItemNo,
    // strSQLUnitofMeasure,
    // strSQLDocumentType,
    // strSQLServiceOrderNo,
    //strSQLStatus,
} from "../../../../../SQLQueries/ERP/SM/TransferPlanningLineQueries";


import AccessData from "../../../../../AccessData/AccessData";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import RowInput from "../../../../Views/RowInput/RowInput";
import { FaPlus } from "react-icons/fa";

function LineAddNewRow({ ResetValueColumn, GetListItem, Page, listDef, parentRow, }) {
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();

    const {
        id: idsql,
        pw: pwsql,
        // UserID: userID,
        // ResponsibilityCenter: resOrder,
        // SourceCode: srcOrder,
        // Location: locaOrder,

    } = location.state.params.tb[0];

    const initTransferPlanningLine = {
        DocumentType: 0,
        DocumentNo: parentRow.No,
        LineNo: 0,
        ItemNo: '',
        UnitofMeasureCode: "", //lk
        QtyperUnitofMeasure:1,
        Quantity: 0,
        ItemName: "",
        ToLocationCode: parentRow.ToLocationCode,
        ServiceOrderNo: '',
        QtytoShip: 0,
        UnitCost:0,
        UnitCostLCY:0,
        Amount:0,
        AmountLCY:0,
        VATBaseAmount:0,
        VATAmount:0,
        AmountIncludingVAT:0,
        UnitPrice:0,
        UnitPriceLCY:0,
        VATPer:0,
        VATBusPostingGroup:"",
        VATProdPostingGroup:"",
        QuantityShipped: 0,
        AppliestoEntry: '',
        Status: 0, //lk
        FromLocationCode: parentRow.FromLocationCode,
    }

    const [TransferPlanningLine, setTransferPlanningLine] = useState(initTransferPlanningLine);
    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "Quantity") {
            let Amount = 0;
            let AmountLCY = 0;
            let VATBaseAmount = 0;
            let VATAmount = 0;
            let UnitCost = parseFloat(AccessData.IsDBNULL(TransferPlanningLine.UnitCost, 0));
            let AmountIncludingVAT = 0;
            Amount = value * UnitCost;
            AmountLCY = value * UnitCost;
            VATBaseAmount = Amount;
            VATAmount = VATBaseAmount * (parseFloat(AccessData.IsDBNULL(TransferPlanningLine.VATPer, 0)) / 100);
            AmountIncludingVAT = VATBaseAmount + VATAmount;            
            setTransferPlanningLine((pre) => ({
                ...pre,
                [name]: value,
                ["QtytoShip"]:value,
                ["Amount"]: Amount,
                ["AmountLCY"]: AmountLCY,
                ["VATBaseAmount"]: VATBaseAmount,
                ["VATAmount"]: VATAmount,
                ["AmountIncludingVAT"]: AmountIncludingVAT,
            }));
        }
        else{            
            setTransferPlanningLine((pre) => ({
                ...pre,
                [name]: value,
            }));
        }

       


    };
    const handleSelect = async (name, value,item) => {
        if (name === "ItemNo") {
            if(item){
                let t=item.item;
                setTransferPlanningLine((prev) => ({
                    ...prev,
                    [name]: value,
                    ["ItemName"]: value,
                    ["UnitofMeasureCode"]: AccessData.IsDBNULL(t.SalesUnitofMeasure,""),
                    ["QtyperUnitofMeasure"]: AccessData.IsDBNULL(t.SalesQtyper,1),
                    ["VATProdPostingGroup"]: AccessData.IsDBNULL(t.VATProdPostingGroup,""),
                    ["VATBusPostingGroup"]: AccessData.IsDBNULL(t.VATBusPostingGroup,""),
                    ["VATPer"]: AccessData.IsDBNULL(t.VATPer,0),
                    ["UnitPrice"]: parseFloat(AccessData.IsDBNULL(t.UnitCost,0))*parseFloat(AccessData.IsDBNULL(t.SalesQtyper,0)),
                    ["UnitPriceLCY"]: parseFloat(AccessData.IsDBNULL(t.UnitCost,0))*parseFloat(AccessData.IsDBNULL(t.SalesQtyper,0)),
                    ["UnitCost"]: parseFloat(AccessData.IsDBNULL(t.UnitCost,0))*parseFloat(AccessData.IsDBNULL(t.SalesQtyper,0)),
                    ["UnitCostLCY"]: parseFloat(AccessData.IsDBNULL(t.UnitCost,0))*parseFloat(AccessData.IsDBNULL(t.SalesQtyper,0)),
                    ["Quantity"]:0,
                    ["QtytoShip"]:0,
                    ["Amount"]:0,
                    ["AmountLCY"]:0,
                    ["VATBaseAmount"]:0,
                    ["VATAmount"]:0,
                    ["AmountIncludingVAT"]:0,
                }));
                let optwi = " AND i. [Item No_] = N'" + value + "' ";
                let h = await AccessData.GetListListUnitItem(idsql, pwsql, optwi);
                if (h) {
                    setListUnitItem(h.value[0]);
                }
            }

        } 
        else if (name === "UnitofMeasureCode") {
            if (item) {
                let t = item.item;
                let qtyperold = parseFloat(AccessData.IsDBNULL(TransferPlanningLine.QtyperUnitofMeasure,0));
                setTransferPlanningLine((prev) => ({
                    ...prev,
                    [name]: value,
                    ["QtyperUnitofMeasure"]: AccessData.IsDBNULL(t.Qtyper,1),
                    ["UnitPrice"]: (parseFloat(AccessData.IsDBNULL(TransferPlanningLine.UnitCost,0))/qtyperold)*parseFloat(AccessData.IsDBNULL(t.Qtyper,0)),
                    ["UnitPriceLCY"]: (parseFloat(AccessData.IsDBNULL(TransferPlanningLine.UnitCost,0))/qtyperold)*parseFloat(AccessData.IsDBNULL(t.Qtyper,0)),
                    ["UnitCost"]: (parseFloat(AccessData.IsDBNULL(TransferPlanningLine.UnitCost,0))/qtyperold)*parseFloat(AccessData.IsDBNULL(t.Qtyper,0)),
                    ["UnitCostLCY"]: (parseFloat(AccessData.IsDBNULL(TransferPlanningLine.UnitCost,0))/qtyperold)*parseFloat(AccessData.IsDBNULL(t.Qtyper,0)),
                    ["Quantity"]:0,
                    ["QtytoShip"]:0,
                    ["Amount"]:0,
                    ["AmountLCY"]:0,
                    ["VATBaseAmount"]:0,
                    ["VATAmount"]:0,
                    ["AmountIncludingVAT"]:0,
                }));
            }
        }
        else {
            setTransferPlanningLine((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const HandlerRowInputChange = async (value, type, item) => {
        if (type === 1) {
            await handleSelect("ItemNo", value, item);
        }
        else if (type === 2) {
            await handleSelect("UnitofMeasureCode", value, item);
        }
    }
    const handleClear = async () => {
        setTransferPlanningLine(initTransferPlanningLine);
    };

    const [ListUnitItem, setListUnitItem] = useState([]);
    const [ListItem, setListItem] = useState([]);
    const GetListItem2 = async () => {
        setLoading(true);
        let strSQL = strSQLItemNo(" AND v.[VAT Bus_ Posting Group]=N'NOIDIA'");
        let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
        if (h) {
            let list = h.value[0];
            if (list) {
                let newdt2 = list.map((item) => ({
                    label: item.Code + " " + item.Description,
                    value: item.Code,
                    item: item
                }));
                setListItem(newdt2);
            }
        }
        setLoading(false);
    }
    

    const LoadData = async () => {
        await GetListItem2();
        await handleClear();
    }

    const handleSubmit = async () => {
        setLoading(true);
        let result = "";
        let message = "";
        if (TransferPlanningLine.ItemNo.length < 1) {
            result = "error";
            message = "Hàng hóa không được bỏ trống!";
        } else if (TransferPlanningLine.UnitofMeasureCode.length < 1) {
            result = "error";
            message = "ĐVT không được bỏ trống!";
        }
        else if (TransferPlanningLine.Quantity <= 0) {
            result = "error";
            message = "Số lượng hàng hóa phải lớn hơn 0!";
        }       
        
        if (result !== "") {
            setNotic({
                result: result,
                message: message,
            });
            setLoading(false);
            return;
        }
        else {
            let maxLine = 0;
            if(listDef){
                for(let i=0;i<listDef.length;i++){
                    let ln = parseInt(AccessData.IsDBNULL(listDef[i].LineNo,0));
                    let dt = parseInt(AccessData.IsDBNULL(listDef[i].DocumentType,0));
                    let ino = AccessData.IsDBNULL(listDef[i].ItemNo,"");
                    if (TransferPlanningLine.ItemNo === ino && TransferPlanningLine.DocumentType === dt) {
                        setNotic({
                            result: "error",
                            message: `Lỗi mã hàng ${ino} đã có trong đơn không thể thêm tiếp`,
                        });
                        setLoading(false);
                        return;
                    }
                    if(ln > maxLine){
                        maxLine = ln;
                    }
                }
            }
            let strcolin = "[Document No_],[Document Type],[Line No_],[Item No_],[Unit of Measure Code],[Quantity],[Item Name],[To Location Code],[Service Order No_],[Document Type],[Qty_ to Ship],[Quantity Shipped],[Applies-to Entry],[Status],[From Location Code],[Qty_ per Unit of Measure],[Amount (LCY)],[Amount],[Unit Cost],[Unit Cost (LCY)],[Unit Price],[Unit Price (LCY)],[VAT Base Amount],[VAT Amount],[Amount Including VAT],[VAT %],";
            let strSQL = await AccessData.GetListColumnTableMultiDatabase(
                idsql,
                pwsql,
                ["Transfer Planning Line"],
                [strcolin],
                [TransferPlanningLine],
                [
                    [
                        "[Line No_]", "[From Location Code]", "[To location Code]"
                    ],
                ]
            );

            strSQL = strSQL.replaceAll(
                "0_0[Line No_]0_",
                AccessData.IsDBNULL(
                    maxLine + 1,
                    ""
                )
            );


            strSQL = strSQL.replaceAll(
                "0_0[From Location Code]0_",
                AccessData.IsDBNULL(
                    TransferPlanningLine.FromLocationCode.toString().replace(/,/g, "|"),
                    ""
                )
            )

            strSQL = strSQL.replaceAll(
                "0_0[To Location Code]0_",
                AccessData.IsDBNULL(
                    TransferPlanningLine.ToLocationCode.toString().replace(/,/g, "|"),
                    ""
                )
            )
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListItem(Page, parentRow.No);
                // setNotic({
                //     result: "success",
                //     message: "Thêm mới thành công",
                // });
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


    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] hover:bg-green-600"
                    title={<FaPlus size={18} color="#fff" title="Thêm hàng hóa đơn dự trù hàng" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title={"Thêm hàng hóa đơn dự trù hàng #" + parentRow.No}
                    //closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClear}
                    handleLoad={LoadData}
                    loadData={true}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <RowInput valueinput={TransferPlanningLine.ItemNo} List={ListItem} type={0} params={{
                            type: 1, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
                            title: 'Mã', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <RowInput valueinput={TransferPlanningLine.UnitofMeasureCode} List={ListUnitItem} type={0} params={{
                            type: 2, kind: 'selectwitem', id: 'RowI2', mode: '', showSearch: true,
                            title: 'ĐVT', require: " (*)", bgstyle1: 'flex flex-row flex-wrap mb-4 w-full', bgstyle2: 'w-1/4 px-1 max-[599px]:w-full',
                            titlestyle: '', bgstyle3: 'w-3/4 max-[599px]:w-full', borderfull: '', inputstyle: ''
                        }} HandlerChange={HandlerRowInputChange} />
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lượng:" required/>
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="Quantity"
                                    name="Quantity"
                                    value={TransferPlanningLine.Quantity}
                                    onChange={handleChange}
                                    type="number"
                                    className="font-bold"
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Slg quy đổi:" required/>
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QtyperUnitofMeasure"
                                    name="QtyperUnitofMeasure"
                                    value={TransferPlanningLine.QtyperUnitofMeasure}
                                    onChange={handleChange}
                                    type="number"
                                    readOnly
                                />
                            </div>
                        </InputContainer>



                        {/* <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Đến kho:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={TransferPlanningLine.ToLocationCode}
                                    name="ToLocationCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={TransferPlanningLine.ToLocationCode}
                                    strSQL={strSQLToLocationCode}
                                
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã CTKM:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={TransferPlanningLine.ServiceOrderNo}
                                    name="ServiceOrderNo"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={TransferPlanningLine.ServiceOrderNo}
                                    strSQL={strSQLServiceOrderNo(TransferPlanningLine.ItemNo)}
                                    trigger={TransferPlanningLine.ItemNo}
                                    //disabled
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={TransferPlanningLine.DocumentType}
                                    name="DocumentType"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={TransferPlanningLine.DocumentType}
                                    strSQL={strSQLDocumentType}
                                    disabled
                                />
                            </div>
                        </InputContainer>
                        

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="SL dự tạo ĐH:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QtytoShip"
                                    name="QtytoShip"
                                    value={TransferPlanningLine.QtytoShip}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số lượng đã tạo ĐH:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="QuantityShipped"
                                    name="QuantityShipped"
                                    value={TransferPlanningLine.QuantityShipped}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số ĐH đã tạo:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="AppliestoEntry"
                                    name="AppliestoEntry"
                                    value={TransferPlanningLine.AppliestoEntry}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Trạng thái:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={TransferPlanningLine.Status}
                                    name="Status"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={TransferPlanningLine.Status}
                                    strSQL={strSQLStatus}
                                />
                            </div>
                        </InputContainer>



                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Từ kho:" />
                            </div>
                            <div className="w-3/4 ">
                                <SelectList
                                    defaultValue={TransferPlanningLine.FromLocationCode}
                                    name="FromLocationCode"
                                    onChange={handleSelect}
                                    loading={setLoading}
                                    idsql={idsql}
                                    pwsql={pwsql}
                                    value={TransferPlanningLine.FromLocationCode}
                                    strSQL={strSQLFromLocationCode}
                                />
                            </div>
                        </InputContainer> */}

                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
}

export default LineAddNewRow;
