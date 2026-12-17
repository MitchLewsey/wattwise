/* global global */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
    getCurrentCarbonByPostcode,
    get48hForecastByPostcode,
    getAllRegionsCarbon,
    getCoordinatesForOutercode,
    lookupPostcode,
} from '../../src/services/carbonIntensityService';

describe('carbonIntensityService', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it('fetches current carbon intensity from the Django backend', async () => {
        const mockData = { data: [{ shortname: 'London' }] };
        global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockData,
        });

        const result = await getCurrentCarbonByPostcode('SE1');

        expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:8000/api/carbon/SE1/'
        );
        expect(result).toEqual(mockData);
    });

    it('throws an error when current carbon intensity fetch fails', async () => {
        global.fetch = vi.fn().mockResolvedValue({ ok: false });

        await expect(getCurrentCarbonByPostcode('BAD')).rejects.toThrow(
        'Failed to fetch postcode carbon intensity'
        );
    });

    it('fetches 48-hour forecast from the Django backend', async () => {
        const mockForecast = { data: { data: [{ intensity: { forecast: 120 } }] } };
        global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockForecast,
        });

        const result = await get48hForecastByPostcode('NW1');

        expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:8000/api/carbon/NW1/forecast/'
        );
        expect(result).toEqual(mockForecast);
    });

    it('throws an error when 48-hour forecast fetch fails', async () => {
        global.fetch = vi.fn().mockResolvedValue({ ok: false });

        await expect(get48hForecastByPostcode('NW1')).rejects.toThrow(
        'Failed to fetch 48-hour forecast'
        );
    });

    it('fetches all UK regions from the Django backend', async () => {
        const mockRegions = { data: [{ regions: [] }] };
        global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockRegions,
        });

        const result = await getAllRegionsCarbon();

        expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:8000/api/carbon/regions/'
        );
        expect(result).toEqual(mockRegions);
    });

    it('normalizes the outer postcode and fetches coordinates from postcodes.io', async () => {
        global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
            result: {
            latitude: 51.5045,
            longitude: -0.0865,
            admin_district: ['Southwark'],
            },
        }),
        });

        const coords = await getCoordinatesForOutercode(' se1 ');

        expect(global.fetch).toHaveBeenCalledWith(
        'https://api.postcodes.io/outcodes/SE1'
        );
        expect(coords).toEqual({
        lat: 51.5045,
        lng: -0.0865,
        districts: ['Southwark'],
        });
    });

    it('throws an error when postcodes.io returns a non-ok response', async () => {
        global.fetch = vi.fn().mockResolvedValue({ ok: false });

        await expect(getCoordinatesForOutercode('INVALID')).rejects.toThrow(
        'Outer postcode not found'
        );
    });
    it('looks up a full postcode and returns its coordinates', async () => {
    global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
            result: { latitude: 51.501, longitude: -0.141, outcode: 'SW1A' },
        }),
    });

    const result = await lookupPostcode('SW1A 1AA');

    expect(global.fetch).toHaveBeenCalledWith(
        'https://api.postcodes.io/postcodes/SW1A%201AA'
    );
    expect(result).toEqual({ lat: 51.501, lng: -0.141, outcode: 'SW1A' });
});

    it('throws an error when the postcode is not found', async () => {
        global.fetch = vi.fn().mockResolvedValue({ ok: false });

        await expect(lookupPostcode('ZZ1 1ZZ')).rejects.toThrow('Postcode not found');
    });
});