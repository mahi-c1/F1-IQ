import axios from "axios"

const api_link = "http://localhost:8000"

export const loginUser = async (loginInfo) => {

    const formData = new FormData();
    formData.append("username", loginInfo.username);
    formData.append("password", loginInfo.password);

    const response = await axios.post(`${api_link}/login/`, formData, {
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
    })
    return response.data
}