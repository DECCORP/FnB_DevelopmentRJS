import { Avatar, Input as InputAntd } from "antd";
import { useEffect, useRef, useState } from "react";
import { IoMdSend } from "react-icons/io";
import RequirementDocumentService from "../../../../Services/RequirementDocument.service";
import { useLocation } from "react-router-dom";
import Message from "../../../Common/Message";

function ChatContainer({ report }) {
  const { id, pw } = useLocation().state.params.tb[0];
  const [users, setUsers] = useState([]);
  const { Search } = InputAntd;
  const [searchText, setSearchText] = useState();
  const messagesEndRef = useRef(null);

  const getShareUsersList = async (idsql, pwsql, report) => {
    const list = await RequirementDocumentService.getListShareUser({
      idsql,
      pwsql,
      requirement: report,
    });
    setUsers(list.filter(user => user.Role > 0));
  }

  useEffect(() => {
    getShareUsersList(id, pw, report);
  }, [report.RowID])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, []);


  return <div className="flex gap-8 px-4" style={{ height: 'calc(100vh - 180px)' }}>
    < div className="w-1/5" >
      <Search placeholder="Tìm kiếm" onSearch={setSearchText} />
      <div className="mt-4">
        {users.map(user => {
          return <div className="p-1 rounded-md flex gap-4 items-center hover:bg-stone-100">
            <Avatar
              style={{
                backgroundColor: "#f59e0b",
                verticalAlign: "middle",
              }}
              shape="square"
              size="large"
              gap={4}
            >
              {user.Name.split(" ").pop().slice(0, 1)}
            </Avatar>
            <span>{user.Name}</span>
          </div>
        })}
      </div>
    </div >
    <div className="w-4/5 max-w-4xl flex-1 flex flex-col justify-center relative" style={{ height: 'calc(100vh - 180px)' }}>
      <div className="h-16">
        <h1>{report.Title}</h1>
        <p className="text-stone-400 italic">{users.length} thành viên</p>
      </div>

      <div className="flex-1 mb-16 overflow-y-auto no-scrollbar">
        <Message sender={{ UserID: 'John', Name: 'John' }} >Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</Message>

        <Message sender={{ UserID: 'John', Name: 'John' }} >Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</Message>

        <Message sender={{ UserID: 'ADMIN', Name: 'Nhut' }} >Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</Message>

        <div ref={messagesEndRef} />
      </div>
      <div className="w-full max-w-3xl left-1/2 transform -translate-x-1/2 flex items-center mt-2 bg-white fixed bottom-4">
        <InputAntd placeholder="Nhập nội dung tin nhắn..." />
        <IoMdSend size={24} color="blue" className="cursor-pointer hover:text-blue-300" />
      </div>
    </div>
  </div >
}

export default ChatContainer;