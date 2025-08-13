import { Card } from "antd";

function UserCard({ user, checkIn }) {
  return (
    <Card
      title={
        <div className="flex justify-center p-1">
          <span className="font-semibold">{user.Name}</span>
        </div>
      }
      style={{ width: "24%" }}
      className={`bg-[#fff] rounded-lg shadow-lg border-2 ${
        checkIn ? "border-green-400" : "border-blue-400"
      }`}
    >
      <div className="flex justify-between">
        <div className="flex-1 text-center border-r-2 border-gray-300 pr-2 ">
          <p className="text-stone-500">Chức vụ</p>
          <span className=" ">{user.DescriptionOL}</span>
        </div>

        <div className="flex-1 text-center border-r-2 border-gray-300 px-2 ">
          <p className="text-stone-500">Vai trò</p>
          <span className="">{user.PositionDesc}</span>
        </div>

        <div className="flex-1 text-center pl-2 overflow-hidden">
          <p className="text-stone-500">Ghế ngồi</p>
          <span title={user.SeatName}>{user.SeatName}</span>
        </div>
      </div>
    </Card>
  );
}

export default UserCard;
