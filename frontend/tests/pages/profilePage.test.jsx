
import { render, screen } from "@testing-library/react";
import {  vi, describe, test, expect, beforeEach, afterEach } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { ProfilePage } from "../../src/pages/Profile/ProfilePage";
import { get_user_by_email } from "../../src/services/users";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async() => {
    const actual = await vi.importActual("react-router-dom");
    const useNavigateMock = () => mockNavigate; // Create a mock function for useNavigate
    return {
    ...actual,
        Link: ({ children, to, ...props }) => (
        <a href={to} {...props}>
            {children}
        </a>
        ),
        useNavigate: useNavigateMock };
});

vi.mock("../../src/services/users", () => ({
    get_user_by_email: vi.fn(),
}));

describe("Profile page", () => {
    const getItemMock = vi.fn();
    beforeEach(() => {
        vi.stubGlobal("localStorage", {
        getItem: getItemMock,
        setItem: vi.fn(),
        removeItem: vi.fn(),
        clear: vi.fn(),
        });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.clearAllMocks();
    });

    test("Displays profile header", async () => {
        getItemMock.mockReturnValue(null);

        render(
        <BrowserRouter>
            <ProfilePage />
        </BrowserRouter>
        );

        const heading = screen.getByText("Your Profile");
        expect(heading).toBeDefined()
    });

    test("Displays user info", async () => {
        getItemMock.mockReturnValue("test@test.com");

        const mockUser = {
            "id": 1,
            "email": "test@test.com"
        }
        
        vi.mocked(get_user_by_email).mockResolvedValue(mockUser);

        render(
        <BrowserRouter>
            <ProfilePage />
        </BrowserRouter>
        );

        expect(await screen.findByText('Your ID: 1')).toBeDefined();
        expect(screen.getByText('Your email: test@test.com')).toBeDefined();
    });
});