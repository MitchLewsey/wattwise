import { get_user_by_email} from "../../src/services/users";
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('get_user_by_email', () => {
    const mockEmail = 'test@example.com';
    const mockUser = { id: 1, email: mockEmail, name: 'Test User' };
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    beforeEach(() => {
        vi.stubGlobal('fetch', vi.fn());
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('should fetch and return user data when response status is 200', async () => {

        fetch.mockResolvedValue({
        status: 200,
        json: vi.fn().mockResolvedValue(mockUser),
        });

        const result = await get_user_by_email(mockEmail);

        expect(fetch).toHaveBeenCalledTimes(1);
        expect(fetch).toHaveBeenCalledWith(`${backendUrl}/users/email/${mockEmail}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        });
        expect(result).toEqual(mockUser);
    });

    it('should throw an error when response status is not 200', async () => {

        fetch.mockResolvedValue({
        status: 404,
        json: vi.fn(),
        });

        await expect(get_user_by_email(mockEmail)).rejects.toThrow(
        'Received status 404 when logging in. Expected 200'
        );
    });

    it('should propagate network errors if fetch fails', async () => {

        fetch.mockRejectedValue(new Error('Network failure'));

        await expect(get_user_by_email(mockEmail)).rejects.toThrow('Network failure');
    });
});
