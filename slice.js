const extractContent = (content, start, end) => {
    if (Array.isArray(content)) {
        if (!start && !end)
            return [];

        const lower = content.map(c => c.toLowerCase());
        start = start.toLowerCase();
        end = end.toLowerCase();

        const i = lower.indexOf(start);
        const j = lower.lastIndexOf(end);

        if (i === -1 || j === -1) return [];
        return content.slice(i, j + 1);
    }

    const lower = content.toLowerCase();
    start = start.toLowerCase();
    end = end.toLowerCase();

    if (!start && !end) return content;

    let i = start ? lower.indexOf(start) : 0;
    //check is start exists or if its null
    let j = end ? lower.lastIndexOf(end) : lower.length - 1;

    if (i === -1) return "";

    if (j === -1) j = lower.length - 1;

    return content.slice(i, j + end.length);
};

