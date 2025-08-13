import { useShareUsersContext } from '../../../../Context/ShareUsersProvider';
import { SidebarHeader } from '../../../Common/Sidebar';
import ShareUsers from '../../../Features/eOffice/ShareRequirementDocument/ShareUsers';
import { FaUserTag } from 'react-icons/fa';
import RemoveUserShared from '../../../Features/eOffice/ShareRequirementDocument/RemoveUserShared';

function ShareUserContainer({ requirementDoc, userStrigger }) {
  const { shareUsersList } = useShareUsersContext();

  return (
    <>
      <SidebarHeader title="Chia sẻ với">
        {requirementDoc.Status === 0 && (
          <ShareUsers requirementDoc={requirementDoc} trigger={userStrigger} />
        )}
      </SidebarHeader>
      {shareUsersList.length > 0 ? (
        <>
          {shareUsersList.map((item) => {
            return item.Role === 1 ? (
              <div
                key={item.UserID}
                className="flex justify-between items-center p-2 border-b-2"
              >
                <div className="flex items-center gap-1">
                  <FaUserTag size={16} />
                  <span className="pr-2">
                    {item.UserID} {item.Name}
                  </span>
                </div>

                <div>
                  {requirementDoc.Status === 0 && (
                    <RemoveUserShared
                      itemRemove={item}
                      requirementDocNo={requirementDoc.No}
                    />
                  )}
                </div>
              </div>
            ) : null;
          })}
        </>
      ) : (
        <div className="p-2">Không có người chia sẻ.</div>
      )}
    </>
  );
}

export default ShareUserContainer;
