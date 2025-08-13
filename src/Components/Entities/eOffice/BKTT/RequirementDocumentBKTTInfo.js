import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import moment from "moment";
import { Row as RowAntd, Col, Tag } from "antd";
import {
    IoIosLogOut,
    IoMdAdd,
    IoMdPersonAdd,
} from "react-icons/io";
import { SidebarHeader } from "../../../Common/Sidebar";
import RDInfoDetail from "../../../Container/RDInfoDetail";
import FileHelper from "../../../Helpers/fileHelper";
import AddRequirementDocumentRelated from "../../../Features/RequirementDocumentRelated/AddRequirementDocumentRelated";
import RequirementDocumentService from "../../../../Services/RequirementDocument.service";
import ShareUsers from "../../../Features/eOffice/ShareRequirementDocument/ShareUsers";
import RequirementDocumentBKTTRelatedDetail from "./RequirementDocumentBKTTRelatedDetail";
import { isFileExtensionAllowed } from "../../../Helpers/validateForm";
import getColorTag from "../../../Helpers/getColorTag";
import { ShareUsersProvider } from "../../../../Context/ShareUsersProvider";
import ShareUserContainer from "../Common/ShareUserContainer";
import { RowInfo, FileEmbedder, InputFile } from "../../../Common";
import { CiEdit } from "react-icons/ci";
import UploadFileServices from "../../../../Services/UploadFile.service";
import { useAppContext } from "../../../../Context/AppProvider";
import AccessData from "../../../../AccessData/AccessData";

function RequirementDocumentBKTTInfo({ report ,setReport,userStrigger,actions}) {
    const [isOpenSidebar, setIsOpenSidebar] = useState(true);
    const { URLUploadFile, id, pw ,UserID,UploadFile} = useLocation().state.params.tb[0];
    const { setLoading, setNotic } = useAppContext();
    const location = useLocation();
    const [relatedList, setRelatedList] = useState([]);
    const [shareUsersList, setShareUsersList] = useState([]);
    const [shareUsersListTrigger, setShareUsersListTrigger] = useState(null);
  
    //console.log(relatedList)

    const getListRelated = async (idsql, pwsql, relatedList) => {
        const list = await RequirementDocumentService.getListRelated({
            idsql,
            pwsql,
            relatedList,
        });

        setRelatedList(list);
    }
    const handleUpdateMainDocument = async (fileObj) => {
        if (fileObj.name === report.MainDocument) return;
        setLoading(true);
        let filename;

        try {
            filename = await UploadFileServices.UploadSingleFile({
                idsql: id,
                pwsql: pw,
                UploadFileLocation: `${UploadFile}Files/`,
                file: fileObj,
            });
        } catch (err) {
            setNotic({
                result: "error",
                message: `Xảy ra lỗi khi tải tệp lên! ${err.message}`,
            });
            setLoading(false);
            return;
        }

        const sql = RequirementDocumentService.getSQLUpdate({ UserID, report: { ...report, MainDocument: filename } });

        const response = await AccessData.SetDatabase(id, pw, sql);

        if (response.value[0].toString() === 'success') {
            setReport((pre) => ({
                ...pre,
                MainDocument: filename,
            }));
            setNotic({
                result: 'success',
                message: 'Cập nhật thành công',
            });
            setLoading(false);
            return { status: 'success' };
        } else {
            setNotic({
                result: 'error',
                message: `Lỗi không thể cập nhật??? ${response.value[0].toString()}`,
            });
            setLoading(false);
        }
    }
   // let fileName = FileHelper.RemoveTimeStamp(report.MainDocument);
    useEffect(() => {
        getListRelated(id, pw, report.RelatedRequirementDocuments);
       // getShareUsersList(id, pw, report);

    }, [report.RowID])

    return (
        <RowAntd>
            <Col span={isOpenSidebar ? 16 : 24}>
                <RDInfoDetail
                    title="Chi tiết phiếu yêu cầu"
                    isOpen={isOpenSidebar}
                    onOpen={() => setIsOpenSidebar(true)}
                >
                    <RowInfo title="Tiêu đề:" value={report.Title} />
                    <RowInfo title="Mô tả:" value={report.Description} />
                    <RowInfo title="Tài liệu chính:" value={<div className="flex items-center gap-2">
                        <p>{FileHelper.RemoveTimeStamp(report.MainDocument)}</p>
                        {actions.includes('Tổng hợp ý kiến') && <InputFile
                            name="summary"
                            files={[report.MainDocument]}
                            icon={<CiEdit size={20} color="orange" />}
                            content=""
                            onAddFile={handleUpdateMainDocument}
                        />}

                    </div>} valueHighlight />
                    <div>
                    <FileEmbedder fileUrl={`${URLUploadFile}Files/${report.MainDocument}`} fileName={report.MainDocument} />
                    </div>
                </RDInfoDetail>
            </Col>
            <Col span={isOpenSidebar ? 8 : 0}>
               
                <div className="border-2 rounded-lg overflow-hidden">
                    <div>
                        <SidebarHeader title="Thông tin chung">
                            <button onClick={() => setIsOpenSidebar(false)}>
                                <IoIosLogOut />
                            </button>
                        </SidebarHeader>
                        <div>
                            <RowInfo title="Số, Ký hiệu:" value={report.No} bottomLine />
                            <RowInfo title="Trạng thái:" value={<Tag color={getColorTag(report.Status)}>{report.bStatus}</Tag>}
                                bottomLine />
                            <RowInfo title="Loại:" value={report.RequirementTypeDesc} bottomLine />
                            <RowInfo title="Người trình:" value={report.RequesterID} bottomLine />
                            <RowInfo
                                title="Ngày tạo:"
                                value={moment(report.PostingDate).format("DD/MM/yyyy - HH:mm")}
                                bottomLine
                            />
                        </div>
                    </div>
                    <div>
                        <SidebarHeader title="Phiếu yêu cầu liên quan">
                        {report.Status === 0 && report.LoginID === UserID && <AddRequirementDocumentRelated                                report={report}
                                relatedList={relatedList}
                                onAddRelated={setRelatedList}
                            />}
                        </SidebarHeader>
                        {relatedList.length > 0
                            ? <>
                                {relatedList.map(item =>
                                    <RequirementDocumentBKTTRelatedDetail
                                        key={item.No}
                                        report={report}
                                        reportRelated={item}
                                        relatedList={relatedList}
                                        setRelatedList={setRelatedList}
                                    />
                                )}
                            </>
                            : <div className="p-2">Không có phiếu liên quan.</div>}
                    </div>
                    <ShareUsersProvider requirementDoc={report} trigger={userStrigger}>
                        <ShareUserContainer requirementDoc={report} userStrigger={userStrigger} />
                    </ShareUsersProvider>
                </div>
            </Col>
        </RowAntd>
    );
}







export default RequirementDocumentBKTTInfo;