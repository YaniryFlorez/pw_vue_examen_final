import axios from "axios";

const BASE_URL = 'http://localhost:8081/vehiculo/api/v1.0/vehiculos';

const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

if (!localStorage.getItem('token')) {
    localStorage.setItem('token', TOKEN);
}

const getAuthConfig = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

const consultarTodos = async () => {
    const config = getAuthConfig();
    const response = await axios.get(BASE_URL, config);
    return response.data;
};

const consultarPorId = async (id) => {
    const config = getAuthConfig();
    const response = await axios.get(`${BASE_URL}/${id}`, config);
    return response.data;
};

const guardar = async (body) => {
    const config = getAuthConfig();
    const response = await axios.post(BASE_URL, body, config);
    return response.data;
};

const borrar = async (id) => {
    const config = getAuthConfig();
    const response = await axios.delete(`${BASE_URL}/${id}`, config);
    return response.data;
};

export const mostrarTodosFachada = async () => {
    return await consultarTodos();
};

export const mostrarPorIdFachada = async (id) => {
    return await consultarPorId(id);
};

export const guardarFachada = async (body) => {
    return await guardar(body);
};

export const borrarFachada = async (id) => {
    return await borrar(id);
};

