import { useState } from "react";
import moment from "moment";

import AccessData from "../../../AccessData/AccessData";

import { Loading, Modal, Label, Input } from "../../Common";
// import { FaPlay, FaLock, FaLockOpen } from "react-icons/fa";

// import * as IconsIO5 from "react-icons/io5";
// import { GiConfirmed } from "react-icons/gi";
// import { MdApproval } from "react-icons/md";
// import { GoIssueReopened } from "react-icons/go";
// import { GrCompliance } from "react-icons/gr";
//import { TbCalendarCancel } from "react-icons/tb";
import { useAppContext } from "../../../Context/AppProvider";

// import { IoIosTrash } from "react-icons/io";
import InputContainer from "../../Container/InputContainer";
import { debounce } from "lodash";


function ConfirmMeeting({
  idsql,
  pwsql,
  GetListDef,
  PageF,
  setNotic,
  docNo,
  propsitem,
  userID,
  setItemSelect
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    if (AccessData.IsDBNULL(propsitem.HostCode, "") === "") {
      setNotic({
        result: "error",
        message: "Bạn chưa chọn người chủ trì, Không thể xác nhận cuộc họp ",
      });
      setIsLoading(false);
      return;
    } else {
      let strSQL = `select [UserID],[QRCode],[LocationCode] from [DMeetingLine] where [Code] = '${docNo}'`;
      let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      if (h) {
        let list = h.value[0];
        for (let i = 0; i < list.length; i++) {
          if (list[i].LocationCode === "") {
            setNotic({
              result: "error",
              message: "Bạn chưa chọn chỗ ngồi cho người tham dự " + list[i].UserID,
            });
            setIsLoading(false);
            return;
          }
        }
        let sqlUpdate = `UPDATE [DMeeting] SET [Status] = 2, 
            [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}' , 
            [LastUserModified] = '${userID}' 
            where [Code] = '${docNo}';`;

        let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
        if (pC.value[0].toString() === "success") {
          setNotic({
            result: "success",
            message: `Bạn đã xác nhận cuộc họp ${docNo} thành công!!!`,
          });
          setIsLoading(false);
          await GetListDef(PageF);
          setItemSelect(pre => ({ ...pre, Status: 2, DescriptionS: 'Xác nhận' }));
          return { status: 'success' };
        } else {
          console.log(pC.value[0].toString());
          setNotic({
            result: "error",
            message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
          });
        }
      }
    }
    setIsLoading(false);
  };
  return (
    <>
    <button
      className={"text-blue-700 hover:text-blue-800 hover:bg-blue-200 hover:underline px-2 py-1 rounded-md font-medium"}
      type="button"
      onClick={debounce(async () => {
        await handleSubmit();
      },500)}
    >
      {"Xác nhận"}
    </button>
      {/* <Modal>
        <Modal.Open
          className="text-blue-700 hover:text-blue-800 hover:bg-blue-200 hover:underline px-2 py-1 rounded-md font-medium"
          //title={<GiConfirmed size={16} color='#fff'/>}
          title={"Xác nhận"}
          opens="confirm-meeting"
        />
        <Modal.Body
          name="confirm-meeting"
          title="Xác nhận cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn xác nhận cuộc họp {docNo} không???
          </span>
        </Modal.Body>
      </Modal> */}
      {isLoading && <Loading />}
    </>
  );
}
export function ReOpenMeeting({
  idsql,
  pwsql,
  GetListDef,
  PageF,
  setNotic,
  docNo,
  userID,
  setItemSelect
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    let sqlUpdate = `UPDATE [DMeeting] SET [Status] = 1, 
            [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}' , 
            [LastUserModified] = '${userID}' 
            where [Code] = '${docNo}'`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
    if (pC.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: `Bạn đã mở lại cuộc họp ${docNo} thành công!!!`,
      });
      setIsLoading(false);
      await GetListDef(PageF);
      setItemSelect(pre => ({ ...pre, Status: 1, DescriptionS: 'Mở lại' }));
      return { status: 'success' };

    } else {
      console.log(pC.value[0].toString());
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <button
        className={"text-blue-700 hover:text-blue-800 hover:bg-blue-200 hover:underline px-2 py-1 rounded-md font-medium"}
        type="button"
        onClick={debounce(async () => {
          await handleSubmit();
        },500)}
      >
        {"Mở lại"}
      </button>  
      {/* <Modal>
        <Modal.Open
          //className="divbutonH bg-btnReOpen"
          className="text-blue-700 hover:text-blue-800 hover:bg-blue-200 hover:underline px-2 py-1 rounded-md font-medium"
          //title={<GoIssueReopened size={16} color='#fff' />}
          title={"Mở lại"}
          opens="reopen-meeting"
        />
        <Modal.Body
          name="reopen-meeting"
          title="Mở lại cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn mở lại cuộc họp {docNo} không???
          </span>
        </Modal.Body>
      </Modal> */}
      {isLoading && <Loading />}
    </>
  );
}

