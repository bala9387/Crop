export async function getRegionalDefaults(lat: number, lng: number): Promise<any> {
    return {
        rainfall: "500-1000mm",
        soilType: "Red Loam",
        primaryGoal: "Yield",
        riskTolerance: "Medium",
        fieldSize: 5,
        recentCrop: "Rice",
        recentCropYear: "2024",
        fertilizer: "Organic",
        irrigation: "Canal"
    };
}
