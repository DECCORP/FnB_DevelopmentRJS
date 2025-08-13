import { useEffect, useState } from "react";
import {RiEdit2Line} from "react-icons/ri";
import InputContainer from "../../../../Container/InputContainer";
import { Label, Modal, Input, InputFile } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import AccessData from "../../../../../AccessData/AccessData";
import SelectList from "../../../../Common/SelectList";
import Checkbox from "../../../../Common/Checkbox";

import {
    strSQLItemType,
    strSQLLotNo,
    strSQLCrossReferenceType,
    strSQLNo,
    strSQLUnitofMeasure,
    strSQLItemName,
    strSQLDocumentType,
    strSQLServiceOrderNo,
    strSQLPurchasingCode,
    strSQLVATBusPostingGroup,
    strSQLVATProdPostingGroup,
    strSQLStatus,
    strSQLLocationCode,

} from "../../../../../SQLQueries/ERP/SM/SalesOrderLine002Queries";

function LineUpdateRow({ ResetValueColumn, GetListItem, PageF, parentRow, itemSelect }) {

    //const [report, setReport] = useState({});
    const [SalesOrderLine002, setSalesOrderLine002] = useState(itemSelect);
    // //console.log("ItemSelect Data:", itemSelect);
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    // const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];
    const {
        id: idsql,
        pw: pwsql,
        UserID: userID,
        ResponsibilityCenter: resOrder,
        SourceCode: srcOrder,
        Location: locaOrder,

    } = location.state.params.tb[0];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSalesOrderLine002((pre) => ({
            ...pre,
            [name]: value,
        }));
    };

    const handleSelect = (name, value) => {
        if (name === "Totaling") {
            // setSalesOrderLine002((pre) => ({
            //   ...pre,
            //   [name]: value.toString().replace(/,/g, "|"),
            // }));
        } else {
            setSalesOrderLine002((pre) => ({
                ...pre,
                [name]: value,
            }));
        }
    };
    // //console.log( typeof tbCompany.CountryCode)
    const handleCheckbox = (name) => {
        setSalesOrderLine002((pre) => ({
            ...pre,
            [name]: pre[name] === 1 ? 0 : 1,
        }));
    };

    const handleClear = () => {
        setSalesOrderLine002(itemSelect);
    };

    const handleSubmit = async () => {
        /*
          1. Check validate
          2. Upload file to server (if changed)
          3. Save data
        */
        setLoading(true);

        //validate


        // if (!SalesOrderLine002.Name?.trim()) {
        //   setNotic({
        //     result: "error",
        //     message: "Tên không được để trống",
        //   });
        //   setLoading(false);
        //   return;
        // }





        if (SalesOrderLine002.No.length < 1) {
            setNotic({
                result: "error",
                message: "Mã không được bỏ trống!",
            });
            setLoading(false);
            return;
        } else if (SalesOrderLine002.UnitofMeasure.length < 1) {
            setNotic({
                result: "error",
                message: "ĐVT không được bỏ trống!",
            });
            setLoading(false);
            return;
        }
        else if (SalesOrderLine002.VATBusPostingGroup.length < 1) {
            setNotic({
                result: "error",
                message: "Nhóm VAT không được bỏ trống!",
            });
            setLoading(false);
            return;
        } else if (SalesOrderLine002.VATProdPostingGroup.length < 1) {
            setNotic({
                result: "error",
                message: "Loại VAT không được bỏ trống!",
            });
            setLoading(false);
            return;
        }

        // else if (SalesOrderLine002.CrossReferenceType.length < 1) {
        //     setNotic({
        //         result: "error",
        //         message: "Loại Tham Chiếu không được bỏ trống!",
        //     });
        //     setLoading(false);
        //     return;
        // }


        else {
            let strSQL = `
            UPDATE [Sales Order Line] 
            SET 
                
                [Item Type] = N'${SalesOrderLine002.ItemType}',
                [Unit of Measure] = N'${SalesOrderLine002.UnitofMeasure}',
                [Quantity] = N'${SalesOrderLine002.Quantity}',
                [Item Name] = N'${SalesOrderLine002.ItemName}',
                [Quantity (Base)] = N'${SalesOrderLine002.QuantityBase}',
                [Unit Price] = N'${SalesOrderLine002.UnitPrice}',
                [Amount Including VAT] = N'${SalesOrderLine002.AmountIncludingVAT}',
                [Lot No_] = N'${SalesOrderLine002.LotNo}',
                [Expiration Date] = N'${SalesOrderLine002.ExpirationDate}',
                [Purchasing Code] = N'${SalesOrderLine002.PurchasingCode}',
                [Transaction Type] = N'${SalesOrderLine002.TransactionType}',
                [Amount] = N'${SalesOrderLine002.Amount}',
                [VAT Bus_ Posting Group] = N'${SalesOrderLine002.VATBusPostingGroup}',
                [VAT Prod_ Posting Group] = N'${SalesOrderLine002.VATProdPostingGroup}', 
                [VAT Base Amount] = N'${SalesOrderLine002.VATBaseAmount}',
                [VAT Amount] = N'${SalesOrderLine002.VATAmount}',
                [Cross-Reference Type] = N'${SalesOrderLine002.CrossReferenceType}',
                [Document Type] = N'${SalesOrderLine002.DocumentType}',
                [Description 3] = N'${SalesOrderLine002.Description3}', 
                [Quantity Shipped] = N'${SalesOrderLine002.QuantityShipped}',
                [Qty_ to Invoice] = N'${SalesOrderLine002.QtytoInvoice}',
                [Quantity Invoiced] = N'${SalesOrderLine002.QuantityInvoiced}', 
                [Location Code] = N'${SalesOrderLine002.LocationCode.toString().replace(/,/g, "|")}',
                [Status] = ${SalesOrderLine002.Status}
                
            WHERE 
                [RowID] = N'${itemSelect.RowID}';
        `;


            //console.log('strSQL update row SQH: ', strSQL);
            const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListItem(PageF, parentRow.No);

                setLoading(false);
                setNotic({
                    result: "success",
                    message: `Cập nhật thông tin ${SalesOrderLine002.No} thành công!!!`,
                });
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

    function formatDateToISO(date) {
        if (!date) return '';
        const newDate = new Date(date);
        return newDate.toISOString().split('T')[0]; // Chỉ lấy phần ngày (YYYY-MM-DD)
    }


    // const handleUpFile = (fileObj) => {
    //   setReport((pre) => ({
    //     ...pre,
    //     MainDocument: fileObj.name,
    //   }));
    //   setFileUpload([fileObj]);
    // };

    useEffect(() => {
        setSalesOrderLine002({
            ...itemSelect,
            LocationCode: itemSelect.LocationCode
                ? itemSelect.LocationCode.split("|")
                : [],
        });

        //fetchData();
        //fetchLine();
    }, [itemSelect?.RowID]);

    return (


        <Modal>

            {/* <div>
                <h1>Sales Order Line</h1>
                <pre>{JSON.stringify(SalesOrderLine002, null, 2)}</pre>
            </div> */}


            <Modal.Open
                className="divbutonH bg-orange-300 hover:bg-orange-400"
                title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
                opens="update-report"
            ></Modal.Open>
            <Modal.Body
                name="update-report"
                title="Đơn bán thầu"
                closeBtn
                titleBtn="Cập nhật"
                typeBtn="update"
                handleSubmit={handleSubmit}
                handleClear={handleClear}
            >
                <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Loại hàng hóa:" required />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.ItemType}
                                name="ItemType"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.ItemType}
                                strSQL={strSQLItemType}
                            />
                        </div>
                    </InputContainer>

                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Mã:" required />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.No}
                                name="No"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.No}
                                strSQL={strSQLNo(SalesOrderLine002.JobNo)}
                                trigger={SalesOrderLine002.JobNo}

                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="ĐVT:" required />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.UnitofMeasure}
                                name="UnitofMeasure"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.UnitofMeasure}
                                strSQL={strSQLUnitofMeasure(SalesOrderLine002.No)}
                                trigger={SalesOrderLine002.No}
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số lượng:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="Quantity"
                                name="Quantity"
                                value={SalesOrderLine002.Quantity}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>

                    {/* <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Thông tin hàng hóa:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                defaultValue={SalesOrderLine002.ItemName}
                                id="ItemName"
                                name="ItemName"
                                value={SalesOrderLine002.ItemName}
                                onChange={handleChange}

                            />
                        </div>
                    </InputContainer> */}


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số lượng tồn:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="QuantityBase"
                                name="QuantityBase"
                                value={SalesOrderLine002.QuantityBase}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Giá bán:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="UnitPrice"
                                name="UnitPrice"
                                value={SalesOrderLine002.UnitPrice}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Tổng thanh toán:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="AmountIncludingVAT"
                                name="AmountIncludingVAT"
                                value={SalesOrderLine002.AmountIncludingVAT}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số lô:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.LotNo}
                                name="LotNo"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.LotNo}
                                strSQL={strSQLLotNo(SalesOrderLine002.No)}
                                trigger={SalesOrderLine002.No}
                            />
                        </div>
                    </InputContainer>

                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Hạn dùng:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="ExpirationDate"
                                type="date"
                                name="ExpirationDate"
                                value={formatDateToISO(SalesOrderLine002.ExpirationDate)}
                                onChange={handleChange}
                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Tên NCC:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                //defaultValue={SalesOrderLine002.PurchasingCode}
                                name="PurchasingCode"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.PurchasingCode}
                                strSQL={strSQLPurchasingCode}
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Hóa đơn VAT:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Checkbox
                                value={SalesOrderLine002.TransactionType}
                                onChange={() => handleCheckbox("TransactionType")}
                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số tiền:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="Amount"
                                name="Amount"
                                value={SalesOrderLine002.Amount}
                                type="number"
                                onChange={handleChange}
                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Nhóm VAT:" required/>
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.VATBusPostingGroup}
                                name="VATBusPostingGroup"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.VATBusPostingGroup}
                                strSQL={strSQLVATBusPostingGroup}
                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Loại VAT:" required/>
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.VATProdPostingGroup}
                                name="VATProdPostingGroup"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.VATProdPostingGroup}
                                strSQL={strSQLVATProdPostingGroup}
                            />
                        </div>
                    </InputContainer>

                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số tiền tính VAT:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="VATBaseAmount"
                                name="VATBaseAmount"
                                value={SalesOrderLine002.VATBaseAmount}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số tiền VAT:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="VATAmount"
                                name="VATAmount"
                                value={SalesOrderLine002.VATAmount}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>




                    <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Loại tham chiếu:" />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="CrossReferenceType"
                                    name="CrossReferenceType"
                                    value={SalesOrderLine002.CrossReferenceType}
                                    onChange={handleChange}
                                    type="number"
                                />
                            </div>
                        </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Loại bán:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.DocumentType}
                                name="DocumentType"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.DocumentType}
                                strSQL={strSQLDocumentType}
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Ghi chú:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="Description3"
                                name="Description3"
                                value={SalesOrderLine002.Description3}
                                onChange={handleChange}
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số lượng đã xuất:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="QuantityShipped"
                                name="QuantityShipped"
                                value={SalesOrderLine002.QuantityShipped}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>

                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số lượng dự chuyển:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="QtytoInvoice"
                                name="QtytoInvoice"
                                value={SalesOrderLine002.QtytoInvoice}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số lượng đã chuyển:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="QuantityInvoiced"
                                name="QuantityInvoiced"
                                value={SalesOrderLine002.QuantityInvoiced}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Mã kho:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                //defaultValue={SalesOrderLine002.LocationCode ? SalesOrderLine002.LocationCode: []}
                                name="LocationCode"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.LocationCode ? SalesOrderLine002.LocationCode : []}
                                strSQL={strSQLLocationCode()}
                                mode="multiple"
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Trạng thái:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesOrderLine002.Status}
                                name="Status"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesOrderLine002.Status}
                                strSQL={strSQLStatus}
                            />
                        </div>
                    </InputContainer>

                </div>



            </Modal.Body>
        </Modal>
    );
}

export default LineUpdateRow;