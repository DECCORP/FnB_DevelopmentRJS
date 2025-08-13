import moment from "moment";
import { useEffect, useState } from "react";
import { Table as TableAntd } from "antd";
import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../Context/AppProvider";
import { InputFile, ModalImage, DownloadLink } from "../../../Common";
//services
import EOfficeDocumentEntryServices from "../../../../Services/EOfficeDocumentEntry.service";
import UploadFileServices from "../../../../Services/UploadFile.service";
import { getSQLInsertDE } from "../../../../Services/DocumentEntry.service";
import AccessData from "../../../../AccessData/AccessData";
//helpers
import FileHelper from "../../../Helpers/fileHelper";
import { isFileExtensionAllowed } from "../../../Helpers/validateForm";
import { DeleteAttachFile } from "../../../Features/eOffice/Common/DeleteAttachFile";

function ReportAttachDocument({ report }) {
    const parentCode = report.No;
    const { setLoading, setNotic } = useAppContext();
    const [rowContent, setRowContent] = useState([]);
    const [openModalImage, setOpenModalImage] = useState("");
    const [selectedRows, setSelectedRows] = useState();

    const {
        id: idsql,
        pw: pwsql,
        UserID,
        URLUploadFile,
        UploadFile,
    } = useLocation().state.params.tb[0];

    const columns = [
        {
            title: "#",
            dataIndex: "index",
            key: "index",
            render: (data) => <p>{data}</p>
        },
        {
            title: "Tên tệp",
            dataIndex: "name",
            key: "name",
            className: "hover:text-blue-500 hover:underline",
            onCell: (record) => {
                return {
                    onClick: () => {
                        const fileName = record.name;
                        if (isFileExtensionAllowed(['png', 'jpg', 'jpeg', 'pdf'], fileName)) {
                            setOpenModalImage(record.name)
                        }
                    }
                }
            },
            render: (data) => (
                <div
                    className="flex items-center gap-1 cursor-pointer"
                >
                    {isFileExtensionAllowed(['png', 'jpg', 'jpeg', 'pdf'], data) ?
                        <>
                            <FaRegFileAlt size={18} />
                            <p>{FileHelper.RemoveTimeStamp(data)}</p>
                        </> : <DownloadLink
                            className="flex items-center gap-1"
                            url={`${URLUploadFile}Files/${data}`}
                            fileName={FileHelper.RemoveTimeStamp(data)}
                        >
                            <MdOutlineFileDownload size={18} />
                            <p>{FileHelper.RemoveTimeStamp(data)}</p>
                        </DownloadLink>
                    }
                </div >
            ),
        },
        {
            title: "Sửa lúc gần nhất",
            dataIndex: "lastDateModify",
            key: "lastDateModify",
            render: (data) => <p>{data}</p>
        },
        {
            title: "Sửa bởi",
            key: "lastUserModify",
            dataIndex: "lastUserModify",
            render: (data) => <p>{data}</p>
        },
    ];

    const GetListDocumentEntry = async (docDMeeting) => {
        setLoading(true);
        const h = await EOfficeDocumentEntryServices.getAll({ idsql, pwsql, DocumentNo: docDMeeting });
        if (h) {
            let list = h.value[0];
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
        setLoading(true);
        let filename = "";
        try {
            filename = await UploadFileServices.UploadSingleFile({
                idsql,
                pwsql,
                UploadFileLocation: `${UploadFile}Files/`,
                file
            })
        }
        catch (err) {
            setNotic({
                result: "error",
                message: `Đã xảy ra lỗi! ${err.message}`,
            });
            setLoading(false);
            return;
        }

        //3 [EOfficeDocumentEntry], [Document Entry]
        const objData = {
            TableName: 'RequirementDocument',
            AttachFile: filename,
            DocumentNo: parentCode,
            LoginID: UserID,
        }

        const [sqlEOfficeDocumentEntry, sqlDocumentEntry] = await Promise.all([
            EOfficeDocumentEntryServices.getSQLInsert({ idsql, pwsql, objData }),
            getSQLInsertDE({ idsql, pwsql, objData })
        ]);

        let pC = await AccessData.SetDatabase(idsql, pwsql, `${sqlEOfficeDocumentEntry};${sqlDocumentEntry}`);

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

    const ResetValueColumn = () => {//
        setSelectedRows([]);
        
    }

    useEffect(() => {
        GetListDocumentEntry(parentCode);
    }, []);

    return (
        <>
            {report.Status === 0 && <div className="w-full px-4 flex justify-end">
                <InputFile files={[]} name="import" onAddFile={handleAddFile} />
                {parseInt(selectedRows?.length) > 0 ? (
                    <DeleteAttachFile
                        GetListDef={() => GetListDocumentEntry(parentCode)}
                        ResetValueColumn={ResetValueColumn}
                        selectedRows={selectedRows}
                        parentCode={report.No}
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
                        // return {
                        //     // onClick: () => {
                        //     //     setItemSelect(record);
                        //     // },
                        // };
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
                    <iframe
                        title={FileHelper.RemoveTimeStamp(openModalImage)}
                        src={`${URLUploadFile}Files/${openModalImage}`} width="100%"
                        height="100%"
                    >
                    </iframe>
                </ModalImage>
            )}
        </>
    )
}

export default ReportAttachDocument;