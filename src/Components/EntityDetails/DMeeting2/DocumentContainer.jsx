import { Badge, Table as TableAntd } from "antd";
import AccessData from "../../../AccessData/AccessData";
import { useEffect, useState } from "react";
import moment from "moment";
import { HiClipboardDocumentList } from "react-icons/hi2";
import { FaRegFileAlt } from "react-icons/fa";
import { ModalImage, ToggleCard } from "../../Common";
import {
  MdOutlineFileDownload,
  MdOutlineFileDownloadOff,
  MdOutlineEdit,
  MdOutlineDeleteForever,
} from "react-icons/md";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../../Context/AppProvider";
import DownloadLink from "../../Common/DownloadLink";
import UpdateDocument from "../../Features/DMeeting2/UpdateDocument";
import DeleteDocument from "../../Features/DMeeting2/DeleteDocument";

function DocumentContainer({ DMeetingCode }) {
  const { setLoading } = useAppContext();
  const [rowContent, setRowContent] = useState([]);
  const [openModalImage, setOpenModalImage] = useState("");
  const [itemSelect, setItemSelect] = useState({});

  const {
    id: idsql,
    pw: pwsql,
    UserID,
    URLDownload,
    URLUploadFile,
  } = useLocation().state.params.tb[0];

  const handleOpenFile = (e, data) => {
    if (data.read === 1) {
      e.stopPropagation();
      setOpenModalImage(data.file);
    }
  };

  const columns = [
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (statusObj) => {
        let color = "";
        switch (statusObj.Code) {
          case "0":
            color = "green";
            break;
          case "1":
            color = "purple";
            break;
          case "2":
            color = "orange";
            break;
          case "3":
            color = "cyan";
            break;
          case "4":
            color = "yellow";
            break;
          case "404":
            color = "red";
            break;
          default:
            color = "blue";
        }
        return <Badge color={color} text={statusObj.Name} />;
      },
    },
    {
      title: "Tên văn bản, tài liệu",
      dataIndex: "name",
      key: "name",
      render: (data) => (
        <div
          className={`flex items-center gap-1 cursor-pointer ${
            data.read === 1 ? "hover:text-blue-400" : ""
          }`}
          onClick={(e) => handleOpenFile(e, data)}
        >
          <FaRegFileAlt size={18} />
          <span>{data.file}</span>
        </div>
      ),
    },
    {
      title: "Loại",
      dataIndex: "category",
      key: "category",
      render: (data) => <p>{data.name}</p>,
    },
    {
      title: "Ghi chú",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Người tạo",
      dataIndex: "userCreated",
      key: "userCreated",
    },
    {
      title: "Ngày cập nhật",
      key: "lastDateModify",
      dataIndex: "lastDateModify",
    },
    {
      title: "",
      key: "download",
      dataIndex: "permission",
      render: (data) => {
        return (
          <div className="w-3/4 mx-auto cursor-pointer flex justify-around">
            {/* <MdOutlineEdit
              size={20}
              className={`${
                data.modified !== 1 ||
                data.status === "100" ||
                data.status === "404"
                  ? " text-gray-500 cursor-not-allowed"
                  : "hover:bg-stone-100 text-orange-500"
              }`}
            /> */}
            {data.modified !== 1 ||
            data.status === "100" ||
            data.status === "404" ? (
              <MdOutlineEdit
                size={20}
                className="text-gray-500 cursor-not-allowed"
              />
            ) : (
              <UpdateDocument
                itemSelect={itemSelect}
                reloadData={async () =>
                  await GetListDocumentEntry(DMeetingCode)
                }
                DMeetingCode={DMeetingCode}
              />
            )}
            {/* <MdOutlineDeleteForever
              size={20}
              className={`${
                data.modified !== 1 ||
                data.status === "100" ||
                data.status === "404"
                  ? " text-gray-500 cursor-not-allowed"
                  : "hover:bg-stone-100 text-red-500"
              }`}
            /> */}
            {data.modified !== 1 ||
            data.status === "100" ||
            data.status === "404" ? (
              <MdOutlineDeleteForever
                size={20}
                className="text-gray-500 cursor-not-allowed"
              />
            ) : (
              <DeleteDocument
                document={itemSelect}
                reloadData={async () =>
                  await GetListDocumentEntry(DMeetingCode)
                }
                DMeetingCode={DMeetingCode}
              />
            )}

            {data.read === 1 ? (
              <DownloadLink
                url={`${URLDownload}Uploads/Files/${data.file}`}
                fileName={data.file}
              >
                <MdOutlineFileDownload size={20} color="green" />
              </DownloadLink>
            ) : (
              <MdOutlineFileDownloadOff
                size={20}
                className="text-gray-500 cursor-not-allowed"
              />
            )}
          </div>
        );
      },
    },
  ];

  const GetListDocumentEntry = async (docDMeeting) => {
    setLoading(true);
    let strSQL = `SELECT a.RowID, a.[AttachFile], a.[DocumentNo], a.[PostingDate], a.[UserID], a.[Description], a.[CategoryCode], DC.Name CategoryName, a.[LastDateModified], a.[LastUserModified], a.[LoginID], DEG.[ALl], DEG.Modified, DEG.[Read],
    (SELECT DIL.[Description] StatusDesc FROM DMeeting DM LEFT JOIN DataIntLookup DIL ON DM.[Status] = DIL.[Code] and DIL.[Type] = 72 AND DIL.[YourReference] = 'meeting' WHERE DM.Code = '${docDMeeting}') StatusDesc, 
    (SELECT DIL.[Code] StatusDesc FROM DMeeting DM LEFT JOIN DataIntLookup DIL ON DM.[Status] = DIL.[Code] and DIL.[Type] = 72 AND DIL.[YourReference] = 'meeting' WHERE DM.Code = '${docDMeeting}') Status
    FROM [DMeetingDocumentEntry] a
    LEFT JOIN [DataIntLookup] b ON a.[Status] = b.[Code] and b.[Type] = 72 AND b.[YourReference] = 'meeting'
    LEFT JOIN [Document Category] DC ON a.[CategoryCode] = DC.Code
    LEFT JOIN [DMeetingDocumentEntryGrand] DEG ON a.RowID = DEG.RowID AND DEG.UserList = '${UserID}'
    WHERE a.[DocumentNo] = '${docDMeeting}'
    ORDER BY a.[PostingDate];
    `;

    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);

    if (h) {
      let list = h.value[0];
      setRowContent(
        list.map((item) => {
          return {
            key: item.RowID,
            name: {
              file: item.AttachFile,
              all: item.All,
              modified: item.Modified,
              read: item.Read,
            },
            category: {
              code: item.CategoryCode,
              name: item.CategoryName,
            },
            description: item.Description,
            userCreated: item.LoginID,
            status: {
              Code: item.Status,
              Name: item.StatusDesc,
            },
            lastDateModify: moment(item.LastDateModified).format(
              "HH:mm:ss DD-MM-YYYY"
            ),
            permission: {
              file: item.AttachFile,
              all: item.All,
              modified: item.Modified,
              read: item.Read,
              status: item.Status,
            },
          };
        })
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    GetListDocumentEntry(DMeetingCode);
  }, []);

  return (
    <>
      <ToggleCard
        Icon={HiClipboardDocumentList}
        title="Văn bản, tài liệu cuộc họp, hội nghị"
      >
        {rowContent.length === 0 ? (
          <div className="w-full p-4">
            <span className="block text-center text-stone-500">
              Chưa có tài liệu nào được thêm vào cuộc họp.
            </span>
          </div>
        ) : (
          <TableAntd
            onRow={(record, rowIndex) => {
              return {
                onClick: (event) => {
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
      </ToggleCard>
      {openModalImage && (
        <ModalImage
          close={() => setOpenModalImage("")}
          title="Thông tin văn bản, tài liệu"
        >
          <iframe
            src={`${URLUploadFile}/Files/${openModalImage}`}
            title="document"
            className="w-full h-full"
          />
        </ModalImage>
      )}
    </>
  );
}

export default DocumentContainer;
