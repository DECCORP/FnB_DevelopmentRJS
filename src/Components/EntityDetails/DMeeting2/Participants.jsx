import { useEffect, useState } from "react";
import AccessData from "../../../AccessData/AccessData";
import UserCard from "../../Common/UserCard";
import { Flex } from "antd";
import { GrPrevious, GrNext } from "react-icons/gr";
import { ToggleCard } from "../../Common";
import { BiSolidUserAccount } from "react-icons/bi";
import { MdGroupAdd } from "react-icons/md";

function Participants({
  idsql,
  pwsql,
  setLoading,
  DMeetingCode,
  checkIn = false,
}) {
  const [listItem, setListItem] = useState([]);
  const [listItemFilter, setListItemFilter] = useState([]);
  const [page, setPage] = useState(1);
  const PageRecord = 8;

  const getListParticipants = async (docNo, checkIn) => {
    setLoading(true);
    let strSQL = `select a.[Code] [Code], 
    a.[UserID] [UserID], 
    U.[Name],
    a.[Email] [Email], 
    a.[OrganizationCode] [OrganizationCode], 
    a.[OrganizationLevel] [OrganizationLevel], 
    DL.[Description] [DescriptionOL],
    a.[CheckedIn] [CheckedIn], 
    a.[CheckedInDate] [CheckedInDate], 
    a.[LocationCode] [LocationCode], 
    DIL.[Description] [PositionDesc],
    DSL.Name [SeatName],
    a.RowID 
    from [DMeetingLine] a
    LEFT JOIN DepartmentStructureLine DSL ON a.LocationCode = DSL.Code
    LEFT JOIN DataIntLookup DL on DL.Code = a.[OrganizationLevel] and DL.[Type] = 70
    LEFT JOIN DataIntLookup DIL ON  DIL.Code = a.[Position] and DIL.[Type] = 73 AND DIL.YourReference = 'position'
    LEFT JOIN [User Setup] U on U.[User ID] = a.[UserID] 
    Where a.[Code] = '${docNo}'
    ${checkIn?`AND a.[CheckedIn] =1`:``}
    Order By a.RowID;
    `;
    let h = await AccessData.GetDataTable(idsql, pwsql, strSQL);
    if (h) {
      let list = h.value[0];
      setListItem(list); //full list
      setListItemFilter(
        list.filter(
          (item, i) => i >= (page - 1) * PageRecord && i < PageRecord * page
        )
      );
    }
    setLoading(false);
  };

  const handleNextPage = () => {
    if (Math.floor(listItem.length / PageRecord) >= page) {
      setPage((pre) => pre + 1);
      setListItemFilter(
        listItem.filter(
          (item, i) => i >= page * PageRecord && i < PageRecord * (page + 1)
        )
      );
    }
  };

  const handlePreviousPage = () => {
    if (page > 1) {
      setPage((pre) => pre - 1);
      setListItemFilter(
        listItem.filter(
          (item, i) =>
            i >= (page - 2) * PageRecord && i < PageRecord * (page - 1)
        )
      );
    }
  };

  useEffect(() => {
    getListParticipants(DMeetingCode, checkIn);
  }, []);

  return (
    <ToggleCard
      Icon={checkIn ? MdGroupAdd : BiSolidUserAccount}
      title={
        checkIn
          ? "Danh sách điểm danh cuộc họp hội nghị"
          : "Danh sách người tham dự"
      }
    >
      {listItem.length === 0 ? (
        <div className="w-full p-4">
          <span className="block text-center text-stone-500">
            {checkIn
              ? "Chưa có ai tham gia cuộc họp này."
              : "Cuộc họp này chưa thêm thông tin người tham dự."}
          </span>
        </div>
      ) : (
        <Flex justify="space-between" align="center">
          {listItem.length > 8 && (
            <GrPrevious
              size={40}
              onClick={handlePreviousPage}
              className="cursor-pointer text-stone-400 hover:text-stone-500"
            />
          )}
          <Flex
            wrap="wrap"
            gap={16}
            style={{ marginTop: "8px", marginBottom: "8px", width: "100%" }}
          >
            {listItemFilter.map((item) => (
              <UserCard key={item.RowID} user={item} checkIn={checkIn} />
            ))}
          </Flex>
          {listItem.length > 8 && (
            <GrNext
              size={40}
              onClick={handleNextPage}
              className="cursor-pointer text-stone-400 hover:text-stone-500"
            />
          )}
        </Flex>
      )}
    </ToggleCard>
  );
}

export default Participants;
