import { useEffect, useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import Polling from "./Polling";
import { ToggleCard } from "../../Common";
import { MdOutlineHowToVote } from "react-icons/md";

function PollingList({ idsql, pwsql, userID, setLoading, DMeetingCode }) {
  const [pollingList, setPollingList] = useState([]);
  const [pollingOptionsObject, setPollingOptionsObject] = useState([]);

  const GetPollingList = async (DMeetingCode) => {
    setLoading(true);
    // setTextSearch("");
    let strSQL = `SELECT c.[RowID],c.[DocumentNo],c.[Code],c.[Name],c.[Multiple],c.[PostingDate],c.[FinishDate],c.[LastDateModified],c.[LastUserModified],c.[LoginID]
    FROM [DMeetingVote] c
    Where c.[DocumentNo]='${DMeetingCode}';
    `;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      setPollingList(list);
      // setListDefFilter(list2);
      setLoading(false);
      return list;
    }
    setLoading(false);
  };

  const GetPollingOptionsObject = async (docno, PollCodeList) => {
    setLoading(true);
    let strSQL = `SELECT ISNULL(d.[Count],0) AS [Count],d.[voters],c.[RowID],c.[DocumentNo],c.[Code],c.[OptionCode],c.[OptionName],c.[PostingDate],c.[LastDateModified],c.[LastUserModified],c.[LoginID]
    FROM [DMeetingVoteOption] c WITH(Nolock) LEFT JOIN (select count(*) AS  [Count],STRING_AGG([UserID], ',') [voters],[DocumentNo],[Code],[VotingCode] from [DMeetingVotingDetail] c GROUP BY [DocumentNo],[Code],[VotingCode]) d
    on c.[DocumentNo]=d.[DocumentNo] and c.[Code]=d.[Code] and c.[OptionCode]=d.[VotingCode]
    WHERE c.[DocumentNo] = N'${docno}' and  c.[Code] IN (${PollCodeList}});`;

    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];

      const pollingObject = list.reduce((accumulator, poll) => {
        if (!accumulator[poll.Code]) {
          accumulator[poll.Code] = [];
        }

        accumulator[poll.Code].push(poll);

        return accumulator;
      }, {});

      setPollingOptionsObject(pollingObject);
    }
    setLoading(false);
  };

  useEffect(() => {
    GetPollingList(DMeetingCode).then((response) => {
      if (response.length > 0) {
        const pollCodeList = response.map((item) => {
          return `'${item.Code}'`;
        });
        GetPollingOptionsObject(DMeetingCode, pollCodeList);
      }
    });
  }, []);

  return (
    <ToggleCard Icon={MdOutlineHowToVote} title="Danh sách cuộc biểu quyết">
      {pollingList.length === 0 ? (
        <div className="w-full p-4">
          <span className="block text-center text-stone-500">
            Chưa có cuộc biểu quyết nào được thêm vào cuộc họp.
          </span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
          {pollingList.map((item) => (
            <Polling
              key={item.RowID}
              poll={item}
              userID={userID}
              listItem={pollingOptionsObject[item.Code] || []}
            />
          ))}
        </div>
      )}
    </ToggleCard>
  );
}

export default PollingList;
