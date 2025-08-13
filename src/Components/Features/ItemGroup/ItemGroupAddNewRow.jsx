import InputContainer from "../../Container/InputContainer";
import Label from "../../Common/Label";
//import AccessData from '../../AccessData/AccessData';

import { useState } from "react";
import Loading from "../../Common/Loading";
import Modal from "../../Common/Modal";
import Input from "../../Common/Input";

import AccessData from "../../../AccessData/AccessData";
import Notic from "../../Common/Notic";
import { FaPlus } from "react-icons/fa";

function ItemGroupAddNewRow({
    idsql,
    pwsql,
    initItemGroup,
    listDef,
    GetListDef,
    PageF,
}) {
    //const [customer, setCustomer] = useState(initCustomer);
    const [tbItemGroup, setTBItemGroup] = useState(initItemGroup);

    const [isLoading, setIsLoading] = useState(false);
    const [notic, setNotic] = useState(null);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setTBItemGroup((pre) => ({
            ...pre,
            [name]: value,
        }));
    };


    const handleClearItemGroup = () => {
        setTBItemGroup(initItemGroup);
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        let message = '';
        let result = ''
        if (tbItemGroup.Code.length < 1) {
            result = "Error";
            message += "Bạn chưa nhập Mã!!!.\r\n";

        }
        const CodePattern = /^[A-Za-z0-9]+$/;
        if (!CodePattern.test(tbItemGroup.Code)) {
            result = "Error";
            message += "Mã chỉ được nhập các ký tự [A-z 0-9]!!!.\r\n";
        }
        else {
            let CheckResult = listDef.filter((item) => {
                return item.Code === tbItemGroup.Code;
            });
            if (CheckResult.length > 0) {
                result = "Error";
                message += "Mã " + tbItemGroup.Code + " đã tồn tại!!!.\r\n ";
            }
        }

        if (result) {
            setIsLoading(false);
            setNotic({
                result: result,
                message: message
            });
            return
        }
        else {
            // const no = await AccessData.GenerateOrderNo(
            //   idsql,
            //   pwsql,
            //   "Customer",
            //   "AND [Type] = 1"
            // );
            let strcolin = "[Code],[Description]";
            let H = await AccessData.GetListColumnTableDatabase(
                idsql,
                pwsql,
                "Item Group 1",
                strcolin
            );
            if (H) {
                let strSql = H.value[0];
                strSql = strSql.replaceAll('_0Code0_', AccessData.IsDBNULL(tbItemGroup.Code, ''));
                strSql = strSql.replaceAll('_0Description0_', AccessData.IsDBNULL(tbItemGroup.Description, ''));


                let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
                if (pC.value[0].toString() === "success") {
                    //ResetValueColumn();
                    setTBItemGroup(initItemGroup)
                    await GetListDef(PageF);
                    setNotic({
                        result: "success",
                        message: `Bạn đã thêm mới ${tbItemGroup.Code.toString()} thành công!!!`,
                    });
                    setIsLoading(false);
                    return { status: "success" };
                } else {
                    setNotic({
                        result: "success",
                        message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
                    });
                    setIsLoading(false);
                }
            }
        }
    };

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
                    closeBtn
                    titleBtn="Thêm mới"
                    typeBtn="success"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearItemGroup}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Code: " required />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    //type="number"
                                    id="Code"
                                    name="Code"
                                    value={tbItemGroup.Code}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name="Description: " />
                            </div>
                            <div className="w-3/4 max-[599px]:w-full border-[#d6d6d6] border rounded-md">
                                <Input
                                    //type="number"
                                    id="Description"
                                    name="Description"
                                    value={tbItemGroup.Description}
                                    onChange={handleChange}
                                />
                            </div>
                        </InputContainer>
                    </div>
                </Modal.Body>
            </Modal>
            {isLoading && <Loading />}
            {notic?.result ? (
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
            ) : null}
        </>
    );
}

export default ItemGroupAddNewRow;
