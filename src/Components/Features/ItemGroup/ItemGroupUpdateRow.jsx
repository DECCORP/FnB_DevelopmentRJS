import { useEffect, useState } from "react";
import Modal from "../../Common/Modal";
import { RiEdit2Line } from "react-icons/ri";
import Input from "../../Common/Input";
import Label from "../../Common/Label";
import InputContainer from "../../Container/InputContainer";
import Loading from "../../Common/Loading";
import AccessData from "../../../AccessData/AccessData";
//import Notic from "../../Common/Notic";

function ItemGroupUpdateRow({
    idsql,
    pwsql,
    initItemGroup,
    listDef,
    GetListDef,
    ResetValueColumn,
    setNotic,
    PageF,
    userID,
}) {
    const [tbItemGroup, setTBItemGroup] = useState(initItemGroup);
    const [isLoading, setIsLoading] = useState(false);
    //const [notic, setNotic] = useState(null);

    useEffect(() => {
        setTBItemGroup(initItemGroup);
    }, [initItemGroup?.RowID]);




    const handleChange = (e) => {
        const { name, value } = e.target;
        setTBItemGroup((pre) => ({
            ...pre,
            [name]: value,
        }));
    };

    const handleClearItems = () => {
        setTBItemGroup(initItemGroup);
    }

    const handleSelect = (Code, Description) => {
        if (Code === "Code") {
            setTBItemGroup((pre) => ({
                ...pre,
                ["Code"]: "",
                [Code]: Description,
            }));
        } else {
            setTBItemGroup((pre) => ({
                ...pre,
                [Description]: Description,
            }));
        }
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        let message = '';
        let result = ''
        // if (AccessData.CheckValidString(tbFinancial.Code) !== true) {
        //   result = "Error";
        //   message += "Mã " + tbFinancial.Code + " không đúng!!!.\r\n";
        // }
        if (tbItemGroup.Code.length < 1) {
            result = "Error";
            message += "Bạn chưa nhập mã!!!.\r\n";

        }
        if (result !== "") {
            setIsLoading(false);
            setNotic({
                result: result,
                message: message
            });
            return
        } else {
            let strSql = `UPDATE [Item Group 1] set 
                    [Code] = N'${AccessData.IsDBNULL(tbItemGroup.Code, "")}'
                    ,[Description] = N'${AccessData.IsDBNULL(tbItemGroup.Description, "")}'
                    WHERE [RowID] = ${tbItemGroup.RowID};`;
            let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
            if (pC.value[0].toString() === "success") {
                ResetValueColumn();
                await GetListDef(PageF);
                setIsLoading(false);
                setNotic({
                    result: "success",
                    message: `Bạn đã cập nhật ${tbItemGroup.Code} thành công!!!`,
                });
                return { status: "success" };
            } else {
                setNotic({
                    result: "error",
                    message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
                });
                setIsLoading(false);
            }
        }
    };

    return (
        <>
            <Modal>
                <Modal.Open
                    className="divbutonH bg-orange-300 hover:bg-orange-400"
                    title={<RiEdit2Line size={18} color="#fff" title="Chỉnh sửa" />}
                    opens="edit-row"
                //   handleData={() => {
                //     setCustomer(itemSelect);
                //   }}
                />
                <Modal.Body
                    name="edit-row"
                    title="Chỉnh sửa dữ liệu"
                    closeBtn
                    titleBtn="Cập nhật"
                    typeBtn="update"
                    handleSubmit={handleSubmit}
                    handleClear={handleClearItems}
                >
                    <div className="flex flex-row flex-wrap relative min-h-20 max-h-[calc(100vh-120px)] py-3 px-1 w-[800px] max-[799px]:w-full">
                        <InputContainer>
                            <div className="w-1/4 max-[599px]:w-full">
                                <Label name=":" required />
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
                                <Label name="Description:" />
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
            {/* {notic?.result ? (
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
      ) : null} */}
        </>
    );
}

export default ItemGroupUpdateRow;
