export interface IClassDetail {
    id: number;
    className: string;
    description: string;
    numberStudent: number;
    classType: string;
}

export const fetchAllClass = async (): Promise<IClassDetail[]> => {
    const res = await fetch("api/class");
    if (!res.ok) throw new Error("Failed to fetch reports");
    return res.json();
};
