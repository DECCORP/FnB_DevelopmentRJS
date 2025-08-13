import { Table as TableAntd } from "antd";
import { useEffect, useState } from "react";
import moment from "moment";
import { FaRegFileAlt } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../Context/AppProvider";
import { InputFile, ModalImage } from "../../../Common";
import EOfficeDocumentEntryServices from "../../../../Services/EOfficeDocumentEntry.service";
import UploadFileServices from "../../../../Services/UploadFile.service";
import AccessData from "../../../../AccessData/AccessData";
import { getSQLInsertDE } from "../../../../Services/DocumentEntry.service";
import FileHelper from "../../../Helpers/fileHelper";
//import { DeleteShipmentRequirementLineAttachFile } from "./AttachFile";
import { DeleteAttachFile } from "../../../Features/eOffice/Common/DeleteAttachFile";
function AttachDocument({ report }) {

    const parentCode = report.No;
    const { setLoading, setNotic } = useAppContext();
    const [rowContent, setRowContent] = useState([]);
    const [openModalImage, setOpenModalImage] = useState("");
    const [itemSelect, setItemSelect] = useState({});
    const [selectedRows, setSelectedRows] = useState();

    const {
        id: idsql,
        pw: pwsql,
        UserID,
        URLUploadFile,
        UploadFile,
    } = useLocation().state.params.tb[0];

    // const handleOpenFile = (e, data) => {
    //     // if (data.read === 1) {
    //     //     e.stopPropagation();
    //     //     setOpenModalImage(data.file);
    //     // }
    //     e.stopPropagation();
    //     setOpenModalImage(data);
    // };

    const columns = [
        {
            title: "#",
            dataIndex: "index",
            key: "index",
        },
        {
            title: "Tên tệp",
            dataIndex: "name",
            key: "name",
            render: (data) => {
                // <div
                //     className="flex items-center gap-1 cursor-pointer"
                //     onClick={(e) => handleOpenFile(e, data)}
                // >
                //     <FaRegFileAlt size={18} />
                //     <span>{data}</span>
                // </div>
                let fileName = FileHelper.RemoveTimeStamp(data);
                return (
                    <div className="flex items-center gap-1">
                        <FaRegFileAlt size={18} />
                         <span>{fileName}</span>
                    </div>
                )               
            },
        },
        // {
        //     title: "Loại",
        //     dataIndex: "category",
        //     key: "category",
        //     render: (data) => <p>{data.name}</p>,
        // },
        // {
        //     title: "Diễn giải, ghi chú",
        //     dataIndex: "description",
        //     key: "description",
        // },
        {
            title: "Sửa lúc gần nhất",
            dataIndex: "lastDateModify",
            key: "lastDateModify",
        },
        {
            title: "Sửa bởi",
            key: "lastUserModify",
            dataIndex: "lastUserModify",
        },
    ];

    const GetListDocumentEntry = async (docDMeeting) => {
        setLoading(true);
        const h = await EOfficeDocumentEntryServices.getAll({ idsql, pwsql, DocumentNo: docDMeeting });

        if (h) {
            let list = h.value[0];
            //console.log(list)
            setRowContent(
                list.map((item, i) => {
                    return {
                        key: item.RowID,
                        index: i + 1,
                        name: item.AttachFile,
                        // category: {
                        //     code: item.CategoryCode,
                        //     name: item.CategoryName,
                        // },
                        // description: item.Description,
                        lastDateModify: moment(item.LastDateModified || item.PostingDate).format(
                            "HH:mm:ss DD-MM-YYYY"
                        ),
                        lastUserModify: item.LastUserModify || item.LoginID
                    };
                })
            );
        }
        setLoading(false);
    };

    const handleAddFile = async (file) => {
        /*
            1. Check file existed
            2. Upload file to server
            3. Upload data to db
        */
        setLoading(true);
        //1
        // const isExistingFile = await UploadFileServices.getCountFile({
        //     idsql,
        //     pwsql,
        //     filename: file.name
        // });
        // if (isExistingFile > 0) {
        //     setNotic({
        //         result: "error",
        //         message: "Tệp tin: " + file.name + " đã tồn tại!!!",
        //     })
        //     setLoading(false);
        //     return;
        // }
        //2
        // const resultUpload = await AccessData.UploadFileServer(
        //     idsql,
        //     pwsql,
        //     `${UploadFile}Files/`,
        //     file.name,
        //     file.base64URL
        // )

        // if (resultUpload.value[0][0] !== "success") {
        //     setNotic({
        //         result: "error",
        //         message: `Đã xảy ra lỗi! ${resultUpload.value[0][0]}`,
        //     });
        //     setLoading(false);
        //     return;
        // }
        let fileName = "";
        try {
           fileName = await UploadFileServices.UploadSingleFile({idsql, pwsql, UploadFileLocation: `${UploadFile}Files/`, file })
        } catch (e) {
            setNotic({
                result: "error",
                message: `Đã xảy ra lỗi! ${e.message}`,
            });
            setLoading(false);
            return;
        }
        //3 [EOfficeDocumentEntry], [Document Entry]
        const objData = {
            TableName: 'RequirementDocument',
            AttachFile: fileName,
            DocumentNo: parentCode,
            LoginID: UserID,
            CategoryCode:report.RequirementTypeNo

        }

        const [sqlEOfficeDocumentEntry, sqlDocumentEntry] = await Promise.all([
            EOfficeDocumentEntryServices.getSQLInsert({ idsql, pwsql, objData }),
            getSQLInsertDE({ idsql, pwsql, objData })
        ]);
        setLoading(false);
        let pC = await AccessData.SetDatabase(idsql, pwsql, `${sqlEOfficeDocumentEntry};${sqlDocumentEntry}`);
        console.log(sqlEOfficeDocumentEntry)
        if (pC.value[0].toString() === "success") {
            await GetListDocumentEntry(parentCode);
            setNotic({
                result: "success",
                message: "Thêm mới thành công",
            });
            setLoading(false);
            return { status: "success" };
        } else {
            setNotic({
                result: "error",
                message: `Lỗi không thể thêm mới??? ${pC.value[0].toString()}`,
            });
            setLoading(false);
        }
    }

    useEffect(() => {
        GetListDocumentEntry(parentCode);
    }, []);
    const ResetValueColumn = () => {//
        setSelectedRows([]);
    }
    return (
        <>
            {report.Status === 0 && <div className="w-full px-4 flex justify-end">
                <InputFile files={[]} name="import" onAddFile={handleAddFile} />
                {parseInt(selectedRows?.length) > 0 ? (
                            <DeleteAttachFile
                                itemSelect={itemSelect}
                                GetListDef={() => GetListDocumentEntry(parentCode)}
                                ResetValueColumn={ResetValueColumn}
                                parentCode={parentCode}  
                                selectedRows={selectedRows}                             
                            />
                        ) : (null)}
            </div>}
            {rowContent.length === 0 ? (
                <div className="w-full p-4">
                    <span className="block text-center text-stone-500">
                        Chưa có tài liệu nào được thêm vào cuộc họp.
                    </span>
                </div>
            ) : (
                <TableAntd
                    rowSelection={{
                        type: 'checkbox',
                        onChange: (selectedRowKeys, selectedRows) => {
                            // console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
                            setSelectedRows(selectedRows);

                        },
                    }}
                    onRow={(record) => {
                        return {
                            onClick: () => {
                                setItemSelect(record);
                            },
                        };
                    }}
                    pagination={false}
                    columns={columns}
                    dataSource={rowContent}
                    style={{ margin: "8px", boxShadow: "1px 1px #ccc" }}
                />
            )}
            {openModalImage && (
                <ModalImage
                    close={() => setOpenModalImage("")}
                    title="Thông tin văn bản, tài liệu"
                >
                    <object data={`${URLUploadFile}/Files/${openModalImage}`} width="100%" height="100%">
                    </object>
                </ModalImage>
            )}
        </>
    )
}
export default AttachDocument;