export function ApproveMeeting({
  idsql,
  pwsql,
  GetListDef,
  PageF,
  setNotic,
  itemSelect,
  userID,
  setItemSelect
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    let recieptmail = "";
    let strSQL = `select a.[UserID],a.[FileName],DS.[Name] [Seat],a.[Email],a.[PhoneNumber] 
          from [DMeetingLine] a left join [DepartmentStructureLine] DS on DS.Code = a.[LocationCode] 
          where a.[Code] = '${itemSelect.Code}'`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      for (let i = 0; i < list.length; i++) {
        if (list[i].FileName === "") {
          setNotic({
            result: "error",
            message: "Bạn chưa tạo mã QR Code người tham dự " + list[i].UserID,
          });
          setIsLoading(false);
          return;
        }
        let m = AccessData.IsDBNULL(list[i].Email, "");
        if (m !== "") {
          if (recieptmail === "") {
            recieptmail = m;
          } else {
            recieptmail += ";" + m;
          }
        }
      }
    }
    let pC;
    let imageName = await AccessData.GetTextWithOutSpecialCharacter(itemSelect.Code);
    let sqlUpdate = "";
    if (!itemSelect.FileName) {
      pC = await AccessData.APICreateImageCodeToServer(idsql, pwsql, 0, itemSelect.Code, imageName, userID);
      if (pC.value[0].toString() === "success") {
        //Update imageName vào file database       
        sqlUpdate += `UPDATE [DMeeting] SET [FileName] = '${imageName}'
              where [Code] = '${itemSelect.Code}';`;
      } else {
        console.log(pC.value[0].toString());
        setNotic({
          result: "error",
          message: `Lỗi không thể tạo mã QR Code cho cuộc họp!!! `,
        });
      }
    }
    sqlUpdate += `UPDATE [DMeeting] SET [Status] = 3,
            [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}', 
            [LastUserModified] = '${userID}' 
            where [Code] = '${itemSelect.Code}';
            UPDATE [DMeetingLine] SET [Notification] = 1
            where [Code] = '${itemSelect.Code}';
            ${recieptmail !== ""?`
              EXECUTE [dbo].[SendMeetingToEmployee] 
              N'${AccessData.getProfilenameWB()}'
              ,N'"+recieptmail}'
              ,N''
              ,N'[DDIOS]: DMeeting Notification Automatic'
              ,N'${AccessData.IsDBNULL(itemSelect.Name)}'
              ,N'${AccessData.IsDBNULL(itemSelect.HostName)}'
              ,N'${AccessData.IsDBNULL(itemSelect.NameLocation)}'
              ,'${moment(itemSelect.StartingDate).format("DD/MM/yyyy HH:mm")}'
              ,'${moment(itemSelect.EndingDate).format("DD/MM/yyyy HH:mm")}'
              ,N'${AccessData.IsDBNULL(itemSelect.DescriptionT)}'
              ,'0'
              ,'${parseInt(itemSelect.TurnNumber)}'
              ,0;`:``}
            `;

    let pD = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
    if (pD.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: `Bạn đã phê duyệt cuộc họp ${itemSelect.Code} thành công!!!`,
      });

      setIsLoading(false);
      await GetListDef(PageF);
      setItemSelect(pre => ({ ...pre, Status: 3, DescriptionS: 'Phê Duyệt', FileName: imageName }));
      return { status: 'success' };

    } else {
      console.log(pD.value[0].toString());
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pD.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <button
        className={"text-blue-700 hover:text-blue-800 hover:bg-blue-200 hover:underline px-2 py-1 rounded-md font-medium"}
        type="button"
        onClick={debounce(async () => {
          await handleSubmit();
        },500)}
      >
        {"Phê duyệt"}
      </button>  
      {/* <Modal>
        <Modal.Open
          className="text-blue-700 hover:text-blue-800 hover:bg-blue-200 hover:underline px-2 py-1 rounded-md font-medium"
          //title={<MdApproval size={16} color='#fff' />}
          title={"Phê duyệt"}
          opens="approve-meeting"
        />
        <Modal.Body
          name="approve-meeting"
          title="Phê duyệt cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn phê duyệt cuộc họp {itemSelect.Code} không???
          </span>
        </Modal.Body>
      </Modal> */}
      {isLoading && <Loading />}
    </>
  );
}
export function OpenMeeting({
  idsql,
  pwsql,
  GetListDef,
  PageF,
  setNotic,
  docNo,
  userID,
  setItemSelect,
  itemSelect
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);    
    let recieptmail = "";
    let strSQL = `select a.[UserID],a.[FileName],DS.[Name] [Seat],a.[Email],a.[PhoneNumber] 
                  from [DMeetingLine] a left join [DepartmentStructureLine] DS on DS.Code = a.[LocationCode] 
                  where a.[Code] = '${itemSelect.Code}'`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      for (let i = 0; i < list.length; i++) {
        let m = AccessData.IsDBNULL(list[i].Email, "");
        if (m !== "") {
          if (recieptmail === "") {
            recieptmail = m;
          } else {
            recieptmail += ";" + m;
          }
        }
      }
    }
    let sqlUpdate = `UPDATE [DMeeting] SET [Status] = 4, 
            [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}' , 
            [LastUserModified] = '${userID}' 
            where [Code] = '${docNo}';
            UPDATE [DMeetingLine] SET [Notification] = 1
                    where [Code] = '${docNo}';
            ${recieptmail !== ""?`
              EXECUTE [dbo].[SendMeetingToEmployee] 
              N'${AccessData.getProfilenameWB()}'
              ,N'${recieptmail}'
              ,N''
              ,N'[DDIOS]: DMeeting Notification Automatic'
              ,N'${AccessData.IsDBNULL(itemSelect.Name)}'
              ,N'${AccessData.IsDBNULL(itemSelect.HostName)}'
              ,N'${AccessData.IsDBNULL(itemSelect.NameLocation)}'
              ,'${moment(itemSelect.StartingDate).format("DD/MM/yyyy HH:mm")}'
              ,'${moment(itemSelect.EndingDate).format("DD/MM/yyyy HH:mm")}'
              ,N'${AccessData.IsDBNULL(itemSelect.DescriptionT)}'
              ,'0'
              ,'${parseInt(itemSelect.TurnNumber)}'
              ,4;
              `:``}
          `;

    let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
    if (pC.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: `Bạn đã mở cuộc họp ${docNo} thành công!!!`,
      });
      setIsLoading(false);
      await GetListDef(PageF);
      setItemSelect(pre => ({ ...pre, Status: 4, DescriptionS: 'Đang họp' }));

      return { status: 'success' };

    } else {
      console.log(pC.value[0].toString());
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="text-blue-700 hover:text-blue-800 hover:bg-green-200 hover:underline px-2 py-1 rounded-md font-medium"
          //title={<FaPlay size={16} color='#fff' />}
          title={"Bắt đầu"}
          opens="open-meeting"
        />
        <Modal.Body
          name="open-meeting"
          title="Mở cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn mở cuộc họp {docNo} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function CompleteMeeting({
  idsql,
  pwsql,
  GetListDef,
  PageF,
  setNotic,
  docNo,
  userID,
  setItemSelect
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    let result = "";
    let strSQL = `select [Complete] from [DMeetingVote] where [DocumentNo]='${docNo}' group by [Complete]`;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h.value[0].length > 0) {
      let list = h.value[0];
      if (list.length > 1 || list[0].Complete < 1) {
        result = "error";
        setIsLoading(false);

        setNotic({
          result: result,
          message:
            "Có cuộc biểu quyết chưa kết thúc nên không thể hoàn thành cuộc họp!!!",
        });
        return { status: "success" };

      }
    }
    if (result === "") {
      let sqlUpdate = "";
      sqlUpdate += `UPDATE [DMeeting] SET [Status] = 100, 
              [LastDateModified] = '${moment(new Date()).format(
        "yyyy-MM-DD HH:mm:ss"
      )}' , 
              [LastUserModified] = '${userID}' 
              where [Code] = '${docNo}';`;
      sqlUpdate += `UPDATE [DMeetingLine] SET [Notification] = 1
              where [Code] = N'${docNo}' AND [CheckedIn]=1;`;
      // sqlUpdate += ` UPDATE [DMeetingVote] SET [Complete] = 1
      // where [DocumentNo] = '${docNo}'`;

      let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
      if (pC.value[0].toString() === "success") {
        setNotic({
          result: "success",
          message: `Bạn đã hoàn thành cuộc họp ${docNo} thành công!!!`,
        });
        setIsLoading(false);
        await GetListDef(PageF);
        setItemSelect((pre) => ({
          ...pre,
          Status: 100,
          DescriptionS: "Hoàn thành",
        }));
        return { status: "success" };
      } else {
        console.log(pC.value[0].toString());
        setNotic({
          result: "error",
          message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
        });
      }
    }
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="text-green-700 hover:text-green-800 hover:bg-green-200 hover:underline px-2 py-1 rounded-md font-medium"
          // title={<GrCompliance size={16} color='#fff' />}
          title={"Hoàn thành"}
          opens="complete-meeting"
        />
        <Modal.Body
          name="complete-meeting"
          title="Hoàn thành cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn hoàn thành cuộc họp {docNo} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function ExtendingMeeting({
  idsql,
  pwsql,
  GetListDef,
  PageF,
  setNotic,
  docNo,
  userID,
  item,
  setItemSelect
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [EndingDate, setEndingDate] = useState(moment(item.EndingDate).format('yyyy-MM-DD HH:mm:ss'));
  const handleChange = (e) => {
    const { name, value } = e.target;    
    setEndingDate(moment(value).format('yyyy-MM-DD HH:mm:ss'))
  };
  const handleSubmit = async () => {
    setIsLoading(true);
    if(moment(EndingDate).format('yyyy-MM-DD HH:mm:ss') < moment(new Date()).format("yyyy-MM-DD HH:mm:ss")){
      setNotic({
        result: "error",
        message: `Bạn không thể gia hạn ${docNo} với thời gian kết thúc nhỏ hơn hiện tại!!!`,
      });
      setIsLoading(false);
      return;
    }
    let sqlUpdate = "";
    sqlUpdate += `UPDATE [DMeeting] SET [EndingDate] = '${moment(EndingDate).format("yyyy-MM-DD HH:mm:ss")}', 
              [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}' , 
              [LastUserModified] = '${userID}' 
              where [Code] = '${docNo}';`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
    if (pC.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: `Bạn đã gia hạn ${docNo} thành công!!!`,
      });
      setIsLoading(false);
      await GetListDef(PageF);
      setItemSelect((pre) => ({
        ...pre,
        EndingDate: moment(EndingDate).format("yyyy-MM-DD HH:mm:ss"),
      }));
      return { status: "success" };
    } else {
      console.log(pC.value[0].toString());
      setNotic({
        result: "error",
        message: `Lỗi không thể gia hạn??? ${pC.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="text-blue-700 hover:text-blue-800 hover:bg-blue-200 hover:underline px-2 py-1 rounded-md font-medium"
          // title={<GrCompliance size={16} color='#fff' />}
          title={"Gia hạn"}
          opens="Extending-meeting"
        />
        <Modal.Body
          name="Extending-meeting"
          title="Gia hạn cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <div className="items-center justify-center max-w-[320px] md:w-screen flex-wrap">
            <InputContainer>
              <div className="w-1/4">
                <Label name="Kết thúc" required />
              </div>
              <div className="w-3/4 border-[#d6d6d6] border-[1px] rounded-md">
                <Input
                  type="datetime-local"
                  id="EndingDate"
                  name="EndingDate"
                  value={EndingDate}
                  onChange={handleChange}
                />
              </div>
            </InputContainer>
          </div>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function CancelMeeting({
  idsql,
  pwsql,
  GetListDef,
  PageF,
  setNotic,
  docNo,
  userID,
  setItemSelect
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    let sqlUpdate = "";
    sqlUpdate += `UPDATE [DMeeting] SET [Status] = 104, 
            [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}' , 
            [LastUserModified] = '${userID}' 
            where [Code] = '${docNo}'`;
    sqlUpdate += `UPDATE [DMeetingLine] SET [Notification] = 1
            where [Code] = '${docNo}';`;
    sqlUpdate += ` UPDATE [DMeetingVote] SET [Complete] = 1,[Status] = 104 
            where [DocumentNo] = '${docNo}'`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
    if (pC.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: `Bạn đã hủy cuộc họp ${docNo} thành công!!!`,
      });
      setIsLoading(false);
      await GetListDef(PageF);
      setItemSelect(pre => ({ ...pre, Status: 104, DescriptionS: 'Hủy' }));

      return { status: 'success' };

    } else {
      console.log(pC.value[0].toString());
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="text-red-700 hover:text-red-800 hover:bg-red-300 hover:underline px-2 py-1 rounded-md font-medium"
          // title={<IoIosTrash size={16} color='#fff' />}
          title={"Hủy bỏ"}
          opens="cancel-meeting"
        />
        <Modal.Body
          name="cancel-meeting"
          title="Hủy cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn hủy cuộc họp {docNo} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function BlockMeeting({
  idsql,
  pwsql,
  GetListDef,
  PageF,
  setNotic,
  docNo,
  userID,
  setItemSelect
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    let sqlUpdate = "";
    sqlUpdate += `UPDATE [DMeeting] SET [Blocked] = 1, 
            [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}' , 
            [LastUserModified] = '${userID}' 
            where [Code] = '${docNo}'`;
    // sqlUpdate += `UPDATE [DMeetingLine] SET [Notification] = 1
    //         where [Code] = '${docNo}';`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
    if (pC.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: `Bạn đã khóa cuộc họp ${docNo} thành công!!!`,
      });
      setIsLoading(false);
      await GetListDef(PageF);
      setItemSelect(pre => ({ ...pre, Blocked: 1 }));
      return { status: 'success' };
    } else {
      console.log(pC.value[0].toString());
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="text-gray-700 hover:text-gray-800 hover:bg-gray-200 hover:underline px-2 py-1 rounded-md font-medium"
          // title={<FaLock size={16} color='#fff' />}
          title={"Khóa"}
          opens="cancel-meeting"
        />
        <Modal.Body
          name="cancel-meeting"
          title="Khóa cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn khóa cuộc họp {docNo} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function UnlockMeeting({
  idsql,
  pwsql,
  GetListDef,
  PageF,
  setNotic,
  docNo,
  userID,
  setItemSelect
}) {
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async () => {
    setIsLoading(true);
    let sqlUpdate = "";
    sqlUpdate += `UPDATE [DMeeting] SET [Blocked] = 0, 
            [LastDateModified] = '${moment(new Date()).format("yyyy-MM-DD HH:mm:ss")}' , 
            [LastUserModified] = '${userID}' 
            where [Code] = '${docNo}'`;

    let pC = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
    if (pC.value[0].toString() === "success") {
      setNotic({
        result: "success",
        message: `Bạn đã mở khóa cuộc họp ${docNo} thành công!!!`,
      });
      setIsLoading(false);
      await GetListDef(PageF);
      setItemSelect(pre => ({ ...pre, Blocked: 0 }));
      return { status: 'success' };
    } else {
      console.log(pC.value[0].toString());
      setNotic({
        result: "error",
        message: `Lỗi không thể cập nhật??? ${pC.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="text-blue-700 hover:text-blue-800 hover:bg-blue-200 hover:underline px-2 py-1 rounded-md font-medium"
          // title={<FaLockOpen size={16} color='#fff' />}
          title={"Mở khóa"}
          opens="unlock-meeting"
        />
        <Modal.Body
          name="unlock-meeting"
          title="Mở khóa cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn mở khóa cuộc họp {docNo} không???
          </span>
        </Modal.Body>
      </Modal>
      {isLoading && <Loading />}
    </>
  );
}
export function CreateQRCodeImageMeeting({
  idsql,
  pwsql,
  GetListDef,
  PageF,
  docNo,
  userID,
  setListDMeetingLine,
}) {

  const { setNotic, setLoading } = useAppContext();
  const handleSubmit = async () => {
    setLoading(true);
    if (AccessData.IsDBNULL(docNo, "") !== "") {
      let strSQL = `select [UserID],[QRCode],[LocationCode],[ChangeLocation],[FileName] from [DMeetingLine] where [Code] = '${docNo}'`;
      let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
      if (h) {
        let list = h.value[0];
        let listImageName = [""];
        let listContent = "";
        for (let i = 0; i < list.length; i++) {
          if (list[i].LocationCode === "") {
            setNotic({
              result: "error",
              message: "Bạn chưa chọn chỗ ngồi cho người tham dự " + list[i].UserID,
            });
            setLoading(false);
            return { status: 'success' };
          }
        }
        let listQRCode = [];
        if (list.length > 0) {
          listQRCode = list.filter((itemDef) => {
            return itemDef.ChangeLocation === true || !itemDef.FileName;
          })
        }
        let imageName = await AccessData.GetTextWithOutSpecialCharacter(docNo);

        for (let i = 0; i < listQRCode.length; i++) {
          listImageName[i] = imageName + listQRCode[i].UserID;
          if (i === listQRCode.length - 1) {
            listContent += listQRCode[i].QRCode + "|" + listImageName[i];
          }
          else {
            listContent += listQRCode[i].QRCode + "|" + listImageName[i] + ";";
          }
        }



        // QRCode DM/000003+ADMIN+code DS3 23+END | DM/000003+BFO+code DS3 24+END ;
        // ImageName DM00003ADMIN | DM00003BFO ; 
        // DM/000003+ADMIN+code DS3 23+END | DM00003ADMIN;

        if (listContent) {
          let pC = await AccessData.APICreateImageCodeToServer(idsql, pwsql, 1, listContent, "", userID);
          if (pC.value[0].toString() === "success") {
            //Update imageName vào file database
            let sqlUpdate = "";
            for (let i = 0; i < listImageName.length; i++) {
              sqlUpdate += `UPDATE [DMeetingLine] set [FileName] = '${listImageName[i]}' where [UserID] = '${listQRCode[i].UserID}' and Code = '${docNo}';
                      `
            }

            let pD = await AccessData.SetDatabase(idsql, pwsql, sqlUpdate);
            if (pD.value[0].toString() === "success") {
              setNotic({
                result: "success",
                message: `Bạn đã tạo file QRCode cho cuộc họp ${docNo} thành công!!!`,
              });
              await GetListDef(PageF);
              setListDMeetingLine(Date.now());
              setLoading(false);
              return { status: 'success' };
            } else {
              console.log(pD.value[0].toString());
              setNotic({
                result: "error",
                message: `Lỗi không thể cập nhật??? ${pD.value[0]}`,
              });
            }

          } else {
            setNotic({
              result: "error",
              message: `Lỗi không thể tạo mã QR Code cho cuộc họp!!!`,
            });
            console.log(pC.value[0].toString());
          }
        } else {
          setNotic({
            result: "warning",
            message: `Tất cả mã QR Code đã được tạo!!!`,
          });
        }

      }
    }
    setLoading(false);
  };
  return (
    <>
      <Modal>
        <Modal.Open
          className="text-blue-700 hover:text-blue-800 hover:bg-blue-200 hover:underline px-2 py-1 rounded-md font-medium"
          // title={<IconsIO5.IoQrCodeSharp size={16} color='#fff' />}
          title={"Tạo QR Code"}
          opens="create-QRCode-meeting"
        />
        <Modal.Body
          name="create-QRCode-meeting"
          title="Xác nhận tạo ảnh QRCode cuộc họp"
          typeWModal="w"
          closeBtn="d"
          titleBtn="Yes"
          typeBtn="warning"
          handleSubmit={handleSubmit}
        >
          <span className="leading-relaxed">
            Bạn chắc chắn muốn tạo Ảnh QRCode cuộc họp {docNo} không???
          </span>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ConfirmMeeting;