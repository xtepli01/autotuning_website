// services/api.js — external API requests

const API_BASE_URL = 'https://dummyjson.com';

export function getUsers({ limit = 12, signal } = {}) {
    return new Promise(async (resolve, reject) => {
        try {
            const params = new URLSearchParams({ limit: String(limit) });
            const response = await fetch(`${API_BASE_URL}/users?${params}`, { signal });

            if (!response.ok) {
                reject(new Error(`Failed to load users: ${response.status}`));
                return;
            }

            const data = await response.json();

            if (!Array.isArray(data.users)) {
                reject(new Error('Unexpected users response format'));
                return;
            }

            resolve(data.users);
        } catch (error) {
            reject(error);
        }
    });
}
