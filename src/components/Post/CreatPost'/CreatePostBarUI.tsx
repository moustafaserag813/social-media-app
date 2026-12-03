import { useContext } from "react";

import { userDataCreatedContext } from "../../../context/userDataCreated.context";

export default function CreatePostBarUI() {
  const { userData } = useContext(userDataCreatedContext);

  return (
    <div dir="rtl" className="w-full">
      <div className="flex items-center justify-between gap-1 rounded-full bg-white px-4 py-2.5 shadow-sm border border-slate-100">
        {/* صورة البروفايل وحقل الإدخال */}
        <div className="flex flex-1 items-center gap-3">
          <img
            src={userData?.user?.photo}
            alt={userData?.user?.name}
            className="h-11 w-11 shrink-0 rounded-full object-cover border border-slate-200"
          />

          <input
            type="text"
            readOnly
            placeholder={`بم تفكر يا ${userData?.user?.name} ....`}
            className="w-full rounded-full bg-slate-100/90 px-5 py-2.5 text-lg  text-slate-700 placeholder:text-slate-500 focus:outline-none cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
