import AccessData from "../../AccessData/AccessData";

function Tab({ children }) {
  //wraps the entire tab
  return (
    <div className="flex flex-wrap bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1">
      {children}
    </div>
  );
}
function Tab2({ children }) {
  //wraps the entire tab
  return (
    <div className="flex flex-wrap content-start bg-[#fff] min-h-[600px] overflow-x-hidden py-1 px-1">
      {children}
    </div>
  );
}
function TabHeader({ children }) {
  return (
    <div className="flex flex-wrap w-full items-center cursor-pointer">
      {children}
    </div>
  );
}
function TabHeader2({ children }) {
  return (
    <div className="flex flex-wrap w-full items-center py-2">
      {children}
    </div>
  );
}
function TabBody({ children }) {
  return (
    <div className={`${AccessData.TableHO} w-full overflow-auto my-1`}>{children}</div>
  );
}


function TabDetail({ children }) {
  // wraps the detail information section
  return (
    <div className="flex flex-wrap w-full items-center mb-1">{children}</div>
  );
}

function TabSection({ children }) {
  //wraps relational entities
  return (
    <div className="flex flex-wrap w-full content-start pt-1 max-md:w-screen max-md:pr-0 max-md:py-2 border-t border-[#d6d6d6]">
      {children}
    </div>
  );
}
function TabSection2({ children }) {
  //wraps relational entities
  return (
    <div className="flex flex-wrap w-full content-start pt-1 max-md:w-screen max-md:pr-0 max-md:py-2">
      {children}
    </div>
  );
}

function TabFooter({ children }) {
  //wraps pagination
  return <div className="flex flex-wrap w-screen items-center">{children}</div>;
}

export { Tab, TabHeader, TabBody, TabDetail, TabSection, TabSection2, TabFooter,Tab2,TabHeader2 };
