import { Modal as ModalAntd } from "antd";
import RemoveRequirementDocumentRelated from "../../../Features/RequirementDocumentRelated/RemoveRequirementDocumentRelated";
import { useEffect, useState } from "react";
import { SidebarHeader } from "../../../Common/Sidebar";
import { isFileExtensionAllowed } from "../../../Helpers/validateForm";
import { useLocation } from "react-router-dom";
import moment from "moment";
import { useAppContext } from "../../../../Context/AppProvider";
import EOfficeDocumentEntryServices from "../../../../Services/EOfficeDocumentEntry.service";
import FileHelper from "../../../Helpers/fileHelper";
import { MdOutlineFileDownload } from "react-icons/md";
import { DownloadLink, FileEmbedder, RowInfo } from "../../../Common";
function RequirementDocumentBKTTRelatedDetail({ report, reportRelated, relatedList, setRelatedList }) {
    const { URLUploadFile, id, pw } = useLocation().state.params.tb[0];
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { setLoading } = useAppContext();
    const [attachFiles, setAttachFiles] = useState([])

    const GetDocumentAttach = async (docDMeeting) => {
        setLoading(true);
        const h = await EOfficeDocumentEntryServices.getAll({ idsql: id, pwsql: pw, DocumentNo: docDMeeting });
        if (h) {
            let list = h.value[0];
            setAttachFiles(list);
        }
        setLoading(false);
    };


    const showModal = () => {
        setIsModalOpen(true);
    };

    useEffect(() => {
        GetDocumentAttach(reportRelated.No)
    }, [])

    return <>
        <div
            className="flex justify-between items-center p-2 border-b-2 cursor-pointer hover:text-blue-500"

        >
            <div onClick={showModal}>
                <span className="pr-2">{reportRelated.No}</span>
                <span>{reportRelated.Title}</span>
            </div>
            <div>
                {report.Status === 0 && 
                <RemoveRequirementDocumentRelated
                requirementDocument={report}
                relatedList={relatedList}
                setRelatedList={setRelatedList}
                itemRemove={reportRelated}
            />}
            </div>
        </div >
        <ModalAntd
            title={`Chi tiết phiếu yêu cầu ${reportRelated.No}`}
            open={isModalOpen}
            onOk={() => setIsModalOpen(false)}
            okButtonProps={{ className: 'bg-blue-500' }}
            onCancel={() => setIsModalOpen(false)}
            cancelText="Đóng"
            okType="link"
            width="90%"
        >
            <div className="flex gap-4 w-full">
                <div className="w-1/3 border-2 rounded-lg overflow-hidden">
                    <div>
                        <SidebarHeader title="Danh sách tệp đính kèm" />
                        <div>
                            {attachFiles.length > 0 ?
                                attachFiles.map(item => {
                                    return <div
                                        key={item.RowID}
                                        className="flex justify-between items-center p-2 border-b-2 cursor-pointer hover:text-blue-500"
                                    >
                                        <span className="pr-2">{FileHelper.RemoveTimeStamp(item.AttachFile)}</span>
                                        <DownloadLink url={`${URLUploadFile}Files/${item.AttachFile}`} fileName={FileHelper.RemoveTimeStamp(item.AttachFile)}>
                                            <MdOutlineFileDownload />
                                        </DownloadLink>
                                    </div>
                                }) : <p className="p-2 text-gray-500 italic">Không có tập tin đính kèm.</p>}
                        </div>
                    </div>

                    <div>
                        <SidebarHeader title="Thuộc tính văn bản">

                        </SidebarHeader>

                        <div>
                            <RowInfo title="Số, Ký hiệu:" value={reportRelated.No} bottomLine />

                            <RowInfo title="Loại:" value={reportRelated.RequirementTypeDesc} bottomLine />
                            <RowInfo title="Người trình:" value={reportRelated.RequesterID} bottomLine />
                            <RowInfo
                                title="Ngày tạo:"
                                value={moment(reportRelated.PostingDate).format("DD/MM/yyyy - HH:mm")}
                                bottomLine
                            />
                            <div className="border-t-2">
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-2/3 flex-auto">
                    <div className="flex flex-col justify-center items-center h-full bg-gray-200 rounded-lg">
                        <FileEmbedder fileUrl={`${URLUploadFile}Files/${reportRelated.MainDocument}`} fileName={reportRelated.MainDocument} />
                    </div>
                </div>

            </div>
        </ModalAntd>
    </>
}

export default RequirementDocumentBKTTRelatedDetail;