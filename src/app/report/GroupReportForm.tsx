"use client";
import { Button } from "@/components/ui/button";
import React from "react";
import Select from "react-select";

interface IOptionClassNames {
    value: string;
    label: string;
}

const GroupReportForm = () => {
    const optionClassNames: IOptionClassNames[] = [
        {
            value: "K25_CNTT1",
            label: "K25 CNTT1",
        },
        {
            value: "K25_CNTT2",
            label: "K25 CNTT2",
        },
        {
            value: "K25_CNTT3",
            label: "K25 CNTT3",
        },
    ];
    return (
        <form>
            {/* Header */}
            <div className="text-center mb-10">
                <h1 className="text-[30px] font-bold mb-3">
                    Gửi Báo Cáo: Tập Trung & Hoàn Thành
                </h1>
                <p className="text-gray-600 text-sm">
                    Điền thông tin và gửi báo cáo của bạn một cách dễ dàng.
                </p>
            </div>

            {/* Main Form Container */}
            <div className="space-y-6">
                {/* Group Information Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-5 text-">
                        Thông tin nhóm
                    </h2>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm text-gray-700 mb-2 font-bold">
                                Chọn lớp
                            </label>
                            <div className="relative">
                                <Select
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none appearance-none transition"
                                    options={optionClassNames}
                                ></Select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Mã nhóm
                            </label>
                            <input
                                type="text"
                                placeholder="Ví dụ: NHOM01"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition placeholder-gray-300"
                            />
                        </div>
                    </div>
                </div>

                {/* Upload Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-5">
                        Tải lên tài liệu
                    </h2>

                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition cursor-pointer">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mb-4">
                                <svg
                                    className="w-8 h-8 text-emerald-600"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                    />
                                </svg>
                            </div>
                            <p className="text-sm font-medium text-gray-700 mb-1">
                                Kéo và thả tập báo cáo của bạn vào đây
                            </p>
                            <p className="text-xs text-gray-500 mb-4">
                                Tối đa 30MB
                            </p>
                            <Button className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm shadow-sm">
                                Chọn tệp
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Description Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-semibold text-gray-800 mb-5">
                        Mô tả báo cáo
                    </h2>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Mô tả ngắn gọn
                            </label>
                            <textarea
                                rows={4}
                                placeholder="Tóm tắt nội dung chính của báo cáo..."
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none resize-none transition placeholder-gray-300"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Link cuộc họp của nhóm
                            </label>
                            <textarea
                                rows={3}
                                placeholder="Thêm ghi chú hoặc thông tin bổ sung nếu cần..."
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none resize-none transition placeholder-gray-300"
                            />
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <Button className="w-full py-6 bg-gradient-to-r from-emerald-700 to-teal-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:from-emerald-600 hover:to-teal-600 transition transform hover:-translate-y-0.5 active:translate-y-0">
                    Hoàn thành & Gửi báo cáo
                </Button>

                {/* Footer Note */}
                <p className="text-center text-xs text-gray-500 mt-4">
                    Báo cáo sẽ được gửi đến giảng viên sau khi hoàn thành
                </p>
            </div>
        </form>
    );
};

export default GroupReportForm;
