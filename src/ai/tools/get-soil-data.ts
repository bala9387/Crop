export async function getSoilData(lat: number, lng: number): Promise<any> {
    // Mimic the structure expected by the app (SoilGrids style fallback)
    const mockData = [
        { name: "phh2o", depths: [{ label: "0-5cm", values: { mean: 6.5 } }, { label: "5-15cm", values: { mean: 6.8 } }] },
        { name: "nitrogen", depths: [{ label: "0-5cm", values: { mean: 120 } }] },
        { name: "clay", depths: [{ label: "0-5cm", values: { mean: 250 } }] },
        { name: "sand", depths: [{ label: "0-5cm", values: { mean: 400 } }] },
        { name: "soc", depths: [{ label: "0-5cm", values: { mean: 150 } }] },
        { name: "bdod", depths: [{ label: "0-5cm", values: { mean: 140 } }] },
        { name: "cec", depths: [{ label: "0-5cm", values: { mean: 180 } }] },
        { name: "silt", depths: [{ label: "0-5cm", values: { mean: 300 } }] }
    ];
    return {
        data: mockData,
        source: "simulated"
    };
}
