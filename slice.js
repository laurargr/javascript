const extractContent = (content, start, end) => {
    // -------- ARRAY CASE --------
    if (Array.isArray(content)) {
        const lower = content.map(item => item.toLowerCase());
        const startLower = start?.toLowerCase();
        const endLower = end?.toLowerCase();

        if (!start && !end) return [];

        const i = start ? lower.indexOf(startLower) : 0;
        const j = end ? lower.indexOf(endLower) : content.length;

        if (i === -1 || j === -1 || j <= i) return [];

        return content.slice(i, j);
    }

    // -------- STRING CASE --------
    const lower = content.toLowerCase();
    const startLower = start?.toLowerCase();
    const endLower = end?.toLowerCase();

    if (!start && !end) return content;

    let i = start ? lower.indexOf(startLower) : 0;
    let j = end ? lower.indexOf(endLower, i + (start?.length || 0)) : content.length;

    if (i === -1 && j === -1) return '';
    if (i === -1) return content.slice(-1);
    if (j === -1) return content.slice(-1);

    if (j <= i) return '';

    return content.slice(i, j);
};