//import { IoIosTrash} from "react-icons/io";
//import * as Icons from "react-icons/bs";

import Modal from "../../Common/Modal";
import { useState,useEffect } from "react";
import AccessData from "../../../AccessData/AccessData";
import Loading from "../../Common/Loading";
import { MdOutlineHowToVote } from "react-icons/md";

import { strSQLDMeetingVotingDetail,strSQLDMeetingVotingDetailMultiple } from "../../../SQLQueries/DMeetingVotingDetailQueries";
//import { multiply } from "lodash";
function DMeetingVotingDetail({
  itemSelect,
  idsql,
  pwsql,
  UserID,
  GetListItem,
  ResetValueColumn,
  Page,
  mainNo,
  mainCode,
  mainVote,
  setNotic,
  Multiple,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [structurelist, setStructurelist] = useState([]);
  const [structurelist2, setStructurelist2] = useState([]);

  const [tbitem, setItem] = useState(itemSelect);
  useEffect(() => {
    //setIsLoading(true);
    AccessData.GetDataTable(idsql, pwsql, strSQLDMeetingVotingDetail(UserID,mainNo,mainCode,mainVote))
      .then((h) => {
        let p = h.value[0];
        if (p) {
          const ListData = p.map((item) => ({
            label: item.Code + " " + item.Description,
            value: item.Code,
            ...item,
          }));
          setStructurelist(ListData);
          
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        //setIsLoading(false);
      });
  }, [idsql,pwsql,UserID,mainNo,mainCode,mainVote]);

  useEffect(() => {
    setItem(itemSelect);
  }, [itemSelect?.RowID]);

  useEffect(() => {
    //setIsLoading(true);
    AccessData.GetDataTable(idsql, pwsql, strSQLDMeetingVotingDetailMultiple(UserID,mainNo,mainCode))
      .then((h) => {
        let p = h.value[0];
        if (p) {
          const ListData = p.map((item) => ({
            label: item.Code + " " + item.Description,
            value: item.Code,
            ...item,
          }));
          setStructurelist2(ListData);
          
        }
      })
      .catch((err) => console.error(err))
      .finally(() => {
        //setIsLoading(false);
      });
  }, [idsql,pwsql,UserID,mainNo,mainCode]);
  const handleSubmit = async () => {
    setIsLoading(true);
    let message = '';
    let result = ''
   
    if (result !=="") {
      setIsLoading(false);
      setNotic({
        result: result,
        message: message
      });
      return
    }
    //validate
    else {
      let strcolin =
        "[DocumentNo],[Code],[VotingCode],[UserID],[PostingDate],[LastDateModified],[LastUserModified],[LoginID]";
      let H = await AccessData.GetListColumnTableDatabase(
        idsql,
        pwsql,
        "DMeetingVotingDetail",
        strcolin
      );

      if (H) {
        let strSql = H.value[0];
        strSql = strSql.replaceAll("_0DocumentNo0_", tbitem.DocumentNo);
        strSql = strSql.replaceAll("_0Code0_", tbitem.Code);
        strSql = strSql.replaceAll("_0VotingCode0_", tbitem.OptionCode);
        strSql = strSql.replaceAll("_0UserID0_", UserID);
        strSql = strSql.replaceAll("_0PostingDate0_", tbitem.PostingDate);
        strSql = strSql.replaceAll(
          "_0LastDateModified0_",
          tbitem.LastDateModified
        );
        strSql = strSql.replaceAll(
          "_0LastUserModified0_",
          UserID
        );
        strSql = strSql.replaceAll("_0LoginID0_", tbitem.LoginID);

        let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);

        if (pC.value[0].toString() === "success") {
          ResetValueColumn();
          await GetListItem(Page, mainNo,mainCode);
          setNotic({
            result: "success",
            message: `Bạn đã bình chọn cho phương án biểu quyết ${tbitem.OptionCode} thành công!!!`,
          });
         // handleClear();
          setIsLoading(false);
          return { status: "success" };
        } else {
          setNotic({
            result: "error",
            message: `Lỗi không thể bình chọn??? ${pC.value[0].toString()}`,
          });
          setIsLoading(false);
        }
      }
    }
  };
  const handleCancelSubmit = async () => {
    setIsLoading(true);
    
    let strSql = `DELETE FROM [DMeetingVotingDetail] WHERE [DocumentNo] = '${AccessData.IsDBNULL(tbitem.DocumentNo, mainNo)}'
      AND [Code] = '${AccessData.IsDBNULL(tbitem.Code, mainCode)}'
      AND [UserID] = '${AccessData.IsDBNULL(tbitem.UserID, UserID)}'
      AND [VotingCode] = '${AccessData.IsDBNULL(tbitem.OptionCode, mainVote)}';`;
    let pC = await AccessData.SetDatabase(idsql, pwsql, strSql);
    if (pC.value[0].toString() === "success") {
      ResetValueColumn();

      await GetListItem(Page, mainNo,mainCode);
      setNotic({
        result: "success",
        message: `Bạn đã hủy bình chọn cho phương án biểu quyết ${tbitem.OptionCode} thành công`,
      });
      setIsLoading(false);
      return { status: "success" };
    } else {
      setNotic({
        result: "error",
        message: `Lỗi không thể hủy ${pC.value[0]}`,
      });
    }
    setIsLoading(false);
  };
  return (
    <>
    {parseInt(Multiple) === 0 ? (
      structurelist2.length < 1 ? (
        <Modal>
          <Modal.Open
            className="divbutonH bg-[#0F3ED5]"
            title={<MdOutlineHowToVote size={18} color="#fff" title={structurelist.length === 0 ? "Bình chọn biểu quyết" : "Hủy bình chọn biểu quyết"} />}
            opens="delete-sales-order-line"
          />
          <Modal.Body
            name="delete-sales-order-line"
            title={structurelist.length === 0 ? "Bình chọn biểu quyết" : "Hủy bình chọn biểu quyết"}
            typeWModal={structurelist.length === 0 ? "v" : "w"}
            closeBtn
            titleBtn="Xác nhận"
            typeBtn="voting"
            handleSubmit={structurelist.length === 0 ? handleSubmit : handleCancelSubmit}
          >
            <span className="leading-relaxed">
              {structurelist.length === 0
                ? `Bạn chắc chắn muốn Bình Chọn cho phương án biểu quyết ${tbitem.OptionCode} không???`
                : `Bạn đã bình chọn cho phương án biểu quyết ${tbitem.OptionCode}\r\nBạn có muốn hủy bình chọn không ???`}
            </span>
          </Modal.Body>
        </Modal>
      ) : (
        <Modal>
          <Modal.Open
            className="divbutonH bg-[#0F3ED5]"
            title={<MdOutlineHowToVote size={18} color="#fff" title={structurelist.length === 0 ? "Thông báo" : "Hủy bình chọn biểu quyết"} />}
            opens="delete-sales-order-line"
          />
          <Modal.Body
            name="delete-sales-order-line"
            title={structurelist.length === 0 ? "Thông báo" : "Hủy bình chọn biểu quyết"}
            typeWModal={structurelist.length === 0 ? "w" : "w"}
            closeBtn
            //titleBtn="Xác nhận"
            titleBtn={structurelist.length === 0 ? null : "Xác nhận"}

            typeBtn="voting"
            handleSubmit={handleCancelSubmit}
          >
            <span className="leading-relaxed">
              {structurelist.length === 0
                ? `Bạn đã bình chọn cho một phương án biểu quyết!`
                : `Bạn đã bình chọn cho phương án biểu quyết ${tbitem.OptionCode}\r\nBạn có muốn hủy bình chọn không ???`}
            </span>
          </Modal.Body>
        </Modal>
      )
    ) : (
      <Modal>
        <Modal.Open
          className="divbutonH bg-[#0F3ED5]"
          title={<MdOutlineHowToVote size={18} color="#fff" title={structurelist.length === 0 ? "Bình chọn biểu quyết" : "Hủy bình chọn biểu quyết"} />}
          opens="delete-sales-order-line"
        />
        <Modal.Body
          name="delete-sales-order-line"
          title={structurelist.length === 0 ? "Bình chọn biểu quyết" : "Hủy bình chọn biểu quyết"}
          typeWModal={structurelist.length === 0 ? "v" : "w"}
          closeBtn
          titleBtn="Xác nhận"
          typeBtn="voting"
          handleSubmit={structurelist.length === 0 ? handleSubmit : handleCancelSubmit}
        >
          <span className="leading-relaxed">
            {structurelist.length === 0
              ? `Bạn chắc chắn muốn Bình Chọn cho phương án biểu quyết ${tbitem.OptionCode} không???`
              : `Bạn đã bình chọn cho phương án biểu quyết ${tbitem.OptionCode}\r\nBạn có muốn hủy bình chọn không ???`}
          </span>
        </Modal.Body>
      </Modal>
    )}
  
      {isLoading && <Loading />}
    </>
  );
}

export default DMeetingVotingDetail;
