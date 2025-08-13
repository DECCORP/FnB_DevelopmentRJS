import moment from "moment";
import { FaCheckCircle } from "react-icons/fa";
import { Avatar, Modal as ModalAntd } from "antd";
import { UserOutlined } from "@ant-design/icons";

function Pollting({ poll, userID, listItem }) {
  //Modal info
  const info = (list) => {
    ModalAntd.info({
      title: "Chi tiết biểu quyết",
      content: (
        <div>
          {list.length > 0 ? (
            list.map((item) => {
              const votersArray = item.voters ? item.voters.split(",") : [];
              return (
                <div key={item.OptionCode}>
                  <p className="font-semibold py-2">
                    {item.OptionName} ({votersArray.length})
                  </p>
                  <div className="flex justify-between">
                    {votersArray.map((voter) => (
                      <div className="flex items-center gap-1 w-2/5">
                        <Avatar
                          style={{ backgroundColor: "#f97316" }}
                          icon={<UserOutlined />}
                        />
                        <span>{voter}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <span className="italic">Chưa có lượt biểu quyết nào.</span>
          )}
        </div>
      ),
      onOk: () => {},
      okType: "default",
    });
  };

  return (
    <>
      <div className="bg-gray-50 rounded-lg shadow-md border border-gray-200 p-4">
        <div>
          <h4 className="font-semibold my-1">{poll.Name}</h4>
          <p className="text-stone-500">
            Kết thúc lúc: {moment(poll.FinishDate).format("HH:mm DD-MM-YYYY")}
          </p>

          <p className="text-red-500">
            {poll.Multiple ? "Đa phương án" : "Một phương án"}
          </p>
        </div>

        <hr className="my-2" />

        <div>
          <span
            className="text-sky-500 cursor-pointer"
            onClick={() => info(listItem)}
          >
            {listItem.reduce((result, currentItem) => {
              return result + currentItem.Count;
            }, 0)}{" "}
            lượt biểu quyết
          </span>

          <div className="my-4 h-60 overflow-auto no-scrollbar">
            {listItem.map((option) => {
              return (
                <Option
                  key={option.RowID}
                  count={option.Count}
                  isVoted={
                    option.voters
                      ? option.voters.split(",").includes(userID)
                      : false
                  }
                >
                  {option.OptionName}{" "}
                </Option>
              );
            })}
          </div>
          {/* <div>
            <Button className="font-semibold" block>
              Bình chọn
            </Button>
          </div> */}
        </div>
      </div>
    </>
  );
}

function Option({ children, count, isVoted }) {
  return (
    <div
      className={`w-full flex gap-2 justify-between items-center font-semibold px-2 py-4  ${
        isVoted ? "bg-sky-200" : "bg-gray-100"
      } rounded-md mb-2`}
    >
      <div>{children}</div>
      <div className="flex gap-2 items-center">
        {isVoted ? <FaCheckCircle className="text-sky-600" /> : null}
        <span>{count}</span>
      </div>
    </div>
  );
}

export default Pollting;
