import { useState } from "react";
//import * as IconsRi from "react-icons/ri";
import InputContainer from "../../../../Container/InputContainer";
import { Label, Modal, Input } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import AccessData from "../../../../../AccessData/AccessData";
//import SelectList from "../../../../Common/SelectList";

import {
    strSQLItemNo,
    //strSQLUnitofMeasure,
    // strSQLFromLocationCode,
    // strSQLToLocationCode,
    // strSQLDocumentType,
    // strSQLServiceOrderNo,
    // strSQLStatus,
} from "../../../../../SQLQueries/ERP/SM/TransferPlanningLineQueries";
import RowInput from "../../../../Views/RowInput/RowInput";
import { RiEdit2Line } from "react-icons/ri";


function LineUpdateRow({ ResetValueColumn, GetListItem, PageF, parentRow, itemSelect,listDef }) {
    const [TransferPlanningLine, setTransferPlanningLine] = useState([]);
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
    const handleSelect = async (name, value, item) => {
        if (name === "ItemNo") {
            if (item) {
                let t = item.item;
                setTransferPlanningLine((prev) => ({
                    ...prev,
                    [name]: value,
                    ["ItemName"]: value,
                    ["UnitofMeasureCode"]: AccessData.IsDBNULL(t.SalesUnitofMeasure, ""),
                    ["QtyperUnitofMeasure"]: AccessData.IsDBNULL(t.SalesQtyper, 1),
                    ["VATProdPostingGroup"]: AccessData.IsDBNULL(t.VATProdPostingGroup, ""),
                    ["VATBusPostingGroup"]: AccessData.IsDBNULL(t.VATBusPostingGroup, ""),
                    ["VATPer"]: AccessData.IsDBNULL(t.VATPer, 0),
                    ["UnitPrice"]: parseFloat(AccessData.IsDBNULL(t.UnitCost, 0)) * parseFloat(AccessData.IsDBNULL(t.SalesQtyper, 0)),
                    ["UnitPriceLCY"]: parseFloat(AccessData.IsDBNULL(t.UnitCost, 0)) * parseFloat(AccessData.IsDBNULL(t.SalesQtyper, 0)),
                    ["UnitCost"]: parseFloat(AccessData.IsDBNULL(t.UnitCost, 0)) * parseFloat(AccessData.IsDBNULL(t.SalesQtyper, 0)),
                    ["UnitCostLCY"]: parseFloat(AccessData.IsDBNULL(t.UnitCost, 0)) * parseFloat(AccessData.IsDBNULL(t.SalesQtyper, 0)),
                    ["Quantity"]: 0,
                    ["QtytoShip"]: 0,
                    ["Amount"]: 0,
                    ["AmountLCY"]: 0,
                    ["VATBaseAmount"]: 0,
                    ["VATAmount"]: 0,
                    ["AmountIncludingVAT"]: 0,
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
                let qtyperold = parseFloat(AccessData.IsDBNULL(itemSelect.QtyperUnitofMeasure, 0));
                if(qtyperold<=0){
                    qtyperold =1;
                }
                setTransferPlanningLine((prev) => ({
                    ...prev,
                    [name]: value,
                    ["QtyperUnitofMeasure"]: AccessData.IsDBNULL(t.Qtyper, 1),
                    ["UnitPrice"]: (parseFloat(AccessData.IsDBNULL(TransferPlanningLine.UnitCost, 0)) / qtyperold) * parseFloat(AccessData.IsDBNULL(t.Qtyper, 0)),
                    ["UnitPriceLCY"]: (parseFloat(AccessData.IsDBNULL(TransferPlanningLine.UnitCost, 0)) / qtyperold) * parseFloat(AccessData.IsDBNULL(t.Qtyper, 0)),
                    ["UnitCost"]: (parseFloat(AccessData.IsDBNULL(TransferPlanningLine.UnitCost, 0)) / qtyperold) * parseFloat(AccessData.IsDBNULL(t.Qtyper, 0)),
                    ["UnitCostLCY"]: (parseFloat(AccessData.IsDBNULL(TransferPlanningLine.UnitCost, 0)) / qtyperold) * parseFloat(AccessData.IsDBNULL(t.Qtyper, 0)),
                    ["Quantity"]: 0,
                    ["QtytoShip"]: 0,
                    ["Amount"]: 0,
                    ["AmountLCY"]: 0,
                    ["VATBaseAmount"]: 0,
                    ["VATAmount"]: 0,
                    ["AmountIncludingVAT"]: 0,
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

    const handleClear = () => {
        setTransferPlanningLine(itemSelect);
    };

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
        else if (listDef) {
            for (let i = 0; i < listDef.length; i++) {
                let RowID = parseInt(AccessData.IsDBNULL(listDef[i].RowID, 0));
                let dt = parseInt(AccessData.IsDBNULL(listDef[i].DocumentType, 0));
                let ino = AccessData.IsDBNULL(listDef[i].ItemNo, "");
                if (TransferPlanningLine.ItemNo === ino && TransferPlanningLine.DocumentType === dt && TransferPlanningLine.RowID !== RowID) {
                    result = "error";
                    message = `Lỗi mã hàng ${ino} đã có trong đơn không thể thêm tiếp`;
                }
            }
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
            let strSQL = `
                UPDATE [Transfer Planning Line] 
                SET
                    [Item No_] = N'${TransferPlanningLine.ItemNo}',
                    [Unit of Measure Code] = N'${TransferPlanningLine.UnitofMeasureCode}',
                    [Quantity] = ${TransferPlanningLine.Quantity},
                    [To Location Code] = N'${TransferPlanningLine.ToLocationCode.toString().replace(/,/g, "|")}',
                    [Service Order No_] = N'${TransferPlanningLine.ServiceOrderNo}',
                    [Document Type] = ${TransferPlanningLine.DocumentType},
                    [Qty_ to Ship] = ${TransferPlanningLine.QtytoShip},
                    [Unit Price] = ${TransferPlanningLine.UnitPrice},
                    [Unit Price (LCY)] = ${TransferPlanningLine.UnitPriceLCY},
                    [Unit Cost] = ${TransferPlanningLine.UnitCost},
                    [Unit Cost (LCY)] = ${TransferPlanningLine.UnitCostLCY},
                    [Amount] = ${TransferPlanningLine.Amount},
                    [Amount (LCY)] = ${TransferPlanningLine.AmountLCY},
                    [VAT Base Amount] = ${TransferPlanningLine.VATBaseAmount},
                    [VAT Amount] = N'${TransferPlanningLine.VATAmount}',
                    [Amount Including VAT] = ${TransferPlanningLine.AmountIncludingVAT},
                    [From Location Code] = N'${TransferPlanningLine.FromLocationCode.toString().replace(/,/g, "|")}'
                WHERE 
                    [RowID] = N'${itemSelect.RowID}';
            `;
            const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListItem(PageF, parentRow.No);

                setLoading(false);
                // setNotic({
                //     result: "success",
                //     message: `Cập nhật thông tin ${TransferPlanningLine.No} thành công!!!`,
                // });
                return { status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
                });
                setLoading(false);
            }
        }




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
        setTransferPlanningLine(itemSelect);
        await GetListItem2();
        let optwi = " AND i. [Item No_] = N'" + itemSelect.ItemNo + "' ";
        let h = await AccessData.GetListListUnitItem(idsql, pwsql, optwi);
        if (h) {
            setListUnitItem(h.value[0]);
        }
    }




    return (


        <Modal>
            <Modal.Open
                className="divbutonH bg-orange-300 hover:bg-orange-400"
                title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa hàng hóa đơn dự trù hàng" />}
                opens="update-report"
            ></Modal.Open>
            <Modal.Body
                name="update-report"
                title={"Chỉnh sửa hàng hóa đơn dự trù hàng #" + itemSelect.ItemNo}
                //closeBtn
                titleBtn="Cập nhật"
                typeBtn="update"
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
    );
}

export default LineUpdateRow;