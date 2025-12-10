import React from "react";
import GroupReportForm from "./GroupReportForm";

export const metadata = {
    title: "Gửi Báo Cáo Tập Trung & Hoàn Thành",
    description: "Điền thông tin và gửi báo cáo của bạn một cách dễ dàng.",
};
const page = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-12 px-4">
            <div className="max-w-xl mx-auto">
                <GroupReportForm></GroupReportForm>
            </div>
        </div>
    );
};

export default page;
