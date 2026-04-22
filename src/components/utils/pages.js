const getPages = (totalCount, limit) => {
    return Math.ceil(totalCount / limit);
};

export default getPages;

export const getPageArray = (totalPages) => {
    let result = [];
    for (let i = 0; i < totalPages; i++) {
        result.push(i + 1);
    }
    return result;
};