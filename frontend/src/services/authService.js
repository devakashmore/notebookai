import api from "../lib/axios.js"

// register
export const registerUser = async function (userData) {
    const response = await api.post("api/v1/auth/register", userData);
    return response.data;


}

//login
export const loginUser = async function (userData) {
    const response = await api.post("api/v1/auth/login", userData);
    localStorage.setItem("token", response.data.token);

    return response.data;

}

//get profile

export const getProfile = async function () {
    const response = await api.get("api/v1/auth/profile");
    return response.data;
}


// logout
export const logoutUser = async function () {
    // const response = await api.get("api/v1/auth/logout");
    // return response.data;
    try {
        await api.post("api/v1/auth/logout");
    } finally {
        localStorage.removeItem("token");
    }
}
