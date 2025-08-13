import moment from "moment";
import { useEffect, useState } from "react";
import { Table as TableAntd } from "antd";
import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../../Context/AppProvider";
import { ModalImage, DownloadLink } from "../../../Common";
//services
import EOfficeDocumentEntryServices from "../../../../Services/EOfficeDocumentEntry.service";
//helpers
import FileHelper from "../../../Helpers/fileHelper";
import { isFileExtensionAllowed } from "../../../Helpers/validateForm";
import { DeleteAttachFile } from "../../../Features/eOffice/Common/DeleteAttachFile";
import AddAttachFile from "../../../Features/eOffice/Common/AddAttachFile";

function AttachDocument({ requirementDoc }) {
    const parentCode = requirementDoc.No;
    const { setLoading } = useAppContext();
    const [rowContent, setRowContent] = useState([]);
    const [openModalImage, setOpenModalImage] = useState("");
    const [selectedRows, setSelectedRows] = useState();
    const {
        id: idsql,
        pw: pwsql,
        URLUploadFile,
    } = useLocation().state.params.tb[0];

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
            className: "hover:text-blue-500 hover:underline",
            onCell: (record, rowIndex) => {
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
                            <span>{FileHelper.RemoveTimeStamp(data)}</span>
                        </> : <DownloadLink
                            className="flex items-center gap-1"
                            url={`${URLUploadFile}Files/${data}`}
                            fileName={FileHelper.RemoveTimeStamp(data)}
                        >
                            <MdOutlineFileDownload size={18} />
                            <span>{FileHelper.RemoveTimeStamp(data)}</span>
                        </DownloadLink>
                    }
                </div >
            ),
        },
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

    const GetListDocumentEntry = async (requirementDocNo) => {
        setLoading(true);
        const h = await EOfficeDocumentEntryServices.getAll({ idsql, pwsql, DocumentNo: requirementDocNo });
        if (h) {
            let list = h.value[0];
            setRowContent(
                list.map((item, i) => {
                    return {
                        key: item.RowID,
                        index: i + 1,
                        name: item.AttachFile,
                        lastDateModify: moment(item.LastDateModified || item.PostingDate).format("HH:mm:ss DD-MM-YYYY"),
                        lastUserModify: item.LastUserModify || item.LoginID
                    };
                })
            );
        }
        setLoading(false);
    };

    const ResetValueColumn = () => {//
        if(Tabview==="g"){
            setItemSelect([]);
        }
    }

    useEffect(() => {
        GetListDocumentEntry(parentCode);
    }, []);

    return (
        <>
            {requirementDoc.Status === 0 && <div className="w-full px-4 flex justify-end">
                <AddAttachFile
                    parentCode={parentCode}
                    GetListDocumentEntry={GetListDocumentEntry}
                />
                {parseInt(selectedRows?.length) > 0 ? (
                    <DeleteAttachFile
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
                            setSelectedRows(selectedRows);
                        },
                    }}
                    onRow={(record) => {
                        // return {
                        // onClick: () => {
                        //     setItemSelect(record);
                        // },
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

export default AttachDocument;