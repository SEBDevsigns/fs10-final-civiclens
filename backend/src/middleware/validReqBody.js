const validReqBody = (_reqBody) => {
    let { title, description } = _reqBody;

    return (
        title && title.trim().length > 0 &&
        description && description.trim().length > 0
    );
};

module.exports = { validReqBody };