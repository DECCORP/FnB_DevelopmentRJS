import { Avatar } from 'antd';
import { useLocation } from 'react-router-dom';

function Message({ sender, children }) {
  const { UserID } = useLocation().state.params.tb[0];

  return (
    <div
      className={`p-1 flex gap-2 items-end ${
        sender.UserID === UserID ? 'justify-end' : ''
      }`}
    >
      {sender.UserID !== UserID && (
        <Avatar
          style={{
            backgroundColor: '#f59e0b',
            verticalAlign: 'middle',
          }}
          shape="square"
          size="large"
          gap={4}
        >
          {sender.Name.split(' ').pop().slice(0, 1)}
        </Avatar>
      )}
      <div className="w-96 bg-stone-200 p-2 rounded-lg text-justify">
        <h6 className="font-bold">{sender.Name}</h6>
        <p className="text-wrap">{children}</p>
      </div>
    </div>
  );
}

export default Message;
