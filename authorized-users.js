function isAuthorizedUser(arr) {
    return function check (id) {
        return arr.includes(id);
    }
}