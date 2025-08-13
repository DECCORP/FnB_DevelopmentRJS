
import * as IconsFa from "react-icons/fa6";
import moment from "moment";
import { useState, useEffect, useRef } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import AccessData from "../../../AccessData/AccessData";
import { Label, Input } from "../../Common";
import Notic from "../../Common/Notic";
import React from "react";
import { useLocation } from "react-router-dom";
import RowInput from "../../Views/RowInput/RowInput";
import InputContainer from "../../Container/InputContainer";
import SelectList from "../../Common/SelectList";
import { strSQLBFVN, strLocationCode, strJobNo, strShipCode, strTransMethodCode, strPayMethodCode, strPayTermCode, strCurrCode, strPurchaserCode, strSourceCode, strReCenter, strReasonCode } from "../../../SQLQueries/PurchaseOrder001Queries"



function PurchaseOrderHeaderPostedAdd({
    idsql,
    pwsql,
    initItem,
    setLoading,
    listDef,
    GetListDef,
    PageF,
    nameOfTable,
    docNo,
    setTabview,
    setItemParent
}) {
    const parentRow = docNo;
    // const { id, pw } = useLocation().state.params.tb[0];
    const [tbItem, setTBItem] = useState(initItem);
    const [isLoading, setIsLoading] = useState(false);
    const [notic, setNotic] = useState(null);
    const [itemSelect, setItemSelect] = useState({});
    const [textSearch, setTextSearch] = useState('');
    const [listItem, setListItem] = useState([]);
    const [listItemFilter, setListItemFilter] = useState([]);
    const location = useLocation();
    const {
        id: id,
        pw: pw,
        UserID: userID,
        ResponsibilityCenter: resOrder,
        SourceCode: srcOrder,
    } = location.state.params.tb[0];

    const ClickRow = (item) => {
        if (itemSelect === item) {
            setItemSelect([]);
        } else {
            //  Khi Set Item vào ItemSelect , không thể in ra đúng giá trị của ItemSelect vì ta vừa set state cho ItemSelect. Ta chỉ cần lấy ItemSelect đó add vào table
            setItemSelect(item);
        }
    };

    const handleSelect = (name, value) => {
        setTBItem((pre) => ({
            ...pre,
            [name]: value,
        }));
    };

    const handleChange = (e, type, item) => {
        if (type === 94) {
            const name = "PostingDescription";
            let a = AccessData.IsDBNULL(e, "");
            setTBItem((pre) => ({
                ...pre,
                [name]: a,
            }));

        }
        else {
            const { name, value } = e.target;
            setTBItem((pre) => ({
                ...pre,
                [name]: value,
            }));
        }
    };

    const handleClearItem = () => {
        setTBItem(initItem);
    };

    const ResetValueColumn = () => {
        setItemSelect([]);
    }

    const handleSubmit = async () => {

        let message = '';
        let result = ''
        // if (tbItem.No === '' || tbItem.No === undefined) {
        //     result = "Error";
        //     message += "Bạn chưa chọn mã đơn hàng mua nội địa!!!.\r\n";

        // }
        if (result) {
            setIsLoading(false);
            setNotic({
                result: result,
                message: message
            });
            return
        }
        else {
            const no = await AccessData.GenerateOrderNo(
                idsql,
                pwsql,
                "PurchaseOrder",
                ''
            );

            let strcolin = `[No_]
            , [Buy-from Vendor No_]
            , [Posting Description]
            , [Posting Date]
            , [Document Date]
            , [External Document No_]
            , [Location Code]
            , [Job No_]
            , [Order Date]
            , [Requested Receipt Date]
            , [Shipment Method Code]
            , [Transport Method]
            , [Payment Method Code]
            , [Payment Terms Code]
            , [Due Date]
            , [Currency Code]
            , [Currency Factor]
            , [Pay-to Vendor No_]
            , [Purchaser Code]
            , [Source Code]
            , [Responsibility Center]
            , [Reason Code]
            , [Login ID]`;
            let H = await AccessData.GetListColumnTableDatabase(
                idsql,
                pwsql,
                nameOfTable,
                strcolin
            );
            if (H) {
                let strSql = H.value[0];

                strSql = strSql.replaceAll('_0No_0_', AccessData.IsDBNULL(no, ''));
                strSql = strSql.replaceAll('_0Buy-from Vendor No_0_', AccessData.IsDBNULL(tbItem.BuyfromVendorNo, ''));
                strSql = strSql.replaceAll('_0Posting Description0_', AccessData.IsDBNULL(tbItem.PostingDescription, ''));
                strSql = strSql.replaceAll('_0Posting Date0_', AccessData.IsDBNULL(tbItem.PostingDate, ''));
                strSql = strSql.replaceAll('_0Document Date0_', AccessData.IsDBNULL(tbItem.DocumentDate, ''));
                strSql = strSql.replaceAll('_0External Document No_0_', AccessData.IsDBNULL(tbItem.ExternalDocumentNo, ''));
                strSql = strSql.replaceAll('_0Location Code0_', AccessData.IsDBNULL(tbItem.LocationCode, ''));
                strSql = strSql.replaceAll('_0Job No_0_', AccessData.IsDBNULL(tbItem.JobNo, ''));
                strSql = strSql.replaceAll('_0Order Date0_', AccessData.IsDBNULL(tbItem.OrderDate, ''));
                strSql = strSql.replaceAll('_0Requested Receipt Date0_', AccessData.IsDBNULL(tbItem.RequestedReceiptDate, ''));
                strSql = strSql.replaceAll('_0Shipment Method Code0_', AccessData.IsDBNULL(tbItem.ShipmentMethodCode, ''));
                strSql = strSql.replaceAll('_0Transport Method0_', AccessData.IsDBNULL(tbItem.TransportMethod, ''));
                strSql = strSql.replaceAll('_0Payment Method Code0_', AccessData.IsDBNULL(tbItem.PaymentMethodCode, ''));
                strSql = strSql.replaceAll('_0Payment Terms Code0_', AccessData.IsDBNULL(tbItem.PaymentTermsCode, ''));
                strSql = strSql.replaceAll('_0Due Date0_', AccessData.IsDBNULL(tbItem.DueDate, ''));
                strSql = strSql.replaceAll('_0Currency Code0_', AccessData.IsDBNULL(tbItem.CurrencyCode, ''));
                strSql = strSql.replaceAll('_0Currency Factor0_', AccessData.IsDBNULL(tbItem.CurrencyFactor, ''));
                strSql = strSql.replaceAll('_0Pay-to Vendor No_0_', AccessData.IsDBNULL(tbItem.BuyfromVendorNo, ''));
                strSql = strSql.replaceAll('_0Purchaser Code0_', AccessData.IsDBNULL(tbItem.PurchaserCode, ''));
                strSql = strSql.replaceAll('_0Source Code0_', AccessData.IsDBNULL(tbItem.SourceCode, ''));
                strSql = strSql.replaceAll('_0Responsibility Center0_', AccessData.IsDBNULL(tbItem.ResponsibilityCenter, ''));
                strSql = strSql.replaceAll('_0Reason Code0_', AccessData.IsDBNULL(tbItem.ReasonCode, ''));
                strSql = strSql.replaceAll('_0Login ID0_', AccessData.IsDBNULL(tbItem.LoginID, ''));


                let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

                ////////////////////Thêm dữ liệu Line //////////////////////////////
                // let strcolLine = "";
                // let H2 = await AccessData.GetListColumnTableDatabase(
                //     idsql,
                //     pwsql,
                //     "",
                //     strcolLine
                // );

                // let strSQLLine = ' ';
                // strSQLLine += " SELECT "
                // strSQLLine += " FROM [Purchase Invoice Line] c"
                // strSQLLine += " WHERE c.[Document No_] = '" + itemSelect.No + "'";

                // let Lines = await AccessData.GetDataTable(id, pw, strSQLLine);
                // let LineTable = Lines.value[0];


                if (pC.value[0].toString() === "success") {
                    ResetValueColumn();
                    setTBItem(initItem)
                    await GetListDef(PageF);
                    setNotic({
                        result: "success",
                        message: `Bạn đã thêm mới ${tbItem.No.toString()} thành công!!!`,
                    });

                    //SAU KHI GÁN DỮ LIỆU VÀO ITEMSELECT TA CHUYỂN SANG TAB DETAIL
                    await ReloadDataSelected(no);
                    setTabview("d");

                    return { status: "success" };
                } else {
                    setNotic({
                        result: "success",
                        message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
                    });

                }
            }
        }

    };
    // useEffect(() => {
    //     GetListDef(1);
    // }, [docNo]);

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-[#02c41c] "
                    title={<FaPlus size={18} color="#fff" title="Thêm mới dữ liệu" />}
                    opens="add-row"
                ></Modal.Open>
                <Modal.Body
                    name="add-row"
                    title="Thêm mới dữ liệu"
                    closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearItem}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mua từ NCC: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="BuyfromVendorNo"
                                    name="BuyfromVendorNo"
                                    value={tbItem.BuyfromVendorNo}
                                    onChange={handleSelect}
                                    strSQL={strSQLBFVN}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <RowInput valueinput={tbItem.PostingDescription} List={null} type={0} params={{
                                readOnly: false, allowClear: true, type: 94, kind: 'textarea', id: 'Posting Description', mode: '',
                                title: 'Diễn giải:', bgstyle1: 'flex flex-row flex-wrap w-1/4 w-full max-[500px]:mb-1', bgstyle2: 'w-1/4 max-[450px]:w-full justify-start items-end flex pl-3 pr-0', titlestyle: 'block text-[13px]', bgstyle3: 'w-3/4 ', borderfull: '', inputstyle: ''
                            }} HandlerChange={handleChange} />
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày ghi sổ: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="PostingDate"
                                    name="PostingDate"
                                    value={tbItem.PostingDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày hóa đơn: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="DocumentDate"
                                    name="DocumentDate"
                                    value={tbItem.DocumentDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Số chứng từ ngoại: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    id="ExternalDocumentNo"
                                    name="ExternalDocumentNo"
                                    value={tbItem.ExternalDocumentNo}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã Kho: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="LocationCode"
                                    name="LocationCode"
                                    value={tbItem.LocationCode}
                                    onChange={handleSelect}
                                    strSQL={strLocationCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã hồ sơ thầu: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="JobNo"
                                    name="JobNo"
                                    value={tbItem.JobNo}
                                    onChange={handleSelect}
                                    strSQL={strJobNo}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày hợp đồng: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="OrderDate"
                                    name="OrderDate"
                                    value={tbItem.OrderDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày YC nhận hàng: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="RequestedReceiptDate"
                                    name="RequestedReceiptDate"
                                    value={tbItem.RequestedReceiptDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Phương thức giao hàng: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="ShipmentMethodCode"
                                    name="ShipmentMethodCode"
                                    value={tbItem.ShipmentMethodCode}
                                    onChange={handleSelect}
                                    strSQL={strShipCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Phương thức vận chuyển: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="TransportMethod"
                                    name="TransportMethod"
                                    value={tbItem.TransportMethod}
                                    onChange={handleSelect}
                                    strSQL={strTransMethodCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Phương thức thanh toán: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="PaymentMethodCode"
                                    name="PaymentMethodCode"
                                    value={tbItem.PaymentMethodCode}
                                    onChange={handleSelect}
                                    strSQL={strPayMethodCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="ĐK Thanh toán: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="PaymentTermsCode"
                                    name="PaymentTermsCode"
                                    value={tbItem.PaymentTermsCode}
                                    onChange={handleSelect}
                                    strSQL={strPayTermCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Ngày tới hạn: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="Date"
                                    id="DueDate"
                                    name="DueDate"
                                    value={tbItem.DueDate}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã tiền tệ: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="CurrencyCode"
                                    name="CurrencyCode"
                                    value={tbItem.CurrencyCode}
                                    onChange={handleSelect}
                                    strSQL={strCurrCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Tỷ giá: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    type="number"
                                    id="CurrencyFactor"
                                    name="CurrencyFactor"
                                    value={tbItem.CurrencyFactor}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã NV mua: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="PurchaserCode"
                                    name="PurchaserCode"
                                    value={tbItem.PurchaserCode}
                                    onChange={handleSelect}
                                    strSQL={strPurchaserCode}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Chi nhánh: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="SourceCode"
                                    name="SourceCode"
                                    value={tbItem.SourceCode}
                                    onChange={handleSelect}
                                    strSQL={strSourceCode(srcOrder)}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="TT phân phối: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="ResponsibilityCenter"
                                    name="ResponsibilityCenter"
                                    value={tbItem.ResponsibilityCenter}
                                    onChange={handleSelect}
                                    strSQL={strReCenter(srcOrder, resOrder)}
                                />
                            </div>
                        </InputContainer>

                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Mã nguyên do: " />
                            </div>
                            <div className="w-3/4 border-[#d6d6d6]">
                                <SelectList
                                    id="ReasonCode"
                                    name="ReasonCode"
                                    value={tbItem.ReasonCode}
                                    onChange={handleSelect}
                                    strSQL={strReasonCode}
                                />
                            </div>
                        </InputContainer>
                    </div>
                </Modal.Body>
            </Modal >


            {isLoading && <Loading />
            }
            {
                notic?.result ? (
                    <>
                        <div className="modal" id="md1">
                            <div className="modaldiv2">
                                <Notic
                                    type={0}
                                    title={notic.result === "success" ? "Thành công" : "Lỗi"}
                                    content={notic.message}
                                    typeW={notic.result === "success" ? "s" : "e"}
                                    clear={() => setNotic(null)}
                                />
                            </div>
                        </div>
                        <div className="opacity-70 fixed inset-0 z-40"></div>
                    </>
                ) : null
            }
        </>
    );
}

export default PurchaseOrderHeaderPostedAdd;
