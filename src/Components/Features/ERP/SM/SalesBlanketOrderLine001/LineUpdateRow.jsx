import { useEffect, useState } from "react";
import { RiEdit2Line } from "react-icons/ri";
import InputContainer from "../../../../Container/InputContainer";
import { Label, Modal, Input } from "../../../../Common";
import { useAppContext } from "../../../../../Context/AppProvider";
import { useLocation } from "react-router-dom";
import AccessData from "../../../../../AccessData/AccessData";
import SelectList from "../../../../Common/SelectList";

import {
    strSQLNo,
    strSQLPurchasingCode,
    strSQLUnitofMeasure,
    strSQLDocumentType,
    strSQLVATBusPostingGroup,
    strSQLVATProdPostingGroup,
    strSQLStatus,
} from "../../../../../SQLQueries/ERP/SM/SalesBlanketOrderLine001Queries";


function LineUpdateRow({ ResetValueColumn, GetListItem, PageF, parentRow, itemSelect }) {

    //const [report, setReport] = useState({});
    const [SalesBlanketOrderLine001, setSalesBlanketOrderLine001] = useState(itemSelect);
    // //console.log("ItemSelect Data:", itemSelect);
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    // const { id: idsql, pw: pwsql, UserID: userID } = location.state.params.tb[0];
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
        setSalesBlanketOrderLine001((pre) => ({
            ...pre,
            [name]: value,
        }));
    };

    const handleSelect = (name, value) => {
        if (name === "Totaling") {
            // setSalesBlanketOrderLine001((pre) => ({
            //   ...pre,
            //   [name]: value.toString().replace(/,/g, "|"),
            // }));
        } else {
            setSalesBlanketOrderLine001((pre) => ({
                ...pre,
                [name]: value,
            }));
        }
    };
    // // //console.log( typeof tbCompany.CountryCode)
    // const handleCheckbox = (name) => {
    //     setSalesBlanketOrderLine001((pre) => ({
    //         ...pre,
    //         [name]: pre[name] === 1 ? 0 : 1,
    //     }));
    // };

    const handleClear = () => {
        setSalesBlanketOrderLine001(itemSelect);
    };

    const handleSubmit = async () => {
        /*
          1. Check validate
          2. Upload file to server (if changed)
          3. Save data
        */
        setLoading(true);

        //validate


        // if (!SalesBlanketOrderLine001.Name?.trim()) {
        //   setNotic({
        //     result: "error",
        //     message: "Tên không được để trống",
        //   });
        //   setLoading(false);
        //   return;
        // }





        if (SalesBlanketOrderLine001.No.length < 1) {
            setNotic({
                result: "error",
                message: "Mã không được bỏ trống!",
            });
            setLoading(false);
            return;
        } else if (SalesBlanketOrderLine001.UnitofMeasure.length < 1) {
            setNotic({
                result: "error",
                message: "ĐVT không được bỏ trống!",
            });
            setLoading(false);
            return;
        }
        else if (SalesBlanketOrderLine001.VATBusPostingGroup.length < 1) {
            setNotic({
                result: "error",
                message: "Nhóm VAT không được bỏ trống!",
            });
            setLoading(false);
            return;
        } else if (SalesBlanketOrderLine001.VATProdPostingGroup.length < 1) {
            setNotic({
                result: "error",
                message: "Loại VAT không được bỏ trống!",
            });
            setLoading(false);
            return;
        }


        else {
            let strSQL = `
            UPDATE [Sales Blanket Order Line] 
            SET 
                [Quantity] = N'${SalesBlanketOrderLine001.Quantity}',
                [Unit Price] = N'${SalesBlanketOrderLine001.UnitPrice}',
                [Unit of Measure] = N'${SalesBlanketOrderLine001.UnitofMeasure}',
                [Purchasing Code] = N'${SalesBlanketOrderLine001.PurchasingCode}',
                [Amount] = N'${SalesBlanketOrderLine001.Amount}',
                [Line Discount %] = N'${SalesBlanketOrderLine001.LineDiscountPer}',
                [Line Discount Amount] = N'${SalesBlanketOrderLine001.LineDiscountAmount}',
                [VAT Bus_ Posting Group] = N'${SalesBlanketOrderLine001.VATBusPostingGroup}',
                [VAT Prod_ Posting Group] = N'${SalesBlanketOrderLine001.VATProdPostingGroup}', 
                [VAT Base Amount] = N'${SalesBlanketOrderLine001.VATBaseAmount}',
                [VAT Amount] = N'${SalesBlanketOrderLine001.VATAmount}',
                [Document Type] = N'${SalesBlanketOrderLine001.DocumentType}',
                [Description 3] = N'${SalesBlanketOrderLine001.Description3}',
                [Amount Including VAT] = N'${SalesBlanketOrderLine001.AmountIncludingVAT}',
                [Qty_ to Invoice] = N'${SalesBlanketOrderLine001.QtytoInvoice}',
                [Quantity Invoiced] = N'${SalesBlanketOrderLine001.QuantityInvoiced}',
                [Status] = ${SalesBlanketOrderLine001.Status}
            WHERE 
                [RowID] = N'${itemSelect.RowID}';
        `;

            //console.log('SalesBlanketOrderLine001 update: ', strSQL);

            const pC = await AccessData.SetDatabase(idsql, pwsql, strSQL);

            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListItem(PageF, parentRow.No);

                setLoading(false);
                setNotic({
                    result: "success",
                    message: `Cập nhật thông tin ${SalesBlanketOrderLine001.No} thành công!!!`,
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

    // function formatDateToISO(date) {
    //     if (!date) return '';
    //     const newDate = new Date(date);
    //     return newDate.toISOString().split('T')[0]; // Chỉ lấy phần ngày (YYYY-MM-DD)
    // }


    // const handleUpFile = (fileObj) => {
    //   setReport((pre) => ({
    //     ...pre,
    //     MainDocument: fileObj.name,
    //   }));
    //   setFileUpload([fileObj]);
    // };

    useEffect(() => {
        setSalesBlanketOrderLine001({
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
                <pre>{JSON.stringify(SalesBlanketOrderLine001, null, 2)}</pre>
            </div> */}

            <Modal.Open
                className="divbutonH bg-orange-300 hover:bg-orange-400"
                title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
                opens="update-report"
            ></Modal.Open>
            <Modal.Body
                name="update-report"
                title="Hồ sơ hậu mãi khách hàng"
                closeBtn
                titleBtn="Cập nhật"
                typeBtn="update"
                handleSubmit={handleSubmit}
                handleClear={handleClear}
            >
                <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Mã:" required />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesBlanketOrderLine001.No}
                                name="No"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesBlanketOrderLine001.No}
                                strSQL={strSQLNo}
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
                                value={SalesBlanketOrderLine001.Quantity}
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
                                value={SalesBlanketOrderLine001.UnitPrice}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="ĐVT:" required />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesBlanketOrderLine001.UnitofMeasure}
                                name="UnitofMeasure"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesBlanketOrderLine001.UnitofMeasure}
                                strSQL={strSQLUnitofMeasure(SalesBlanketOrderLine001.No)}
                                trigger={SalesBlanketOrderLine001.No}
                            />
                        </div>
                    </InputContainer>

                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Tên NCC:" />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesBlanketOrderLine001.PurchasingCode}
                                name="PurchasingCode"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesBlanketOrderLine001.PurchasingCode}
                                strSQL={strSQLPurchasingCode}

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
                                value={SalesBlanketOrderLine001.Amount}
                                type="number"
                                onChange={handleChange}
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="% Chiết khấu:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="LineDiscountPer"
                                name="LineDiscountPer"
                                value={SalesBlanketOrderLine001.LineDiscountPer}
                                type="number"
                                onChange={handleChange}
                            />
                        </div>
                    </InputContainer>

                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Số tiền chiết khấu:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="LineDiscountAmount"
                                name="LineDiscountAmount"
                                value={SalesBlanketOrderLine001.LineDiscountAmount}
                                type="number"
                                onChange={handleChange}
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Nhóm VAT:" required />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesBlanketOrderLine001.VATBusPostingGroup}
                                name="VATBusPostingGroup"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesBlanketOrderLine001.VATBusPostingGroup}
                                strSQL={strSQLVATBusPostingGroup}
                            />
                        </div>
                    </InputContainer>



                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="Loại VAT:" required />
                        </div>
                        <div className="w-3/4 ">
                            <SelectList
                                defaultValue={SalesBlanketOrderLine001.VATProdPostingGroup}
                                name="VATProdPostingGroup"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesBlanketOrderLine001.VATProdPostingGroup}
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
                                value={SalesBlanketOrderLine001.VATBaseAmount}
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
                                value={SalesBlanketOrderLine001.VATAmount}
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
                                defaultValue={SalesBlanketOrderLine001.DocumentType}
                                name="DocumentType"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesBlanketOrderLine001.DocumentType}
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
                                value={SalesBlanketOrderLine001.Description3}
                                onChange={handleChange}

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
                                value={SalesBlanketOrderLine001.AmountIncludingVAT}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>

                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="SLG dự chuyển:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="QtytoInvoice"
                                name="QtytoInvoice"
                                value={SalesBlanketOrderLine001.QtytoInvoice}
                                onChange={handleChange}
                                type="number"
                            />
                        </div>
                    </InputContainer>


                    <InputContainer>
                        <div className="w-1/4 max-[599px]:w-full">
                            <Label name="SLG đã chuyển:" />
                        </div>
                        <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                            <Input
                                id="QuantityInvoiced"
                                name="QuantityInvoiced"
                                value={SalesBlanketOrderLine001.QuantityInvoiced}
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
                                defaultValue={SalesBlanketOrderLine001.Status}
                                name="Status"
                                onChange={handleSelect}
                                loading={setLoading}
                                idsql={idsql}
                                pwsql={pwsql}
                                value={SalesBlanketOrderLine001.Status}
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