import * as yup from "yup";

export const reportSchema = yup.object({
    className: yup.string().required("Vui lòng chọn lớp"),
    idGroup: yup.string().required("Vui lòng điền nhóm của bạn"),
    file: yup
        .mixed()
        .required("Vui lòng chọn file báo cáo")
        .test("fileSize", "File không được quá 30MB", (value: any) => {
            return (
                value && value instanceof File && value.size <= 30 * 1024 * 1024
            );
        })
        .test("fileType", "Chỉ chấp nhận file PDF,DOC,DOCX", (value: any) => {
            return (
                value &&
                [
                    "application/pdf",
                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    "application/msword",
                ].includes(value.type)
            );
        }),
});

export type typeReportForm = yup.InferType<typeof reportSchema>;
